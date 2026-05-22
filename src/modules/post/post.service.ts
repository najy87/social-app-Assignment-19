import { FirebasePushNotificationProvider } from "./../../common/notification/firebase/firebase.service";
import { PostRepository } from "./../../DB/models/post/post.repository";
import { Types } from "mongoose";
import { AddReactionDTO, CreatePostDTO, UpdatePostDTO } from "./post.dto";
import { NotFoundException, ON_MODEL } from "../../common";
import { UserReactionRepository } from "../../DB/models/user-reaction/user-reaction.repository";
import { fireBasePushNotificationProvider } from "../../common/notification/firebase/init";
import { ICacheProvider } from "../../common/cache/cache.interface";
import { redisCacheProvider } from "../../common/cache/redis/init";
import { userRepository } from "../../DB/models/user/user.repository";

export class PostService {
  constructor(
    private readonly postRepository: PostRepository,
    private readonly userReactionRepository: UserReactionRepository,
    private readonly firebasePushNotificationProvider: FirebasePushNotificationProvider,
    private readonly cacheProvider: ICacheProvider,
  ) {}
  async create(createPostDTO: CreatePostDTO, userId: Types.ObjectId) {
    // repository >> create
    const user = await userRepository.getOne({ _id: userId });
    if (!user) throw new NotFoundException("user not found ");
    const post = await this.postRepository.create({ ...createPostDTO, userId });
    return await (post as any).populate("userId");
  }

  async addReaction(addReactionDTO: AddReactionDTO, userId: Types.ObjectId) {
    // check post exiest
    const postExist = await this.postRepository.getOne({
      _id: addReactionDTO.postId,
    });
    if (!postExist) throw new NotFoundException("post not found");

    // check add reaction before
    const userReaction = await this.userReactionRepository.getOne({
      onModel: ON_MODEL.Post,
      refId: addReactionDTO.postId,
      userId,
    });

    // if no >> create
    if (!userReaction) {
      await this.userReactionRepository.create({
        onModel: ON_MODEL.Post,
        userId,
        refId: addReactionDTO.postId,
        reaction: addReactionDTO.reaction,
      });

      await this.postRepository.updateOne(
        { _id: addReactionDTO.postId },
        { $inc: { reactionsCount: 1 } },
      );
      // get all fcm tokens for this user
      // postExist.userId
      const fcmTokens = await this.cacheProvider.getAllFromSet(
        `${postExist.userId.toString()}:FCM`,
      );
      await this.firebasePushNotificationProvider.sendAll(fcmTokens, {
        title: `recent post you share`,
        body: `${userId.toString()} has reacted to your post by ${addReactionDTO.reaction}`,
      });
      return;
    }

    // if same reaction >> remove
    if (userReaction.reaction == addReactionDTO.reaction) {
      await this.userReactionRepository.deleteOne({
        _id: userReaction._id,
      });
      await this.postRepository.updateOne(
        { _id: addReactionDTO.postId },
        { $inc: { reactionsCount: -1 } },
      );

      return;
    }

    // if not same >> update
    await this.userReactionRepository.updateOne(
      { _id: userReaction._id },
      { reaction: addReactionDTO.reaction },
    );
    // get all fcm tokens for this user
    // postExist.userId
    const fcmTokens = await this.cacheProvider.getAllFromSet(
      `${postExist.userId.toString()}:FCM`,
    );
    await this.firebasePushNotificationProvider.sendAll(fcmTokens, {
      title: `recent post you share`,
      body: `${userId.toString()} has reacted to your post by ${addReactionDTO.reaction}`,
    });
    return;
  }

  async getPost(postId: Types.ObjectId) {
    return await this.postRepository.getOne(
      { _id: postId },
      {},
      { populate: { path: "userId" } },
    );
  }

  async updatePost(updatePostDTO: UpdatePostDTO, postId: Types.ObjectId) {
    const updatedPost = await this.postRepository.updateOne(
      { _id: postId },
      { title: updatePostDTO.title, content: updatePostDTO.content },
      { returnDocument: "after" },
    );
    if (!updatedPost) throw new NotFoundException("noot found");
    return updatedPost;
  }

  async deletePost(postId: Types.ObjectId, userId: Types.ObjectId) {
    return await this.postRepository.deleteOne({ _id: postId, userId });
  }
}

export default new PostService(
  new PostRepository(),
  new UserReactionRepository(),
  fireBasePushNotificationProvider,
  redisCacheProvider,
);

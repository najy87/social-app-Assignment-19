"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostService = void 0;
const post_repository_1 = require("./../../DB/models/post/post.repository");
const common_1 = require("../../common");
const user_reaction_repository_1 = require("../../DB/models/user-reaction/user-reaction.repository");
const init_1 = require("../../common/notification/firebase/init");
const init_2 = require("../../common/cache/redis/init");
const user_repository_1 = require("../../DB/models/user/user.repository");
class PostService {
    postRepository;
    userReactionRepository;
    firebasePushNotificationProvider;
    cacheProvider;
    constructor(postRepository, userReactionRepository, firebasePushNotificationProvider, cacheProvider) {
        this.postRepository = postRepository;
        this.userReactionRepository = userReactionRepository;
        this.firebasePushNotificationProvider = firebasePushNotificationProvider;
        this.cacheProvider = cacheProvider;
    }
    async create(createPostDTO, userId) {
        // repository >> create
        const user = await user_repository_1.userRepository.getOne({ _id: userId });
        if (!user)
            throw new common_1.NotFoundException("user not found ");
        const post = await this.postRepository.create({ ...createPostDTO, userId });
        return await post.populate("userId");
    }
    async addReaction(addReactionDTO, userId) {
        // check post exiest
        const postExist = await this.postRepository.getOne({
            _id: addReactionDTO.postId,
        });
        if (!postExist)
            throw new common_1.NotFoundException("post not found");
        // check add reaction before
        const userReaction = await this.userReactionRepository.getOne({
            onModel: common_1.ON_MODEL.Post,
            refId: addReactionDTO.postId,
            userId,
        });
        // if no >> create
        if (!userReaction) {
            await this.userReactionRepository.create({
                onModel: common_1.ON_MODEL.Post,
                userId,
                refId: addReactionDTO.postId,
                reaction: addReactionDTO.reaction,
            });
            await this.postRepository.updateOne({ _id: addReactionDTO.postId }, { $inc: { reactionsCount: 1 } });
            // get all fcm tokens for this user
            // postExist.userId
            const fcmTokens = await this.cacheProvider.getAllFromSet(`${postExist.userId.toString()}:FCM`);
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
            await this.postRepository.updateOne({ _id: addReactionDTO.postId }, { $inc: { reactionsCount: -1 } });
            return;
        }
        // if not same >> update
        await this.userReactionRepository.updateOne({ _id: userReaction._id }, { reaction: addReactionDTO.reaction });
        // get all fcm tokens for this user
        // postExist.userId
        const fcmTokens = await this.cacheProvider.getAllFromSet(`${postExist.userId.toString()}:FCM`);
        await this.firebasePushNotificationProvider.sendAll(fcmTokens, {
            title: `recent post you share`,
            body: `${userId.toString()} has reacted to your post by ${addReactionDTO.reaction}`,
        });
        return;
    }
    async getPost(postId) {
        return await this.postRepository.getOne({ _id: postId }, {}, { populate: { path: "userId" } });
    }
    async updatePost(updatePostDTO, postId) {
        const updatedPost = await this.postRepository.updateOne({ _id: postId }, { title: updatePostDTO.title, content: updatePostDTO.content }, { returnDocument: "after" });
        if (!updatedPost)
            throw new common_1.NotFoundException("noot found");
        return updatedPost;
    }
    async deletePost(postId, userId) {
        return await this.postRepository.deleteOne({ _id: postId, userId });
    }
}
exports.PostService = PostService;
exports.default = new PostService(new post_repository_1.PostRepository(), new user_reaction_repository_1.UserReactionRepository(), init_1.fireBasePushNotificationProvider, init_2.redisCacheProvider);

import { CommentRepository } from "./../../DB/models/comment/comment.repository";
import { PostRepository } from "./../../DB/models/post/post.repository";
import { Types } from "mongoose";
import { CreateCommentDTO } from "./comment.dto";
import { IPost, NotFoundException, UnAuthorizedException } from "../../common";

class CommentSevice {
  constructor(
    private readonly postRepository: PostRepository,
    private readonly commentRepository: CommentRepository,
  ) {}

  async create(
    createCommentDTO: CreateCommentDTO,
    params: any,
    userId: Types.ObjectId,
  ) {
    // check post existance
    if (params.postId) {
      const postExistance = await this.postRepository.getOne({
        _id: params.postId,
      });
      if (!postExistance) throw new NotFoundException("post not found ");
    }

    let parentCommentExist;
    if (params.parentId) {
      parentCommentExist = await this.commentRepository.getOne({
        _id: params.parentId,
      });
      if (!parentCommentExist) {
        throw new NotFoundException("parent comment not found ");
      }
    }

    // if parentId >> reply >> check parent comment existence
    return await this.commentRepository.create({
      ...createCommentDTO,
      ...params,
      userId,
      postId: params.postId || parentCommentExist?.postId,
    });
  }

  async getAll(params: any) {
    const comments = await this.commentRepository.getAll({
      postId: params.postId,
      parentId: params.parentId,
    });
    if (!comments) throw new NotFoundException("no comments");
    return comments;
  }

  async deleteComment(id: Types.ObjectId, userId: Types.ObjectId) {
    // delete comment existance
    const commentExeist = await this.commentRepository.getOne(
      { _id: id },
      {},
      { populate: [{ path: "postId" }] },
    );

    // comment author >> comment.userId || post author >> post.userId
    if (!commentExeist) throw new NotFoundException("comment not found ");
    let commentAuthor = commentExeist.userId.toString();
    const postAuthor = (commentExeist.postId as IPost[])[0]?.userId.toString();

    if (userId.toString() != postAuthor && userId.toString() != commentAuthor)
      throw new UnAuthorizedException(
        "you are not authorized to delete this comment",
      );
    return await this.commentRepository.deleteOne({ _id: id });
    // mongosse middleware
    // document method >> query method
  }

  async getComment(commentId: Types.ObjectId) {
    return await this.commentRepository.getOne(
      { _id: commentId },
      {},
      {
        populate: [
          { path: "userId" },
          { path: "postId", populate: [{ path: "userId" }] },
        ],
      },
    );
  }
}

export default new CommentSevice(new PostRepository(), new CommentRepository());

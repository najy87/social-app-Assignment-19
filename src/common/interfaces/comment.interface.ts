import { IPost } from "./post.interface";
import { Types } from "mongoose";

export interface IComment {
  userId: Types.ObjectId;
  postId: Types.ObjectId | IPost[];
  parentId?: Types.ObjectId | undefined;
  content?: string;
  attatchment?: string;
  mentions?: Types.ObjectId[];
  reactionsCount: number;
}

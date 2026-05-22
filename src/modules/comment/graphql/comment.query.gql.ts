import { Types } from "mongoose";
import commentService from "../comment.service";
import { commentGqlType } from "./comment.type.gql";

export const commentGqlQuery = {
  comment: {
    type: commentGqlType,
    resolve: async () => {
      return await commentService.getComment(
        new Types.ObjectId("6a0c983697014f4ae8b7ec46"),
      );
    },
  },
};

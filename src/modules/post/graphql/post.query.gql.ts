import { Types } from "mongoose";
import { postGqlType } from "./post.type.gql";
import postService from "../post.service";

export const postGqlQuery = {
  post: {
    type: postGqlType,
    resolve: async () => {
      return await postService.getPost(
        new Types.ObjectId("69e7774b64b739d4474dac38"),
      );
    },
  },
};

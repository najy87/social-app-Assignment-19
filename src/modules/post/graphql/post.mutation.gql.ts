import { createPostSchema } from "./../post.dto";
import {
  GraphQLBoolean,
  GraphQLID,
  GraphQLList,
  GraphQLNonNull,
  GraphQLString,
} from "graphql";
import postService from "../post.service";
import { postGqlType } from "./post.type.gql";
import { Types } from "mongoose";
import { isAuthGql, isValidGql } from "../../../middleware";

export const postMutationGql = {
  addPost: {
    type: postGqlType,
    args: {
      content: { type: GraphQLString },
      title: { type: GraphQLString },
      attatchments: { type: new GraphQLList(GraphQLString) },
      userId: { type: GraphQLString },
    },
    resolve: async (
      _: any,
      args: { title: string; attatchments: string[] },
      context: any,
    ) => {
      const payload = isAuthGql(context);
      const userId = new Types.ObjectId(payload.sub);
      await isValidGql(createPostSchema, args);
      return await postService.create(args, userId);
    },
  },

  updatePost: {
    type: postGqlType,
    args: {
      content: { type: GraphQLString },
      title: { type: GraphQLString },
      attatchments: { type: new GraphQLList(GraphQLString) },
      postId: { type: new GraphQLNonNull(GraphQLID) },
    },
    resolve: async (
      _: any,
      args: {
        title: string;
        attatchments: string[];
        content: string;
        userId: string;
        postId: string;
      },
      context: any,
    ) => {
      const payload = isAuthGql(context);
      const userId = new Types.ObjectId(payload.sub);
      return await postService.updatePost(args, userId);
    },
  },
  deletePost: {
    type: GraphQLBoolean,
    args: {
      postId: { type: new GraphQLNonNull(GraphQLString) },
    },
    resolve: async (_: any, args: { postId: Types.ObjectId }, context: any) => {
      const payload = isAuthGql(context);
      const userId = new Types.ObjectId(payload.sub);
      const { deletedCount } = await postService.deletePost(
        new Types.ObjectId(args.postId),
        userId,
      );
      return !!deletedCount;
    },
  },
};

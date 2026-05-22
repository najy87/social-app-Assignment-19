import {
  GraphQLInt,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from "graphql";
import { userGqlType } from "../../user/graphql/user.type.gql";
import { postGqlType } from "../../post/graphql/post.type.gql";
import { commentGqlQuery } from "./comment.query.gql";

export const commentGqlType = new GraphQLObjectType({
  name: "CommentType",
  fields: {
    user: {
      type: userGqlType,
      resolve: (parent: any) => {
        return parent.userId;
      },
    },
    post: {
      type: postGqlType,
      resolve: (parent: any) => {
        return parent.postId;
      },
    },
    content: { type: GraphQLString },
    attatchment: { type: GraphQLString },
    mentions: { type: new GraphQLList(userGqlType) },
    reactionsCount: { type: GraphQLInt },
  },
});

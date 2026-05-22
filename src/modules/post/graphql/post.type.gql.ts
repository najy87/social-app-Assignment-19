import {
  GraphQLInt,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from "graphql";
import { userGqlType } from "../../user/graphql/user.type.gql";

export const postGqlType = new GraphQLObjectType({
  name: "PostType",
  fields: {
    content: { type: GraphQLString },
    attatchments: { type: new GraphQLList(GraphQLString) },
    reactionsCount: { type: GraphQLInt },
    commentsCount: { type: GraphQLInt },
    sharescount: { type: GraphQLInt },
    user: {
      type: userGqlType,
      resolve: (parent: any) => {
        return parent.userId;
      },
    },
  },
});

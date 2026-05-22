"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postGqlType = void 0;
const graphql_1 = require("graphql");
const user_type_gql_1 = require("../../user/graphql/user.type.gql");
exports.postGqlType = new graphql_1.GraphQLObjectType({
    name: "PostType",
    fields: {
        content: { type: graphql_1.GraphQLString },
        attatchments: { type: new graphql_1.GraphQLList(graphql_1.GraphQLString) },
        reactionsCount: { type: graphql_1.GraphQLInt },
        commentsCount: { type: graphql_1.GraphQLInt },
        sharescount: { type: graphql_1.GraphQLInt },
        user: {
            type: user_type_gql_1.userGqlType,
            resolve: (parent) => {
                return parent.userId;
            },
        },
    },
});

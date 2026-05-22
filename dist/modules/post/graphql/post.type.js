"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostType = void 0;
const graphql_1 = require("graphql");
exports.PostType = new graphql_1.GraphQLObjectType({
    name: "PostQuery",
    fields: {
        id: { type: graphql_1.GraphQLID },
        title: { type: graphql_1.GraphQLString },
        price: { type: graphql_1.GraphQLFloat },
        discrption: { type: graphql_1.GraphQLString },
        category: { type: graphql_1.GraphQLString },
        userId: { type: graphql_1.GraphQLID },
    },
});

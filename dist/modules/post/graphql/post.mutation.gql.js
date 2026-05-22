"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.postMutationGql = void 0;
const post_dto_1 = require("./../post.dto");
const graphql_1 = require("graphql");
const post_service_1 = __importDefault(require("../post.service"));
const post_type_gql_1 = require("./post.type.gql");
const mongoose_1 = require("mongoose");
const middleware_1 = require("../../../middleware");
exports.postMutationGql = {
    addPost: {
        type: post_type_gql_1.postGqlType,
        args: {
            content: { type: graphql_1.GraphQLString },
            title: { type: graphql_1.GraphQLString },
            attatchments: { type: new graphql_1.GraphQLList(graphql_1.GraphQLString) },
            userId: { type: graphql_1.GraphQLString },
        },
        resolve: async (_, args, context) => {
            const payload = (0, middleware_1.isAuthGql)(context);
            const userId = new mongoose_1.Types.ObjectId(payload.sub);
            await (0, middleware_1.isValidGql)(post_dto_1.createPostSchema, args);
            return await post_service_1.default.create(args, userId);
        },
    },
    updatePost: {
        type: post_type_gql_1.postGqlType,
        args: {
            content: { type: graphql_1.GraphQLString },
            title: { type: graphql_1.GraphQLString },
            attatchments: { type: new graphql_1.GraphQLList(graphql_1.GraphQLString) },
            postId: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLID) },
        },
        resolve: async (_, args, context) => {
            const payload = (0, middleware_1.isAuthGql)(context);
            const userId = new mongoose_1.Types.ObjectId(payload.sub);
            return await post_service_1.default.updatePost(args, userId);
        },
    },
    deletePost: {
        type: graphql_1.GraphQLBoolean,
        args: {
            postId: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
        },
        resolve: async (_, args, context) => {
            const payload = (0, middleware_1.isAuthGql)(context);
            const userId = new mongoose_1.Types.ObjectId(payload.sub);
            const { deletedCount } = await post_service_1.default.deletePost(new mongoose_1.Types.ObjectId(args.postId), userId);
            return !!deletedCount;
        },
    },
};

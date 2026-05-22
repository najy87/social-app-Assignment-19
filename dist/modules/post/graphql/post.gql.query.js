"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.postGqlQuery = void 0;
const mongoose_1 = require("mongoose");
const post_gql_type_1 = require("./post.gql.type");
const post_service_1 = __importDefault(require("../post.service"));
exports.postGqlQuery = {
    post: {
        type: post_gql_type_1.postGqlType,
        resolve: async () => {
            return await post_service_1.default.getPost(new mongoose_1.Types.ObjectId("69e7774b64b739d4474dac38"));
        },
    },
};

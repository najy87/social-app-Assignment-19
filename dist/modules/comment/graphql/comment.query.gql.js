"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentGqlQuery = void 0;
const mongoose_1 = require("mongoose");
const comment_service_1 = __importDefault(require("../comment.service"));
const comment_type_gql_1 = require("./comment.type.gql");
exports.commentGqlQuery = {
    comment: {
        type: comment_type_gql_1.commentGqlType,
        resolve: async () => {
            return await comment_service_1.default.getComment(new mongoose_1.Types.ObjectId("6a0c983697014f4ae8b7ec46"));
        },
    },
};

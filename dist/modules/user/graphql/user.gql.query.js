"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userGqlQuery = void 0;
const mongoose_1 = require("mongoose");
const user_service_1 = __importDefault(require("../user.service"));
const user_type_gql_1 = require("./user.type.gql");
exports.userGqlQuery = {
    user: {
        type: user_type_gql_1.UserGqlType,
        resolve: async () => {
            return await user_service_1.default.profile(new mongoose_1.Types.ObjectId("69e4f13ff1ad6cb0b554be40"));
        },
    },
};

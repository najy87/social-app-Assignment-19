"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAuthGql = void 0;
const common_1 = require("../common");
const jsonwebtoken_1 = require("jsonwebtoken");
const config_1 = require("../config");
const isAuthGql = (context) => {
    const authorization = context.headers.authorization;
    const token = authorization?.split(" ")[1];
    if (!token)
        throw new common_1.BadRequestException("token is required");
    return (0, jsonwebtoken_1.verify)(token, config_1.ACCESS_TOKEN_SECRET);
};
exports.isAuthGql = isAuthGql;

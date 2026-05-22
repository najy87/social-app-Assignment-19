"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserFriend = void 0;
const mongoose_1 = require("mongoose");
const common_1 = require("../../../common");
const schema = new mongoose_1.Schema({
    user: { type: mongoose_1.Types.ObjectId, required: true, ref: "User" },
    friend: { type: mongoose_1.Types.ObjectId, required: true, ref: "User" },
    relationship: { type: String, enum: common_1.SYS_USER_RELATION },
    closeFriend: { type: Boolean, default: false },
}, {
    timestamps: true,
});
exports.UserFriend = (0, mongoose_1.model)("UserFriend", schema);

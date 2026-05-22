import { model, Schema, Types } from "mongoose";
import { IuserFriend, SYS_USER_RELATION } from "../../../common";

const schema = new Schema<IuserFriend>(
  {
    user: { type: Types.ObjectId, required: true, ref: "User" },
    friend: { type: Types.ObjectId, required: true, ref: "User" },
    relationship: { type: String, enum: SYS_USER_RELATION },
    closeFriend: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  },
);

export const UserFriend = model("UserFriend", schema);

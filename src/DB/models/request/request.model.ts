import { model, Schema, Types } from "mongoose";
import { IRequest } from "../../../common";
const schema = new Schema<IRequest>(
  {
    sender: { type: Types.ObjectId, ref: "User", required: true },
    receiver: { type: Types.ObjectId, ref: "User", required: true },
  },
  {
    timestamps: { createdAt: true },
  },
);

export const RequestModel = model("Request", schema);

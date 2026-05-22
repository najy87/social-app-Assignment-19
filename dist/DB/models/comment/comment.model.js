"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Comment = void 0;
const mongoose_1 = require("mongoose");
const schema = new mongoose_1.Schema({
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    postId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Post", required: true },
    parentId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Comment" },
    mentions: [{ type: mongoose_1.Schema.Types.ObjectId, ref: "User" }],
    content: String,
    attatchment: String,
    reactionsCount: { type: Number, default: 0 },
}, { timestamps: true });
schema.pre("deleteOne", async function () {
    // find all replies
    let filter = this.getFilter(); // condition
    const replies = await this.model.find({ parentId: filter._id });
    // if reply >> loop deleteOne
    if (replies.length > 0) {
        for (const reply of replies) {
            await this.model.deleteOne({ _id: reply._id }); // query method
        }
    }
});
exports.Comment = (0, mongoose_1.model)("Comment", schema);

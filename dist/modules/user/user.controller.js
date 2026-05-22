"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const common_1 = require("../../common");
const user_service_1 = __importDefault(require("./user.service"));
const mongoose_1 = require("mongoose");
const router = (0, express_1.Router)();
router.post("/profile-picture", (0, common_1.multerUploadFile)().single("profile-picture"), async (req, res, next) => {
    const data = await user_service_1.default.uploadProfilePicture(req.file, new mongoose_1.Types.ObjectId("69e4f13ff1ad6cb0b554be40"));
    return res.status(200).json({ massege: "success", data });
});
exports.default = router;

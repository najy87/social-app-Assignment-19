"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const request_service_1 = __importDefault(require("./request.service"));
const mongoose_1 = require("mongoose");
const router = (0, express_1.Router)();
router.post("/:recevierId", async (req, res, next) => {
    await request_service_1.default.sendRequest(new mongoose_1.Types.ObjectId("69e4f13ff1ad6cb0b554be40"), new mongoose_1.Types.ObjectId(req.params.recevierId));
    return res.sendStatus(204);
});
router.post("/accept/:id", async (req, res, next) => {
    await request_service_1.default.acceptRequest(new mongoose_1.Types.ObjectId("69f0f20b3c96bc4add5c5166"), // recevier
    new mongoose_1.Types.ObjectId(req.params.id));
    return res.sendStatus(204);
});
router.delete("/decline/:id", async (req, res, next) => {
    await request_service_1.default.declineRequest(new mongoose_1.Types.ObjectId("69f0f20b3c96bc4add5c5166"), // recevier
    new mongoose_1.Types.ObjectId(req.params.id));
    return res.sendStatus(204);
});
router.delete("/remove/:friendId", async (req, res, next) => {
    await request_service_1.default.removeFriend(new mongoose_1.Types.ObjectId("69e4f13ff1ad6cb0b554be40"), new mongoose_1.Types.ObjectId(req.params.friendId));
    return res.sendStatus(204);
});
exports.default = router;

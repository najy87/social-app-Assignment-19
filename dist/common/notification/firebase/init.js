"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fireBasePushNotificationProvider = void 0;
const firebase_service_1 = require("./firebase.service");
const node_fs_1 = __importDefault(require("node:fs"));
const node_path_1 = __importDefault(require("node:path"));
const config = JSON.parse(node_fs_1.default.readFileSync(node_path_1.default.resolve("./src/config/social-app-98de0-firebase-adminsdk-fbsvc-d10d149a73.json")));
exports.fireBasePushNotificationProvider = new firebase_service_1.FirebasePushNotificationProvider(config);

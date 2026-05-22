"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.s3CloudProvider = void 0;
const s3_service_1 = require("./s3.service");
exports.s3CloudProvider = new s3_service_1.S3CloudProvider({
    region: "j",
    credentials: { accessKeyId: "", secretAccessKey: "" },
});

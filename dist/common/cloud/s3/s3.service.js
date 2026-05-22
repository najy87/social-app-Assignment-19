"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.S3CloudProvider = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const lib_storage_1 = require("@aws-sdk/lib-storage");
class S3CloudProvider {
    client;
    constructor(config) {
        this.client = new client_s3_1.S3Client({
            region: config.region,
            credentials: config.credentials,
        });
    }
    async uploadFile(file, path) {
        const upload = new lib_storage_1.Upload({
            client: this.client,
            params: {
                Bucket: "",
                Key: `social-app /${path}/${Date.now()}_${file.originalname}`, //folder
                ACL: "public-read",
                ContentType: file.mimetype,
            },
        });
        upload.on("httpUploadProgress", (progress) => {
            console.log(progress);
        });
        const { Key } = await upload.done();
        return Key;
        // let command = new PutObjectCommand({
        //   Bucket: "",
        //   Key: `social-app /${path}/${Date.now()}_${file.originalname}`, //folder
        //   ACL: "public-read",
        //   ContentType: file.mimetype,
        // });
        // await this.client.send(command);
        // const url = await getSignedUrl(this.client, command, { expiresIn: 5 * 60 });
        // return { url, key: command.input.Key as string };
    }
    async deleteFile(key) {
        let command = new client_s3_1.DeleteObjectCommand({
            Key: key,
            Bucket: "",
        });
        const { DeleteMarker } = await this.client.send(command);
        return DeleteMarker;
    }
    async getFile(key) {
        let command = new client_s3_1.GetObjectCommand({
            Key: key,
            Bucket: "",
        });
        const { Body } = await this.client.send(command);
        return Body;
    }
}
exports.S3CloudProvider = S3CloudProvider;

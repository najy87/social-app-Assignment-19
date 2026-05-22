import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { ICloudProvider } from "../cloud.interface";
import { Upload } from "@aws-sdk/lib-storage";

interface S3Config {
  region: string;
  credentials: { accessKeyId: string; secretAccessKey: string };
}
export class S3CloudProvider implements ICloudProvider {
  private client: S3Client;
  constructor(config: S3Config) {
    this.client = new S3Client({
      region: config.region,
      credentials: config.credentials,
    });
  }
  async uploadFile(file: Express.Multer.File, path: string): Promise<string> {
    const upload = new Upload({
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
    return Key as string;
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

  async deleteFile(key: string): Promise<boolean | undefined> {
    let command = new DeleteObjectCommand({
      Key: key,
      Bucket: "",
    });
    const { DeleteMarker } = await this.client.send(command);
    return DeleteMarker;
  }

  async getFile(key: string): Promise<NodeJS.ReadableStream | undefined> {
    let command = new GetObjectCommand({
      Key: key,
      Bucket: "",
    });
    const { Body } = await this.client.send(command);
    return Body as NodeJS.ReadableStream;
  }
}

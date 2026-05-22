import { S3CloudProvider } from "./s3.service";

export const s3CloudProvider = new S3CloudProvider({
  region: "j",
  credentials: { accessKeyId: "", secretAccessKey: "" },
});

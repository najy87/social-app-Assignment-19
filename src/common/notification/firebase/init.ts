import { FirebasePushNotificationProvider } from "./firebase.service";
import fs from "node:fs";
import path from "node:path";
const config = JSON.parse(
  fs.readFileSync(
    path.resolve(
      "./src/config/social-app-98de0-firebase-adminsdk-fbsvc-d10d149a73.json",
    ),
  ) as unknown as string,
);
export const fireBasePushNotificationProvider =
  new FirebasePushNotificationProvider(config);

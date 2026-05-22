import { SEND_EMAIL_PASS, SEND_EMAIL_USER } from "../../../config";
import { NodeMailerProvider } from "./nodemailer.service";

export const nodemailerProvider = new NodeMailerProvider({
  service: "gmail",
  host: "smtp.gmail.com",
  port: 587,
  auth: {
    user: SEND_EMAIL_USER,
    pass: SEND_EMAIL_PASS,
  },
});

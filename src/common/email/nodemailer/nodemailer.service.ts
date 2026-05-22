import nodemailer, { Transporter } from "nodemailer";
import { IMailProvider } from "../mail.interface";
import { SEND_EMAIL_PASS, SEND_EMAIL_USER } from "../../../config";

interface NodeMailerConfing {
  service: string;
  host: string;
  port: number;
  auth: {
    user: string;
    pass: string;
  };
}

export class NodeMailerProvider implements IMailProvider {
  private readonly transporter: Transporter;

  constructor(confing: NodeMailerConfing) {
    this.transporter = nodemailer.createTransport({
      service: confing.service,
      host: confing.host,
      port: confing.port,
      auth: {
        user: confing.auth.user,
        pass: confing.auth.pass,
      },
    });
  }

  async send(to: string, subject: string, html: string) {
    this.transporter.sendMail({ to, subject, html });
  }
}

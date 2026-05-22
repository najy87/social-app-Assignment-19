"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NodeMailerProvider = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
class NodeMailerProvider {
    transporter;
    constructor(confing) {
        this.transporter = nodemailer_1.default.createTransport({
            service: confing.service,
            host: confing.host,
            port: confing.port,
            auth: {
                user: confing.auth.user,
                pass: confing.auth.pass,
            },
        });
    }
    async send(to, subject, html) {
        this.transporter.sendMail({ to, subject, html });
    }
}
exports.NodeMailerProvider = NodeMailerProvider;

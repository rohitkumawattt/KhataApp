import "dotenv/config";
import nodemailer from "nodemailer";

const smtpPort = Number(process.env.SMTP_PORT);

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: smtpPort,
    secure: smtpPort === 465, // true for 465 (SSL), false for 587 (STARTTLS)
    family: 4, // Force IPv4 to avoid IPv6 routing timeouts on cloud containers
    connectionTimeout: 10000, // 10s instead of default 2m
    greetingTimeout: 10000,
    socketTimeout: 15000,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
    },
});

export default transporter;

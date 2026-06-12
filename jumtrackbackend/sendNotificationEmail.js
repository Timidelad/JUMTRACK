import sendEmail from "./utils/sendEmail.js";
import dotenv from 'dotenv';
dotenv.config();

export default async function sendNotificationEmail(userEmail, subject, htmlContent) {
    await sendEmail(userEmail, subject, htmlContent)
}
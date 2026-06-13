import dotenv from 'dotenv';
dotenv.config();

import Brevo from 'sib-api-v3-sdk'
import nodemailer from 'nodemailer';

const defaultClient = Brevo.ApiClient.instance;
const apiKey = defaultClient.authentications['api-key'];
apiKey.apiKey = process.env.BREVO_API_KEY || '';

const apiInstance = new Brevo.TransactionalEmailsApi();

const emailPort = Number(process.env.EMAIL_PORT || 587);
const hasSmtpConfig = Boolean(
    process.env.EMAIL_HOST &&
    process.env.EMAIL_USER &&
    process.env.EMAIL_PASS
);

const smtpTransporter = hasSmtpConfig
    ? nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: emailPort,
        secure: emailPort === 465,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000,
    })
    : null;

function getSenderEmail() {
    return process.env.EMAIL_FROM || process.env.EMAIL_USER || 'no-reply@jumtrack.com';
}

async function sendWithBrevo(to, subject, htmlContent) {
    if (!process.env.BREVO_API_KEY) {
        throw new Error('BREVO_API_KEY is missing');
    }

    const email = {
        sender: { name: 'Jumtrack', email: getSenderEmail() },
        to: [{ email: to }],
        subject,
        htmlContent,
    };

    const response = await apiInstance.sendTransacEmail(email);
    console.log('Brevo email sent:', response.messageId);
}

async function sendWithSmtp(to, subject, htmlContent) {
    if (!smtpTransporter) {
        throw new Error('SMTP email configuration is missing');
    }

    await smtpTransporter.sendMail({
        from: getSenderEmail(),
        to,
        subject,
        html: htmlContent,
    });
    console.log('SMTP email sent');
}

async function sendEmail(to, subject, htmlContent) {
    if (process.env.BREVO_API_KEY) {
        try {
            await sendWithBrevo(to, subject, htmlContent);
            return;
        } catch (error) {
            console.error('Brevo email error:', error.message);
            if (!hasSmtpConfig) {
                throw new Error('Failed to send email with Brevo and SMTP is not configured');
            }
        }
    }

    try {
        await sendWithSmtp(to, subject, htmlContent);
    } catch (error) {
        console.error('SMTP email error:', error.message);
        throw new Error('Failed to send email');
    }
}

export default sendEmail;
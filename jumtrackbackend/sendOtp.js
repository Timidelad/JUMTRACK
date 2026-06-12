import sendEmail from "./utils/sendEmail.js";
import dotenv from 'dotenv';
dotenv.config();

export default async function sendOtpMail(email, otp, name) {
    await sendEmail(
        email,
        'Your Jumtrack Verification Code',
        `
        <html>
            <head>
                <meta charset="utf-8" />
                <title>Verify Your Email</title>
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            </head>
            <body style="margin:0; padding:0; font-family: Arial, Helvetica, sans-serif; background:#f4f4f4;">
                <div
                style="max-width:600px; margin:20px auto; background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.1);"
                >
                <div style="background:#F05A28; padding:40px 20px; text-align:center;">
                    <h1 style="color:#ffffff; margin:0; font-size:30px;">Verify Your Email</h1>
                </div>

                <div style="padding:40px 32px; text-align:center;">
                    <p style="font-size:18px; color:#333;">Hello ${name}!</p>
                    <p style="font-size:16px; color:#555; line-height:1.7; margin:24px 0;">
                    Thank you for signing up with Jumtrack. To complete your registration, please use the
                    verification code below.
                    </p>

                    <div
                    style="background:#f0f8f0; padding:32px; border-radius:8px; margin:40px auto; max-width:300px; border:2px solid #F05A28;"
                    >
                    <p style="margin:0; font-size:32px; font-weight:bold; color:#F05A28; letter-spacing:8px;">
                        ${otp}
                    </p>
                    </div>

                    <p style="font-size:15px; color:#666; line-height:1.6;">
                    This code expires in
                    <strong>10 minutes</strong>. If you didn't request this, please ignore this email.
                    </p>
                </div>

                <div style="background:#f0f0f0; padding:24px; text-align:center; font-size:12px; color:#999;">
                    ©${new Date().getFullYear()}
                    Jumtrack • You're receiving this because you signed up.
                </div>
                </div>
            </body>
            </html>
        `
    )
}
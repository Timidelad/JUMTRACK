import Notification from "../models/notification.js";
import sendNotificationEmail from "../sendNotificationEmail.js";

export async function createNotification({ discountedPrice, tracking }) {
    const oldPrice = tracking.productId.currentPrice;
    const userEmail = tracking.userId.email;
    const subject = discountedPrice > oldPrice ? 'Price Increase Alert' : 'Price Drop Alert';
    const productUrl = tracking.productURL;
    const fullname = tracking.userId.fullname;
    const productName = tracking.productId.productName;

    const channel = tracking.notificationChannel;
    let result = { success: true };

    const htmlContentForReducedPrice = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Price Drop Alert</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
    <table role="presentation" style="width: 100%; border-collapse: collapse;">
        <tr>
            <td align="center" style="padding: 20px 0;">
                <table role="presentation" style="width: 600px; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">

                    <!-- Header -->
                    <tr>
                        <td style="padding: 40px 30px 20px; text-align: center; background: #F97316; border-radius: 8px 8px 0 0;">
                            <h1 style="margin: 0; color: #ffffff; font-size: 28px;">🎉 Price Drop Alert!</h1>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td style="padding: 30px 40px;">
                            <p style="margin: 0 0 20px; font-size: 16px; color: #333333; line-height: 1.5;">
                                Hi <strong>${fullname}</strong>,
                            </p>

                            <p style="margin: 0 0 25px; font-size: 16px; color: #333333; line-height: 1.5;">
                                Good news! The price of a product you're tracking has dropped.
                            </p>

                            <!-- Product Details Box -->
                            <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f8f9fa; border-radius: 8px; margin-bottom: 25px;">
                                <tr>
                                    <td style="padding: 25px;">
                                        <p style="margin: 0 0 15px; font-size: 18px; color: #333333; font-weight: bold;">
                                            🛒 ${productName}
                                        </p>

                                        <table role="presentation" style="width: 100%; border-collapse: collapse;">
                                            <tr>
                                                <td style="padding: 8px 0; font-size: 16px; color: #666666;">
                                                    💰 Old Price:
                                                </td>
                                                <td style="padding: 8px 0; font-size: 16px; color: #999999; text-decoration: line-through; text-align: right;">
                                                    ₦${oldPrice.toLocaleString()}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 8px 0; font-size: 18px; color: #333333; font-weight: bold;">
                                                    🔥 New Price:
                                                </td>
                                                <td style="padding: 8px 0; font-size: 20px; color: #28a745; font-weight: bold; text-align: right;">
                                                    ₦${discountedPrice.toLocaleString()}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan="2" style="padding: 12px 0 0; border-top: 1px solid #dee2e6;">
                                                    <p style="margin: 0; font-size: 16px; color: #28a745; font-weight: bold; text-align: center;">
                                                        📉 You Save: ₦${(oldPrice - discountedPrice).toLocaleString()}
                                                    </p>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>

                            <p style="margin: 0 0 25px; font-size: 15px; color: #666666; line-height: 1.5;">
                                Now is a great time to buy before the price changes again.
                            </p>

                            <!-- CTA Button -->
                            <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
                                <tr>
                                    <td align="center">
                                        <a href="${productUrl}" style="display: inline-block; padding: 14px 35px; background: #F97316; color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: bold; box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);">
                                            👉 View Product on Jumia
                                        </a>
                                    </td>
                                </tr>
                            </table>

                            <p style="margin: 25px 0 0; font-size: 13px; color: #999999; line-height: 1.5; border-top: 1px solid #eeeeee; padding-top: 20px;">
                                You're receiving this email because you asked us to track this product for you.
                            </p>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="padding: 20px 40px; background-color: #f8f9fa; border-radius: 0 0 8px 8px; text-align: center;">
                            <p style="margin: 0; font-size: 14px; color: #666666;">
                                Happy shopping! 🛍️<br>
                                <strong>— JUMTRACK</strong>
                            </p>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>
</body>
</html>`;

    const htmlContentForIncreasedPrice = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Price Increase Alert</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
    <table role="presentation" style="width: 100%; border-collapse: collapse;">
        <tr>
            <td align="center" style="padding: 20px 0;">
                <table role="presentation" style="width: 600px; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">

                    <!-- Header -->
                    <tr>
                        <td style="padding: 40px 30px 20px; text-align: center; background: #F97316; border-radius: 8px 8px 0 0;">
                            <h1 style="margin: 0; color: #ffffff; font-size: 28px;">⚠️ Price Increase Alert</h1>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td style="padding: 30px 40px;">
                            <p style="margin: 0 0 20px; font-size: 16px; color: #333333; line-height: 1.5;">
                                Hi <strong>${fullname}</strong>,
                            </p>

                            <p style="margin: 0 0 25px; font-size: 16px; color: #333333; line-height: 1.5;">
                                Heads up! The price of a product you're tracking has increased.
                            </p>

                            <!-- Product Details Box -->
                            <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #fef3c7; border-radius: 8px; margin-bottom: 25px; border: 2px solid #fbbf24;">
                                <tr>
                                    <td style="padding: 25px;">
                                        <p style="margin: 0 0 15px; font-size: 18px; color: #333333; font-weight: bold;">
                                            🛒 ${productName}
                                        </p>

                                        <table role="presentation" style="width: 100%; border-collapse: collapse;">
                                            <tr>
                                                <td style="padding: 8px 0; font-size: 16px; color: #666666;">
                                                    💰 Old Price:
                                                </td>
                                                <td style="padding: 8px 0; font-size: 16px; color: #28a745; text-align: right; font-weight: 600;">
                                                    ₦${oldPrice.toLocaleString()}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 8px 0; font-size: 18px; color: #333333; font-weight: bold;">
                                                    📈 New Price:
                                                </td>
                                                <td style="padding: 8px 0; font-size: 20px; color: #dc2626; font-weight: bold; text-align: right;">
                                                    ₦${discountedPrice.toLocaleString()}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan="2" style="padding: 12px 0 0; border-top: 1px solid #fbbf24;">
                                                    <p style="margin: 0; font-size: 16px; color: #dc2626; font-weight: bold; text-align: center;">
                                                        🔺 Increase: ₦${Math.abs(oldPrice - discountedPrice).toLocaleString()}
                                                    </p>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>

                            <p style="margin: 0 0 25px; font-size: 15px; color: #666666; line-height: 1.5;">
                                You may want to wait or keep tracking in case the price drops again.
                            </p>

                            <!-- CTA Button -->
                            <table role="presentation" style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
                                <tr>
                                    <td align="center">
                                        <a href="${productUrl}" style="display: inline-block; padding: 14px 35px; background: #F97316; color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: bold; box-shadow: 0 2px 8px rgba(239, 68, 68, 0.3);">
                                            👉 View Product on Jumia
                                        </a>
                                    </td>
                                </tr>
                            </table>

                            <p style="margin: 25px 0 0; font-size: 13px; color: #999999; line-height: 1.5; border-top: 1px solid #eeeeee; padding-top: 20px;">
                                You're receiving this email because you're tracking this product.
                            </p>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="padding: 20px 40px; background-color: #f8f9fa; border-radius: 0 0 8px 8px; text-align: center;">
                            <p style="margin: 0; font-size: 14px; color: #666666;">
                                Keep tracking! 📊<br>
                                <strong>— JUMTRACK</strong>
                            </p>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>
</body>
</html>`;

    try {
        if (channel === "EMAIL") {
            // SEND EMAIL
            if (discountedPrice < oldPrice) {
                await sendNotificationEmail(userEmail, subject, htmlContentForReducedPrice);
            } else {
                await sendNotificationEmail(userEmail, subject, htmlContentForIncreasedPrice);
            }
        } else if (channel === "WHATSAPP") {
            // send whatsapp message
        } else if (channel !== "IN_APP") {
            throw new Error("Unsupported notification channel");
        }
    } catch (error) {
        result = { success: false };
    }

    if (discountedPrice > oldPrice) {
        // there is a price increase
        await Notification.create({
            userId: tracking.userId,
            productId: tracking.productId._id,
            trackingId: tracking._id,
            type: "PRICE_INCREASE",
            oldPrice: oldPrice,
            newPrice: discountedPrice,
            status: result.success ? "SENT" : "FAILED",
            errorMessage: result.success ? null : "Failed to send notification"
        })
    }

    if (discountedPrice < oldPrice) {
        // there is a price decrease
        await Notification.create({
            userId: tracking.userId,
            productId: tracking.productId._id,
            trackingId: tracking._id,
            type: "PRICE_DECREASE",
            oldPrice: oldPrice,
            newPrice: discountedPrice,
            status: result.success ? "SENT" : "FAILED",
            errorMessage: result.success ? null : "Failed to send notification"
        })
    }
}



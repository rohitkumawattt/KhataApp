// utils/sendMail.js
const buildOtpEmailContent = ({ name, otp, purpose }) => {
    const isReset = purpose === "password-reset";

    const subject = isReset
        ? "Reset your Khata password"
        : "Verify your Khata account";

    const heading = isReset
        ? "Reset your password"
        : "Verify your email";

    const description = isReset
        ? "Use the OTP below to verify your request and reset your Khata account password."
        : "Use the OTP below to verify your email address and activate your Khata account.";

    const html = `
        <!DOCTYPE html>
        <html>
        <body style="margin:0;padding:0;background:#f5f7f5;font-family:Arial,sans-serif;">
            <div style="max-width:600px;margin:40px auto;background:white;padding:35px;border-radius:16px;">
                <h2 style="color:#1B5E20;margin-bottom:20px;">Khata</h2>
                <h3>${heading}</h3>
                <p>Hi ${name || "User"},</p>
                <p>${description}</p>
                <div style="margin:30px 0;padding:20px;background:#f1f8f1;border-radius:12px;text-align:center;">
                    <p style="margin:0 0 10px 0;color:#666;">Your OTP</p>
                    <strong style="font-size:32px;letter-spacing:8px;color:#2E7D32;">${otp}</strong>
                </div>
                <p>This OTP will expire in <strong>10 minutes</strong>.</p>
                <p style="color:#777;font-size:13px;">If you did not request this, you can safely ignore this email.</p>
                <hr style="border:none;border-top:1px solid #eee;margin:30px 0;" />
                <p style="color:#999;font-size:12px;">This is an automated email from Khata. Please do not reply.</p>
            </div>
        </body>
        </html>
    `;

    return { subject, html };
};

const fetchWithTimeout = async (url, options, timeoutMs = 12000) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        return await fetch(url, { ...options, signal: controller.signal });
    } finally {
        clearTimeout(timer);
    }
};

export const sendOtpEmail = async ({ email, name, otp, purpose }) => {
    const apiKey = process.env.BREVO_API_KEY?.trim();
    const senderEmail = process.env.SMTP_SENDER?.trim();
    const senderName = process.env.SENDER_NAME?.trim() || "Khata App";

    if (!apiKey) {
        throw new Error("BREVO_API_KEY is missing in environment variables.");
    }
    if (!senderEmail) {
        throw new Error("SMTP_SENDER is missing in environment variables.");
    }

    const { subject, html } = buildOtpEmailContent({ name, otp, purpose });

    const res = await fetchWithTimeout("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
            "accept": "application/json",
            "api-key": apiKey,
            "content-type": "application/json",
        },
        body: JSON.stringify({
            sender: { name: senderName, email: senderEmail },
            to: [{ email }],
            subject,
            htmlContent: html,
        }),
    });

    if (!res.ok) {
        const rawText = await res.text();
        let parsedMessage = rawText;
        try {
            const errJson = JSON.parse(rawText);
            parsedMessage = errJson?.message || rawText;
        } catch {
            // keep rawText
        }
        throw new Error(`Brevo API error (${res.status}): ${parsedMessage}`);
    }

    return await res.json();
};

const escapeHtml = (value = "") =>
    String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

/**
 * Forward public/app contact form submissions to the support inbox via Brevo.
 * Returns { sent: boolean, reason?: string } without throwing so DB persistence succeeds.
 */
export const sendContactNotificationEmail = async ({ name, email, subject, message }) => {
    const apiKey = process.env.BREVO_API_KEY?.trim();
    const senderEmail = process.env.SMTP_SENDER?.trim();
    const senderName = process.env.SENDER_NAME?.trim() || "Khata App";
    const supportEmail = process.env.SUPPORT_EMAIL?.trim() || "rohitmaroth3@gmail.com";

    if (!apiKey || !senderEmail) {
        return { sent: false, reason: "Email provider env vars not configured" };
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const htmlContent = `
        <!DOCTYPE html>
        <html>
        <body style="margin:0;padding:0;background:#f8fafc;font-family:Arial,sans-serif;">
            <div style="max-width:600px;margin:32px auto;background:#ffffff;padding:28px;border-radius:12px;border:1px solid #e2e8f0;">
                <h2 style="color:#0EA5E9;margin:0 0 16px 0;">New Khata Support Message</h2>
                <p style="margin:6px 0;color:#0f172a;"><strong>From:</strong> ${safeName} (${safeEmail})</p>
                <p style="margin:6px 0 16px 0;color:#0f172a;"><strong>Subject:</strong> ${safeSubject}</p>
                <div style="padding:16px;background:#f1f5f9;border-radius:8px;color:#334155;line-height:1.6;">
                    ${safeMessage}
                </div>
            </div>
        </body>
        </html>
    `;

    try {
        const res = await fetchWithTimeout("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
                accept: "application/json",
                "api-key": apiKey,
                "content-type": "application/json",
            },
            body: JSON.stringify({
                sender: { name: senderName, email: senderEmail },
                to: [{ email: supportEmail }],
                replyTo: { email, name },
                subject: `[Khata Contact] ${subject}`,
                htmlContent,
            }),
        });

        if (!res.ok) {
            return { sent: false, reason: `Brevo API error (${res.status})` };
        }
        return { sent: true };
    } catch (err) {
        return { sent: false, reason: err.message };
    }
};
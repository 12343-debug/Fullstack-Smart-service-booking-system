const nodemailer = require("nodemailer");

let transporter = null;

const hasGmailConfig = () =>
  Boolean(process.env.EMAIL_USER?.trim() && process.env.EMAIL_PASS?.trim());

const hasResendConfig = () => Boolean(process.env.RESEND_API_KEY?.trim());

const hasEmailConfig = () => hasGmailConfig() || hasResendConfig();

const getTransporter = () => {
  if (transporter) return transporter;
  if (!hasGmailConfig()) return null;

  transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || "gmail",
    auth: {
      user: process.env.EMAIL_USER.trim(),
      pass: process.env.EMAIL_PASS.trim().replace(/\s+/g, ""),
    },
  });

  return transporter;
};

const sendViaResend = async ({ to, subject, text, html }) => {
  const fromName = process.env.EMAIL_FROM_NAME || "Smart Service Booking";
  const fromAddress =
    process.env.EMAIL_FROM || "onboarding@resend.dev";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY.trim()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `${fromName} <${fromAddress}>`,
      to: [to],
      subject,
      text,
      html,
    }),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload?.message || `Resend failed with status ${response.status}`);
  }

  return payload;
};

const sendViaGmail = async ({ to, subject, text, html }) => {
  const mailer = getTransporter();
  if (!mailer) {
    throw new Error("Gmail transporter unavailable");
  }

  const fromName = process.env.EMAIL_FROM_NAME || "Smart Service Booking";
  const fromAddress = process.env.EMAIL_FROM || process.env.EMAIL_USER.trim();

  return mailer.sendMail({
    from: `"${fromName}" <${fromAddress}>`,
    to,
    subject,
    text,
    html,
  });
};

const sendEmail = async ({ to, subject, text, html }) => {
  if (!hasEmailConfig()) {
    console.warn(
      "[email] Skipped — set EMAIL_USER + EMAIL_PASS (Gmail App Password) or RESEND_API_KEY in Backend/.env",
    );
    return { skipped: true };
  }

  if (hasResendConfig()) {
    return sendViaResend({ to, subject, text, html });
  }

  return sendViaGmail({ to, subject, text, html });
};

const sendWelcomeEmail = async ({ name, email }) => {
  const safeName = String(name || "there").trim() || "there";
  const subject = "Thank you for registering — Smart Service Booking System";
  const text = [
    `Hi ${safeName},`,
    "",
    "Thank you for registering to Smart Service Booking System application.",
    "Enjoy the service!",
    "",
    "— Smart Service Booking Team",
  ].join("\n");

  const html = `
    <div style="font-family:Segoe UI,Helvetica Neue,Arial,sans-serif;line-height:1.6;color:#1a1a1a;max-width:560px;margin:0 auto;padding:24px;">
      <div style="background:#003580;color:#fff;padding:20px 24px;border-radius:8px 8px 0 0;">
        <h1 style="margin:0;font-size:22px;">Smart Service Booking</h1>
      </div>
      <div style="border:1px solid #e7e7e7;border-top:none;padding:24px;border-radius:0 0 8px 8px;background:#ffffff;">
        <p style="margin-top:0;">Hi <strong>${safeName}</strong>,</p>
        <p>Thank you for registering to <strong>Smart Service Booking System</strong> application.</p>
        <p>Enjoy the service!</p>
        <p style="margin-bottom:0;color:#595959;">— Smart Service Booking Team</p>
      </div>
    </div>
  `;

  return sendEmail({ to: email, subject, text, html });
};

module.exports = {
  sendEmail,
  sendWelcomeEmail,
  hasEmailConfig,
};

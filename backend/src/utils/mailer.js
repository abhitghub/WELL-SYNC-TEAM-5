const nodemailer = require("nodemailer");

/**
 * PRODUCTION-SAFE NODEMAILER CONFIGURATION
 * 
 * Gmail Security Requirements:
 * - 2-Step Verification must be enabled.
 * - Must use 16-character App Password (no spaces).
 * - Normal password will not work.
 */

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * SMTP Server Verification
 * This ensures the connection is valid before the server starts accepting requests.
 */
const verifySMTP = async () => {
  try {
    await transporter.verify();
    console.log("✅ SMTP Server Ready to send emails");
  } catch (error) {
    console.error("❌ SMTP Server Authentication Failed:");
    console.error(error.message);
    console.warn("💡 Tip: Check your Gmail App Password and 2-Step Verification settings.");
  }
};

// Execute verification on module load
verifySMTP();

/**
 * Sends a professional verification or reset email
 */
const sendVerificationEmail = async (email, linkOrCode, isLink = false, subject = "Verify Your WellSync Account") => {
  const mailOptions = {
    from: `"WellSync Security" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: subject,
    html: isLink ? `
      <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px; max-width: 600px; margin: auto;">
        <h2 style="color: #2563eb; text-align: center;">WellSync Security</h2>
        <p>You requested a secure action for your account. Please click the button below to proceed:</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${linkOrCode}" style="background: #2563eb; color: #fff; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
            Proceed to Action
          </a>
        </div>
        <p style="color: #6b7280; font-size: 12px; text-align: center;">
          First test email may go to Spam folder. If link doesn't work, copy-paste it: <br> ${linkOrCode}
        </p>
      </div>
    ` : `
      <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #2563eb;">Verify Your Account</h2>
        <p>Use the code below to verify your account. Check Spam folder if missing.</p>
        <div style="background: #f3f4f6; padding: 20px; font-size: 32px; font-weight: bold; text-align: center; letter-spacing: 5px; color: #111827;">
          ${linkOrCode}
        </div>
      </div>
    `,
  };

  try {
    // If credentials are not set, log the link for dev transparency
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || process.env.EMAIL_PASS === 'your_16_character_app_password') {
       console.log("\n📧 [MOCK EMAIL LOGGED] To:", email, "Link:", linkOrCode, "\n");
       return true;
    }

    console.log("Attempting to send verification email to:", email);
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", info.messageId);
    return true;
  } catch (error) {
    console.error("Email sending failed:", error);
    return false;
  }
};

module.exports = { sendVerificationEmail };

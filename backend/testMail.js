/**
 * STANDALONE EMAIL TEST SCRIPT
 * 
 * Usage: node testMail.js
 * 
 * This script allows you to test your SMTP configuration independently 
 * of the main application. It uses the credentials from your .env file.
 */

const nodemailer = require("nodemailer");
require("dotenv").config();

async function testSMTP() {
  console.log("🔍 Starting SMTP Connection Test...");
  console.log("-----------------------------------------");
  console.log(`Email User: ${process.env.EMAIL_USER}`);
  console.log(`Email Pass: ${process.env.EMAIL_PASS ? "******** (Hidden)" : "MISSING"}`);
  console.log("-----------------------------------------");

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    // 1. Verify Connection
    console.log("⏳ Verifying SMTP Connection...");
    await transporter.verify();
    console.log("✅ SMTP Server Ready to send emails!");

    // 2. Send Test Email
    console.log(`🚀 Attempting to send test email to: ${process.env.EMAIL_USER}...`);
    const info = await transporter.sendMail({
      from: `"WellSync Test" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: "WellSync SMTP Test Email",
      text: "If you are reading this, your Nodemailer configuration is working perfectly! ✅",
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 2px solid #2563eb; border-radius: 10px;">
          <h2 style="color: #2563eb;">SMTP Success! ✅</h2>
          <p>Your WellSync backend is now capable of sending production emails.</p>
          <p><b>Security Note:</b> First test emails may occasionally go to the <b>Spam</b> folder. If you don't see it, check there!</p>
        </div>
      `,
    });

    console.log("✅ Email sent successfully:", info.messageId);
    console.log("-----------------------------------------");
    console.log("🎉 All tests passed! Your email system is production-ready.");
    
  } catch (error) {
    console.error("❌ SMTP Authentication Failed or Email Sending Failed:");
    console.error(error);
    console.log("-----------------------------------------");
    console.log("💡 TROUBLESHOOTING TIPS:");
    console.log("1. 2-Step Verification MUST be enabled on your Google Account.");
    console.log("2. Use a 16-character 'App Password', NOT your regular Gmail password.");
    console.log("3. Ensure you have removed all spaces from the App Password in your .env file.");
    console.log("4. Check Google Account -> Security -> Recent Activity to see if login was blocked.");
  }
}

testSMTP();

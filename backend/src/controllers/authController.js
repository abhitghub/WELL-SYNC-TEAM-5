const crypto = require("crypto");
const supabaseAdmin = require("../lib/supabaseAdmin");
const User = require("../models/User"); 
const { sendVerificationEmail } = require("../utils/mailer");

/**
 * HYBRID AUTH SYSTEM
 * Uses Supabase for Identity & Session Management
 * Uses Gmail/Nodemailer for Reliable Email Delivery
 */

// @desc    Register new user in Supabase via Backend (Hybrid)
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // 1. Create user in Supabase Auth (Admin Client bypasses restricted SMTP)
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: false, // We will confirm it via our Gmail link
      user_metadata: { full_name: name, role: role || "patient" }
    });

    if (authError) throw new Error(authError.message);

    // 2. Generate our own verification token
    const verificationToken = crypto.randomBytes(32).toString("hex");
    const verificationTokenExpires = Date.now() + 3600000;

    // 3. Sync to MongoDB for metadata & verification tracking
    await User.findOneAndUpdate(
      { email },
      { 
        name, 
        supabaseId: authData.user.id, 
        verificationToken, 
        verificationTokenExpires,
        isVerified: false
      },
      { upsert: true, new: true }
    );

    // 4. Send email via GMAIL (Fast & Reliable)
    const verificationUrl = `http://127.0.0.1:5001/api/auth/verify/${verificationToken}`;
    
    console.log("🚀 Sending HYBRID verification email to:", email);
    sendVerificationEmail(email, verificationUrl, true, "Verify Your WellSync Account")
      .catch(err => console.error("Email sending failed:", err.message));

    res.status(201).json({ message: "Success! Please check your Gmail inbox." });
  } catch (error) {
    console.error("Registration Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};

// @desc    Verify email and activate Supabase user
exports.verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;
    
    // 1. Find user in MongoDB
    const user = await User.findOne({
      verificationToken: token,
      verificationTokenExpires: { $gt: Date.now() },
    });

    if (!user) return res.status(400).send("<h1>Verification Failed</h1><p>Invalid or expired token.</p>");

    // 2. Activate user in Supabase Auth via Admin Client
    const { error: activateError } = await supabaseAdmin.auth.admin.updateUserById(
      user.supabaseId,
      { email_confirm: true }
    );

    if (activateError) throw new Error(activateError.message);

    // 3. Mark as verified in MongoDB
    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpires = undefined;
    await user.save();

    res.send("<h1>Email Verified! ✅</h1><p>Your Supabase account is now active. You can log in at <a href='http://localhost:3000'>WellSync</a></p>");
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Resend Verification Link
exports.resendVerification = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ error: "No account found." });
    if (user.isVerified) return res.status(400).json({ error: "Already verified." });

    const verificationToken = crypto.randomBytes(32).toString("hex");
    user.verificationToken = verificationToken;
    user.verificationTokenExpires = Date.now() + 3600000;
    await user.save();

    const verificationUrl = `http://127.0.0.1:5001/api/auth/verify/${verificationToken}`;
    
    sendVerificationEmail(email, verificationUrl, true, "Verify Your WellSync Account (Resend)")
      .catch(err => console.error("Email sending failed:", err.message));

    res.json({ message: "A fresh link has been sent to your Gmail." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * 🔐 PLACEHOLDER FOR BACKEND LOGIN
 * In the new Supabase flow, login is handled directly on the frontend.
 * We keep this here to prevent route errors, but it is not used by the UI.
 */
exports.login = async (req, res) => {
  res.status(400).json({ error: "Please use Supabase client on the frontend for login." });
};

// @desc    Forgot Password (Hybrid)
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "No account found with that email." });

    const resetToken = crypto.randomBytes(32).toString("hex");
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = Date.now() + 3600000;
    await user.save();

    const resetUrl = `http://localhost:3000/reset-password/${resetToken}`;
    
    console.log("🚀 Sending password reset email to:", email);
    sendVerificationEmail(email, resetUrl, true, "Password Reset Request")
      .catch(err => console.error("Email sending failed:", err.message));

    res.json({ message: "Reset link sent! Please check your Gmail." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Reset Password (Hybrid)
exports.resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) return res.status(400).json({ error: "Invalid or expired reset token." });

    // Update password in Supabase via Admin Client
    const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(
      user.supabaseId,
      { password: password }
    );

    if (updateError) throw new Error(updateError.message);

    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({ message: "Password updated successfully in Supabase." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

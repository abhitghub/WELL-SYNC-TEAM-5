const jwt = require("jsonwebtoken");

const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * SUPABASE JWT VERIFICATION MIDDLEWARE
 * 
 * This middleware extracts the Bearer token from the Authorization header
 * and verifies it using the Supabase client.
 */
const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const { data, error } = await supabase.auth.getUser(token);
    
    if (error || !data.user) {
      console.error("JWT Verification Error:", error?.message);
      return res.status(401).json({ error: "Invalid or expired token." });
    }
    
    req.user = data.user;
    next();
  } catch (error) {
    console.error("Unexpected JWT Error:", error.message);
    res.status(401).json({ error: "Invalid or expired token." });
  }
};

module.exports = verifyToken;

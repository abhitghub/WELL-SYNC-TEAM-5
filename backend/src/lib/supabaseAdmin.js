const { createClient } = require("@supabase/supabase-js");

/**
 * ⚡ SUPABASE ADMIN CLIENT
 * 
 * Initialized with the Service Role Key to bypass SMTP restrictions
 * and manage user verification manually via Gmail.
 */
const supabase = createClient(
  process.env.SUPABASE_URL || "", 
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);

module.exports = supabase;

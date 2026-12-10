const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.warn("Supabase environment variables are missing. Configure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.");
}

const supabase = createClient(
  supabaseUrl || "https://example.supabase.co",
  serviceRoleKey || "missing-service-role-key",
  { auth: { autoRefreshToken: false, persistSession: false } }
);

module.exports = supabase;

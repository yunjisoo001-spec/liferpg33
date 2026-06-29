const { createClient } = require('@supabase/supabase-js');
const supabaseUrl = 'https://zzhpjeyxqshympnrkwff.supabase.co';
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp6aHBqZXl4cXNoeW1wbnJrd2ZmIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4MjAzNTQ4MSwiZXhwIjoyMDk3NjExNDgxfQ.Ci3tEMH2fG_naWCX1Pt93YMyO24cuRA5C0x20uGosnI';
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

async function test() {
  const { data: users, error } = await supabaseAdmin.auth.admin.listUsers();
  console.log("Total users:", users?.users?.length);
  const recentUser = users?.users?.[0];
  if (recentUser) {
    console.log("Most recent user:", recentUser.email, "Confirmed:", !!recentUser.email_confirmed_at);
  }
}
test();

const { createClient } = require('@supabase/supabase-js');
const supabaseUrl = 'https://zzhpjeyxqshympnrkwff.supabase.co';
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp6aHBqZXl4cXNoeW1wbnJrd2ZmIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4MjAzNTQ4MSwiZXhwIjoyMDk3NjExNDgxfQ.Ci3tEMH2fG_naWCX1Pt93YMyO24cuRA5C0x20uGosnI';
const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function test() {
  const userId = 'e9528786-0844-4d58-9d22-c213db7c2d27';
  const { data, error } = await supabase.from('daily_memos').insert({
    user_id: userId,
    target_date: '2026-06-29',
    content: 'test'
  });
  console.log('Insert Error:', error);
}
test();

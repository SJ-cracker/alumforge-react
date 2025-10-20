// seedUsers.js
import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

// Supabase setup: prefer env, fallback to placeholders
const supabaseUrl = process.env.SUPABASE_URL || 'https://example.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || 'replace-me';
const supabase = createClient(supabaseUrl, supabaseKey);

// Fake users to create
const fakeUsers = [
  { email: 'student1@college.com', password: '123456', role: 'student' },
  { email: 'student2@college.com', password: '123456', role: 'student' },
  { email: 'student3@college.com', password: '123456', role: 'student' },
  { email: 'alumni1@college.com', password: 'abcdef', role: 'alumni' },
  { email: 'alumni2@college.com', password: 'abcdef', role: 'alumni' },
  { email: 'admin1@college.com', password: 'admin123', role: 'admin' },
  { email: 'admin2@college.com', password: 'admin123', role: 'admin' }
];

async function createFakeUsers() {
  for (const u of fakeUsers) {
    try {
      // 1️⃣ Create user in Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: u.email,
        password: u.password
      });

      if (authError) {
        console.log(`Auth error for ${u.email}:`, authError.message);
        continue;
      }

      const userId = authData.user.id;

      // 2️⃣ Insert into users table (include password for table-fallback; okay for dev/demo only)
      const { data: tableData, error: tableError } = await supabase.from('users').insert([{
        id: userId,
        email: u.email,
        role: u.role,
        password: u.password
      }]);

      if (tableError) {
        console.log(`Table error for ${u.email}:`, tableError.message);
      } else {
        console.log(`Created user: ${u.email} (${u.role})`);
      }

    } catch (err) {
      console.log(`Unexpected error for ${u.email}:`, err.message);
    }
  }
  console.log('✅ Finished creating fake users.');
}

// Run the function
createFakeUsers();

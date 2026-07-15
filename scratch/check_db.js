const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

// Parse .env.local manually to avoid installing dotenv
const envPath = path.resolve(__dirname, '../.env.local');
let supabaseUrl = '';
let supabaseKey = '';

try {
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const lines = envContent.split('\n');
    for (const line of lines) {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let val = match[2] || '';
        // Remove quotes if present
        if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
        if (val.startsWith("'") && val.endsWith("'")) val = val.slice(1, -1);
        
        if (key === 'NEXT_PUBLIC_SUPABASE_URL') supabaseUrl = val.trim();
        if (key === 'SUPABASE_SERVICE_ROLE_KEY') supabaseKey = val.trim();
        if (!supabaseKey && key === 'NEXT_PUBLIC_SUPABASE_ANON_KEY') supabaseKey = val.trim();
      }
    }
  }
} catch (err) {
  console.error('Failed reading .env.local file:', err);
}

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase configurations in .env.local!');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkSanity() {
  console.log('Initiating sanity check on live Supabase node...');
  console.log(`Endpoint: ${supabaseUrl}`);

  const tables = ['services', 'portfolio', 'blog', 'testimonials', 'contacts', 'newsletter'];
  let missingTables = false;
  
  for (const table of tables) {
    try {
      const { count, error } = await supabase
        .from(table)
        .select('*', { count: 'exact', head: true });
        
      if (error) {
        console.warn(`⚠ Table "${table}" query failed. Error code: ${error.code}. Message: ${error.message}`);
        if (error.message.includes('relation') && error.message.includes('does not exist')) {
          missingTables = true;
        }
      } else {
        console.log(`✓ Table "${table}" connected successfully. Record count: ${count || 0}`);
      }
    } catch (err) {
      console.error(`Exception querying table "${table}":`, err);
    }
  }

  if (missingTables) {
    console.log('\n❌ [ACTION REQUIRED]: Some tables are missing in your Supabase database.');
    console.log('Please copy the content of the SQL script in "SUPABASE_SETUP.sql"');
    console.log('and run it inside the SQL Editor on your Supabase dashboard at:');
    console.log('https://supabase.com/dashboard/project/ojzbrbmbkvekdqpialwg/sql/new\n');
  } else {
    console.log('\n✅ All database tables are present and ready for client transactions!\n');
  }
}

checkSanity();

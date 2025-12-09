import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://iyzumtsdxpnbbelognno.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml5enVtdHNkeHBuYmJlbG9nbm5vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE4MDI5NjEsImV4cCI6MjA3NzM3ODk2MX0.O7GdXvgz9-4F_Z20xt2SRZnoWUIJzXmrBmwHmmLwdxU';

const customSupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

export default customSupabaseClient;

export { 
    customSupabaseClient,
    customSupabaseClient as supabase,
};

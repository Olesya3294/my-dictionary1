import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://cmqvpgnixouettgscvcu.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNtcXZwZ25peG91ZXR0Z3NjdmN1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMxNTYzMjksImV4cCI6MjA3ODczMjMyOX0.ZmWjfh4DP1WbGDv8j4z3SC0mj1fpoY44OfKIjAi2ipM'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
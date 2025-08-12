import { createClient } from '@supabase/supabase-js'
import type { Database } from './database.types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://amkcsstbjldupoigkuwn.supabase.co'
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFta2Nzc3RiamxkdXBvaWdrdXduIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5NzQ5ODcsImV4cCI6MjA3MDU1MDk4N30.5p24nLT4gCjRsR2LV2CjH2QGqaCIW18klUXBERgvRvs'

export const supabase = createClient<Database>(supabaseUrl, supabaseKey)
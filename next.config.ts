import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://amkcsstbjldupoigkuwn.supabase.co',
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFta2Nzc3RiamxkdXBvaWdrdXduIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5NzQ5ODcsImV4cCI6MjA3MDU1MDk4N30.5p24nLT4gCjRsR2LV2CjH2QGqaCIW18klUXBERgvRvs',
  },
}

export default nextConfig

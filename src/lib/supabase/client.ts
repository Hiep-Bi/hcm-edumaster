import { createClient as createSupabaseJsClient, type SupabaseClient } from '@supabase/supabase-js'

export const SUPABASE_PUBLIC_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://nleohqxowcsokysazvtn.supabase.co'

export const SUPABASE_PUBLIC_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5sZW9ocXhvd2Nzb2t5c2F6dnRuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg1MjQzNTksImV4cCI6MjExNDEwMDM1OX0.WQXSPqul9YxQI55vXC5K7m0tkpB087imymiDju5u_T0'

let _browserClient: SupabaseClient | null = null

export function createClient(): SupabaseClient {
  if (!_browserClient) {
    _browserClient = createSupabaseJsClient(SUPABASE_PUBLIC_URL, SUPABASE_PUBLIC_ANON_KEY, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  }
  return _browserClient
}

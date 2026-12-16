import type { Handler } from '@netlify/functions'
import { createClient } from '@supabase/supabase-js'

// Server-side only. Configure SUPABASE_SECRET_KEY in Netlify UI; never VITE_ prefix.
export const handler: Handler = async () => {
  const url = process.env.SUPABASE_URL
  const secret = process.env.SUPABASE_SECRET_KEY
  if (!url || !secret) return { statusCode: 503, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ok: false, message: 'Server-side Supabase variables are not configured.' }) }
  try {
    const admin = createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false } })
    const { error } = await admin.from('_pushup_connection_check').select('*').limit(1)
    if (error && !/does not exist|schema cache|Could not find the table/i.test(error.message)) throw error
    return { statusCode: 200, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ok: true, connected: true, note: 'Supabase API reached. Create tables and RLS policies before data testing.' }) }
  } catch (e) { return { statusCode: 502, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ok: false, message: e instanceof Error ? e.message : 'Connection failed.' }) } }
}

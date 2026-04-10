import { createClient } from '@supabase/supabase-js';
import { requireEnv } from './env';

export function getSupabaseAdmin() {
  return createClient(requireEnv('SUPABASE_URL'), requireEnv('SUPABASE_SERVICE_ROLE_KEY'));
}

export function getDefaultUserId(): string {
  return process.env.DEFAULT_USER_ID || 'single-user';
}

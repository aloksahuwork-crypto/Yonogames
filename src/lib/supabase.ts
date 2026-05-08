import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export type SupabaseConnectionState = 'connected' | 'demo' | 'error' | 'checking';

export interface SupabaseDiagnostics {
  state: SupabaseConnectionState;
  message: string;
  urlPresent: boolean;
  keyPresent: boolean;
  urlSource: 'VITE_SUPABASE_URL' | 'NEXT_PUBLIC_SUPABASE_URL' | 'missing';
  keySource: 'VITE_SUPABASE_ANON_KEY' | 'NEXT_PUBLIC_SUPABASE_ANON_KEY' | 'missing';
}

const env = import.meta.env;

const supabaseUrl = env.VITE_SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabaseDiagnostics: SupabaseDiagnostics = {
  state: supabaseUrl && supabaseAnonKey ? 'checking' : 'demo',
  message:
    supabaseUrl && supabaseAnonKey
      ? 'Supabase environment variables found. Checking connection...'
      : 'Supabase env variables are missing. Running safely in demo mode.',
  urlPresent: Boolean(supabaseUrl),
  keyPresent: Boolean(supabaseAnonKey),
  urlSource: env.VITE_SUPABASE_URL
    ? 'VITE_SUPABASE_URL'
    : env.NEXT_PUBLIC_SUPABASE_URL
      ? 'NEXT_PUBLIC_SUPABASE_URL'
      : 'missing',
  keySource: env.VITE_SUPABASE_ANON_KEY
    ? 'VITE_SUPABASE_ANON_KEY'
    : env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      ? 'NEXT_PUBLIC_SUPABASE_ANON_KEY'
      : 'missing',
};

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
      global: {
        headers: {
          'X-Client-Info': 'leoaizone-vite-web',
        },
      },
    })
  : null;

export function getSupabaseClient(): SupabaseClient | null {
  return supabase;
}

export async function testSupabaseConnection(): Promise<SupabaseDiagnostics> {
  if (!supabase) {
    const diagnostics = {
      ...supabaseDiagnostics,
      state: 'demo' as const,
      message:
        'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable the database.',
    };
    console.warn('⚠️ LeoAiZone:', diagnostics.message, diagnostics);
    return diagnostics;
  }

  try {
    const { error } = await supabase.from('apps').select('id').limit(1);
    if (error) {
      const diagnostics = {
        ...supabaseDiagnostics,
        state: 'error' as const,
        message: friendlySupabaseError(error),
      };
      console.error('❌ LeoAiZone Supabase connection failed:', diagnostics.message, error);
      return diagnostics;
    }

    const diagnostics = {
      ...supabaseDiagnostics,
      state: 'connected' as const,
      message: 'Connected to Supabase successfully.',
    };
    console.info('✅ LeoAiZone:', diagnostics.message);
    return diagnostics;
  } catch (error) {
    const diagnostics = {
      ...supabaseDiagnostics,
      state: 'error' as const,
      message: error instanceof Error ? error.message : 'Network error while connecting to Supabase.',
    };
    console.error('❌ LeoAiZone Supabase network failure:', diagnostics.message, error);
    return diagnostics;
  }
}

export function friendlySupabaseError(error: { message?: string; code?: string; details?: string }) {
  const message = `${error.message || ''} ${error.details || ''}`.toLowerCase();
  if (message.includes('relation') && message.includes('does not exist')) {
    return 'The Supabase table is missing. Run the SQL from supabase/schema.sql in the Supabase SQL Editor.';
  }
  if (message.includes('permission denied') || message.includes('row-level security') || error.code === '42501') {
    return 'Permission denied by Supabase RLS. Check the policies in README_SUPABASE.md.';
  }
  if (message.includes('jwt') || message.includes('invalid api key')) {
    return 'Invalid Supabase anon key. Copy the anon public key from Supabase Project Settings > API.';
  }
  if (message.includes('failed to fetch') || message.includes('network')) {
    return 'Network error. Check your Supabase URL and internet connection.';
  }
  return error.message || 'Unknown Supabase error. Check the browser console for details.';
}

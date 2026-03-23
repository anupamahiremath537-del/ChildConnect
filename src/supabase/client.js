import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL?.trim();
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY?.trim();

if (!supabaseUrl || !supabaseAnonKey) {
	// Provide a clear runtime error to help with debugging "Failed to fetch"
	// Most common causes: missing .env, env not loaded, or variables not prefixed with REACT_APP_
	// Make sure to restart the dev server after changing `.env`.
	// eslint-disable-next-line no-console
	console.error('[Supabase] Missing configuration: REACT_APP_SUPABASE_URL or REACT_APP_SUPABASE_ANON_KEY is not set.');
	// eslint-disable-next-line no-console
	console.info('[Supabase] Current values:', { supabaseUrl, hasAnonKey: Boolean(supabaseAnonKey) });
	// Helpful suggestions
	// eslint-disable-next-line no-console
	console.info('[Supabase] If you have a .env file, ensure variables are named REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY and restart the dev server.');

}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '');

/**
 * Optional helper to validate connectivity to the Supabase project from the browser.
 * Call `checkSupabaseConnectivity()` from the browser console to get guidance.
 */
export async function checkSupabaseConnectivity() {
	if (!supabaseUrl) {
		return { ok: false, reason: 'missing-config', message: 'REACT_APP_SUPABASE_URL is not set' };
	}

	try {
		// Do a simple fetch to the Supabase URL to detect network/CORS issues.
		const res = await fetch(supabaseUrl, { method: 'GET', mode: 'cors' });
		return { ok: res.ok, status: res.status, statusText: res.statusText };
	} catch (err) {
		return { ok: false, reason: 'network', message: err?.message || String(err) };
	}
}

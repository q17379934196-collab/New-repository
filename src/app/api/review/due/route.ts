import { NextResponse } from 'next/server';
import { getDefaultUserId, getSupabaseAdmin } from '@/lib/supabase';

export async function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from('study_items')
    .select('*')
    .eq('user_id', getDefaultUserId())
    .lte('next_review_date', today)
    .order('next_review_date', { ascending: true })
    .limit(30);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ today, items: data ?? [] });
}

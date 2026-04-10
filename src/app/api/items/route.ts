import { NextRequest, NextResponse } from 'next/server';
import { getDefaultUserId, getSupabaseAdmin } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  const { kind, front, back, tags } = (await req.json()) as {
    kind: 'word' | 'sentence' | 'note';
    front: string;
    back?: string;
    tags?: string;
  };

  if (!front?.trim()) {
    return NextResponse.json({ error: 'front is required' }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  const today = new Date().toISOString().slice(0, 10);

  const { data, error } = await supabase
    .from('study_items')
    .insert({
      user_id: getDefaultUserId(),
      kind,
      front: front.trim(),
      back: back?.trim() || null,
      tags: tags ? tags.split(',').map((v) => v.trim()).filter(Boolean) : [],
      review_level: 0,
      next_review_date: today
    })
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

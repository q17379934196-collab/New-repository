import { NextRequest, NextResponse } from 'next/server';
import { calculateNextReviewDate, getNextLevel } from '@/lib/review';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  const { itemId, rating } = (await req.json()) as {
    itemId: string;
    rating: 'again' | 'good';
  };

  const supabase = getSupabaseAdmin();
  const { data: item, error: getError } = await supabase
    .from('study_items')
    .select('*')
    .eq('id', itemId)
    .single();

  if (getError || !item) {
    return NextResponse.json({ error: getError?.message || 'not found' }, { status: 404 });
  }

  const nextLevel = getNextLevel(item.review_level, rating);
  const nextDate = calculateNextReviewDate(new Date(), nextLevel);

  const { error: updateError } = await supabase
    .from('study_items')
    .update({ review_level: nextLevel, next_review_date: nextDate })
    .eq('id', itemId);

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 });
  }

  const { error: logError } = await supabase.from('review_logs').insert({
    study_item_id: itemId,
    rating,
    reviewed_at: new Date().toISOString()
  });

  if (logError) {
    return NextResponse.json({ error: logError.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, nextLevel, nextDate });
}

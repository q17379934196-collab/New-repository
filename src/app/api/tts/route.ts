import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { requireEnv } from '@/lib/env';

export async function POST(req: NextRequest) {
  const { text, speed } = (await req.json()) as { text: string; speed?: number };

  if (!text?.trim()) {
    return NextResponse.json({ error: 'text is required' }, { status: 400 });
  }

  const client = new OpenAI({ apiKey: requireEnv('OPENAI_API_KEY') });

  const speech = await client.audio.speech.create({
    model: 'gpt-4o-mini-tts',
    voice: 'alloy',
    input: text,
    speed: speed ?? 1,
    format: 'mp3'
  });

  const arrayBuffer = await speech.arrayBuffer();
  const audioBase64 = Buffer.from(arrayBuffer).toString('base64');

  return NextResponse.json({ audioBase64 });
}

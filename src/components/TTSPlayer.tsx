'use client';

import { useRef, useState } from 'react';

export function TTSPlayer() {
  const [text, setText] = useState('Guten Morgen! Ich lerne heute Deutsch.');
  const [speed, setSpeed] = useState(1);
  const [repeat, setRepeat] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  async function handlePlay() {
    setLoading(true);
    setMessage('');

    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, speed })
      });

      if (!res.ok) {
        throw new Error('TTS failed');
      }

      const { audioBase64 } = (await res.json()) as { audioBase64: string };
      const src = `data:audio/mp3;base64,${audioBase64}`;

      for (let i = 0; i < repeat; i += 1) {
        await new Promise<void>((resolve) => {
          const audio = new Audio(src);
          audioRef.current = audio;
          audio.onended = () => resolve();
          void audio.play();
        });
      }

      setMessage('播放完成。');
    } catch {
      setMessage('播放失败，请检查 OpenAI API Key。');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2>德语文本朗读</h2>
      <p className="muted">粘贴德语文本，调整语速与重复次数后播放。</p>

      <label htmlFor="text">德语文本</label>
      <textarea id="text" rows={6} value={text} onChange={(e) => setText(e.target.value)} />

      <label htmlFor="speed">速度（0.5 - 1.5）</label>
      <input
        id="speed"
        type="number"
        value={speed}
        min={0.5}
        max={1.5}
        step={0.1}
        onChange={(e) => setSpeed(Number(e.target.value))}
      />

      <label htmlFor="repeat">播放次数</label>
      <input
        id="repeat"
        type="number"
        value={repeat}
        min={1}
        max={10}
        step={1}
        onChange={(e) => setRepeat(Number(e.target.value))}
      />

      <button onClick={handlePlay} disabled={loading || !text.trim()}>{loading ? '生成中...' : '开始朗读'}</button>
      {message ? <p className="muted">{message}</p> : null}
    </div>
  );
}

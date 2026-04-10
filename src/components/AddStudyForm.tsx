'use client';

import { useState } from 'react';
import type { StudyKind } from '@/lib/types';

export function AddStudyForm() {
  const [kind, setKind] = useState<StudyKind>('word');
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [tags, setTags] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, front, back, tags })
      });

      if (!res.ok) {
        throw new Error('保存失败');
      }

      setFront('');
      setBack('');
      setTags('');
      setMessage('已保存，明天会进入复习队列。');
    } catch {
      setMessage('保存失败，请检查配置。');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="card" onSubmit={onSubmit}>
      <h2>录入今日学习内容</h2>
      <p className="muted">支持单词 / 例句 / 笔记，先录入最重要内容。</p>

      <label htmlFor="kind">类型</label>
      <select id="kind" value={kind} onChange={(e) => setKind(e.target.value as StudyKind)}>
        <option value="word">单词</option>
        <option value="sentence">句子</option>
        <option value="note">笔记</option>
      </select>

      <label htmlFor="front">正面内容（必填）</label>
      <textarea id="front" value={front} onChange={(e) => setFront(e.target.value)} rows={4} required />

      <label htmlFor="back">补充释义（可选）</label>
      <textarea id="back" value={back} onChange={(e) => setBack(e.target.value)} rows={2} />

      <label htmlFor="tags">标签（可选，用逗号分隔）</label>
      <input id="tags" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="A1,动词" />

      <button type="submit" disabled={loading || !front.trim()}>{loading ? '保存中...' : '保存'}</button>
      {message ? <p className="muted">{message}</p> : null}
    </form>
  );
}

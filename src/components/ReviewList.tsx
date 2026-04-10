'use client';

import { useEffect, useState } from 'react';
import type { StudyItem } from '@/lib/types';

interface DueResponse {
  items: StudyItem[];
  today: string;
}

export function ReviewList() {
  const [data, setData] = useState<DueResponse | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await fetch('/api/review/due', { cache: 'no-store' });
    const json = (await res.json()) as DueResponse;
    setData(json);
    setLoading(false);
  }

  useEffect(() => {
    void load();
  }, []);

  async function submitReview(itemId: string, rating: 'again' | 'good') {
    await fetch('/api/review', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemId, rating })
    });
    await load();
  }

  if (loading) {
    return <div className="card">加载中...</div>;
  }

  return (
    <div className="card">
      <h2>今日复习</h2>
      <p className="muted">日期：{data?.today}</p>
      {data?.items.length ? (
        <div>
          {data.items.map((item) => (
            <div key={item.id} style={{ borderTop: '1px solid #eee', padding: '10px 0' }}>
              <div><strong>{item.front}</strong></div>
              {item.back ? <div className="muted">{item.back}</div> : null}
              <div className="row" style={{ marginTop: 8 }}>
                <button onClick={() => submitReview(item.id, 'again')}>没记住</button>
                <button onClick={() => submitReview(item.id, 'good')}>记住了</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>今天没有到期内容，可以继续录入新学习材料。</p>
      )}
    </div>
  );
}

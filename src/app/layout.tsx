import './globals.css';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '德语学习 MVP',
  description: '个人德语学习与复习工具'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <main>
          <h1>德语学习 MVP</h1>
          <div className="nav">
            <Link href="/">录入</Link>
            <Link href="/review">今日复习</Link>
            <Link href="/tts">德语朗读</Link>
          </div>
          {children}
        </main>
      </body>
    </html>
  );
}

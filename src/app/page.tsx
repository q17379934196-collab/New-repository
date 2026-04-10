import { AddStudyForm } from '@/components/AddStudyForm';

export default function HomePage() {
  return (
    <>
      <AddStudyForm />
      <div className="card">
        <h2>使用说明（MVP）</h2>
        <ol>
          <li>每天把新学到的德语内容录入。</li>
          <li>打开“今日复习”页面，处理到期内容。</li>
          <li>使用“德语朗读”页面练听力和跟读。</li>
        </ol>
      </div>
    </>
  );
}

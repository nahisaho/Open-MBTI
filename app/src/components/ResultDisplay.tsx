'use client';

import { TestResult, DimensionScore } from '@/types/mbti';
import { getTypeInfo } from '@/data/types';
import { DIMENSIONS } from '@/data/dimensions';

interface ResultDisplayProps {
  result: TestResult;
  onRetake: () => void;
}

export function ResultDisplay({ result, onRetake }: ResultDisplayProps) {
  const typeInfo = getTypeInfo(result.typeCode);

  const getDimensionLabel = (dimension: string, side: 'A' | 'B'): string => {
    const dim = DIMENSIONS.find(d => d.dimension === dimension);
    return dim ? (side === 'A' ? dim.nameA : dim.nameB) : '';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* タイプコード表示 */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-white mb-4">
            {result.typeCode}
          </h1>
          <h2 className="text-3xl text-purple-200 mb-2">
            {typeInfo.nickname}
          </h2>
          <p className="text-purple-300">
            {result.mode === 'quick' ? '簡易版' : '標準版'}テスト結果
          </p>
        </div>

        {/* スコアバー */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 mb-8">
          <h3 className="text-xl font-semibold text-white mb-6">各軸のスコア</h3>
          <div className="space-y-6">
            {result.scores.map((score) => (
              <ScoreBar key={score.dimension} score={score} getDimensionLabel={getDimensionLabel} />
            ))}
          </div>
        </div>

        {/* タイプ説明 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 mb-8">
          <h3 className="text-xl font-semibold text-white mb-4">あなたのタイプについて</h3>
          <div className="text-purple-200 leading-relaxed whitespace-pre-line space-y-4">
            {typeInfo.description.split('\n\n').map((section, index) => {
              const lines = section.split('\n');
              const title = lines[0];
              const content = lines.slice(1).join('\n');
              
              if (title.startsWith('【') && title.endsWith('】')) {
                return (
                  <div key={index} className="mb-4">
                    <h4 className="text-lg font-semibold text-white mb-2">{title}</h4>
                    <p className="text-purple-200">{content}</p>
                  </div>
                );
              }
              return <p key={index}>{section}</p>;
            })}
          </div>
        </div>

        {/* 強みと弱み */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* 強み */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-green-400 mb-4 flex items-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              強み
            </h3>
            <ul className="space-y-2">
              {typeInfo.strengths.slice(0, 6).map((strength, i) => (
                <li key={i} className="text-purple-200 flex items-start gap-2">
                  <span className="text-green-400 mt-1">•</span>
                  {strength}
                </li>
              ))}
            </ul>
          </div>

          {/* 弱み */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-amber-400 mb-4 flex items-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              課題
            </h3>
            <ul className="space-y-2">
              {typeInfo.weaknesses.slice(0, 4).map((weakness, i) => (
                <li key={i} className="text-purple-200 flex items-start gap-2">
                  <span className="text-amber-400 mt-1">•</span>
                  {weakness}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* キャリア適性 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 mb-8">
          <h3 className="text-xl font-semibold text-blue-400 mb-4 flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            適性のあるキャリア
          </h3>
          <div className="flex flex-wrap gap-2">
            {typeInfo.careers.map((career, i) => (
              <span
                key={i}
                className="bg-blue-500/20 text-blue-200 px-4 py-2 rounded-full text-sm"
              >
                {career}
              </span>
            ))}
          </div>
        </div>

        {/* 成長アドバイス */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 mb-8">
          <h3 className="text-xl font-semibold text-purple-300 mb-4 flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            成長へのアドバイス
          </h3>
          <div className="text-purple-200 leading-relaxed space-y-4">
            {typeInfo.growthAdvice.split('\n\n').map((section, index) => {
              const lines = section.split('\n');
              const title = lines[0];
              const content = lines.slice(1);
              
              if (title.startsWith('【') && title.endsWith('】')) {
                return (
                  <div key={index} className="mb-4">
                    <h4 className="text-lg font-semibold text-white mb-2">{title}</h4>
                    <div className="text-purple-200">
                      {content.map((line, lineIndex) => {
                        // 番号付きリストの場合
                        if (/^\d+\./.test(line)) {
                          return (
                            <div key={lineIndex} className="flex items-start gap-2 mb-2">
                              <span className="text-purple-400 font-semibold min-w-[24px]">{line.match(/^\d+/)?.[0]}.</span>
                              <span>{line.replace(/^\d+\.\s*/, '')}</span>
                            </div>
                          );
                        }
                        return <p key={lineIndex} className="mb-2">{line}</p>;
                      })}
                    </div>
                  </div>
                );
              }
              return <p key={index}>{section}</p>;
            })}
          </div>
        </div>

        {/* 相性の良いタイプ */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 mb-8">
          <h3 className="text-xl font-semibold text-pink-400 mb-4 flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            相性の良いタイプ
          </h3>
          <div className="flex flex-wrap gap-3">
            {typeInfo.compatibleTypes.map((type, i) => (
              <span
                key={i}
                className="bg-pink-500/20 text-pink-200 px-4 py-2 rounded-lg font-mono"
              >
                {type}
              </span>
            ))}
          </div>
        </div>

        {/* アクションボタン */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onRetake}
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            もう一度テストを受ける
          </button>
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: `Open-MBTI結果: ${result.typeCode}`,
                  text: `私のMBTIタイプは ${result.typeCode}（${typeInfo.nickname}）でした！`,
                  url: window.location.href,
                });
              } else {
                navigator.clipboard.writeText(
                  `私のMBTIタイプは ${result.typeCode}（${typeInfo.nickname}）でした！`
                );
                alert('結果をクリップボードにコピーしました！');
              }
            }}
            className="px-8 py-4 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition-all flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            結果を共有
          </button>
        </div>

        {/* フッター */}
        <div className="mt-12 text-center text-purple-300 text-sm">
          <p>© 2025 Open-MBTI Project</p>
        </div>
      </div>
    </div>
  );
}

// スコアバーコンポーネント
function ScoreBar({
  score,
  getDimensionLabel,
}: {
  score: DimensionScore;
  getDimensionLabel: (dimension: string, side: 'A' | 'B') => string;
}) {
  const labelA = getDimensionLabel(score.dimension, 'A');
  const labelB = getDimensionLabel(score.dimension, 'B');

  return (
    <div>
      <div className="flex justify-between text-sm text-purple-200 mb-2">
        <span className={score.percentageA >= 50 ? 'text-white font-semibold' : ''}>
          {labelA}
        </span>
        <span className={score.percentageA < 50 ? 'text-white font-semibold' : ''}>
          {labelB}
        </span>
      </div>
      <div className="relative h-8 bg-white/20 rounded-full overflow-hidden">
        {/* A側バー（左から） */}
        <div
          className="absolute left-0 top-0 h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
          style={{ width: `${score.percentageA}%` }}
        />
        {/* 中央線 */}
        <div className="absolute left-1/2 top-0 w-0.5 h-full bg-white/50" />
        {/* パーセンテージ表示 */}
        <div className="absolute inset-0 flex items-center justify-between px-4 text-white text-sm font-medium">
          <span>{score.percentageA}%</span>
          <span>{100 - score.percentageA}%</span>
        </div>
      </div>
    </div>
  );
}

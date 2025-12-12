'use client';

import { useState } from 'react';
import { TestMode, AgeGroup } from '@/types/mbti';

interface ModeSelectorProps {
  onSelect: (mode: TestMode, ageGroup: AgeGroup) => void;
}

const ageGroupOptions: { value: AgeGroup; label: string; description: string; icon: string }[] = [
  { 
    value: 'elementary', 
    label: '小学生', 
    description: 'わかりやすい言葉で質問します',
    icon: '🎒'
  },
  { 
    value: 'junior-senior', 
    label: '中・高校生', 
    description: '学校生活に関連した質問です',
    icon: '📚'
  },
  { 
    value: 'adult', 
    label: '大学生以上', 
    description: '仕事やキャリアに関連した質問です',
    icon: '💼'
  },
];

export function ModeSelector({ onSelect }: ModeSelectorProps) {
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<AgeGroup | null>(null);

  const handleModeSelect = (mode: TestMode) => {
    if (selectedAgeGroup) {
      onSelect(mode, selectedAgeGroup);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* ヘッダー */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-4">
            Open-MBTI
          </h1>
          <p className="text-xl text-purple-200 mb-2">
            64タイプ拡張性格診断テスト
          </p>
          <p className="text-purple-300">
            6つの軸であなたの性格タイプを詳細に分析します
          </p>
        </div>

        {/* 年齢層選択 */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-white mb-4 text-center">
            ステップ1: あなたの年齢を選んでください
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {ageGroupOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSelectedAgeGroup(option.value)}
                className={`group p-6 rounded-xl border-2 transition-all duration-300 text-left ${
                  selectedAgeGroup === option.value
                    ? 'bg-white/20 border-white scale-105'
                    : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-white/40'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">{option.icon}</span>
                  <h4 className="text-xl font-bold text-white">{option.label}</h4>
                </div>
                <p className="text-purple-200 text-sm">{option.description}</p>
                {selectedAgeGroup === option.value && (
                  <div className="mt-2 flex items-center gap-1 text-green-400">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm">選択中</span>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* モード選択カード */}
        <div className={`transition-opacity duration-300 ${selectedAgeGroup ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
          <h3 className="text-lg font-semibold text-white mb-4 text-center">
            ステップ2: テストモードを選んでください
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {/* 簡易版 */}
            <button
              onClick={() => handleModeSelect('quick')}
              disabled={!selectedAgeGroup}
              className="group bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 text-left disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-600 rounded-xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">簡易版</h2>
                  <p className="text-green-300">約5分</p>
                </div>
              </div>
              <p className="text-purple-200 mb-4">
                30問のクイックテストで、あなたの性格タイプを素早く診断します。
              </p>
              <div className="flex items-center gap-2 text-white group-hover:translate-x-2 transition-transform">
                <span>始める</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>

            {/* 標準版 */}
            <button
              onClick={() => handleModeSelect('standard')}
              disabled={!selectedAgeGroup}
              className="group bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 text-left disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">標準版</h2>
                  <p className="text-blue-300">約10分</p>
                </div>
              </div>
              <p className="text-purple-200 mb-4">
                60問の詳細テストで、より精度の高い診断結果を得られます。
              </p>
              <div className="flex items-center gap-2 text-white group-hover:translate-x-2 transition-transform">
                <span>始める</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          </div>
        </div>

        {/* 説明 */}
        <div className="mt-10 text-center">
          <h3 className="text-lg font-semibold text-white mb-4">6つの軸で分析</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { code: 'E/I', name: '外向/内向' },
              { code: 'S/N', name: '感覚/直観' },
              { code: 'T/F', name: '思考/感情' },
              { code: 'J/P', name: '判断/知覚' },
              { code: 'A/T', name: '自己主張/慎重' },
              { code: 'O/C', name: '開放/保守' },
            ].map((dim) => (
              <div
                key={dim.code}
                className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/20"
              >
                <span className="text-white font-semibold">{dim.code}</span>
                <span className="text-purple-300 ml-2">{dim.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* フッター */}
        <div className="mt-10 text-center text-purple-300 text-sm">
          <p>© 2025 Open-MBTI Project</p>
        </div>
      </div>
    </div>
  );
}

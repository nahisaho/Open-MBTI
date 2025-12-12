import { DimensionInfo, AnswerOption } from '@/types/mbti';

/**
 * 6つの次元の詳細情報
 */
export const DIMENSIONS: DimensionInfo[] = [
  {
    dimension: 'EI',
    nameA: '外向型 (E)',
    nameB: '内向型 (I)',
    descriptionA: '外部の世界からエネルギーを得る。人との交流を好み、行動的。',
    descriptionB: '内部の世界からエネルギーを得る。一人の時間を大切にし、熟考型。',
  },
  {
    dimension: 'SN',
    nameA: '感覚型 (S)',
    nameB: '直観型 (N)',
    descriptionA: '五感を通じて具体的な事実を重視。現実的で実践的。',
    descriptionB: 'パターンや可能性を重視。抽象的な概念や未来志向。',
  },
  {
    dimension: 'TF',
    nameA: '思考型 (T)',
    nameB: '感情型 (F)',
    descriptionA: '論理と客観性を重視。公平さと一貫性を求める。',
    descriptionB: '価値観と人間関係を重視。調和と共感を大切にする。',
  },
  {
    dimension: 'JP',
    nameA: '判断型 (J)',
    nameB: '知覚型 (P)',
    descriptionA: '計画的で組織的。決断を好み、締め切りを守る。',
    descriptionB: '柔軟で適応力がある。選択肢を開いておくことを好む。',
  },
  {
    dimension: 'AT',
    nameA: '自己主張型 (A)',
    nameB: '慎重型 (T)',
    descriptionA: '自信があり、ストレスに強い。楽観的でリラックスしている。',
    descriptionB: '自己改善意識が高い。成功志向で完璧主義的な傾向。',
  },
  {
    dimension: 'OC',
    nameA: '開放型 (O)',
    nameB: '保守型 (C)',
    descriptionA: '新しい経験や変化を歓迎。革新的で冒険的。',
    descriptionB: '安定と伝統を重視。慎重で確実な方法を好む。',
  },
];

/**
 * 回答オプション（7段階リッカート尺度）
 */
export const ANSWER_OPTIONS: AnswerOption[] = [
  { value: -3, label: '強く反対', labelEn: 'Strongly Disagree' },
  { value: -2, label: '反対', labelEn: 'Disagree' },
  { value: -1, label: 'やや反対', labelEn: 'Slightly Disagree' },
  { value: 0, label: '中立', labelEn: 'Neutral' },
  { value: 1, label: 'やや同意', labelEn: 'Slightly Agree' },
  { value: 2, label: '同意', labelEn: 'Agree' },
  { value: 3, label: '強く同意', labelEn: 'Strongly Agree' },
];

/**
 * 次元コードから表示名を取得
 */
export function getDimensionDisplayName(dimension: string, side: 'A' | 'B'): string {
  const info = DIMENSIONS.find(d => d.dimension === dimension);
  if (!info) return dimension;
  return side === 'A' ? info.nameA : info.nameB;
}

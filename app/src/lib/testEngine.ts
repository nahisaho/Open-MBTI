import { 
  Question, 
  UserAnswer, 
  DimensionScore, 
  TestResult, 
  TestMode, 
  TypeCode,
  Dimension,
  AgeGroup 
} from '@/types/mbti';
import { getFilteredQuestions, shuffleQuestions } from '@/data/questions-by-age';

/**
 * テストエンジン - MBTIテストのロジックを管理
 */

const DIMENSIONS: Dimension[] = ['EI', 'SN', 'TF', 'JP', 'AT', 'OC'];

/**
 * テストモードと年齢層に応じた質問を取得
 */
export function getQuestionsForMode(mode: TestMode, ageGroup: AgeGroup, shuffle: boolean = true): Question[] {
  const isQuick = mode === 'quick';
  const questions = getFilteredQuestions(ageGroup, isQuick);
  return shuffle ? shuffleQuestions(questions) : questions;
}

/**
 * 回答からスコアを計算
 */
export function calculateScores(
  questions: Question[],
  answers: UserAnswer[]
): DimensionScore[] {
  // 各軸のスコアを初期化
  const scores: Record<Dimension, { scoreA: number; scoreB: number; count: number }> = {
    EI: { scoreA: 0, scoreB: 0, count: 0 },
    SN: { scoreA: 0, scoreB: 0, count: 0 },
    TF: { scoreA: 0, scoreB: 0, count: 0 },
    JP: { scoreA: 0, scoreB: 0, count: 0 },
    AT: { scoreA: 0, scoreB: 0, count: 0 },
    OC: { scoreA: 0, scoreB: 0, count: 0 },
  };

  // 回答をマップに変換
  const answerMap = new Map(answers.map(a => [a.questionId, a.value]));

  // 各質問のスコアを集計
  for (const question of questions) {
    const answerValue = answerMap.get(question.id);
    if (answerValue === undefined) continue;

    const dimScore = scores[question.dimension];
    dimScore.count++;

    // direction が 'A' の質問: 同意 (+) → A側に加点
    // direction が 'B' の質問: 同意 (+) → B側に加点
    if (question.direction === 'A') {
      if (answerValue > 0) {
        dimScore.scoreA += answerValue;
      } else if (answerValue < 0) {
        dimScore.scoreB += Math.abs(answerValue);
      }
    } else {
      if (answerValue > 0) {
        dimScore.scoreB += answerValue;
      } else if (answerValue < 0) {
        dimScore.scoreA += Math.abs(answerValue);
      }
    }
  }

  // パーセンテージと結果を計算
  return DIMENSIONS.map(dimension => {
    const { scoreA, scoreB } = scores[dimension];
    const total = scoreA + scoreB;
    const percentageA = total > 0 ? Math.round((scoreA / total) * 100) : 50;

    // 結果の文字を決定
    const resultMap: Record<Dimension, [string, string]> = {
      EI: ['E', 'I'],
      SN: ['S', 'N'],
      TF: ['T', 'F'],
      JP: ['J', 'P'],
      AT: ['A', 'T'],
      OC: ['O', 'C'],
    };
    const [charA, charB] = resultMap[dimension];
    const result = percentageA >= 50 ? charA : charB;

    return {
      dimension,
      scoreA,
      scoreB,
      percentageA,
      result,
    };
  });
}

/**
 * スコアからタイプコードを生成
 */
export function generateTypeCode(scores: DimensionScore[]): TypeCode {
  const base16 = scores
    .slice(0, 4)
    .map(s => s.result)
    .join('');
  
  const at = scores.find(s => s.dimension === 'AT')?.result || 'A';
  const oc = scores.find(s => s.dimension === 'OC')?.result || 'O';
  
  return `${base16}-${at}-${oc}` as TypeCode;
}

/**
 * 完全なテスト結果を生成
 */
export function calculateTestResult(
  questions: Question[],
  answers: UserAnswer[],
  mode: TestMode,
  ageGroup: AgeGroup
): TestResult {
  const scores = calculateScores(questions, answers);
  const typeCode = generateTypeCode(scores);
  const base16Type = typeCode.substring(0, 4);

  return {
    typeCode,
    base16Type,
    scores,
    timestamp: new Date(),
    mode,
    ageGroup,
  };
}

/**
 * 進捗率を計算
 */
export function calculateProgress(
  totalQuestions: number,
  answeredCount: number
): number {
  if (totalQuestions === 0) return 0;
  return Math.round((answeredCount / totalQuestions) * 100);
}

/**
 * 回答が完了しているか確認
 */
export function isTestComplete(
  questions: Question[],
  answers: UserAnswer[]
): boolean {
  const answeredIds = new Set(answers.map(a => a.questionId));
  return questions.every(q => answeredIds.has(q.id));
}

/**
 * 特定の質問の回答を取得
 */
export function getAnswerForQuestion(
  answers: UserAnswer[],
  questionId: string
): number | undefined {
  return answers.find(a => a.questionId === questionId)?.value;
}

// 64タイプMBTI - 型定義

/**
 * 6つの軸（次元）
 */
export type Dimension = 'EI' | 'SN' | 'TF' | 'JP' | 'AT' | 'OC';

/**
 * 年齢層
 */
export type AgeGroup = 'elementary' | 'junior-senior' | 'adult';

/**
 * 各軸の選択肢
 */
export type DimensionValue = {
  EI: 'E' | 'I';  // 外向 / 内向
  SN: 'S' | 'N';  // 感覚 / 直観
  TF: 'T' | 'F';  // 思考 / 感情
  JP: 'J' | 'P';  // 判断 / 知覚
  AT: 'A' | 'T';  // 自己主張 / 慎重
  OC: 'O' | 'C';  // 開放 / 保守
};

/**
 * 64タイプコード（例: "INTJ-A-O"）
 */
export type TypeCode = `${DimensionValue['EI']}${DimensionValue['SN']}${DimensionValue['TF']}${DimensionValue['JP']}-${DimensionValue['AT']}-${DimensionValue['OC']}`;

/**
 * 質問データ
 */
export interface Question {
  id: string;
  dimension: Dimension;
  text: string;
  textEn?: string;
  /** true = A側（E, S, T, J, A, O）に加点 */
  direction: 'A' | 'B';
  /** 簡易版に含めるか */
  isQuick: boolean;
  /** 対象年齢層 */
  ageGroup: AgeGroup;
}

/**
 * 回答オプション
 */
export interface AnswerOption {
  value: number;  // -3 ~ +3
  label: string;
  labelEn?: string;
}

/**
 * ユーザーの回答
 */
export interface UserAnswer {
  questionId: string;
  value: number;  // -3 ~ +3
}

/**
 * 各軸のスコア
 */
export interface DimensionScore {
  dimension: Dimension;
  scoreA: number;  // A側（E, S, T, J, A, O）のスコア
  scoreB: number;  // B側（I, N, F, P, T, C）のスコア
  percentageA: number;  // A側のパーセンテージ (0-100)
  result: string;  // 結果の文字（E/I, S/N, etc）
}

/**
 * テスト結果
 */
export interface TestResult {
  typeCode: TypeCode;
  base16Type: string;  // 基本16タイプ（例: "INTJ"）
  scores: DimensionScore[];
  timestamp: Date;
  mode: TestMode;
  ageGroup: AgeGroup;
}

/**
 * テストモード
 */
export type TestMode = 'quick' | 'standard';

/**
 * タイプ詳細情報
 */
export interface TypeInfo {
  code: TypeCode;
  name: string;
  nameEn: string;
  nickname: string;  // 愛称（例: "戦略的革新者"）
  description: string;
  strengths: string[];
  weaknesses: string[];
  careers: string[];
  compatibleTypes: TypeCode[];
  growthAdvice: string;
}

/**
 * 次元の詳細情報
 */
export interface DimensionInfo {
  dimension: Dimension;
  nameA: string;
  nameB: string;
  descriptionA: string;
  descriptionB: string;
}

/**
 * テスト設定
 */
export interface TestConfig {
  mode: TestMode;
  language: 'ja' | 'en';
  shuffleQuestions: boolean;
}

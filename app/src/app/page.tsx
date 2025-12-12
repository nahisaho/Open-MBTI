'use client';

import { useState, useCallback, useMemo } from 'react';
import { TestMode, AgeGroup, Question, UserAnswer, TestResult } from '@/types/mbti';
import { ModeSelector } from '@/components/ModeSelector';
import { QuestionCard } from '@/components/QuestionCard';
import { ResultDisplay } from '@/components/ResultDisplay';
import {
  getQuestionsForMode,
  calculateTestResult,
  calculateProgress,
  getAnswerForQuestion,
} from '@/lib/testEngine';

type TestPhase = 'mode-select' | 'test' | 'result';

export default function Home() {
  const [phase, setPhase] = useState<TestPhase>('mode-select');
  const [mode, setMode] = useState<TestMode>('quick');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('adult');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [result, setResult] = useState<TestResult | null>(null);

  // モード選択時
  const handleModeSelect = useCallback((selectedMode: TestMode, selectedAgeGroup: AgeGroup) => {
    setMode(selectedMode);
    setAgeGroup(selectedAgeGroup);
    const testQuestions = getQuestionsForMode(selectedMode, selectedAgeGroup, true);
    setQuestions(testQuestions);
    setCurrentIndex(0);
    setAnswers([]);
    setPhase('test');
  }, []);

  // 回答時
  const handleAnswer = useCallback((answer: UserAnswer) => {
    setAnswers((prev) => {
      const existing = prev.findIndex((a) => a.questionId === answer.questionId);
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = answer;
        return updated;
      }
      return [...prev, answer];
    });
  }, []);

  // 次の質問へ
  const handleNext = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // テスト完了 - 結果計算
      const testResult = calculateTestResult(questions, answers, mode, ageGroup);
      setResult(testResult);
      setPhase('result');
    }
  }, [currentIndex, questions, answers, mode, ageGroup]);

  // 前の質問へ
  const handlePrevious = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  // 再テスト
  const handleRetake = useCallback(() => {
    setPhase('mode-select');
    setQuestions([]);
    setCurrentIndex(0);
    setAnswers([]);
    setResult(null);
  }, []);

  // 現在の質問
  const currentQuestion = useMemo(
    () => questions[currentIndex],
    [questions, currentIndex]
  );

  // 現在の回答
  const currentAnswer = useMemo(
    () => (currentQuestion ? getAnswerForQuestion(answers, currentQuestion.id) : undefined),
    [answers, currentQuestion]
  );

  // 進捗
  const progress = useMemo(
    () => calculateProgress(questions.length, answers.length),
    [questions.length, answers.length]
  );

  // 次へ進めるか
  const canGoNext = currentAnswer !== undefined;

  // レンダリング
  if (phase === 'mode-select') {
    return <ModeSelector onSelect={handleModeSelect} />;
  }

  if (phase === 'test' && currentQuestion) {
    return (
      <QuestionCard
        question={currentQuestion}
        questionNumber={currentIndex + 1}
        totalQuestions={questions.length}
        currentAnswer={currentAnswer}
        onAnswer={handleAnswer}
        onNext={handleNext}
        onPrevious={handlePrevious}
        canGoNext={canGoNext}
        canGoPrevious={currentIndex > 0}
        progress={progress}
      />
    );
  }

  if (phase === 'result' && result) {
    return <ResultDisplay result={result} onRetake={handleRetake} />;
  }

  return null;
}

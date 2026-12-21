import type {
  ExamData,
  ShortAnswerQuestion,
  TrueFalseQuestion,
  UserAnswerState,
} from '../types/exam';

export function createEmptyAnswers(): UserAnswerState {
  return {
    mcq: {},
    tf: {},
    short: {},
    essayNotes: {},
    essayCheckedRubric: {},
    checkedInPractice: {},
    flagged: {},
  };
}

export function normalizeAnswerToken(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/,/g, '.');
}

export function isShortAnswerCorrect(q: ShortAnswerQuestion, userInput: string | undefined): boolean {
  if (!userInput || !userInput.trim()) return false;
  const norm = normalizeAnswerToken(userInput);
  for (const acc of q.acceptedAnswers) {
    const accNorm = normalizeAnswerToken(acc);
    if (norm === accNorm) return true;
    const uNum = Number(norm);
    const aNum = Number(accNorm);
    if (!Number.isNaN(uNum) && !Number.isNaN(aNum) && Math.abs(uNum - aNum) < 1e-6) {
      return true;
    }
  }
  return false;
}

export function countTrueFalseCorrect(
  q: TrueFalseQuestion,
  userTf: Partial<Record<'a' | 'b' | 'c' | 'd', boolean>> | undefined
): number {
  if (!userTf) return 0;
  let correct = 0;
  for (const item of q.items) {
    if (userTf[item.key] === item.isTrue) {
      correct += 1;
    }
  }
  return correct;
}

export function scoreTrueFalseCount(correctCount: number): number {
  switch (correctCount) {
    case 1:
      return 0.1;
    case 2:
      return 0.25;
    case 3:
      return 0.5;
    case 4:
      return 1.0;
    default:
      return 0;
  }
}

export function roundScore(val: number): number {
  return Math.round(val * 1000) / 1000;
}

export function formatScoreVi(val: number): string {
  const rounded = Math.round(val * 100) / 100;
  return rounded.toString().replace('.', ',');
}

export interface ScoreBreakdown {
  part1Score: number;
  part1CorrectCount: number;
  part2Score: number;
  part2SubCorrectCount: number;
  part3Score: number;
  part3CorrectCount: number;
  part4Score: number;
  autoGradedScore: number;
  totalScore: number;
  wrongQuestionIds: string[];
  answeredCount: number;
}

export function computeExamScore(exam: ExamData, answers: UserAnswerState): ScoreBreakdown {
  let part1Score = 0;
  let part1CorrectCount = 0;
  let part2Score = 0;
  let part2SubCorrectCount = 0;
  let part3Score = 0;
  let part3CorrectCount = 0;
  let part4Score = 0;
  const wrongQuestionIds: string[] = [];
  let answeredCount = 0;

  for (const q of exam.part1) {
    const ans = answers.mcq[q.id];
    if (ans) answeredCount += 1;
    if (ans === q.correctAnswer) {
      part1Score += q.points;
      part1CorrectCount += 1;
    } else {
      wrongQuestionIds.push(q.id);
    }
  }

  for (const q of exam.part2) {
    const ans = answers.tf[q.id];
    if (ans && Object.keys(ans).length > 0) answeredCount += 1;
    const cnt = countTrueFalseCorrect(q, ans);
    part2SubCorrectCount += cnt;
    part2Score += scoreTrueFalseCount(cnt);
    if (cnt < 4) {
      wrongQuestionIds.push(q.id);
    }
  }

  for (const q of exam.part3) {
    const ans = answers.short[q.id];
    if (ans && ans.trim().length > 0) answeredCount += 1;
    if (isShortAnswerCorrect(q, ans)) {
      part3Score += q.points;
      part3CorrectCount += 1;
    } else {
      wrongQuestionIds.push(q.id);
    }
  }

  for (const q of exam.part4) {
    const note = answers.essayNotes[q.id];
    const checked = answers.essayCheckedRubric[q.id] ?? [];
    if ((note && note.trim().length > 0) || checked.length > 0) answeredCount += 1;
    let qScore = 0;
    for (const step of q.rubric) {
      if (checked.includes(step.id)) {
        qScore += step.points;
      }
    }
    part4Score += qScore;
  }

  part1Score = roundScore(part1Score);
  part2Score = roundScore(part2Score);
  part3Score = roundScore(part3Score);
  part4Score = roundScore(part4Score);
  const autoGradedScore = roundScore(part1Score + part2Score + part3Score);
  const totalScore = roundScore(autoGradedScore + part4Score);

  return {
    part1Score,
    part1CorrectCount,
    part2Score,
    part2SubCorrectCount,
    part3Score,
    part3CorrectCount,
    part4Score,
    autoGradedScore,
    totalScore,
    wrongQuestionIds,
    answeredCount,
  };
}

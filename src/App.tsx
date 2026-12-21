import { useCallback, useState } from 'react';
import { EXAMS, EXAM_MAP } from './data/exams';
import type { AttemptRecord, ExamId, PracticeMode, UserAnswerState } from './types/exam';
import { Dashboard } from './components/Dashboard';
import { ExamWorkspace } from './components/ExamWorkspace';
import { createEmptyAnswers } from './utils/grading';
import {
  addAttempt,
  clearAllAttempts,
  clearDraft,
  loadAttempts,
  loadDrafts,
  saveDraft,
  updateAttempt,
  type DraftSession,
} from './utils/storage';

interface ActiveSession {
  examId: ExamId;
  mode: PracticeMode;
  startedAt: number;
  elapsedSeconds: number;
  initialAnswers: UserAnswerState;
  shuffleMcq: boolean;
  onlyQuestionIds?: string[];
  submittedAttempt: AttemptRecord | null;
}

export function App() {
  const [drafts, setDrafts] = useState<Partial<Record<ExamId, DraftSession>>>(() =>
    loadDrafts()
  );
  const [attempts, setAttempts] = useState<AttemptRecord[]>(() => loadAttempts());
  const [active, setActive] = useState<ActiveSession | null>(null);

  const handleStartExam = (
    examId: ExamId,
    mode: PracticeMode,
    options?: { resume?: boolean; shuffleMcq?: boolean; onlyQuestionIds?: string[] }
  ) => {
    if (options?.resume && drafts[examId]) {
      const d = drafts[examId]!;
      setActive({
        examId,
        mode: d.mode,
        startedAt: d.startedAt,
        elapsedSeconds: d.elapsedSeconds,
        initialAnswers: d.answers,
        shuffleMcq: Boolean(d.shuffleMcq),
        submittedAttempt: null,
      });
      return;
    }

    const now = Date.now();
    const empty = createEmptyAnswers();
    if (!options?.onlyQuestionIds) {
      saveDraft({
        examId,
        mode,
        startedAt: now,
        elapsedSeconds: 0,
        answers: empty,
        shuffleMcq: Boolean(options?.shuffleMcq),
      });
      setDrafts(loadDrafts());
    }

    setActive({
      examId,
      mode,
      startedAt: now,
      elapsedSeconds: 0,
      initialAnswers: empty,
      shuffleMcq: Boolean(options?.shuffleMcq),
      onlyQuestionIds: options?.onlyQuestionIds,
      submittedAttempt: null,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReviewAttempt = (attempt: AttemptRecord) => {
    setActive({
      examId: attempt.examId,
      mode: attempt.mode,
      startedAt: attempt.startedAt,
      elapsedSeconds: attempt.elapsedSeconds,
      initialAnswers: attempt.answers,
      shuffleMcq: false,
      submittedAttempt: attempt,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswersChange = useCallback(
    (answers: UserAnswerState, elapsedSeconds: number) => {
      setActive((curr) => {
        if (!curr || curr.submittedAttempt || curr.onlyQuestionIds) return curr;
        saveDraft({
          examId: curr.examId,
          mode: curr.mode,
          startedAt: curr.startedAt,
          elapsedSeconds,
          answers,
          shuffleMcq: curr.shuffleMcq,
        });
        return curr;
      });
    },
    []
  );

  const handleSubmitAttempt = (record: AttemptRecord) => {
    const nextAttempts = addAttempt(record);
    setAttempts(nextAttempts);
    clearDraft(record.examId);
    setDrafts(loadDrafts());
    setActive((curr) =>
      curr
        ? {
            ...curr,
            initialAnswers: record.answers,
            elapsedSeconds: record.elapsedSeconds,
            submittedAttempt: record,
          }
        : curr
    );
  };

  const handleUpdateSubmittedAttempt = (record: AttemptRecord) => {
    const nextAttempts = updateAttempt(record);
    setAttempts(nextAttempts);
    setActive((curr) =>
      curr
        ? {
            ...curr,
            initialAnswers: record.answers,
            submittedAttempt: record,
          }
        : curr
    );
  };

  const handleRestartExam = (onlyQuestionIds?: string[]) => {
    if (!active) return;
    handleStartExam(active.examId, onlyQuestionIds ? 'practice' : active.mode, {
      shuffleMcq: active.shuffleMcq,
      onlyQuestionIds,
    });
  };

  const handleBackHome = () => {
    setDrafts(loadDrafts());
    setActive(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearHistory = () => {
    clearAllAttempts();
    setAttempts([]);
  };

  if (!active) {
    return (
      <Dashboard
        exams={EXAMS}
        drafts={drafts}
        attempts={attempts}
        onStartExam={handleStartExam}
        onReviewAttempt={handleReviewAttempt}
        onClearHistory={handleClearHistory}
      />
    );
  }

  return (
    <ExamWorkspace
      exam={EXAM_MAP[active.examId]}
      mode={active.mode}
      initialAnswers={active.initialAnswers}
      initialElapsedSeconds={active.elapsedSeconds}
      startedAt={active.startedAt}
      submittedAttempt={active.submittedAttempt}
      shuffleMcq={active.shuffleMcq}
      onlyQuestionIds={active.onlyQuestionIds}
      onAnswersChange={handleAnswersChange}
      onSubmitAttempt={handleSubmitAttempt}
      onUpdateSubmittedAttempt={handleUpdateSubmittedAttempt}
      onRestartExam={handleRestartExam}
      onBackHome={handleBackHome}
    />
  );
}

export default App;

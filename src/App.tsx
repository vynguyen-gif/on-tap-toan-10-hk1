import { useCallback, useState } from 'react';
import { EXAMS, EXAM_MAP } from './data/exams';
import type {
  AttemptRecord,
  DraftSession,
  ExamId,
  PracticeMode,
  UserAnswerState,
  WorkspaceViewMode,
} from './types/exam';
import { Dashboard } from './components/Dashboard';
import { ExamWorkspace } from './components/ExamWorkspace';
import { createEmptyAnswers } from './utils/grading';
import {
  loadStoredAttempts,
  loadStoredDrafts,
  saveStoredAttempts,
  saveStoredDrafts,
} from './utils/storage';

interface ActiveSession {
  examId: ExamId;
  mode: PracticeMode;
  viewMode: WorkspaceViewMode;
  startedAt: number;
  elapsedSeconds: number;
  initialAnswers: UserAnswerState;
  shuffleMcq: boolean;
  onlyQuestionIds?: string[];
  submittedAttempt: AttemptRecord | null;
}

export function App() {
  const [drafts, setDrafts] = useState<Partial<Record<ExamId, DraftSession>>>(() =>
    loadStoredDrafts()
  );
  const [attempts, setAttempts] = useState<AttemptRecord[]>(() => loadStoredAttempts());
  const [active, setActive] = useState<ActiveSession | null>(null);

  const handleStartExam = (
    examId: ExamId,
    mode: PracticeMode,
    options?: {
      resume?: boolean;
      shuffleMcq?: boolean;
      onlyQuestionIds?: string[];
      viewMode?: WorkspaceViewMode;
    }
  ) => {
    const chosenViewMode: WorkspaceViewMode =
      options?.viewMode ?? (mode === 'practice' ? 'single' : 'all');

    if (options?.resume && drafts[examId]) {
      const d = drafts[examId]!;
      setActive({
        examId,
        mode: d.mode,
        viewMode: options?.viewMode ?? (d.mode === 'practice' ? 'single' : 'all'),
        startedAt: d.startedAt,
        elapsedSeconds: d.elapsedSeconds,
        initialAnswers: d.answers,
        shuffleMcq: Boolean(d.shuffleMcq),
        submittedAttempt: null,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const now = Date.now();
    const empty = createEmptyAnswers();
    if (!options?.onlyQuestionIds) {
      const newDraft: DraftSession = {
        examId,
        mode,
        startedAt: now,
        elapsedSeconds: 0,
        answers: empty,
        shuffleMcq: Boolean(options?.shuffleMcq),
      };
      setDrafts((prev) => {
        const next = { ...prev, [examId]: newDraft };
        saveStoredDrafts(next);
        return next;
      });
    }

    setActive({
      examId,
      mode,
      viewMode: chosenViewMode,
      startedAt: now,
      elapsedSeconds: 0,
      initialAnswers: empty,
      shuffleMcq: Boolean(options?.shuffleMcq),
      onlyQuestionIds: options?.onlyQuestionIds,
      submittedAttempt: null,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchExam = (nextExamId: ExamId, currentViewMode: WorkspaceViewMode) => {
    if (!active || active.examId === nextExamId) return;

    const existingDraft = drafts[nextExamId];
    if (existingDraft && existingDraft.mode === 'practice') {
      setActive({
        examId: nextExamId,
        mode: 'practice',
        viewMode: currentViewMode,
        startedAt: existingDraft.startedAt,
        elapsedSeconds: existingDraft.elapsedSeconds,
        initialAnswers: existingDraft.answers,
        shuffleMcq: Boolean(existingDraft.shuffleMcq),
        submittedAttempt: null,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    handleStartExam(nextExamId, 'practice', {
      shuffleMcq: active.shuffleMcq,
      viewMode: currentViewMode,
    });
  };

  const handleReviewAttempt = (attempt: AttemptRecord) => {
    setActive({
      examId: attempt.examId,
      mode: attempt.mode,
      viewMode: 'all',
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
        if (!curr || curr.submittedAttempt || curr.onlyQuestionIds) {
          return curr;
        }
        const draftPayload: DraftSession = {
          examId: curr.examId,
          mode: curr.mode,
          startedAt: curr.startedAt,
          elapsedSeconds,
          answers,
          shuffleMcq: curr.shuffleMcq,
        };
        setDrafts((prev) => {
          const next = { ...prev, [curr.examId]: draftPayload };
          saveStoredDrafts(next);
          return next;
        });
        return curr;
      });
    },
    []
  );

  const handleSubmitAttempt = (record: AttemptRecord) => {
    setAttempts((prev) => {
      const next = [record, ...prev];
      saveStoredAttempts(next);
      return next;
    });
    setDrafts((prev) => {
      const next = { ...prev };
      delete next[record.examId];
      saveStoredDrafts(next);
      return next;
    });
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
    setAttempts((prev) => {
      const next = prev.map((a) => (a.id === record.id ? record : a));
      saveStoredAttempts(next);
      return next;
    });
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
      viewMode: active.viewMode,
    });
  };

  const handleClearHistory = () => {
    if (!window.confirm('Xóa toàn bộ lịch sử làm bài đã lưu trên trình duyệt này?')) return;
    setAttempts([]);
    saveStoredAttempts([]);
  };

  const handleBackHome = () => {
    setActive(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return active ? (
    <ExamWorkspace
      exams={EXAMS}
      exam={EXAM_MAP[active.examId]}
      mode={active.mode}
      initialViewMode={active.viewMode}
      initialAnswers={active.initialAnswers}
      initialElapsedSeconds={active.elapsedSeconds}
      startedAt={active.startedAt}
      submittedAttempt={active.submittedAttempt}
      shuffleMcq={active.shuffleMcq}
      onlyQuestionIds={active.onlyQuestionIds}
      onSwitchExam={handleSwitchExam}
      onAnswersChange={handleAnswersChange}
      onSubmitAttempt={handleSubmitAttempt}
      onUpdateSubmittedAttempt={handleUpdateSubmittedAttempt}
      onRestartExam={handleRestartExam}
      onBackHome={handleBackHome}
    />
  ) : (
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

export default App;

import { useCallback, useEffect, useRef, useState } from 'react';
import { EXAMS, EXAM_MAP } from './data/exams';
import type {
  AttemptRecord,
  DraftSession,
  ExamId,
  PracticeMode,
  TeacherAttemptRecord,
  UserAnswerState,
  UserProfile,
  WorkspaceViewMode,
} from './types/exam';
import { Dashboard } from './components/Dashboard';
import { TeacherDashboard } from './components/TeacherDashboard';
import { LoginScreen } from './components/LoginScreen';
import { ChangePasswordModal } from './components/ChangePasswordModal';
import { ExamWorkspace } from './components/ExamWorkspace';
import { createEmptyAnswers } from './utils/grading';
import { authApi, studentDataApi, teacherApi } from './services/api';

interface ActiveSession {
  examId: ExamId;
  mode: PracticeMode;
  viewMode: WorkspaceViewMode;
  initialQuestionId?: string;
  startedAt: number;
  elapsedSeconds: number;
  initialAnswers: UserAnswerState;
  shuffleMcq: boolean;
  onlyQuestionIds?: string[];
  submittedAttempt: AttemptRecord | null;
  isTeacherReview?: boolean;
  reviewStudentLabel?: string;
}

export function App() {
  const [authLoading, setAuthLoading] = useState(true);
  const [setupRequired, setSetupRequired] = useState(false);
  const [authError, setAuthError] = useState('');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [showChangePassword, setShowChangePassword] = useState(false);

  const [drafts, setDrafts] = useState<Partial<Record<ExamId, DraftSession>>>({});
  const [attempts, setAttempts] = useState<AttemptRecord[]>([]);
  const [active, setActive] = useState<ActiveSession | null>(null);
  const draftSyncTimerRef = useRef<number | null>(null);
  const pendingDraftRef = useRef<DraftSession | null>(null);

  const loadStudentData = useCallback(async () => {
    try {
      const [attRes, drRes] = await Promise.all([
        studentDataApi.getAttempts(),
        studentDataApi.getDrafts(),
      ]);
      setAttempts(attRes.attempts);
      setDrafts(drRes.drafts);
    } catch {
      // handled cleanly by empty state if unavailable
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await authApi.getSession();
        setSetupRequired(res.setupRequired);
        setUser(res.user);
        if (res.user && res.user.role === 'student') {
          await loadStudentData();
        }
      } catch (err) {
        setUser(null);
        setAuthError((err as Error).message);
      } finally {
        setAuthLoading(false);
      }
    })();
  }, [loadStudentData]);

  const handleAuthenticated = async (loggedUser: UserProfile) => {
    setSetupRequired(false);
    setUser(loggedUser);
    setActive(null);
    if (loggedUser.role === 'student') {
      await loadStudentData();
    }
  };

  const handleLogout = async () => {
    if (draftSyncTimerRef.current) {
      window.clearTimeout(draftSyncTimerRef.current);
      draftSyncTimerRef.current = null;
    }
    await authApi.logout().catch(() => {});
    setUser(null);
    setActive(null);
    setDrafts({});
    setAttempts([]);
  };

  const handleStartExam = (
    examId: ExamId,
    mode: PracticeMode,
    options?: {
      resume?: boolean;
      shuffleMcq?: boolean;
      onlyQuestionIds?: string[];
      viewMode?: WorkspaceViewMode;
      initialQuestionId?: string;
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
      return;
    }

    const now = Date.now();
    const empty = createEmptyAnswers();
    if (user?.role === 'student' && !options?.onlyQuestionIds) {
      const newDraft: DraftSession = {
        examId,
        mode,
        startedAt: now,
        elapsedSeconds: 0,
        answers: empty,
        shuffleMcq: Boolean(options?.shuffleMcq),
      };
      setDrafts((prev) => ({ ...prev, [examId]: newDraft }));
      studentDataApi.saveDraft(newDraft).catch(() => {});
    }

    setActive({
      examId,
      mode,
      viewMode: chosenViewMode,
      initialQuestionId: options?.initialQuestionId,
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
    if (draftSyncTimerRef.current) {
      window.clearTimeout(draftSyncTimerRef.current);
      draftSyncTimerRef.current = null;
    }
    if (
      user?.role === 'student' &&
      pendingDraftRef.current &&
      pendingDraftRef.current.examId === active.examId
    ) {
      studentDataApi.saveDraft(pendingDraftRef.current).catch(() => {});
      pendingDraftRef.current = null;
    }

    const existingDraft = user?.role === 'student' ? drafts[nextExamId] : undefined;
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

  const handleReviewStudentAttempt = (attempt: TeacherAttemptRecord) => {
    const label = attempt.className
      ? `${attempt.studentName} (${attempt.className})`
      : attempt.studentName;
    setActive({
      examId: attempt.examId,
      mode: attempt.mode,
      viewMode: 'all',
      startedAt: attempt.startedAt,
      elapsedSeconds: attempt.elapsedSeconds,
      initialAnswers: attempt.answers,
      shuffleMcq: false,
      submittedAttempt: attempt,
      isTeacherReview: true,
      reviewStudentLabel: label,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswersChange = useCallback(
    (answers: UserAnswerState, elapsedSeconds: number) => {
      setActive((curr) => {
        if (!curr || curr.submittedAttempt || curr.onlyQuestionIds || user?.role !== 'student') {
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
        pendingDraftRef.current = draftPayload;
        setDrafts((prev) => ({ ...prev, [curr.examId]: draftPayload }));
        if (draftSyncTimerRef.current) {
          window.clearTimeout(draftSyncTimerRef.current);
        }
        draftSyncTimerRef.current = window.setTimeout(() => {
          pendingDraftRef.current = null;
          studentDataApi.saveDraft(draftPayload).catch(() => {});
        }, 1200);
        return curr;
      });
    },
    [user?.role]
  );

  const handleSubmitAttempt = async (record: AttemptRecord) => {
    if (draftSyncTimerRef.current) {
      window.clearTimeout(draftSyncTimerRef.current);
      draftSyncTimerRef.current = null;
    }

    let savedRecord = record;
    if (user?.role === 'student') {
      try {
        const res = await studentDataApi.submitAttempt(record);
        savedRecord = res.attempt;
      } catch {
        // Keep optimistic local result if network hiccups
      }
      setAttempts((prev) => [savedRecord, ...prev]);
      setDrafts((prev) => {
        const next = { ...prev };
        delete next[record.examId];
        return next;
      });
    }

    setActive((curr) =>
      curr
        ? {
            ...curr,
            initialAnswers: savedRecord.answers,
            elapsedSeconds: savedRecord.elapsedSeconds,
            submittedAttempt: savedRecord,
          }
        : curr
    );
  };

  const handleUpdateSubmittedAttempt = async (record: AttemptRecord) => {
    if (user?.role === 'teacher') {
      try {
        const res = await teacherApi.gradeAttempt(record);
        record = res.attempt;
      } catch {
        // ignore
      }
    } else if (user?.role === 'student') {
      try {
        const res = await studentDataApi.updateAttempt(record);
        record = res.attempt;
      } catch {
        // ignore
      }
      setAttempts((prev) => prev.map((a) => (a.id === record.id ? record : a)));
    }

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

  const handleBackHome = () => {
    setActive(null);
    if (user?.role === 'student') {
      loadStudentData();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-sm font-medium text-slate-500">
        Đang tải hệ thống...
      </div>
    );
  }

  if (!user) {
    return (
      <LoginScreen
        setupRequired={setupRequired}
        initialError={authError}
        onAuthenticated={handleAuthenticated}
      />
    );
  }

  return (
    <>
      {active ? (
        <ExamWorkspace
          exams={EXAMS}
          exam={EXAM_MAP[active.examId]}
          mode={active.mode}
          initialViewMode={active.viewMode}
          initialQuestionId={active.initialQuestionId}
          initialAnswers={active.initialAnswers}
          initialElapsedSeconds={active.elapsedSeconds}
          startedAt={active.startedAt}
          submittedAttempt={active.submittedAttempt}
          shuffleMcq={active.shuffleMcq}
          onlyQuestionIds={active.onlyQuestionIds}
          isTeacherReview={active.isTeacherReview}
          reviewStudentLabel={active.reviewStudentLabel}
          onSwitchExam={handleSwitchExam}
          onAnswersChange={handleAnswersChange}
          onSubmitAttempt={handleSubmitAttempt}
          onUpdateSubmittedAttempt={handleUpdateSubmittedAttempt}
          onRestartExam={handleRestartExam}
          onBackHome={handleBackHome}
        />
      ) : user.role === 'teacher' ? (
        <TeacherDashboard
          user={user}
          exams={EXAMS}
          onReviewStudentAttempt={handleReviewStudentAttempt}
          onOpenTeachingExam={(examId, viewMode, initialQuestionId) =>
            handleStartExam(examId, 'practice', { viewMode, initialQuestionId })
          }
          onOpenChangePassword={() => setShowChangePassword(true)}
          onLogout={handleLogout}
        />
      ) : (
        <Dashboard
          user={user}
          exams={EXAMS}
          drafts={drafts}
          attempts={attempts}
          onStartExam={handleStartExam}
          onReviewAttempt={handleReviewAttempt}
          onOpenChangePassword={() => setShowChangePassword(true)}
          onLogout={handleLogout}
        />
      )}

      {showChangePassword && (
        <ChangePasswordModal onClose={() => setShowChangePassword(false)} />
      )}
    </>
  );
}

export default App;

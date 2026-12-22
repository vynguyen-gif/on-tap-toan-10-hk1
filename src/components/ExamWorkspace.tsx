import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  Clock,
  EyeOff,
  HelpCircle,
  ListChecks,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  AnyQuestion,
  AttemptRecord,
  ExamData,
  ExamId,
  McqOption,
  PracticeMode,
  UserAnswerState,
  WorkspaceViewMode,
} from '../types/exam';
import { QuestionCard } from './QuestionCard';
import { computeExamScore, createEmptyAnswers, formatScoreVi } from '../utils/grading';

interface ExamWorkspaceProps {
  exams?: ExamData[];
  exam: ExamData;
  mode: PracticeMode;
  initialViewMode?: WorkspaceViewMode;
  initialQuestionId?: string;
  initialAnswers: UserAnswerState;
  initialElapsedSeconds: number;
  startedAt: number;
  submittedAttempt?: AttemptRecord | null;
  shuffleMcq?: boolean;
  onlyQuestionIds?: string[];
  isTeacherReview?: boolean;
  reviewStudentLabel?: string;
  onSwitchExam?: (examId: ExamId, viewMode: WorkspaceViewMode) => void;
  onAnswersChange: (answers: UserAnswerState, elapsedSeconds: number) => void;
  onSubmitAttempt: (record: AttemptRecord) => void;
  onUpdateSubmittedAttempt: (record: AttemptRecord) => void;
  onRestartExam: (onlyQuestionIds?: string[]) => void;
  onBackHome: () => void;
}

type PartFilter = 'all' | '1' | '2' | '3' | '4' | 'flagged' | 'wrong';

function deterministicShuffle(options: McqOption[], seed: string): McqOption[] {
  const arr = [...options];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    hash = (hash * 1664525 + 1013904223) | 0;
    const j = Math.abs(hash) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTimer(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) {
    return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export const ExamWorkspace: React.FC<ExamWorkspaceProps> = ({
  exams,
  exam,
  mode,
  initialViewMode,
  initialQuestionId,
  initialAnswers,
  initialElapsedSeconds,
  startedAt,
  submittedAttempt,
  shuffleMcq = false,
  onlyQuestionIds,
  isTeacherReview = false,
  reviewStudentLabel,
  onSwitchExam,
  onAnswersChange,
  onSubmitAttempt,
  onUpdateSubmittedAttempt,
  onRestartExam,
  onBackHome,
}) => {
  const defaultViewMode: WorkspaceViewMode =
    initialViewMode ?? (mode === 'practice' && !submittedAttempt ? 'single' : 'all');
  const [answers, setAnswers] = useState<UserAnswerState>(initialAnswers);
  const [elapsed, setElapsed] = useState<number>(initialElapsedSeconds);
  const [submitted, setSubmitted] = useState<boolean>(Boolean(submittedAttempt));
  const [partFilter, setPartFilter] = useState<PartFilter>('all');
  const [viewMode, setViewMode] = useState<WorkspaceViewMode>(defaultViewMode);
  const [activeQuestionId, setActiveQuestionId] = useState<string>(initialQuestionId ?? '');
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);

  // Sync only when switching exams or starting a new attempt
  useEffect(() => {
    setAnswers(initialAnswers);
    setElapsed(initialElapsedSeconds);
    setSubmitted(Boolean(submittedAttempt));
    setPartFilter('all');
    setActiveQuestionId(initialQuestionId ?? '');
    setViewMode(initialViewMode ?? (mode === 'practice' && !submittedAttempt ? 'single' : 'all'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exam.id, startedAt]);

  const allQuestions: AnyQuestion[] = useMemo(() => {
    const combined: AnyQuestion[] = [...exam.part1, ...exam.part2, ...exam.part3, ...exam.part4];
    if (onlyQuestionIds && onlyQuestionIds.length > 0) {
      return combined.filter((q) => onlyQuestionIds.includes(q.id));
    }
    return combined;
  }, [exam, onlyQuestionIds]);

  const shuffledMap = useMemo(() => {
    if (!shuffleMcq) return {};
    const map: Record<string, McqOption[]> = {};
    for (const q of exam.part1) {
      map[q.id] = deterministicShuffle(q.options, `${q.id}-${startedAt}`);
    }
    return map;
  }, [exam.part1, shuffleMcq, startedAt]);

  const breakdown = useMemo(() => computeExamScore(exam, answers), [exam, answers]);

  // Timer effect
  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted]);

  // Persist draft changes
  useEffect(() => {
    if (!submitted) {
      onAnswersChange(answers, elapsed);
    }
  }, [answers, elapsed, submitted, onAnswersChange]);

  const handleFinalSubmit = () => {
    setConfirmSubmitOpen(false);
    setSubmitted(true);
    const sc = computeExamScore(exam, answers);
    const record: AttemptRecord = {
      id: `${exam.id}-${Date.now()}`,
      examId: exam.id,
      mode,
      startedAt,
      submittedAt: Date.now(),
      elapsedSeconds: elapsed,
      part1Score: sc.part1Score,
      part2Score: sc.part2Score,
      part3Score: sc.part3Score,
      part4Score: sc.part4Score,
      totalScore: sc.totalScore,
      autoGradedScore: sc.autoGradedScore,
      answers,
      wrongQuestionIds: sc.wrongQuestionIds,
    };
    onSubmitAttempt(record);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Auto-submit if exam timer hits 90 mins (only in exam mode!)
  const durationSeconds = exam.durationMinutes * 60;
  const remainingSeconds = Math.max(0, durationSeconds - elapsed);
  useEffect(() => {
    if (mode === 'exam' && !submitted && remainingSeconds === 0) {
      handleFinalSubmit();
    }
  });

  const updateAnswers = (updater: (prev: UserAnswerState) => UserAnswerState) => {
    setAnswers((prev) => {
      const next = updater(prev);
      if (submitted && submittedAttempt) {
        const sc = computeExamScore(exam, next);
        onUpdateSubmittedAttempt({
          ...submittedAttempt,
          part1Score: sc.part1Score,
          part2Score: sc.part2Score,
          part3Score: sc.part3Score,
          part4Score: sc.part4Score,
          totalScore: sc.totalScore,
          autoGradedScore: sc.autoGradedScore,
          answers: next,
          wrongQuestionIds: sc.wrongQuestionIds,
        });
      }
      return next;
    });
  };

  const handleSelectMcq = (qId: string, label: 'A' | 'B' | 'C' | 'D') => {
    updateAnswers((prev) => ({
      ...prev,
      mcq: { ...prev.mcq, [qId]: label },
    }));
  };

  const handleSelectTf = (qId: string, key: 'a' | 'b' | 'c' | 'd', val: boolean) => {
    updateAnswers((prev) => ({
      ...prev,
      tf: {
        ...prev.tf,
        [qId]: { ...(prev.tf[qId] ?? {}), [key]: val },
      },
    }));
  };

  const handleChangeShort = (qId: string, val: string) => {
    updateAnswers((prev) => ({
      ...prev,
      short: { ...prev.short, [qId]: val },
    }));
  };

  const handleChangeEssayNote = (qId: string, val: string) => {
    updateAnswers((prev) => ({
      ...prev,
      essayNotes: { ...prev.essayNotes, [qId]: val },
    }));
  };

  const handleToggleRubricStep = (qId: string, stepId: string) => {
    updateAnswers((prev) => {
      const current = prev.essayCheckedRubric[qId] ?? [];
      const nextList = current.includes(stepId)
        ? current.filter((id) => id !== stepId)
        : [...current, stepId];
      return {
        ...prev,
        essayCheckedRubric: { ...prev.essayCheckedRubric, [qId]: nextList },
      };
    });
  };

  const handleToggleCheckPractice = (qId: string, forceReveal?: boolean) => {
    updateAnswers((prev) => ({
      ...prev,
      checkedInPractice: {
        ...prev.checkedInPractice,
        [qId]: forceReveal !== undefined ? forceReveal : !prev.checkedInPractice[qId],
      },
    }));
  };

  const handleResetQuestion = (qId: string) => {
    updateAnswers((prev) => {
      const mcq = { ...prev.mcq };
      const tf = { ...prev.tf };
      const short = { ...prev.short };
      const essayNotes = { ...prev.essayNotes };
      const essayCheckedRubric = { ...prev.essayCheckedRubric };
      const checkedInPractice = { ...prev.checkedInPractice };
      delete mcq[qId];
      delete tf[qId];
      delete short[qId];
      delete essayNotes[qId];
      delete essayCheckedRubric[qId];
      delete checkedInPractice[qId];
      return {
        ...prev,
        mcq,
        tf,
        short,
        essayNotes,
        essayCheckedRubric,
        checkedInPractice,
      };
    });
  };

  const handleToggleFlag = (qId: string) => {
    updateAnswers((prev) => ({
      ...prev,
      flagged: { ...prev.flagged, [qId]: !prev.flagged[qId] },
    }));
  };

  const isQuestionAnswered = (q: AnyQuestion): boolean => {
    if (q.part === 1) return Boolean(answers.mcq[q.id]);
    if (q.part === 2) return Object.keys(answers.tf[q.id] ?? {}).length === 4;
    if (q.part === 3) return Boolean(answers.short[q.id]?.trim());
    return (
      Boolean(answers.essayNotes[q.id]?.trim()) ||
      (answers.essayCheckedRubric[q.id]?.length ?? 0) > 0
    );
  };

  const filteredQuestions = useMemo(() => {
    return allQuestions.filter((q) => {
      if (partFilter === 'all') return true;
      if (partFilter === 'flagged') return Boolean(answers.flagged[q.id]);
      if (partFilter === 'wrong') return breakdown.wrongQuestionIds.includes(q.id);
      return q.part.toString() === partFilter;
    });
  }, [allQuestions, partFilter, answers.flagged, breakdown.wrongQuestionIds]);

  const currentQuestion = useMemo(() => {
    if (filteredQuestions.length === 0) return null;
    if (activeQuestionId) {
      const found = filteredQuestions.find((q) => q.id === activeQuestionId);
      if (found) return found;
    }
    return filteredQuestions[0];
  }, [filteredQuestions, activeQuestionId]);

  const currentIndex = useMemo(() => {
    if (!currentQuestion) return -1;
    return filteredQuestions.findIndex((q) => q.id === currentQuestion.id);
  }, [filteredQuestions, currentQuestion]);

  const selectPartFilter = (nextPart: PartFilter) => {
    setPartFilter(nextPart);
    setActiveQuestionId('');
  };

  const handlePrevQuestion = () => {
    if (currentIndex > 0) {
      setActiveQuestionId(filteredQuestions[currentIndex - 1].id);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex >= 0 && currentIndex < filteredQuestions.length - 1) {
      setActiveQuestionId(filteredQuestions[currentIndex + 1].id);
    }
  };

  const jumpToQuestion = (qId: string) => {
    setMobilePaletteOpen(false);
    if (viewMode === 'single') {
      const inCurrentFilter = filteredQuestions.some((q) => q.id === qId);
      if (!inCurrentFilter) {
        setPartFilter('all');
      }
      setActiveQuestionId(qId);
      return;
    }
    const el = document.getElementById(`q-${qId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setPartFilter('all');
      setTimeout(() => {
        document.getElementById(`q-${qId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  const partSectionInfo: Record<number, { title: string; subtitle: string }> = {
    1: {
      title: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (3,0 điểm)',
      subtitle: 'Thí sinh trả lời từ câu 1 đến câu 12. Mỗi câu trả lời đúng được 0,25 điểm.',
    },
    2: {
      title: 'PHẦN II. Câu trắc nghiệm đúng sai (2,0 điểm)',
      subtitle:
        'Trong mỗi ý a), b), c), d) ở mỗi câu, chọn Đúng hoặc Sai. Đúng 1 ý: 0,1đ; 2 ý: 0,25đ; 3 ý: 0,5đ; 4 ý: 1,0đ.',
    },
    3: {
      title: 'PHẦN III. Câu trắc nghiệm trả lời ngắn (2,0 điểm)',
      subtitle: 'Thí sinh trả lời từ câu 1 đến câu 4. Mỗi câu trả lời đúng được 0,5 điểm.',
    },
    4: {
      title: 'PHẦN IV. Tự luận (3,0 điểm)',
      subtitle:
        'Trình bày lời giải chi tiết vào giấy làm bài, sau đó đối chiếu đáp án và tự chấm điểm theo từng ý barem.',
    },
  };

  const renderPaletteContent = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Bảng câu hỏi ({allQuestions.length} câu)
        </h3>
        <span className="text-xs font-semibold text-indigo-600">
          Đã làm: {breakdown.answeredCount}/{allQuestions.length}
        </span>
      </div>

      {[1, 2, 3, 4].map((partNum) => {
        const qs = allQuestions.filter((q) => q.part === partNum);
        if (qs.length === 0) return null;
        return (
          <div key={partNum}>
            <div className="text-[11px] font-bold text-slate-600 mb-1.5">
              Phần {partNum === 1 ? 'I' : partNum === 2 ? 'II' : partNum === 3 ? 'III' : 'IV'}
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {qs.map((q) => {
                const done = isQuestionAnswered(q);
                const flagged = Boolean(answers.flagged[q.id]);
                const revealed = submitted || (mode === 'practice' && answers.checkedInPractice[q.id]);
                const isWrong =
                  revealed && q.part !== 4 && breakdown.wrongQuestionIds.includes(q.id);
                const isRight = revealed && q.part !== 4 && !isWrong;
                const isCurrent = viewMode === 'single' && currentQuestion?.id === q.id;

                let cls = 'border-slate-200 bg-white text-slate-700 hover:border-indigo-400';
                if (isRight) {
                  cls = 'border-emerald-500 bg-emerald-500 text-white';
                } else if (isWrong) {
                  cls = 'border-rose-400 bg-rose-50 text-rose-700';
                } else if (done) {
                  cls = 'border-indigo-600 bg-indigo-600 text-white';
                }
                if (isCurrent) {
                  cls += ' ring-2 ring-indigo-400 ring-offset-1';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => jumpToQuestion(q.id)}
                    className={`relative h-8 rounded-lg border text-xs font-bold transition-all cursor-pointer ${cls}`}
                  >
                    {q.number}
                    {flagged && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 border border-white" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-1.5 text-[11px] text-slate-500">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-indigo-600 inline-block" /> Đã chọn
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-amber-400 inline-block" /> Đánh dấu
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> Đúng
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-rose-100 border border-rose-400 inline-block" /> Chưa đúng
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-2xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{isTeacherReview ? 'Quay lại GV' : 'Chọn đề'}</span>
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm sm:text-base text-slate-900 truncate">
                  {exam.code}
                </span>
                <span
                  className={`hidden sm:inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-bold ${
                    mode === 'exam'
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'bg-teal-100 text-teal-700'
                  }`}
                >
                  {mode === 'exam' ? 'Thi thử 90p' : 'Luyện tập'}
                </span>
                {reviewStudentLabel && (
                  <span className="inline-flex items-center rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800 truncate">
                    Bài của: {reviewStudentLabel}
                  </span>
                )}
                {onlyQuestionIds && onlyQuestionIds.length > 0 && (
                  <span className="inline-flex items-center rounded-md bg-rose-100 px-2 py-0.5 text-[11px] font-bold text-rose-700">
                    Ôn {onlyQuestionIds.length} câu sai
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-500 hidden md:block truncate">
                {exam.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Timer */}
            <div
              className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-mono font-bold ${
                mode === 'exam' && remainingSeconds < 300 && !submitted
                  ? 'border-rose-300 bg-rose-50 text-rose-700 animate-pulse'
                  : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-600" />
              {mode === 'exam' ? formatTimer(remainingSeconds) : formatTimer(elapsed)}
            </div>

            {/* Question Palette Drawer Trigger */}
            <button
              type="button"
              onClick={() => setMobilePaletteOpen(true)}
              className={`${
                viewMode === 'single' ? 'inline-flex' : 'lg:hidden inline-flex'
              } items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer`}
            >
              <ListChecks className="w-4 h-4 text-indigo-600" />
              <span className="hidden sm:inline">Bảng câu</span>
              <span>
                {breakdown.answeredCount}/{allQuestions.length}
              </span>
            </button>

            {!submitted ? (
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Nộp bài</span>
              </button>
            ) : !isTeacherReview ? (
              <button
                type="button"
                onClick={() => onRestartExam()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Làm lại</span>
              </button>
            ) : null}
          </div>
        </div>
      </header>

      {(() => {
        const canSwitchExam =
          Boolean(exams && exams.length > 0 && onSwitchExam) &&
          mode === 'practice' &&
          !submitted &&
          !isTeacherReview &&
          !onlyQuestionIds;
        const examOptions = exams && exams.length > 0 ? exams : [exam];
        const isCurrentRevealed = currentQuestion
          ? submitted || (mode === 'practice' && Boolean(answers.checkedInPractice[currentQuestion.id]))
          : false;

        return (
          <div className={`${viewMode === 'single' ? 'max-w-5xl' : 'max-w-7xl'} mx-auto px-3 sm:px-6 pt-5`}>
            {/* Submitted Result Summary Banner */}
            {submitted && (
              <section className="mb-5 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-indigo-50 p-5 sm:p-6 shadow-sm">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 mb-2">
                      <Award className="w-4 h-4" />
                      Đã hoàn thành bài làm • Thời gian: {formatTimer(elapsed)}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {reviewStudentLabel ? `Tổng điểm (${reviewStudentLabel}): ` : 'Tổng điểm của em: '}
                      <span className="text-emerald-600">{formatScoreVi(breakdown.totalScore)}</span> /
                      10,0 điểm
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600">
                      Điểm tự động (Phần I, II, III):{' '}
                      <strong>{formatScoreVi(breakdown.autoGradedScore)}/7,0</strong> • Điểm tự luận{' '}
                      {isTeacherReview ? 'giáo viên chấm' : 'tự chấm'} (Phần IV):{' '}
                      <strong>{formatScoreVi(breakdown.part4Score)}/3,0</strong> (Tích chọn các ý barem
                      ở Phần IV bên dưới để cập nhật tổng điểm).
                    </p>
                  </div>

                  {!isTeacherReview && (
                    <div className="flex flex-wrap gap-2.5 shrink-0">
                      {breakdown.wrongQuestionIds.length > 0 && (
                        <button
                          type="button"
                          onClick={() => onRestartExam(breakdown.wrongQuestionIds)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white px-4 py-2.5 text-xs sm:text-sm font-bold shadow-xs cursor-pointer"
                        >
                          <RotateCcw className="w-4 h-4" />
                          Làm lại {breakdown.wrongQuestionIds.length} câu chưa đúng
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onRestartExam()}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white hover:bg-indigo-50 text-indigo-700 px-4 py-2.5 text-xs sm:text-sm font-bold cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Luyện lại cả đề
                      </button>
                    </div>
                  )}
                </div>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-xl bg-white border border-slate-200 p-3">
                    <div className="text-[11px] font-semibold text-slate-500">Phần I (12 câu)</div>
                    <div className="text-lg font-extrabold text-slate-900 mt-0.5">
                      {formatScoreVi(breakdown.part1Score)} / 3,0đ
                    </div>
                    <div className="text-[11px] text-emerald-700 font-medium">
                      Đúng {breakdown.part1CorrectCount}/12 câu
                    </div>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-3">
                    <div className="text-[11px] font-semibold text-slate-500">Phần II (Đúng/Sai)</div>
                    <div className="text-lg font-extrabold text-slate-900 mt-0.5">
                      {formatScoreVi(breakdown.part2Score)} / 2,0đ
                    </div>
                    <div className="text-[11px] text-emerald-700 font-medium">
                      Đúng {breakdown.part2SubCorrectCount}/8 ý
                    </div>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-3">
                    <div className="text-[11px] font-semibold text-slate-500">Phần III (Trả lời ngắn)</div>
                    <div className="text-lg font-extrabold text-slate-900 mt-0.5">
                      {formatScoreVi(breakdown.part3Score)} / 2,0đ
                    </div>
                    <div className="text-[11px] text-emerald-700 font-medium">
                      Đúng {breakdown.part3CorrectCount}/4 câu
                    </div>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-3">
                    <div className="text-[11px] font-semibold text-slate-500">Phần IV (Tự luận)</div>
                    <div className="text-lg font-extrabold text-indigo-700 mt-0.5">
                      {formatScoreVi(breakdown.part4Score)} / 3,0đ
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">Tự chấm theo barem</div>
                  </div>
                </div>
              </section>
            )}

            {/* Compact Filter & Selector Card */}
            <section className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3.5">
              {/* Row 1: 3 Dropdowns */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="ws-select-exam"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    Chọn đề ôn tập
                  </label>
                  <select
                    id="ws-select-exam"
                    value={exam.id}
                    disabled={!canSwitchExam}
                    onChange={(e) => {
                      if (canSwitchExam && onSwitchExam) {
                        onSwitchExam(e.target.value as ExamId, viewMode);
                      }
                    }}
                    className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-50 disabled:text-slate-600 cursor-pointer disabled:cursor-default truncate"
                  >
                    {examOptions.map((ex) => {
                      const totalQ =
                        ex.part1.length + ex.part2.length + ex.part3.length + ex.part4.length;
                      return (
                        <option key={ex.id} value={ex.id}>
                          {ex.code.replace('ĐỀ SỐ ', 'Đề số ')} · {totalQ} câu
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="ws-select-filter"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    Bộ lọc câu hỏi
                  </label>
                  <select
                    id="ws-select-filter"
                    value={partFilter}
                    onChange={(e) => selectPartFilter(e.target.value as PartFilter)}
                    className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 cursor-pointer truncate"
                  >
                    <option value="all">Tất cả ({allQuestions.length} câu)</option>
                    <option value="1">
                      Phần I · Trắc nghiệm ({allQuestions.filter((q) => q.part === 1).length})
                    </option>
                    <option value="2">
                      Phần II · Đúng/Sai ({allQuestions.filter((q) => q.part === 2).length})
                    </option>
                    <option value="3">
                      Phần III · Trả lời ngắn ({allQuestions.filter((q) => q.part === 3).length})
                    </option>
                    <option value="4">
                      Phần IV · Tự luận ({allQuestions.filter((q) => q.part === 4).length})
                    </option>
                    <option value="flagged">
                      Đã đánh dấu ({Object.values(answers.flagged).filter(Boolean).length})
                    </option>
                    {submitted && (
                      <option value="wrong">
                        Chưa đúng ({breakdown.wrongQuestionIds.length})
                      </option>
                    )}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="ws-select-question"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    Chọn câu hỏi
                  </label>
                  <select
                    id="ws-select-question"
                    value={currentQuestion?.id ?? ''}
                    disabled={filteredQuestions.length === 0}
                    onChange={(e) => {
                      const qId = e.target.value;
                      if (viewMode === 'single') {
                        setActiveQuestionId(qId);
                      } else {
                        jumpToQuestion(qId);
                      }
                    }}
                    className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 cursor-pointer disabled:bg-slate-50 truncate"
                  >
                    {filteredQuestions.length === 0 ? (
                      <option value="">Không có câu phù hợp</option>
                    ) : (
                      filteredQuestions.map((q) => {
                        const pShort =
                          q.part === 1
                            ? 'P.I'
                            : q.part === 2
                              ? 'P.II'
                              : q.part === 3
                                ? 'P.III'
                                : 'P.IV';
                        const mark = isQuestionAnswered(q) ? ' ✓' : '';
                        return (
                          <option key={q.id} value={q.id}>
                            Câu {q.number} ({pShort}) · {q.topic}
                            {mark}
                          </option>
                        );
                      })
                    )}
                  </select>
                </div>
              </div>

              {/* Row 2: Part Pills + View Mode Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: 'all', label: `Tất cả (${allQuestions.length})` },
                      { id: '1', label: 'Phần I · Trắc nghiệm' },
                      { id: '2', label: 'Phần II · Đúng/Sai' },
                      { id: '3', label: 'Phần III · Trả lời ngắn' },
                      { id: '4', label: 'Phần IV · Tự luận' },
                    ] as Array<{ id: PartFilter; label: string }>
                  ).map((tab) => {
                    const isActive = partFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => selectPartFilter(tab.id)}
                        className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          isActive
                            ? 'bg-indigo-600 text-white shadow-2xs'
                            : 'bg-indigo-50/80 text-indigo-700 hover:bg-indigo-100'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setViewMode('single')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      viewMode === 'single'
                        ? 'bg-white text-indigo-700 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Từng câu
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('all')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      viewMode === 'all'
                        ? 'bg-white text-indigo-700 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Cả đề
                  </button>
                </div>
              </div>

              {/* Row 3: Breadcrumb & Quick Reset */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-600 pt-0.5">
                {viewMode === 'single' && currentQuestion ? (
                  <span>
                    {exam.code.replace('ĐỀ SỐ ', 'Đề số ')} · Phần{' '}
                    {currentQuestion.part === 1
                      ? 'I'
                      : currentQuestion.part === 2
                        ? 'II'
                        : currentQuestion.part === 3
                          ? 'III'
                          : 'IV'}{' '}
                    · Câu {currentIndex + 1}/{filteredQuestions.length} · Đã làm{' '}
                    <strong className="text-slate-800">
                      {breakdown.answeredCount}/{allQuestions.length}
                    </strong>
                  </span>
                ) : (
                  <span>
                    {exam.code.replace('ĐỀ SỐ ', 'Đề số ')} · Đang hiển thị{' '}
                    {filteredQuestions.length}/{allQuestions.length} câu · Đã làm{' '}
                    <strong className="text-slate-800">
                      {breakdown.answeredCount}/{allQuestions.length}
                    </strong>
                  </span>
                )}

                {mode === 'practice' && !submitted && (
                  <button
                    type="button"
                    onClick={() => setAnswers(createEmptyAnswers())}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Làm mới từ đầu
                  </button>
                )}
              </div>
            </section>

            {/* Main Content */}
            {viewMode === 'single' ? (
              <div className="space-y-4">
                {!currentQuestion ? (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                    <Bookmark className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    Không có câu hỏi nào phù hợp với bộ lọc hiện tại.
                  </div>
                ) : (
                  <>
                    <QuestionCard
                      question={currentQuestion}
                      mode={mode}
                      submitted={submitted}
                      answers={answers}
                      shuffledOptions={shuffledMap[currentQuestion.id]}
                      hideInlineCheckButton={true}
                      onSelectMcq={handleSelectMcq}
                      onSelectTf={handleSelectTf}
                      onChangeShort={handleChangeShort}
                      onChangeEssayNote={handleChangeEssayNote}
                      onToggleRubricStep={handleToggleRubricStep}
                      onToggleCheckPractice={handleToggleCheckPractice}
                      onResetQuestion={handleResetQuestion}
                      onToggleFlag={handleToggleFlag}
                    />

                    {/* Single-Question Bottom Action Bar */}
                    <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-xs flex flex-wrap items-center justify-between gap-2.5">
                      <button
                        type="button"
                        disabled={currentIndex <= 0}
                        onClick={handlePrevQuestion}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-45 disabled:hover:bg-slate-50 disabled:cursor-not-allowed px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-700 transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Câu trước
                      </button>

                      <div className="flex flex-wrap items-center gap-2 ml-auto">
                        {mode === 'practice' && !submitted && (
                          <button
                            type="button"
                            onClick={() => handleToggleCheckPractice(currentQuestion.id)}
                            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                              isCurrentRevealed
                                ? 'border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700'
                                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
                            }`}
                          >
                            {isCurrentRevealed ? (
                              <>
                                <EyeOff className="w-4 h-4" />
                                Ẩn đáp án
                              </>
                            ) : currentQuestion.part === 4 ? (
                              <>
                                <Sparkles className="w-4 h-4" />
                                Xem đáp án &amp; Barem
                              </>
                            ) : (
                              <>
                                <HelpCircle className="w-4 h-4" />
                                Kiểm tra đáp án
                              </>
                            )}
                          </button>
                        )}

                        <button
                          type="button"
                          disabled={currentIndex >= filteredQuestions.length - 1}
                          onClick={handleNextQuestion}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 disabled:opacity-45 disabled:hover:bg-indigo-50 disabled:cursor-not-allowed px-3.5 py-2 text-xs sm:text-sm font-bold text-indigo-700 transition-colors cursor-pointer"
                        >
                          Câu tiếp
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              /* Full Exam 2-Column Layout */
              <div className="flex flex-col lg:flex-row items-start gap-6">
                <div className="flex-1 min-w-0 w-full space-y-6">
                  {filteredQuestions.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                      <Bookmark className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                      Không có câu hỏi nào phù hợp với bộ lọc hiện tại.
                    </div>
                  ) : (
                    filteredQuestions.map((q, idx) => {
                      const prevPart = idx > 0 ? filteredQuestions[idx - 1].part : null;
                      const showPartHeader = q.part !== prevPart;
                      return (
                        <React.Fragment key={q.id}>
                          {showPartHeader && (
                            <div className="rounded-2xl border border-indigo-200/70 bg-gradient-to-r from-indigo-600 to-indigo-700 px-5 py-3.5 text-white shadow-xs">
                              <h2 className="text-sm sm:text-base font-bold">
                                {partSectionInfo[q.part].title}
                              </h2>
                              <p className="text-xs text-indigo-100 mt-0.5">
                                {partSectionInfo[q.part].subtitle}
                              </p>
                            </div>
                          )}
                          <QuestionCard
                            question={q}
                            mode={mode}
                            submitted={submitted}
                            answers={answers}
                            shuffledOptions={shuffledMap[q.id]}
                            onSelectMcq={handleSelectMcq}
                            onSelectTf={handleSelectTf}
                            onChangeShort={handleChangeShort}
                            onChangeEssayNote={handleChangeEssayNote}
                            onToggleRubricStep={handleToggleRubricStep}
                            onToggleCheckPractice={handleToggleCheckPractice}
                            onResetQuestion={handleResetQuestion}
                            onToggleFlag={handleToggleFlag}
                          />
                        </React.Fragment>
                      );
                    })
                  )}
                </div>

                {/* Desktop Right Sticky Navigator */}
                <aside className="hidden lg:block w-72 shrink-0 sticky top-22 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-4">
                  {renderPaletteContent()}

                  {!submitted ? (
                    <button
                      type="button"
                      onClick={() => setConfirmSubmitOpen(true)}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm py-2.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      Nộp bài &amp; Chấm điểm
                    </button>
                  ) : (
                    <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-center">
                      <div className="text-xs font-semibold text-emerald-700">Tổng điểm hiện tại</div>
                      <div className="text-2xl font-extrabold text-emerald-700">
                        {formatScoreVi(breakdown.totalScore)} / 10
                      </div>
                    </div>
                  )}
                </aside>
              </div>
            )}
          </div>
        );
      })()}

      {/* Mobile Question Palette Drawer */}
      {mobilePaletteOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex justify-end"
          onClick={() => setMobilePaletteOpen(false)}
        >
          <div
            className="w-80 max-w-full bg-white h-full p-5 overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <span className="font-bold text-slate-900">Điều hướng câu hỏi</span>
              <button
                type="button"
                onClick={() => setMobilePaletteOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderPaletteContent()}

            {!submitted ? (
              <button
                type="button"
                onClick={() => {
                  setMobilePaletteOpen(false);
                  setConfirmSubmitOpen(true);
                }}
                className="mt-5 w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm py-2.5 shadow-xs transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                Nộp bài &amp; Chấm điểm
              </button>
            ) : (
              <div className="mt-5 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-center">
                <div className="text-xs font-semibold text-emerald-700">Tổng điểm hiện tại</div>
                <div className="text-2xl font-extrabold text-emerald-700">
                  {formatScoreVi(breakdown.totalScore)} / 10
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {confirmSubmitOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
          onClick={() => setConfirmSubmitOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">Xác nhận nộp bài?</h3>
                <p className="text-xs text-slate-500">{exam.title}</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              Em đã hoàn thành <strong>{breakdown.answeredCount}</strong> /{' '}
              <strong>{allQuestions.length}</strong> câu hỏi. Sau khi nộp bài, hệ thống sẽ chấm tự
              động Phần I, II, III và mở hướng dẫn chấm chi tiết cho toàn bộ đề.
            </p>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Làm tiếp
              </button>
              <button
                type="button"
                onClick={handleFinalSubmit}
                className="rounded-xl bg-indigo-600 hover:bg-indigo-700 px-5 py-2 text-sm font-bold text-white shadow-xs cursor-pointer"
              >
                Nộp bài ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

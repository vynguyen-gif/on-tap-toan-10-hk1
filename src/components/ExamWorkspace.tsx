import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Bookmark,
  CheckCircle2,
  Clock,
  Filter,
  ListChecks,
  RotateCcw,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import type {
  AnyQuestion,
  AttemptRecord,
  ExamData,
  McqOption,
  PracticeMode,
  UserAnswerState,
} from '../types/exam';
import { QuestionCard } from './QuestionCard';
import { computeExamScore, createEmptyAnswers, formatScoreVi } from '../utils/grading';

interface ExamWorkspaceProps {
  exam: ExamData;
  mode: PracticeMode;
  initialAnswers: UserAnswerState;
  initialElapsedSeconds: number;
  startedAt: number;
  submittedAttempt?: AttemptRecord | null;
  shuffleMcq?: boolean;
  onlyQuestionIds?: string[];
  isTeacherReview?: boolean;
  reviewStudentLabel?: string;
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
  exam,
  mode,
  initialAnswers,
  initialElapsedSeconds,
  startedAt,
  submittedAttempt,
  shuffleMcq = false,
  onlyQuestionIds,
  isTeacherReview = false,
  reviewStudentLabel,
  onAnswersChange,
  onSubmitAttempt,
  onUpdateSubmittedAttempt,
  onRestartExam,
  onBackHome,
}) => {
  const [answers, setAnswers] = useState<UserAnswerState>(initialAnswers);
  const [elapsed, setElapsed] = useState<number>(initialElapsedSeconds);
  const [submitted, setSubmitted] = useState<boolean>(Boolean(submittedAttempt));
  const [partFilter, setPartFilter] = useState<PartFilter>('all');
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);

  // Sync only when switching exams or starting a new attempt
  useEffect(() => {
    setAnswers(initialAnswers);
    setElapsed(initialElapsedSeconds);
    setSubmitted(Boolean(submittedAttempt));
    setPartFilter('all');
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

  const jumpToQuestion = (qId: string) => {
    setMobilePaletteOpen(false);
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

                let cls = 'border-slate-200 bg-white text-slate-700 hover:border-indigo-400';
                if (isRight) {
                  cls = 'border-emerald-500 bg-emerald-500 text-white';
                } else if (isWrong) {
                  cls = 'border-rose-400 bg-rose-50 text-rose-700';
                } else if (done) {
                  cls = 'border-indigo-600 bg-indigo-600 text-white';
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

            {/* Mobile Palette Button */}
            <button
              type="button"
              onClick={() => setMobilePaletteOpen(true)}
              className="lg:hidden inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              <ListChecks className="w-4 h-4 text-indigo-600" />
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

      <div className="max-w-7xl mx-auto px-3 sm:px-6 pt-6">
        {/* Submitted Result Summary Banner */}
        {submitted && (
          <section className="mb-6 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-indigo-50 p-5 sm:p-6 shadow-sm">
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

        {/* Filter Bar */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 mr-1">
              <Filter className="w-3.5 h-3.5" /> Lọc:
            </span>
            {(
              [
                { id: 'all', label: `Tất cả (${allQuestions.length})` },
                { id: '1', label: 'Phần I' },
                { id: '2', label: 'Phần II' },
                { id: '3', label: 'Phần III' },
                { id: '4', label: 'Phần IV' },
                {
                  id: 'flagged',
                  label: `Đánh dấu (${Object.values(answers.flagged).filter(Boolean).length})`,
                },
                ...(submitted
                  ? [{ id: 'wrong', label: `Chưa đúng (${breakdown.wrongQuestionIds.length})` }]
                  : []),
              ] as Array<{ id: PartFilter; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPartFilter(tab.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  partFilter === tab.id
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {mode === 'practice' && !submitted && (
            <button
              type="button"
              onClick={() => setAnswers(createEmptyAnswers())}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Làm mới từ đầu
            </button>
          )}
        </div>

        {/* Main 2-Column Layout */}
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
      </div>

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

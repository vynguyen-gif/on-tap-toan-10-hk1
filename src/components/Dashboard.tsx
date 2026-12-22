import React from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  History,
  KeyRound,
  LogOut,
  Play,
  RotateCcw,
  Shuffle,
  User as UserIcon,
} from 'lucide-react';
import type {
  AttemptRecord,
  DraftSession,
  ExamData,
  ExamId,
  PracticeMode,
  UserProfile,
  WorkspaceViewMode,
} from '../types/exam';
import { formatScoreVi } from '../utils/grading';

interface DashboardProps {
  user: UserProfile;
  exams: ExamData[];
  drafts: Partial<Record<ExamId, DraftSession>>;
  attempts: AttemptRecord[];
  onStartExam: (
    examId: ExamId,
    mode: PracticeMode,
    options?: {
      resume?: boolean;
      shuffleMcq?: boolean;
      onlyQuestionIds?: string[];
      viewMode?: WorkspaceViewMode;
    }
  ) => void;
  onReviewAttempt: (attempt: AttemptRecord) => void;
  onOpenChangePassword: () => void;
  onLogout: () => void;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}p ${s.toString().padStart(2, '0')}s`;
}

function formatDateTime(ts: number): string {
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(ts));
}

export const Dashboard: React.FC<DashboardProps> = ({
  user,
  exams,
  drafts,
  attempts,
  onStartExam,
  onReviewAttempt,
  onOpenChangePassword,
  onLogout,
}) => {
  const [selectedExamId, setSelectedExamId] = React.useState<ExamId>(exams[0]?.id ?? 'de-01');
  const [selectedAction, setSelectedAction] = React.useState<'practice' | 'exam' | 'wrong'>(
    'practice'
  );
  const [selectedViewMode, setSelectedViewMode] = React.useState<WorkspaceViewMode>('single');
  const [shuffleMcq, setShuffleMcq] = React.useState(false);

  const selectedExam = exams.find((e) => e.id === selectedExamId) ?? exams[0];
  const examAttempts = selectedExam ? attempts.filter((a) => a.examId === selectedExam.id) : [];
  const latestAttempt = examAttempts[0];
  const bestScore =
    examAttempts.length > 0 ? Math.max(...examAttempts.map((a) => a.totalScore)) : null;
  const draft = selectedExam ? drafts[selectedExam.id] : undefined;
  const wrongCount = latestAttempt?.wrongQuestionIds.length ?? 0;
  const effectiveAction =
    selectedAction === 'wrong' && wrongCount === 0 ? 'practice' : selectedAction;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-indigo-50/30">
      {/* Compact Top Bar */}
      <header className="border-b border-slate-200/80 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
              Ôn tập Cuối Học kì I – <span className="text-indigo-600">Toán 10</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-xl border border-indigo-200/80 bg-indigo-50/60 px-3 py-1.5 text-xs font-semibold text-indigo-900">
              <UserIcon className="w-3.5 h-3.5 text-indigo-600" />
              <span>{user.fullName}</span>
              {user.className && (
                <span className="rounded-md bg-white px-1.5 py-0.5 text-[11px] font-bold text-indigo-700 border border-indigo-100">
                  {user.className}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenChangePassword}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-600 cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" />
              Đổi mật khẩu
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50/60 hover:bg-rose-100 px-2.5 py-1.5 text-xs font-semibold text-rose-700 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Đăng xuất
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Unified Compact Exam Dropdown Selector Card */}
        {selectedExam && (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
            {/* 3 Dropdowns Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div>
                <label
                  htmlFor="stu-select-exam"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  Chọn đề ôn tập
                </label>
                <select
                  id="stu-select-exam"
                  value={selectedExam.id}
                  onChange={(e) => setSelectedExamId(e.target.value as ExamId)}
                  className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 cursor-pointer truncate"
                >
                  {exams.map((ex) => {
                    const exAtt = attempts.filter((a) => a.examId === ex.id);
                    const exBest =
                      exAtt.length > 0 ? Math.max(...exAtt.map((a) => a.totalScore)) : null;
                    const exDraft = drafts[ex.id];
                    const statusSuffix = exDraft
                      ? 'Đang làm dở'
                      : exBest !== null
                        ? `Cao nhất ${formatScoreVi(exBest)}đ`
                        : 'Chưa làm';
                    return (
                      <option key={ex.id} value={ex.id}>
                        {ex.code.replace('ĐỀ SỐ ', 'Đề số ')} · {statusSuffix}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label
                  htmlFor="stu-select-mode"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  Chế độ làm bài
                </label>
                <select
                  id="stu-select-mode"
                  value={effectiveAction}
                  onChange={(e) => {
                    const next = e.target.value as 'practice' | 'exam' | 'wrong';
                    setSelectedAction(next);
                    if (next === 'exam') {
                      setSelectedViewMode('all');
                    } else {
                      setSelectedViewMode('single');
                    }
                  }}
                  className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 cursor-pointer truncate"
                >
                  <option value="practice">Luyện tập tự do (không giới hạn giờ)</option>
                  <option value="exam">Thi thử tính giờ (90 phút)</option>
                  {wrongCount > 0 && (
                    <option value="wrong">Ôn lại {wrongCount} câu chưa đúng</option>
                  )}
                </select>
              </div>

              <div>
                <label
                  htmlFor="stu-select-view"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  Cách hiển thị
                </label>
                <select
                  id="stu-select-view"
                  value={selectedViewMode}
                  onChange={(e) => setSelectedViewMode(e.target.value as WorkspaceViewMode)}
                  className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 cursor-pointer truncate"
                >
                  <option value="single">Từng câu một (gọn)</option>
                  <option value="all">Cả đề 22 câu (danh sách)</option>
                </select>
              </div>
            </div>

            {/* Selected Exam Summary Strip */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-lg bg-indigo-600 px-2.5 py-0.5 text-xs font-bold text-white">
                    {selectedExam.code}
                  </span>
                  <h2 className="text-sm sm:text-base font-bold text-slate-900">
                    {selectedExam.title}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedExam.topics.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-white border border-slate-200/80 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-2 rounded-xl bg-white border border-slate-200/80 px-3.5 py-2">
                {bestScore !== null ? (
                  <>
                    <div className="text-[11px] font-semibold text-emerald-700">
                      Cao nhất ({examAttempts.length} lượt)
                    </div>
                    <div className="text-lg font-extrabold text-emerald-700">
                      {formatScoreVi(bestScore)}/10
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-[11px] font-semibold text-slate-500">Trạng thái</div>
                    <div className="text-xs font-bold text-slate-700">Chưa làm</div>
                  </>
                )}
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
              <label className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={shuffleMcq}
                  onChange={(e) => setShuffleMcq(e.target.checked)}
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <Shuffle className="w-3.5 h-3.5 text-slate-500" />
                Trộn đáp án A/B/C/D
              </label>

              <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
                {draft && (
                  <button
                    type="button"
                    onClick={() =>
                      onStartExam(selectedExam.id, draft.mode, {
                        resume: true,
                        viewMode: selectedViewMode,
                      })
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs sm:text-sm py-2.5 px-4 shadow-xs transition-colors cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    Tiếp tục bài đang làm ({draft.mode === 'exam' ? 'Thi thử' : 'Luyện tập'})
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    if (effectiveAction === 'wrong' && latestAttempt) {
                      onStartExam(selectedExam.id, 'practice', {
                        shuffleMcq,
                        onlyQuestionIds: latestAttempt.wrongQuestionIds,
                        viewMode: selectedViewMode,
                      });
                    } else {
                      onStartExam(
                        selectedExam.id,
                        effectiveAction === 'exam' ? 'exam' : 'practice',
                        {
                          shuffleMcq,
                          viewMode: selectedViewMode,
                        }
                      );
                    }
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl text-white font-bold text-xs sm:text-sm py-2.5 px-5 shadow-xs transition-colors cursor-pointer ${
                    effectiveAction === 'wrong'
                      ? 'bg-rose-600 hover:bg-rose-700'
                      : 'bg-indigo-600 hover:bg-indigo-700'
                  }`}
                >
                  {effectiveAction === 'exam' ? (
                    <>
                      <Clock className="w-4 h-4" />
                      Bắt đầu thi thử 90 phút
                    </>
                  ) : effectiveAction === 'wrong' ? (
                    <>
                      <RotateCcw className="w-4 h-4" />
                      Ôn lại {wrongCount} câu chưa đúng
                    </>
                  ) : (
                    <>
                      <BookOpen className="w-4 h-4" />
                      {examAttempts.length > 0 ? 'Luyện tập lại' : 'Bắt đầu luyện tập'}
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Attempt History */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <History className="w-5 h-5 text-indigo-600" />
              Lịch sử làm bài của em ({attempts.length})
            </h2>
          </div>

          {attempts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 py-8 px-4 text-center text-sm text-slate-500">
              <Award className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              Chưa có lượt nộp bài nào. Hãy chọn một đề ở trên để bắt đầu luyện tập!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold uppercase text-slate-500">
                    <th className="py-2.5 pr-4">Đề thi</th>
                    <th className="py-2.5 px-3">Chế độ</th>
                    <th className="py-2.5 px-3">Thời gian</th>
                    <th className="py-2.5 px-3">Trắc nghiệm (7đ)</th>
                    <th className="py-2.5 px-3">Tự luận (3đ)</th>
                    <th className="py-2.5 px-3">Tổng điểm</th>
                    <th className="py-2.5 pl-3 text-right">Xem lại</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {attempts.map((att) => {
                    const ex = exams.find((e) => e.id === att.examId);
                    return (
                      <tr key={att.id} className="hover:bg-slate-50/80">
                        <td className="py-3 pr-4 font-semibold text-slate-800 whitespace-nowrap">
                          <div>{ex?.code ?? att.examId}</div>
                          <div className="text-[11px] font-normal text-slate-400">
                            {formatDateTime(att.submittedAt)}
                          </div>
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-semibold ${
                              att.mode === 'exam'
                                ? 'bg-indigo-50 text-indigo-700'
                                : 'bg-teal-50 text-teal-700'
                            }`}
                          >
                            {att.mode === 'exam' ? 'Thi thử' : 'Luyện tập'}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-xs text-slate-600 font-mono whitespace-nowrap">
                          {formatDuration(att.elapsedSeconds)}
                        </td>
                        <td className="py-3 px-3 font-mono text-slate-700">
                          {formatScoreVi(att.autoGradedScore)}/7
                        </td>
                        <td className="py-3 px-3 font-mono text-slate-700">
                          {formatScoreVi(att.part4Score)}/3
                        </td>
                        <td className="py-3 px-3">
                          <span className="inline-flex items-center gap-1 font-extrabold text-emerald-700">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {formatScoreVi(att.totalScore)}/10
                          </span>
                        </td>
                        <td className="py-3 pl-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onReviewAttempt(att)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            Xem bài
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

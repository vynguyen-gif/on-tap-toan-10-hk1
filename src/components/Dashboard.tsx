import React from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  History,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Target,
  Trash2,
} from 'lucide-react';
import type { AttemptRecord, ExamData, ExamId, PracticeMode } from '../types/exam';
import type { DraftSession } from '../utils/storage';
import { formatScoreVi } from '../utils/grading';

interface DashboardProps {
  exams: ExamData[];
  drafts: Partial<Record<ExamId, DraftSession>>;
  attempts: AttemptRecord[];
  onStartExam: (
    examId: ExamId,
    mode: PracticeMode,
    options?: { resume?: boolean; shuffleMcq?: boolean; onlyQuestionIds?: string[] }
  ) => void;
  onReviewAttempt: (attempt: AttemptRecord) => void;
  onClearHistory: () => void;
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
  exams,
  drafts,
  attempts,
  onStartExam,
  onReviewAttempt,
  onClearHistory,
}) => {
  const [shuffleMap, setShuffleMap] = React.useState<Record<ExamId, boolean>>({
    'de-01': false,
    'de-02': false,
    'de-03': false,
    'de-04': false,
  });

  const totalAttempts = attempts.length;
  const bestOverall =
    attempts.length > 0 ? Math.max(...attempts.map((a) => a.totalScore)) : null;

  const totalFigures = exams.reduce((sum, ex) => {
    const allQ = [...ex.part1, ...ex.part2, ...ex.part3, ...ex.part4];
    return sum + allQ.filter((q) => Boolean(q.figureId)).length;
  }, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-indigo-50/30">
      {/* Hero Banner */}
      <header className="relative overflow-hidden border-b border-slate-200/80 bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(79,70,229,0.08),_transparent_55%)] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 relative">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-200/80 px-3 py-1 text-xs font-semibold text-indigo-700 mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Năm học 2026 – 2027 • Bộ 4 Đề Chuẩn Cấu Trúc Mới
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Ôn tập Cuối Học kì I – <span className="text-indigo-600">Toán 10</span>
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                Hệ thống luyện tập tương tác đầy đủ <strong>4 đề thi (88 câu hỏi)</strong> kèm{' '}
                <strong>{totalFigures} hình vẽ hình học trực quan</strong>, lời giải từng bước và thang
                điểm chi tiết. Em có thể chọn từng đề để luyện tập tự do hoặc thi thử 90 phút lặp đi lặp
                lại nhiều lần.
              </p>
            </div>

            {/* Quick Summary Stats */}
            <div className="grid grid-cols-3 gap-3 shrink-0">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-center">
                <div className="text-xl sm:text-2xl font-extrabold text-indigo-600">4 Đề</div>
                <div className="text-[11px] font-medium text-slate-500 mt-0.5">88 câu đầy đủ</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-center">
                <div className="text-xl sm:text-2xl font-extrabold text-emerald-600">
                  {totalAttempts}
                </div>
                <div className="text-[11px] font-medium text-slate-500 mt-0.5">Lượt đã luyện</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-center">
                <div className="text-xl sm:text-2xl font-extrabold text-amber-600">
                  {bestOverall !== null ? `${formatScoreVi(bestOverall)}đ` : '—'}
                </div>
                <div className="text-[11px] font-medium text-slate-500 mt-0.5">Điểm cao nhất</div>
              </div>
            </div>
          </div>

          {/* Exam Structure Strip */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 px-3 py-2">
              <span className="font-bold text-slate-800">Phần I (3,0đ):</span>{' '}
              <span className="text-slate-600">12 câu Trắc nghiệm</span>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 px-3 py-2">
              <span className="font-bold text-slate-800">Phần II (2,0đ):</span>{' '}
              <span className="text-slate-600">2 câu Đúng/Sai (8 ý)</span>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 px-3 py-2">
              <span className="font-bold text-slate-800">Phần III (2,0đ):</span>{' '}
              <span className="text-slate-600">4 câu Trả lời ngắn</span>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 px-3 py-2">
              <span className="font-bold text-slate-800">Phần IV (3,0đ):</span>{' '}
              <span className="text-slate-600">4 câu Tự luận (có barem)</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* 4 Exam Cards */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              Chọn đề ôn tập
            </h2>
            <span className="text-xs text-slate-500">
              Tiến độ làm bài tự động lưu trên trình duyệt
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {exams.map((exam) => {
              const examAttempts = attempts.filter((a) => a.examId === exam.id);
              const latestAttempt = examAttempts[0];
              const bestScore =
                examAttempts.length > 0
                  ? Math.max(...examAttempts.map((a) => a.totalScore))
                  : null;
              const draft = drafts[exam.id];
              const figCount = [...exam.part1, ...exam.part2, ...exam.part3, ...exam.part4].filter(
                (q) => Boolean(q.figureId)
              ).length;
              const wrongCount = latestAttempt?.wrongQuestionIds.length ?? 0;

              return (
                <div
                  key={exam.id}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-flex items-center rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-bold text-white">
                          {exam.code}
                        </span>
                        <h3 className="mt-2.5 text-lg font-bold text-slate-900">
                          {exam.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          22 câu hỏi • 90 phút • {figCount} hình vẽ minh họa
                        </p>
                      </div>

                      {bestScore !== null ? (
                        <div className="text-right shrink-0 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-1.5">
                          <div className="text-[10px] font-semibold uppercase tracking-wide text-emerald-700">
                            Cao nhất
                          </div>
                          <div className="text-lg font-extrabold text-emerald-700">
                            {formatScoreVi(bestScore)}/10
                          </div>
                        </div>
                      ) : (
                        <div className="text-right shrink-0 rounded-xl bg-slate-50 border border-slate-200 px-3 py-1.5">
                          <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                            Lượt làm
                          </div>
                          <div className="text-sm font-bold text-slate-700">Chưa làm</div>
                        </div>
                      )}
                    </div>

                    {/* Topic Pills */}
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {exam.topics.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Shuffle Option for Repeated Practice */}
                    <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 border border-slate-100 px-3 py-2">
                      <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={shuffleMap[exam.id]}
                          onChange={(e) =>
                            setShuffleMap((prev) => ({
                              ...prev,
                              [exam.id]: e.target.checked,
                            }))
                          }
                          className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <Shuffle className="w-3.5 h-3.5 text-slate-500" />
                        Trộn đáp án A/B/C/D (chống học vẹt)
                      </label>
                      {examAttempts.length > 0 && (
                        <span className="text-[11px] font-semibold text-indigo-600">
                          Đã làm {examAttempts.length} lần
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-4 space-y-2">
                    {draft && (
                      <button
                        type="button"
                        onClick={() => onStartExam(exam.id, draft.mode, { resume: true })}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm py-2.5 px-4 shadow-xs transition-colors cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-white" />
                        Tiếp tục bài đang làm ({draft.mode === 'exam' ? 'Thi thử' : 'Luyện tập'})
                      </button>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          onStartExam(exam.id, 'practice', {
                            shuffleMcq: shuffleMap[exam.id],
                          })
                        }
                        className="flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm py-2.5 px-3 shadow-xs transition-colors cursor-pointer"
                      >
                        <Target className="w-4 h-4" />
                        {examAttempts.length > 0 ? 'Luyện tập lại' : 'Luyện tập tự do'}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onStartExam(exam.id, 'exam', {
                            shuffleMcq: shuffleMap[exam.id],
                          })
                        }
                        className="flex items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100 text-indigo-700 font-semibold text-xs sm:text-sm py-2.5 px-3 transition-colors cursor-pointer"
                      >
                        <Clock className="w-4 h-4" />
                        Thi thử 90 phút
                      </button>
                    </div>

                    {latestAttempt && wrongCount > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          onStartExam(exam.id, 'practice', {
                            shuffleMcq: shuffleMap[exam.id],
                            onlyQuestionIds: latestAttempt.wrongQuestionIds,
                          })
                        }
                        className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50/60 hover:bg-rose-100/80 text-rose-700 font-semibold text-xs py-2 px-3 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Ôn lại {wrongCount} câu chưa đúng ở lần gần nhất
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Attempt History */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <History className="w-5 h-5 text-indigo-600" />
              Lịch sử làm bài ({attempts.length})
            </h2>
            {attempts.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:text-rose-700 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Xóa lịch sử
              </button>
            )}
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

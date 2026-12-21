import React from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type {
  AnyQuestion,
  McqOption,
  PracticeMode,
  UserAnswerState,
} from '../types/exam';
import { FIGURES } from '../data/figures';
import { MathText } from './MathText';
import { GeometryFigure } from './GeometryFigure';
import { DataTableView } from './DataTableView';
import {
  countTrueFalseCorrect,
  formatScoreVi,
  isShortAnswerCorrect,
  scoreTrueFalseCount,
} from '../utils/grading';

interface QuestionCardProps {
  question: AnyQuestion;
  mode: PracticeMode;
  submitted: boolean;
  answers: UserAnswerState;
  shuffledOptions?: McqOption[];
  hideInlineCheckButton?: boolean;
  onSelectMcq: (questionId: string, label: 'A' | 'B' | 'C' | 'D') => void;
  onSelectTf: (questionId: string, key: 'a' | 'b' | 'c' | 'd', val: boolean) => void;
  onChangeShort: (questionId: string, val: string) => void;
  onChangeEssayNote: (questionId: string, val: string) => void;
  onToggleRubricStep: (questionId: string, stepId: string) => void;
  onToggleCheckPractice: (questionId: string, reveal?: boolean) => void;
  onResetQuestion: (questionId: string) => void;
  onToggleFlag: (questionId: string) => void;
}

const DISPLAY_LETTERS: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  mode,
  submitted,
  answers,
  shuffledOptions,
  hideInlineCheckButton = false,
  onSelectMcq,
  onSelectTf,
  onChangeShort,
  onChangeEssayNote,
  onToggleRubricStep,
  onToggleCheckPractice,
  onResetQuestion,
  onToggleFlag,
}) => {
  const isFlagged = Boolean(answers.flagged[question.id]);
  const isCheckedInPractice = Boolean(answers.checkedInPractice[question.id]);
  const isRevealed = submitted || (mode === 'practice' && isCheckedInPractice);
  const figure = question.figureId ? FIGURES[question.figureId] : undefined;

  // Compute current question earned score when revealed
  let statusBadge: React.ReactNode = null;
  if (isRevealed) {
    if (question.part === 1) {
      const picked = answers.mcq[question.id];
      const ok = picked === question.correctAnswer;
      statusBadge = ok ? (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="w-3.5 h-3.5" /> +{formatScoreVi(question.points)}đ
        </span>
      ) : (
        <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700 border border-rose-200">
          <XCircle className="w-3.5 h-3.5" /> {picked ? 'Chưa đúng' : 'Chưa làm'} (0đ)
        </span>
      );
    } else if (question.part === 2) {
      const cnt = countTrueFalseCorrect(question, answers.tf[question.id]);
      const pts = scoreTrueFalseCount(cnt);
      statusBadge = (
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold border ${
            cnt === 4
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : cnt > 0
                ? 'bg-amber-50 text-amber-700 border-amber-200'
                : 'bg-rose-50 text-rose-700 border-rose-200'
          }`}
        >
          Đúng {cnt}/4 ý • +{formatScoreVi(pts)}đ
        </span>
      );
    } else if (question.part === 3) {
      const ok = isShortAnswerCorrect(question, answers.short[question.id]);
      statusBadge = ok ? (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="w-3.5 h-3.5" /> +{formatScoreVi(question.points)}đ
        </span>
      ) : (
        <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700 border border-rose-200">
          <XCircle className="w-3.5 h-3.5" /> 0đ
        </span>
      );
    } else {
      const checked = answers.essayCheckedRubric[question.id] ?? [];
      const pts = question.rubric.reduce(
        (acc, r) => (checked.includes(r.id) ? acc + r.points : acc),
        0
      );
      statusBadge = (
        <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 border border-indigo-200">
          Tự chấm: {formatScoreVi(pts)} / {formatScoreVi(question.points)}đ
        </span>
      );
    }
  }

  return (
    <article
      id={`q-${question.id}`}
      className={`scroll-mt-24 rounded-2xl border bg-white p-4 sm:p-6 shadow-xs transition-all ${
        isFlagged
          ? 'border-amber-300 ring-2 ring-amber-100'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      {/* Question Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-bold text-white shadow-2xs">
            Câu {question.number}
          </span>
          <span className="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            {question.topic}
          </span>
          <span className="text-xs font-medium text-slate-400">
            ({formatScoreVi(question.points)} điểm)
          </span>
          {statusBadge}
        </div>

        <div className="flex items-center gap-1.5">
          {mode === 'practice' && isRevealed && (
            <button
              type="button"
              onClick={() => onResetQuestion(question.id)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
              title="Xóa đáp án câu này để làm lại"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Làm lại
            </button>
          )}
          <button
            type="button"
            onClick={() => onToggleFlag(question.id)}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium border transition-colors cursor-pointer ${
              isFlagged
                ? 'bg-amber-50 border-amber-300 text-amber-700'
                : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
            }`}
            title="Đánh dấu câu cần xem lại"
          >
            <Bookmark className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-500 text-amber-500' : ''}`} />
            <span className="hidden sm:inline">{isFlagged ? 'Đã đánh dấu' : 'Đánh dấu'}</span>
          </button>
        </div>
      </div>

      {/* Question Prompt + Optional Figure */}
      <div className={`flex flex-col ${figure ? 'lg:flex-row lg:items-start lg:gap-6' : ''}`}>
        <div className="flex-1 min-w-0">
          <div className="text-[15px] sm:text-base leading-relaxed text-slate-800 font-medium">
            <MathText text={question.prompt} />
          </div>

          {question.part === 4 && question.subPrompts && (
            <div className="mt-3 space-y-2 pl-1">
              {question.subPrompts.map((sp) => (
                <div key={sp.key} className="flex gap-2 text-[15px] text-slate-800">
                  <span className="font-bold text-indigo-700 shrink-0">{sp.key})</span>
                  <MathText text={sp.text} />
                </div>
              ))}
            </div>
          )}

          {question.table && <DataTableView table={question.table} />}
        </div>

        {figure && (
          <div className="mt-4 lg:mt-0 shrink-0 flex justify-center lg:justify-end">
            <GeometryFigure
              spec={figure}
              showSolutionOverlay={isRevealed}
              allowToggleOverlay={isRevealed}
            />
          </div>
        )}
      </div>

      {/* Part 1: MCQ Options */}
      {question.part === 1 && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {(shuffledOptions ?? question.options).map((opt, idx) => {
            const displayLetter = shuffledOptions ? DISPLAY_LETTERS[idx] : opt.label;
            const selected = answers.mcq[question.id] === opt.label;
            const isCorrectOpt = opt.label === question.correctAnswer;

            let cardStyle =
              'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/30 text-slate-800';
            let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';

            if (!isRevealed) {
              if (selected) {
                cardStyle = 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600 text-slate-900';
                badgeStyle = 'bg-indigo-600 text-white border-indigo-600';
              }
            } else {
              if (isCorrectOpt) {
                cardStyle = 'border-emerald-500 bg-emerald-50/80 ring-1 ring-emerald-500 text-emerald-950';
                badgeStyle = 'bg-emerald-600 text-white border-emerald-600';
              } else if (selected && !isCorrectOpt) {
                cardStyle = 'border-rose-400 bg-rose-50/80 ring-1 ring-rose-400 text-rose-950';
                badgeStyle = 'bg-rose-600 text-white border-rose-600';
              } else {
                cardStyle = 'border-slate-200 bg-slate-50/50 text-slate-500';
              }
            }

            return (
              <button
                key={opt.label}
                type="button"
                disabled={submitted}
                onClick={() => onSelectMcq(question.id, opt.label)}
                className={`group flex items-center gap-3 rounded-xl border p-3 text-left transition-all ${
                  submitted ? 'cursor-default' : 'cursor-pointer'
                } ${cardStyle}`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold transition-colors ${badgeStyle}`}
                >
                  {displayLetter}
                </span>
                <span className="text-[14.5px] leading-snug">
                  <MathText text={opt.content} />
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Part 2: True / False Sub-items */}
      {question.part === 2 && (
        <div className="mt-4 space-y-2.5">
          {question.items.map((item) => {
            const val = answers.tf[question.id]?.[item.key];
            const isItemCorrect = val === item.isTrue;

            return (
              <div
                key={item.key}
                className={`rounded-xl border p-3.5 transition-colors ${
                  isRevealed
                    ? isItemCorrect
                      ? 'border-emerald-200 bg-emerald-50/40'
                      : 'border-rose-200 bg-rose-50/40'
                    : 'border-slate-200 bg-slate-50/50'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex gap-2 text-[14.5px] leading-relaxed text-slate-800">
                    <span className="font-bold text-indigo-700 shrink-0">{item.key})</span>
                    <MathText text={item.statement} />
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    {[
                      { label: 'Đúng', value: true },
                      { label: 'Sai', value: false },
                    ].map((btn) => {
                      const active = val === btn.value;
                      let btnCls = 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100';
                      if (!isRevealed) {
                        if (active) {
                          btnCls = btn.value
                            ? 'border-emerald-600 bg-emerald-600 text-white shadow-2xs'
                            : 'border-rose-600 bg-rose-600 text-white shadow-2xs';
                        }
                      } else {
                        const isKeyBtn = item.isTrue === btn.value;
                        if (isKeyBtn) {
                          btnCls = 'border-emerald-600 bg-emerald-600 text-white';
                        } else if (active && !isKeyBtn) {
                          btnCls = 'border-rose-500 bg-rose-500 text-white line-through';
                        } else {
                          btnCls = 'border-slate-200 bg-white/70 text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={btn.label}
                          type="button"
                          disabled={submitted}
                          onClick={() => onSelectTf(question.id, item.key, btn.value)}
                          className={`px-3.5 py-1.5 rounded-lg border text-xs font-bold transition-all ${
                            submitted ? 'cursor-default' : 'cursor-pointer'
                          } ${btnCls}`}
                        >
                          {btn.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {isRevealed && (
                  <div className="mt-2 pt-2 border-t border-slate-200/70 text-xs sm:text-[13px] text-slate-700 leading-relaxed flex gap-1.5">
                    <span
                      className={`font-bold shrink-0 ${
                        item.isTrue ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      [{item.isTrue ? 'Đúng' : 'Sai'}]
                    </span>
                    <MathText text={item.explanation} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Part 3: Short Answer */}
      {question.part === 3 && (
        <div className="mt-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <label htmlFor={`short-${question.id}`} className="text-xs font-semibold text-slate-600">
              Đáp số của em:
            </label>
            <div className="relative flex items-center">
              <input
                id={`short-${question.id}`}
                type="text"
                disabled={submitted}
                value={answers.short[question.id] ?? ''}
                onChange={(e) => onChangeShort(question.id, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && mode === 'practice') {
                    onToggleCheckPractice(question.id, true);
                  }
                }}
                placeholder="VD: 3,8 hoặc 120"
                className={`w-48 sm:w-56 rounded-xl border px-3.5 py-2 text-sm font-mono font-semibold outline-none transition-all ${
                  isRevealed
                    ? isShortAnswerCorrect(question, answers.short[question.id])
                      ? 'border-emerald-500 bg-emerald-50/70 text-emerald-900'
                      : 'border-rose-400 bg-rose-50/70 text-rose-900'
                    : 'border-slate-300 bg-white text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
                }`}
              />
              {question.unit && (
                <span className="ml-2 text-xs font-semibold text-slate-500">{question.unit}</span>
              )}
            </div>
            {isRevealed && (
              <div className="text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5">
                Đáp án chuẩn: <span className="font-mono">{question.displayAnswer}</span>
                {question.unit ? ` ${question.unit}` : ''}
              </div>
            )}
          </div>
          <p className="mt-1.5 text-[11px] text-slate-400">
            Hỗ trợ nhập số thập phân bằng dấu phẩy (<code>3,8</code>) hoặc dấu chấm (<code>3.8</code>).
          </p>
        </div>
      )}

      {/* Part 4: Essay Notes & Rubric */}
      {question.part === 4 && (
        <div className="mt-4 space-y-3">
          <div>
            <label
              htmlFor={`essay-${question.id}`}
              className="block text-xs font-semibold text-slate-600 mb-1.5"
            >
              Ghi chú / Nháp hướng giải của em (làm ra giấy rồi đối chiếu thang điểm bên dưới):
            </label>
            <textarea
              id={`essay-${question.id}`}
              rows={3}
              disabled={submitted}
              value={answers.essayNotes[question.id] ?? ''}
              onChange={(e) => onChangeEssayNote(question.id, e.target.value)}
              placeholder="Ghi tóm tắt các bước tính hoặc kết quả cuối cùng của em..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
            />
          </div>
        </div>
      )}

      {/* Practice Mode Check / Solution Toggle Button */}
      {mode === 'practice' && !hideInlineCheckButton && (
        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onToggleCheckPractice(question.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
              isRevealed
                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs'
            }`}
          >
            {isRevealed ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Thu gọn lời giải
              </>
            ) : question.part === 4 ? (
              <>
                <Sparkles className="w-4 h-4" />
                Xem đáp án &amp; Tự chấm
              </>
            ) : (
              <>
                <HelpCircle className="w-4 h-4" />
                Kiểm tra &amp; Xem lời giải
              </>
            )}
          </button>
        </div>
      )}

      {/* Revealed Detailed Explanation & Part 4 Rubric */}
      {isRevealed && question.part !== 2 && (
        <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 space-y-3">
          {question.part === 1 && (
            <>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-indigo-700">
                <ChevronDown className="w-4 h-4" />
                Lời giải chi tiết (Đáp án gốc: {question.correctAnswer})
              </div>
              <div className="text-sm leading-relaxed text-slate-700">
                <MathText text={question.explanation} />
              </div>
            </>
          )}

          {question.part === 3 && (
            <>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-indigo-700">
                <ChevronDown className="w-4 h-4" />
                Hướng dẫn giải tóm tắt
              </div>
              <div className="text-sm leading-relaxed text-slate-700">
                <MathText text={question.explanation} />
              </div>
            </>
          )}

          {question.part === 4 && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-bold uppercase tracking-wide text-indigo-700">
                  Lời giải chi tiết &amp; Đáp án chuẩn
                </div>
                <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1">
                  Kết quả: <MathText text={question.finalAnswer} />
                </div>
              </div>

              <ul className="space-y-2 text-sm leading-relaxed text-slate-700">
                {question.solutionSteps.map((step, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-indigo-600 font-bold shrink-0">•</span>
                    <MathText text={step} />
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-indigo-200/60">
                <div className="text-xs font-bold text-slate-700 mb-2">
                  Tự chấm điểm theo barem ({formatScoreVi(question.points)} điểm):
                </div>
                <div className="space-y-1.5">
                  {question.rubric.map((step) => {
                    const checked = (answers.essayCheckedRubric[question.id] ?? []).includes(
                      step.id
                    );
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => onToggleRubricStep(question.id, step.id)}
                        className={`w-full flex items-start gap-2.5 rounded-lg border p-2.5 text-left text-xs sm:text-[13px] transition-all cursor-pointer ${
                          checked
                            ? 'border-emerald-400 bg-emerald-50/90 text-emerald-950'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            checked
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                        <span className="flex-1 leading-relaxed">
                          <MathText text={step.description} />
                        </span>
                        <span className="font-mono font-bold text-indigo-700 shrink-0">
                          +{formatScoreVi(step.points)}đ
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </article>
  );
};

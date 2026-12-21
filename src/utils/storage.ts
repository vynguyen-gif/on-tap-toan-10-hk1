import type { AttemptRecord, ExamId, PracticeMode, UserAnswerState } from '../types/exam';

const DRAFTS_KEY = 'toan10_hk1_drafts_v1';
const ATTEMPTS_KEY = 'toan10_hk1_attempts_v1';

export interface DraftSession {
  examId: ExamId;
  mode: PracticeMode;
  startedAt: number;
  elapsedSeconds: number;
  answers: UserAnswerState;
  shuffleMcq?: boolean;
}

export function loadDrafts(): Partial<Record<ExamId, DraftSession>> {
  try {
    const raw = localStorage.getItem(DRAFTS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<Record<ExamId, DraftSession>>;
  } catch {
    return {};
  }
}

export function saveDraft(draft: DraftSession): void {
  try {
    const all = loadDrafts();
    all[draft.examId] = draft;
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(all));
  } catch {
    // ignore storage quota errors
  }
}

export function clearDraft(examId: ExamId): void {
  try {
    const all = loadDrafts();
    delete all[examId];
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(all));
  } catch {
    // ignore
  }
}

export function loadAttempts(): AttemptRecord[] {
  try {
    const raw = localStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as AttemptRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addAttempt(record: AttemptRecord): AttemptRecord[] {
  const existing = loadAttempts();
  const next = [record, ...existing].slice(0, 60);
  try {
    localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function updateAttempt(record: AttemptRecord): AttemptRecord[] {
  const existing = loadAttempts();
  const next = existing.map((a) => (a.id === record.id ? record : a));
  try {
    localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function clearAllAttempts(): void {
  try {
    localStorage.removeItem(ATTEMPTS_KEY);
  } catch {
    // ignore
  }
}

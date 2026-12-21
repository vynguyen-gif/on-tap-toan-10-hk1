import type { AttemptRecord, DraftSession, ExamId } from '../types/exam';

const ATTEMPTS_KEY = 'toan10_hk1_attempts_v1';
const DRAFTS_KEY = 'toan10_hk1_drafts_v1';
const MAX_STORED_ATTEMPTS = 100;

export function loadStoredAttempts(): AttemptRecord[] {
  try {
    const raw = window.localStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AttemptRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveStoredAttempts(attempts: AttemptRecord[]): void {
  try {
    window.localStorage.setItem(
      ATTEMPTS_KEY,
      JSON.stringify(attempts.slice(0, MAX_STORED_ATTEMPTS))
    );
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function loadStoredDrafts(): Partial<Record<ExamId, DraftSession>> {
  try {
    const raw = window.localStorage.getItem(DRAFTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object'
      ? (parsed as Partial<Record<ExamId, DraftSession>>)
      : {};
  } catch {
    return {};
  }
}

export function saveStoredDrafts(drafts: Partial<Record<ExamId, DraftSession>>): void {
  try {
    window.localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

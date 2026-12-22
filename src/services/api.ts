import type {
  AttemptRecord,
  DraftSession,
  ExamId,
  TeacherAttemptRecord,
  UserProfile,
} from '../types/exam';

async function apiFetch<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Lỗi máy chủ (${res.status})`);
  }
  return data;
}

export const authApi = {
  getSession: () => apiFetch<{ user: UserProfile | null; setupRequired: boolean }>('/api/auth'),
  setupTeacher: (payload: { username: string; password: string; fullName: string }) =>
    apiFetch<{ user: UserProfile }>('/api/auth', {
      method: 'POST',
      body: JSON.stringify({ action: 'setup', ...payload }),
    }),
  login: (username: string, password: string) =>
    apiFetch<{ user: UserProfile }>('/api/auth', {
      method: 'POST',
      body: JSON.stringify({ action: 'login', username, password }),
    }),
  logout: () =>
    apiFetch<{ ok: boolean }>('/api/auth', {
      method: 'POST',
      body: JSON.stringify({ action: 'logout' }),
    }),
  changePassword: (currentPassword: string, newPassword: string) =>
    apiFetch<{ ok: boolean }>('/api/auth', {
      method: 'POST',
      body: JSON.stringify({ action: 'change_password', currentPassword, newPassword }),
    }),
};

export const studentDataApi = {
  getAttempts: () => apiFetch<{ attempts: AttemptRecord[] }>('/api/attempts'),
  submitAttempt: (record: AttemptRecord) =>
    apiFetch<{ attempt: AttemptRecord }>('/api/attempts', {
      method: 'POST',
      body: JSON.stringify(record),
    }),
  updateAttempt: (record: AttemptRecord) =>
    apiFetch<{ attempt: AttemptRecord }>('/api/attempts', {
      method: 'PATCH',
      body: JSON.stringify(record),
    }),
  getDrafts: () => apiFetch<{ drafts: Partial<Record<ExamId, DraftSession>> }>('/api/drafts'),
  saveDraft: (draft: DraftSession) =>
    apiFetch<{ ok: boolean }>('/api/drafts', {
      method: 'PUT',
      body: JSON.stringify(draft),
    }),
  deleteDraft: (examId: ExamId) =>
    apiFetch<{ ok: boolean }>(`/api/drafts?examId=${encodeURIComponent(examId)}`, {
      method: 'DELETE',
    }),
};

export const teacherApi = {
  getOverview: () =>
    apiFetch<{ students: UserProfile[]; attempts: TeacherAttemptRecord[] }>('/api/teacher'),
  createStudent: (payload: {
    fullName: string;
    className: string;
    username: string;
    password: string;
  }) =>
    apiFetch<{ student: UserProfile }>('/api/teacher', {
      method: 'POST',
      body: JSON.stringify({ action: 'create_one', ...payload }),
    }),
  createBatchStudents: (
    items: Array<{ fullName: string; className?: string; username?: string; password?: string }>
  ) =>
    apiFetch<{
      created: Array<{ student: UserProfile; plainPassword: string }>;
      errors: string[];
    }>('/api/teacher', {
      method: 'POST',
      body: JSON.stringify({ action: 'create_batch', items }),
    }),
  updateStudent: (payload: {
    studentId: string;
    fullName?: string;
    className?: string;
    newPassword?: string;
    active?: boolean;
  }) =>
    apiFetch<{ student: UserProfile }>('/api/teacher', {
      method: 'PATCH',
      body: JSON.stringify({ action: 'update_student', ...payload }),
    }),
  gradeAttempt: (record: AttemptRecord) =>
    apiFetch<{ attempt: AttemptRecord }>('/api/teacher', {
      method: 'PATCH',
      body: JSON.stringify({
        action: 'grade_attempt',
        attemptId: record.id,
        part4Score: record.part4Score,
        totalScore: record.totalScore,
        autoGradedScore: record.autoGradedScore,
        answers: record.answers,
        wrongQuestionIds: record.wrongQuestionIds,
      }),
    }),
  deleteStudent: (studentId: string) =>
    apiFetch<{ ok: boolean }>(`/api/teacher?studentId=${encodeURIComponent(studentId)}`, {
      method: 'DELETE',
    }),
  deleteAttempt: (attemptId: string) =>
    apiFetch<{ ok: boolean }>(`/api/teacher?attemptId=${encodeURIComponent(attemptId)}`, {
      method: 'DELETE',
    }),
};

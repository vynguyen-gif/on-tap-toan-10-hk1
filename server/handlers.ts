import { randomBytes, randomUUID } from 'node:crypto';
import { metric } from '@vercel/functions';
import {
  buildClearSessionCookie,
  buildSessionCookie,
  hashPassword,
  parseCookieHeader,
  SESSION_COOKIE_NAME,
  signSession,
  verifyPassword,
  verifySessionToken,
} from './crypto.js';
import { getStore } from './store.js';
import type { SafeUser, StoredAttempt, StoredDraft, StoredUser } from './types.js';

function isHttpsRequest(request: Request): boolean {
  const proto = request.headers.get('x-forwarded-proto');
  if (proto) return proto.includes('https');
  return request.url.startsWith('https://');
}

function jsonResponse(data: unknown, status = 200, headers?: Record<string, string>): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...headers,
    },
  });
}

async function readJsonBody<T>(request: Request): Promise<T> {
  return (await request.json()) as T;
}

async function requireSession(request: Request): Promise<{ user: SafeUser } | { error: Response }> {
  const cookies = parseCookieHeader(request.headers.get('cookie'));
  const token = cookies[SESSION_COOKIE_NAME];
  const payload = verifySessionToken(token);
  if (!payload) {
    return { error: jsonResponse({ error: 'Vui lòng đăng nhập để tiếp tục.' }, 401) };
  }
  const store = getStore();
  const user = await store.findUserById(payload.uid);
  if (!user || !user.active) {
    return {
      error: jsonResponse(
        { error: 'Tài khoản không tồn tại hoặc đã bị khóa.' },
        401,
        { 'Set-Cookie': buildClearSessionCookie(isHttpsRequest(request)) }
      ),
    };
  }
  const { passwordHash: _ignored, ...safe } = user;
  return { user: safe };
}

function stripVietnamese(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
}

function generateReadablePassword(): string {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  const bytes = randomBytes(6);
  let out = '';
  for (let i = 0; i < 6; i++) {
    out += chars[bytes[i] % chars.length];
  }
  return out;
}

// ==================== /api/auth ====================

export async function handleAuthGet(request: Request): Promise<Response> {
  try {
    const store = getStore();
    const teacherCount = await store.getTeacherCount();
    const setupRequired = teacherCount === 0;
    const cookies = parseCookieHeader(request.headers.get('cookie'));
    const payload = verifySessionToken(cookies[SESSION_COOKIE_NAME]);
    if (!payload) {
      return jsonResponse({ user: null, setupRequired });
    }
    const u = await store.findUserById(payload.uid);
    if (!u || !u.active) {
      return jsonResponse(
        { user: null, setupRequired },
        200,
        { 'Set-Cookie': buildClearSessionCookie(isHttpsRequest(request)) }
      );
    }
    const { passwordHash: _ignored, ...safe } = u;
    return jsonResponse({ user: safe, setupRequired });
  } catch (err) {
    console.error('handleAuthGet error:', err);
    return jsonResponse({ error: 'Lỗi hệ thống xác thực.' }, 500);
  }
}

export async function handleAuthPost(request: Request): Promise<Response> {
  const startedAt = performance.now();
  try {
    const body = await readJsonBody<{
      action?: string;
      username?: string;
      password?: string;
      fullName?: string;
      currentPassword?: string;
      newPassword?: string;
    }>(request);

    const store = getStore();
    const https = isHttpsRequest(request);

    if (body.action === 'logout') {
      return jsonResponse({ ok: true }, 200, { 'Set-Cookie': buildClearSessionCookie(https) });
    }

    if (body.action === 'setup') {
      const teacherCount = await store.getTeacherCount();
      if (teacherCount > 0) {
        return jsonResponse({ error: 'Tài khoản giáo viên đã được khởi tạo trước đó.' }, 403);
      }
      const username = (body.username ?? '').trim();
      const password = body.password ?? '';
      const fullName = (body.fullName ?? 'Giáo viên Toán 10').trim();
      if (!/^[a-zA-Z0-9._-]{3,32}$/.test(username)) {
        return jsonResponse(
          { error: 'Tên đăng nhập dài 3–32 ký tự (chữ, số, dấu chấm, gạch dưới).' },
          400
        );
      }
      if (password.length < 6) {
        return jsonResponse({ error: 'Mật khẩu tối thiểu 6 ký tự.' }, 400);
      }
      const teacher: StoredUser = {
        id: `usr_${randomUUID()}`,
        username,
        passwordHash: hashPassword(password),
        role: 'teacher',
        fullName: fullName || 'Giáo viên Toán 10',
        className: 'GV',
        active: true,
        createdAt: Date.now(),
      };
      const safe = await store.createUser(teacher);
      const token = signSession(safe.id, safe.role);
      metric('auth.setup', 1, { outcome: 'success' });
      return jsonResponse(
        { user: safe },
        201,
        { 'Set-Cookie': buildSessionCookie(token, https) }
      );
    }

    if (body.action === 'login') {
      const username = (body.username ?? '').trim();
      const password = body.password ?? '';
      if (!username || !password) {
        return jsonResponse({ error: 'Vui lòng nhập tên đăng nhập và mật khẩu.' }, 400);
      }
      const user = await store.findUserByUsername(username);
      if (!user || !verifyPassword(password, user.passwordHash)) {
        metric('auth.login', 1, { outcome: 'invalid_credentials' });
        return jsonResponse({ error: 'Tên đăng nhập hoặc mật khẩu không đúng.' }, 401);
      }
      if (!user.active) {
        metric('auth.login', 1, { outcome: 'disabled' });
        return jsonResponse({ error: 'Tài khoản này đang bị tạm khóa. Liên hệ giáo viên.' }, 403);
      }
      const { passwordHash: _ignored, ...safe } = user;
      const token = signSession(safe.id, safe.role);
      metric('auth.login', 1, { outcome: 'success', role: safe.role });
      return jsonResponse({ user: safe }, 200, { 'Set-Cookie': buildSessionCookie(token, https) });
    }

    if (body.action === 'change_password') {
      const auth = await requireSession(request);
      if ('error' in auth) return auth.error;
      const cur = body.currentPassword ?? '';
      const next = body.newPassword ?? '';
      if (next.length < 4) {
        return jsonResponse({ error: 'Mật khẩu mới cần tối thiểu 4 ký tự.' }, 400);
      }
      const full = await store.findUserById(auth.user.id);
      if (!full || !verifyPassword(cur, full.passwordHash)) {
        return jsonResponse({ error: 'Mật khẩu hiện tại không đúng.' }, 400);
      }
      await store.updateUser(auth.user.id, { passwordHash: hashPassword(next) });
      metric('auth.password_change', 1, { role: auth.user.role });
      return jsonResponse({ ok: true });
    }

    return jsonResponse({ error: 'Hành động không hợp lệ.' }, 400);
  } catch (err) {
    console.error('handleAuthPost error:', err);
    metric('auth.error', 1);
    return jsonResponse({ error: 'Có lỗi xảy ra khi xử lý xác thực.' }, 500);
  } finally {
    metric('auth.duration_ms', performance.now() - startedAt);
  }
}

// ==================== /api/attempts ====================

function serializeAttempt(a: StoredAttempt) {
  return {
    id: a.id,
    userId: a.userId,
    examId: a.examId,
    mode: a.mode,
    startedAt: a.startedAt,
    submittedAt: a.submittedAt,
    elapsedSeconds: a.elapsedSeconds,
    part1Score: a.part1Score,
    part2Score: a.part2Score,
    part3Score: a.part3Score,
    part4Score: a.part4Score,
    totalScore: a.totalScore,
    autoGradedScore: a.autoGradedScore,
    answers: JSON.parse(a.answersJson),
    wrongQuestionIds: JSON.parse(a.wrongQuestionIdsJson),
  };
}

export async function handleAttemptsGet(request: Request): Promise<Response> {
  const auth = await requireSession(request);
  if ('error' in auth) return auth.error;
  try {
    const store = getStore();
    const list = await store.listAttemptsByUser(auth.user.id);
    return jsonResponse({ attempts: list.map(serializeAttempt) });
  } catch (err) {
    console.error('handleAttemptsGet error:', err);
    return jsonResponse({ error: 'Không thể tải lịch sử làm bài.' }, 500);
  }
}

export async function handleAttemptsPost(request: Request): Promise<Response> {
  const auth = await requireSession(request);
  if ('error' in auth) return auth.error;
  const startedAt = performance.now();
  try {
    const body = await readJsonBody<{
      id?: string;
      examId: string;
      mode: 'practice' | 'exam';
      startedAt: number;
      submittedAt?: number;
      elapsedSeconds: number;
      part1Score: number;
      part2Score: number;
      part3Score: number;
      part4Score: number;
      totalScore: number;
      autoGradedScore: number;
      answers: unknown;
      wrongQuestionIds: string[];
    }>(request);

    const store = getStore();
    const record: StoredAttempt = {
      id: body.id || `att_${randomUUID()}`,
      userId: auth.user.id,
      examId: body.examId,
      mode: body.mode === 'exam' ? 'exam' : 'practice',
      startedAt: Number(body.startedAt || Date.now()),
      submittedAt: Number(body.submittedAt || Date.now()),
      elapsedSeconds: Math.max(0, Math.round(Number(body.elapsedSeconds || 0))),
      part1Score: Number(body.part1Score || 0),
      part2Score: Number(body.part2Score || 0),
      part3Score: Number(body.part3Score || 0),
      part4Score: Number(body.part4Score || 0),
      totalScore: Number(body.totalScore || 0),
      autoGradedScore: Number(body.autoGradedScore || 0),
      answersJson: JSON.stringify(body.answers ?? {}),
      wrongQuestionIdsJson: JSON.stringify(body.wrongQuestionIds ?? []),
    };
    const saved = await store.insertAttempt(record);
    await store.deleteDraft(auth.user.id, record.examId);
    metric('attempts.submitted', 1, { exam_id: record.examId, mode: record.mode });
    return jsonResponse({ attempt: serializeAttempt(saved) }, 201);
  } catch (err) {
    console.error('handleAttemptsPost error:', err);
    return jsonResponse({ error: 'Không thể lưu bài làm.' }, 500);
  } finally {
    metric('attempts.duration_ms', performance.now() - startedAt);
  }
}

export async function handleAttemptsPatch(request: Request): Promise<Response> {
  const auth = await requireSession(request);
  if ('error' in auth) return auth.error;
  try {
    const body = await readJsonBody<{
      id: string;
      part4Score: number;
      totalScore: number;
      autoGradedScore: number;
      answers: unknown;
      wrongQuestionIds: string[];
    }>(request);
    const store = getStore();
    const existing = await store.getAttemptById(body.id);
    if (!existing) {
      return jsonResponse({ error: 'Không tìm thấy bài làm.' }, 404);
    }
    if (existing.userId !== auth.user.id && auth.user.role !== 'teacher') {
      return jsonResponse({ error: 'Bạn không có quyền sửa bài làm này.' }, 403);
    }
    const updated = await store.updateAttemptScores(body.id, {
      part4Score: Number(body.part4Score || 0),
      totalScore: Number(body.totalScore || 0),
      autoGradedScore: Number(body.autoGradedScore || 0),
      answersJson: JSON.stringify(body.answers ?? {}),
      wrongQuestionIdsJson: JSON.stringify(body.wrongQuestionIds ?? []),
    });
    return jsonResponse({ attempt: updated ? serializeAttempt(updated) : null });
  } catch (err) {
    console.error('handleAttemptsPatch error:', err);
    return jsonResponse({ error: 'Không thể cập nhật điểm bài làm.' }, 500);
  }
}

// ==================== /api/drafts ====================

export async function handleDraftsGet(request: Request): Promise<Response> {
  const auth = await requireSession(request);
  if ('error' in auth) return auth.error;
  try {
    const store = getStore();
    const rows = await store.getDraftsByUser(auth.user.id);
    const drafts: Record<string, unknown> = {};
    for (const r of rows) {
      drafts[r.examId] = {
        examId: r.examId,
        mode: r.mode,
        startedAt: r.startedAt,
        elapsedSeconds: r.elapsedSeconds,
        answers: JSON.parse(r.answersJson),
        shuffleMcq: r.shuffleMcq,
      };
    }
    return jsonResponse({ drafts });
  } catch (err) {
    console.error('handleDraftsGet error:', err);
    return jsonResponse({ error: 'Không thể tải bài làm dở.' }, 500);
  }
}

export async function handleDraftsPut(request: Request): Promise<Response> {
  const auth = await requireSession(request);
  if ('error' in auth) return auth.error;
  try {
    const body = await readJsonBody<{
      examId: string;
      mode: 'practice' | 'exam';
      startedAt: number;
      elapsedSeconds: number;
      answers: unknown;
      shuffleMcq?: boolean;
    }>(request);
    const store = getStore();
    const draft: StoredDraft = {
      userId: auth.user.id,
      examId: body.examId,
      mode: body.mode === 'exam' ? 'exam' : 'practice',
      startedAt: Number(body.startedAt || Date.now()),
      elapsedSeconds: Math.max(0, Math.round(Number(body.elapsedSeconds || 0))),
      answersJson: JSON.stringify(body.answers ?? {}),
      shuffleMcq: Boolean(body.shuffleMcq),
      updatedAt: Date.now(),
    };
    await store.upsertDraft(draft);
    return jsonResponse({ ok: true });
  } catch (err) {
    console.error('handleDraftsPut error:', err);
    return jsonResponse({ error: 'Không thể lưu tiến độ bài làm.' }, 500);
  }
}

export async function handleDraftsDelete(request: Request): Promise<Response> {
  const auth = await requireSession(request);
  if ('error' in auth) return auth.error;
  try {
    const url = new URL(request.url);
    const examId = url.searchParams.get('examId');
    if (!examId) return jsonResponse({ error: 'Thiếu examId.' }, 400);
    const store = getStore();
    await store.deleteDraft(auth.user.id, examId);
    return jsonResponse({ ok: true });
  } catch (err) {
    console.error('handleDraftsDelete error:', err);
    return jsonResponse({ error: 'Không thể xóa bản nháp.' }, 500);
  }
}

// ==================== /api/teacher ====================

async function requireTeacher(request: Request): Promise<{ user: SafeUser } | { error: Response }> {
  const auth = await requireSession(request);
  if ('error' in auth) return auth;
  if (auth.user.role !== 'teacher') {
    return { error: jsonResponse({ error: 'Chức năng chỉ dành cho Giáo viên.' }, 403) };
  }
  return auth;
}

export async function handleTeacherGet(request: Request): Promise<Response> {
  const auth = await requireTeacher(request);
  if ('error' in auth) return auth.error;
  try {
    const store = getStore();
    const [students, attempts] = await Promise.all([
      store.listStudents(),
      store.listAllAttemptsWithStudents(),
    ]);
    return jsonResponse({
      students,
      attempts: attempts.map((a) => ({
        ...serializeAttempt(a),
        studentName: a.studentName,
        studentUsername: a.studentUsername,
        className: a.className,
      })),
    });
  } catch (err) {
    console.error('handleTeacherGet error:', err);
    return jsonResponse({ error: 'Không thể tải dữ liệu lớp học.' }, 500);
  }
}

export async function handleTeacherPost(request: Request): Promise<Response> {
  const auth = await requireTeacher(request);
  if ('error' in auth) return auth.error;
  try {
    const body = await readJsonBody<{
      action: 'create_one' | 'create_batch';
      fullName?: string;
      className?: string;
      username?: string;
      password?: string;
      items?: Array<{
        fullName: string;
        className?: string;
        username?: string;
        password?: string;
      }>;
    }>(request);

    const store = getStore();

    if (body.action === 'create_one') {
      const fullName = (body.fullName ?? '').trim();
      const className = (body.className ?? '').trim();
      const username = (body.username ?? '').trim();
      const password = body.password ?? '';
      if (!fullName || !username || password.length < 4) {
        return jsonResponse(
          { error: 'Cần nhập đủ Họ tên, Tên đăng nhập và Mật khẩu (tối thiểu 4 ký tự).' },
          400
        );
      }
      if (!/^[a-zA-Z0-9._-]{2,32}$/.test(username)) {
        return jsonResponse(
          { error: 'Tên đăng nhập chỉ gồm chữ không dấu, số, dấu chấm hoặc gạch dưới.' },
          400
        );
      }
      const existing = await store.findUserByUsername(username);
      if (existing) {
        return jsonResponse({ error: `Tên đăng nhập "${username}" đã tồn tại.` }, 409);
      }
      const user: StoredUser = {
        id: `stu_${randomUUID()}`,
        username,
        passwordHash: hashPassword(password),
        role: 'student',
        fullName,
        className,
        active: true,
        createdAt: Date.now(),
      };
      const safe = await store.createUser(user);
      metric('teacher.student_created', 1, { mode: 'single' });
      return jsonResponse({ student: safe }, 201);
    }

    if (body.action === 'create_batch') {
      const items = body.items ?? [];
      if (items.length === 0) {
        return jsonResponse({ error: 'Danh sách học sinh trống.' }, 400);
      }
      const existingStudents = await store.listStudents();
      const takenUsernames = new Set(existingStudents.map((s) => s.username.toLowerCase()));
      const created: Array<{ student: SafeUser; plainPassword: string }> = [];
      const errors: string[] = [];

      for (const raw of items) {
        const fullName = (raw.fullName ?? '').trim();
        if (!fullName) continue;
        const className = (raw.className ?? '').trim();
        let baseUsername = (raw.username ?? '').trim();
        if (!baseUsername) {
          const cleanName = stripVietnamese(fullName) || 'hs';
          const cleanClass = stripVietnamese(className);
          baseUsername = cleanClass ? `${cleanName}.${cleanClass}` : cleanName;
        }
        baseUsername = baseUsername.slice(0, 26);
        let candidate = baseUsername;
        let suffix = 1;
        while (takenUsernames.has(candidate.toLowerCase())) {
          candidate = `${baseUsername}${suffix}`;
          suffix += 1;
        }
        const existingCheck = await store.findUserByUsername(candidate);
        if (existingCheck) {
          while (await store.findUserByUsername(candidate)) {
            candidate = `${baseUsername}${suffix}`;
            suffix += 1;
          }
        }
        const plainPassword =
          raw.password && raw.password.trim().length >= 4
            ? raw.password.trim()
            : generateReadablePassword();

        try {
          const user: StoredUser = {
            id: `stu_${randomUUID()}`,
            username: candidate,
            passwordHash: hashPassword(plainPassword),
            role: 'student',
            fullName,
            className,
            active: true,
            createdAt: Date.now(),
          };
          const safe = await store.createUser(user);
          takenUsernames.add(candidate.toLowerCase());
          created.push({ student: safe, plainPassword });
        } catch (e) {
          errors.push(`${fullName}: ${(e as Error).message}`);
        }
      }

      metric('teacher.student_created', created.length, { mode: 'batch' });
      return jsonResponse({ created, errors }, 201);
    }

    return jsonResponse({ error: 'Hành động không hợp lệ.' }, 400);
  } catch (err) {
    console.error('handleTeacherPost error:', err);
    return jsonResponse({ error: 'Không thể tạo tài khoản học sinh.' }, 500);
  }
}

export async function handleTeacherPatch(request: Request): Promise<Response> {
  const auth = await requireTeacher(request);
  if ('error' in auth) return auth.error;
  try {
    const body = await readJsonBody<{
      action: 'update_student' | 'grade_attempt';
      studentId?: string;
      fullName?: string;
      className?: string;
      newPassword?: string;
      active?: boolean;
      attemptId?: string;
      part4Score?: number;
      totalScore?: number;
      autoGradedScore?: number;
      answers?: unknown;
      wrongQuestionIds?: string[];
    }>(request);

    const store = getStore();

    if (body.action === 'update_student') {
      if (!body.studentId) return jsonResponse({ error: 'Thiếu studentId.' }, 400);
      const patch: Parameters<typeof store.updateUser>[1] = {};
      if (body.fullName !== undefined) {
        const trimmedName = body.fullName.trim();
        if (!trimmedName) {
          return jsonResponse({ error: 'Họ và tên không được để trống.' }, 400);
        }
        patch.fullName = trimmedName;
      }
      if (body.className !== undefined) patch.className = body.className.trim();
      if (body.active !== undefined) patch.active = Boolean(body.active);
      if (body.newPassword !== undefined) {
        if (body.newPassword.length < 4) {
          return jsonResponse({ error: 'Mật khẩu mới tối thiểu 4 ký tự.' }, 400);
        }
        patch.passwordHash = hashPassword(body.newPassword);
      }
      const updated = await store.updateUser(body.studentId, patch);
      if (!updated) return jsonResponse({ error: 'Không tìm thấy học sinh.' }, 404);
      return jsonResponse({ student: updated });
    }

    if (body.action === 'grade_attempt') {
      if (!body.attemptId) return jsonResponse({ error: 'Thiếu attemptId.' }, 400);
      const updated = await store.updateAttemptScores(body.attemptId, {
        part4Score: Number(body.part4Score || 0),
        totalScore: Number(body.totalScore || 0),
        autoGradedScore: Number(body.autoGradedScore || 0),
        answersJson: JSON.stringify(body.answers ?? {}),
        wrongQuestionIdsJson: JSON.stringify(body.wrongQuestionIds ?? []),
      });
      if (!updated) return jsonResponse({ error: 'Không tìm thấy bài làm.' }, 404);
      return jsonResponse({ attempt: serializeAttempt(updated) });
    }

    return jsonResponse({ error: 'Hành động không hợp lệ.' }, 400);
  } catch (err) {
    console.error('handleTeacherPatch error:', err);
    return jsonResponse({ error: 'Không thể cập nhật dữ liệu.' }, 500);
  }
}

export async function handleTeacherDelete(request: Request): Promise<Response> {
  const auth = await requireTeacher(request);
  if ('error' in auth) return auth.error;
  try {
    const url = new URL(request.url);
    const studentId = url.searchParams.get('studentId');
    const attemptId = url.searchParams.get('attemptId');
    const store = getStore();
    if (studentId) {
      const ok = await store.deleteUser(studentId);
      return jsonResponse({ ok });
    }
    if (attemptId) {
      const ok = await store.deleteAttempt(attemptId);
      return jsonResponse({ ok });
    }
    return jsonResponse({ error: 'Thiếu studentId hoặc attemptId.' }, 400);
  } catch (err) {
    console.error('handleTeacherDelete error:', err);
    return jsonResponse({ error: 'Không thể xóa dữ liệu.' }, 500);
  }
}

import { neon } from '@neondatabase/serverless';
import fs from 'node:fs';
import path from 'node:path';
import type {
  AttemptWithStudent,
  SafeUser,
  StoredAttempt,
  StoredDraft,
  StoredUser,
} from './types.js';

export interface DataStore {
  getTeacherCount(): Promise<number>;
  findUserByUsername(username: string): Promise<StoredUser | null>;
  findUserById(id: string): Promise<StoredUser | null>;
  createUser(user: StoredUser): Promise<SafeUser>;
  listStudents(): Promise<SafeUser[]>;
  updateUser(
    id: string,
    patch: Partial<Pick<StoredUser, 'fullName' | 'className' | 'passwordHash' | 'active'>>
  ): Promise<SafeUser | null>;
  deleteUser(id: string): Promise<boolean>;

  listAttemptsByUser(userId: string): Promise<StoredAttempt[]>;
  listAllAttemptsWithStudents(): Promise<AttemptWithStudent[]>;
  getAttemptById(id: string): Promise<StoredAttempt | null>;
  insertAttempt(attempt: StoredAttempt): Promise<StoredAttempt>;
  updateAttemptScores(
    id: string,
    patch: Pick<
      StoredAttempt,
      'part4Score' | 'totalScore' | 'autoGradedScore' | 'answersJson' | 'wrongQuestionIdsJson'
    >
  ): Promise<StoredAttempt | null>;
  deleteAttempt(id: string): Promise<boolean>;

  getDraftsByUser(userId: string): Promise<StoredDraft[]>;
  upsertDraft(draft: StoredDraft): Promise<void>;
  deleteDraft(userId: string, examId: string): Promise<void>;
}

function toSafeUser(u: StoredUser): SafeUser {
  const { passwordHash: _ignored, ...safe } = u;
  return safe;
}

let schemaReadyPromise: Promise<void> | null = null;

function getNeonClient() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error('DATABASE_URL is not configured');
  }
  return neon(url);
}

async function ensureNeonSchema() {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      const sql = getNeonClient();
      await sql`
        CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY,
          username TEXT UNIQUE NOT NULL,
          password_hash TEXT NOT NULL,
          role TEXT NOT NULL CHECK (role IN ('teacher', 'student')),
          full_name TEXT NOT NULL,
          class_name TEXT NOT NULL DEFAULT '',
          active BOOLEAN NOT NULL DEFAULT TRUE,
          created_at BIGINT NOT NULL
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS attempts (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          exam_id TEXT NOT NULL,
          mode TEXT NOT NULL,
          started_at BIGINT NOT NULL,
          submitted_at BIGINT NOT NULL,
          elapsed_seconds INTEGER NOT NULL,
          part1_score DOUBLE PRECISION NOT NULL,
          part2_score DOUBLE PRECISION NOT NULL,
          part3_score DOUBLE PRECISION NOT NULL,
          part4_score DOUBLE PRECISION NOT NULL,
          total_score DOUBLE PRECISION NOT NULL,
          auto_graded_score DOUBLE PRECISION NOT NULL,
          answers_json TEXT NOT NULL,
          wrong_question_ids_json TEXT NOT NULL
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS drafts (
          user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          exam_id TEXT NOT NULL,
          mode TEXT NOT NULL,
          started_at BIGINT NOT NULL,
          elapsed_seconds INTEGER NOT NULL,
          answers_json TEXT NOT NULL,
          shuffle_mcq BOOLEAN NOT NULL DEFAULT FALSE,
          updated_at BIGINT NOT NULL,
          PRIMARY KEY (user_id, exam_id)
        )
      `;
    })().catch((err) => {
      schemaReadyPromise = null;
      throw err;
    });
  }
  return schemaReadyPromise;
}

function mapUserRow(r: Record<string, unknown>): StoredUser {
  return {
    id: String(r.id),
    username: String(r.username),
    passwordHash: String(r.password_hash),
    role: r.role as 'teacher' | 'student',
    fullName: String(r.full_name),
    className: String(r.class_name ?? ''),
    active: Boolean(r.active),
    createdAt: Number(r.created_at),
  };
}

function mapAttemptRow(r: Record<string, unknown>): StoredAttempt {
  return {
    id: String(r.id),
    userId: String(r.user_id),
    examId: String(r.exam_id),
    mode: r.mode as 'practice' | 'exam',
    startedAt: Number(r.started_at),
    submittedAt: Number(r.submitted_at),
    elapsedSeconds: Number(r.elapsed_seconds),
    part1Score: Number(r.part1_score),
    part2Score: Number(r.part2_score),
    part3Score: Number(r.part3_score),
    part4Score: Number(r.part4_score),
    totalScore: Number(r.total_score),
    autoGradedScore: Number(r.auto_graded_score),
    answersJson: String(r.answers_json),
    wrongQuestionIdsJson: String(r.wrong_question_ids_json),
  };
}

const neonStore: DataStore = {
  async getTeacherCount() {
    await ensureNeonSchema();
    const sql = getNeonClient();
    const rows = await sql`SELECT COUNT(*)::int AS cnt FROM users WHERE role = 'teacher'`;
    return Number(rows[0]?.cnt ?? 0);
  },

  async findUserByUsername(username: string) {
    await ensureNeonSchema();
    const sql = getNeonClient();
    const rows = await sql`SELECT * FROM users WHERE LOWER(username) = LOWER(${username}) LIMIT 1`;
    return rows[0] ? mapUserRow(rows[0]) : null;
  },

  async findUserById(id: string) {
    await ensureNeonSchema();
    const sql = getNeonClient();
    const rows = await sql`SELECT * FROM users WHERE id = ${id} LIMIT 1`;
    return rows[0] ? mapUserRow(rows[0]) : null;
  },

  async createUser(user: StoredUser) {
    await ensureNeonSchema();
    const sql = getNeonClient();
    await sql`
      INSERT INTO users (id, username, password_hash, role, full_name, class_name, active, created_at)
      VALUES (${user.id}, ${user.username}, ${user.passwordHash}, ${user.role}, ${user.fullName}, ${user.className}, ${user.active}, ${user.createdAt})
    `;
    return toSafeUser(user);
  },

  async listStudents() {
    await ensureNeonSchema();
    const sql = getNeonClient();
    const rows = await sql`
      SELECT * FROM users WHERE role = 'student' ORDER BY class_name ASC, full_name ASC, created_at ASC
    `;
    return rows.map((r) => toSafeUser(mapUserRow(r)));
  },

  async updateUser(id, patch) {
    await ensureNeonSchema();
    const sql = getNeonClient();
    const existing = await this.findUserById(id);
    if (!existing) return null;
    const next: StoredUser = {
      ...existing,
      fullName: patch.fullName ?? existing.fullName,
      className: patch.className ?? existing.className,
      passwordHash: patch.passwordHash ?? existing.passwordHash,
      active: patch.active ?? existing.active,
    };
    await sql`
      UPDATE users
      SET full_name = ${next.fullName},
          class_name = ${next.className},
          password_hash = ${next.passwordHash},
          active = ${next.active}
      WHERE id = ${id}
    `;
    return toSafeUser(next);
  },

  async deleteUser(id: string) {
    await ensureNeonSchema();
    const sql = getNeonClient();
    const rows = await sql`DELETE FROM users WHERE id = ${id} AND role = 'student' RETURNING id`;
    return rows.length > 0;
  },

  async listAttemptsByUser(userId: string) {
    await ensureNeonSchema();
    const sql = getNeonClient();
    const rows = await sql`
      SELECT * FROM attempts WHERE user_id = ${userId} ORDER BY submitted_at DESC LIMIT 100
    `;
    return rows.map(mapAttemptRow);
  },

  async listAllAttemptsWithStudents() {
    await ensureNeonSchema();
    const sql = getNeonClient();
    const rows = await sql`
      SELECT a.*, u.full_name AS student_name, u.username AS student_username, u.class_name AS student_class
      FROM attempts a
      JOIN users u ON u.id = a.user_id
      ORDER BY a.submitted_at DESC
      LIMIT 500
    `;
    return rows.map((r) => ({
      ...mapAttemptRow(r),
      studentName: String(r.student_name),
      studentUsername: String(r.student_username),
      className: String(r.student_class ?? ''),
    }));
  },

  async getAttemptById(id: string) {
    await ensureNeonSchema();
    const sql = getNeonClient();
    const rows = await sql`SELECT * FROM attempts WHERE id = ${id} LIMIT 1`;
    return rows[0] ? mapAttemptRow(rows[0]) : null;
  },

  async insertAttempt(attempt: StoredAttempt) {
    await ensureNeonSchema();
    const sql = getNeonClient();
    await sql`
      INSERT INTO attempts (
        id, user_id, exam_id, mode, started_at, submitted_at, elapsed_seconds,
        part1_score, part2_score, part3_score, part4_score, total_score, auto_graded_score,
        answers_json, wrong_question_ids_json
      ) VALUES (
        ${attempt.id}, ${attempt.userId}, ${attempt.examId}, ${attempt.mode},
        ${attempt.startedAt}, ${attempt.submittedAt}, ${attempt.elapsedSeconds},
        ${attempt.part1Score}, ${attempt.part2Score}, ${attempt.part3Score},
        ${attempt.part4Score}, ${attempt.totalScore}, ${attempt.autoGradedScore},
        ${attempt.answersJson}, ${attempt.wrongQuestionIdsJson}
      )
    `;
    return attempt;
  },

  async updateAttemptScores(id, patch) {
    await ensureNeonSchema();
    const sql = getNeonClient();
    const rows = await sql`
      UPDATE attempts
      SET part4_score = ${patch.part4Score},
          total_score = ${patch.totalScore},
          auto_graded_score = ${patch.autoGradedScore},
          answers_json = ${patch.answersJson},
          wrong_question_ids_json = ${patch.wrongQuestionIdsJson}
      WHERE id = ${id}
      RETURNING *
    `;
    return rows[0] ? mapAttemptRow(rows[0]) : null;
  },

  async deleteAttempt(id: string) {
    await ensureNeonSchema();
    const sql = getNeonClient();
    const rows = await sql`DELETE FROM attempts WHERE id = ${id} RETURNING id`;
    return rows.length > 0;
  },

  async getDraftsByUser(userId: string) {
    await ensureNeonSchema();
    const sql = getNeonClient();
    const rows = await sql`SELECT * FROM drafts WHERE user_id = ${userId}`;
    return rows.map((r) => ({
      userId: String(r.user_id),
      examId: String(r.exam_id),
      mode: r.mode as 'practice' | 'exam',
      startedAt: Number(r.started_at),
      elapsedSeconds: Number(r.elapsed_seconds),
      answersJson: String(r.answers_json),
      shuffleMcq: Boolean(r.shuffle_mcq),
      updatedAt: Number(r.updated_at),
    }));
  },

  async upsertDraft(draft: StoredDraft) {
    await ensureNeonSchema();
    const sql = getNeonClient();
    await sql`
      INSERT INTO drafts (user_id, exam_id, mode, started_at, elapsed_seconds, answers_json, shuffle_mcq, updated_at)
      VALUES (${draft.userId}, ${draft.examId}, ${draft.mode}, ${draft.startedAt}, ${draft.elapsedSeconds}, ${draft.answersJson}, ${draft.shuffleMcq}, ${draft.updatedAt})
      ON CONFLICT (user_id, exam_id) DO UPDATE SET
        mode = EXCLUDED.mode,
        started_at = EXCLUDED.started_at,
        elapsed_seconds = EXCLUDED.elapsed_seconds,
        answers_json = EXCLUDED.answers_json,
        shuffle_mcq = EXCLUDED.shuffle_mcq,
        updated_at = EXCLUDED.updated_at
    `;
  },

  async deleteDraft(userId: string, examId: string) {
    await ensureNeonSchema();
    const sql = getNeonClient();
    await sql`DELETE FROM drafts WHERE user_id = ${userId} AND exam_id = ${examId}`;
  },
};

// Local development file store (ONLY when running locally without DATABASE_URL)
interface LocalDbShape {
  users: StoredUser[];
  attempts: StoredAttempt[];
  drafts: StoredDraft[];
}

function getLocalDbPath(): string {
  const dir = path.resolve(process.cwd(), '.vercel');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return path.join(dir, 'local-dev-db.json');
}

function readLocalDb(): LocalDbShape {
  const fp = getLocalDbPath();
  if (!fs.existsSync(fp)) {
    return { users: [], attempts: [], drafts: [] };
  }
  try {
    const raw = fs.readFileSync(fp, 'utf8');
    return JSON.parse(raw) as LocalDbShape;
  } catch {
    return { users: [], attempts: [], drafts: [] };
  }
}

function writeLocalDb(db: LocalDbShape): void {
  const fp = getLocalDbPath();
  fs.writeFileSync(fp, JSON.stringify(db, null, 2), 'utf8');
}

const localDevStore: DataStore = {
  async getTeacherCount() {
    return readLocalDb().users.filter((u) => u.role === 'teacher').length;
  },
  async findUserByUsername(username: string) {
    const lower = username.toLowerCase();
    return readLocalDb().users.find((u) => u.username.toLowerCase() === lower) ?? null;
  },
  async findUserById(id: string) {
    return readLocalDb().users.find((u) => u.id === id) ?? null;
  },
  async createUser(user: StoredUser) {
    const db = readLocalDb();
    if (db.users.some((u) => u.username.toLowerCase() === user.username.toLowerCase())) {
      throw new Error('duplicate key value violates unique constraint');
    }
    db.users.push(user);
    writeLocalDb(db);
    return toSafeUser(user);
  },
  async listStudents() {
    return readLocalDb()
      .users.filter((u) => u.role === 'student')
      .sort((a, b) => a.className.localeCompare(b.className) || a.fullName.localeCompare(b.fullName))
      .map(toSafeUser);
  },
  async updateUser(id, patch) {
    const db = readLocalDb();
    const idx = db.users.findIndex((u) => u.id === id);
    if (idx === -1) return null;
    db.users[idx] = { ...db.users[idx], ...patch };
    writeLocalDb(db);
    return toSafeUser(db.users[idx]);
  },
  async deleteUser(id: string) {
    const db = readLocalDb();
    const before = db.users.length;
    db.users = db.users.filter((u) => !(u.id === id && u.role === 'student'));
    db.attempts = db.attempts.filter((a) => a.userId !== id);
    db.drafts = db.drafts.filter((d) => d.userId !== id);
    writeLocalDb(db);
    return db.users.length < before;
  },
  async listAttemptsByUser(userId: string) {
    return readLocalDb()
      .attempts.filter((a) => a.userId === userId)
      .sort((a, b) => b.submittedAt - a.submittedAt);
  },
  async listAllAttemptsWithStudents() {
    const db = readLocalDb();
    const userMap = new Map(db.users.map((u) => [u.id, u]));
    return db.attempts
      .slice()
      .sort((a, b) => b.submittedAt - a.submittedAt)
      .map((a) => {
        const u = userMap.get(a.userId);
        return {
          ...a,
          studentName: u?.fullName ?? 'Đã xóa',
          studentUsername: u?.username ?? '',
          className: u?.className ?? '',
        };
      });
  },
  async getAttemptById(id: string) {
    return readLocalDb().attempts.find((a) => a.id === id) ?? null;
  },
  async insertAttempt(attempt: StoredAttempt) {
    const db = readLocalDb();
    db.attempts.push(attempt);
    writeLocalDb(db);
    return attempt;
  },
  async updateAttemptScores(id, patch) {
    const db = readLocalDb();
    const idx = db.attempts.findIndex((a) => a.id === id);
    if (idx === -1) return null;
    db.attempts[idx] = { ...db.attempts[idx], ...patch };
    writeLocalDb(db);
    return db.attempts[idx];
  },
  async deleteAttempt(id: string) {
    const db = readLocalDb();
    const before = db.attempts.length;
    db.attempts = db.attempts.filter((a) => a.id !== id);
    writeLocalDb(db);
    return db.attempts.length < before;
  },
  async getDraftsByUser(userId: string) {
    return readLocalDb().drafts.filter((d) => d.userId === userId);
  },
  async upsertDraft(draft: StoredDraft) {
    const db = readLocalDb();
    const idx = db.drafts.findIndex((d) => d.userId === draft.userId && d.examId === draft.examId);
    if (idx >= 0) db.drafts[idx] = draft;
    else db.drafts.push(draft);
    writeLocalDb(db);
  },
  async deleteDraft(userId: string, examId: string) {
    const db = readLocalDb();
    db.drafts = db.drafts.filter((d) => !(d.userId === userId && d.examId === examId));
    writeLocalDb(db);
  },
};

export function getStore(): DataStore {
  if (process.env.DATABASE_URL) {
    return neonStore;
  }
  if (process.env.VERCEL) {
    throw new Error('DATABASE_URL is not configured on Vercel');
  }
  return localDevStore;
}

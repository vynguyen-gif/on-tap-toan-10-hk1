export type UserRole = 'teacher' | 'student';

export interface SafeUser {
  id: string;
  username: string;
  role: UserRole;
  fullName: string;
  className: string;
  active: boolean;
  createdAt: number;
}

export interface StoredUser extends SafeUser {
  passwordHash: string;
}

export interface StoredAttempt {
  id: string;
  userId: string;
  examId: string;
  mode: 'practice' | 'exam';
  startedAt: number;
  submittedAt: number;
  elapsedSeconds: number;
  part1Score: number;
  part2Score: number;
  part3Score: number;
  part4Score: number;
  totalScore: number;
  autoGradedScore: number;
  answersJson: string;
  wrongQuestionIdsJson: string;
}

export interface AttemptWithStudent extends StoredAttempt {
  studentName: string;
  studentUsername: string;
  className: string;
}

export interface StoredDraft {
  userId: string;
  examId: string;
  mode: 'practice' | 'exam';
  startedAt: number;
  elapsedSeconds: number;
  answersJson: string;
  shuffleMcq: boolean;
  updatedAt: number;
}

export interface SessionPayload {
  uid: string;
  role: UserRole;
  exp: number;
}

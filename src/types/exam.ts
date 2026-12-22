export type ExamId = 'de-01' | 'de-02' | 'de-03' | 'de-04';
export type UserRole = 'teacher' | 'student';

export interface UserProfile {
  id: string;
  username: string;
  role: UserRole;
  fullName: string;
  className: string;
  active: boolean;
  createdAt: number;
}

export interface DataTable {
  headers: string[];
  rows: string[][];
}

export interface McqOption {
  label: 'A' | 'B' | 'C' | 'D';
  content: string;
}

export interface McqQuestion {
  id: string;
  number: number;
  part: 1;
  points: number;
  topic: string;
  prompt: string;
  options: McqOption[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  figureId?: string;
  table?: DataTable;
}

export interface TrueFalseItem {
  key: 'a' | 'b' | 'c' | 'd';
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface TrueFalseQuestion {
  id: string;
  number: number;
  part: 2;
  points: number;
  topic: string;
  prompt: string;
  items: TrueFalseItem[];
  figureId?: string;
  table?: DataTable;
}

export interface ShortAnswerQuestion {
  id: string;
  number: number;
  part: 3;
  points: number;
  topic: string;
  prompt: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  unit?: string;
  explanation: string;
  figureId?: string;
  table?: DataTable;
}

export interface EssayRubricStep {
  id: string;
  description: string;
  points: number;
}

export interface EssayQuestion {
  id: string;
  number: number;
  part: 4;
  points: number;
  topic: string;
  prompt: string;
  subPrompts?: { key: string; text: string }[];
  solutionSteps: string[];
  finalAnswer: string;
  rubric: EssayRubricStep[];
  figureId?: string;
  table?: DataTable;
}

export type AnyQuestion =
  | McqQuestion
  | TrueFalseQuestion
  | ShortAnswerQuestion
  | EssayQuestion;

export interface ExamData {
  id: ExamId;
  code: string;
  title: string;
  subtitle: string;
  schoolYear: string;
  durationMinutes: number;
  totalPoints: number;
  topics: string[];
  part1: McqQuestion[];
  part2: TrueFalseQuestion[];
  part3: ShortAnswerQuestion[];
  part4: EssayQuestion[];
}

export type PracticeMode = 'practice' | 'exam';
export type WorkspaceViewMode = 'single' | 'all';

export interface UserAnswerState {
  mcq: Record<string, 'A' | 'B' | 'C' | 'D'>;
  tf: Record<string, Partial<Record<'a' | 'b' | 'c' | 'd', boolean>>>;
  short: Record<string, string>;
  essayNotes: Record<string, string>;
  essayCheckedRubric: Record<string, string[]>;
  checkedInPractice: Record<string, boolean>;
  flagged: Record<string, boolean>;
}

export interface AttemptRecord {
  id: string;
  userId?: string;
  examId: ExamId;
  mode: PracticeMode;
  startedAt: number;
  submittedAt: number;
  elapsedSeconds: number;
  part1Score: number;
  part2Score: number;
  part3Score: number;
  part4Score: number;
  totalScore: number;
  autoGradedScore: number;
  answers: UserAnswerState;
  wrongQuestionIds: string[];
}

export interface TeacherAttemptRecord extends AttemptRecord {
  studentName: string;
  studentUsername: string;
  className: string;
}

export interface DraftSession {
  examId: ExamId;
  mode: PracticeMode;
  startedAt: number;
  elapsedSeconds: number;
  answers: UserAnswerState;
  shuffleMcq?: boolean;
}

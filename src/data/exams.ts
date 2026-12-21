import type { ExamData, ExamId } from '../types/exam';
import { EXAM_01 } from './exam01';
import { EXAM_02 } from './exam02';
import { EXAM_03 } from './exam03';
import { EXAM_04 } from './exam04';

export const EXAMS: ExamData[] = [EXAM_01, EXAM_02, EXAM_03, EXAM_04];

export const EXAM_MAP: Record<ExamId, ExamData> = {
  'de-01': EXAM_01,
  'de-02': EXAM_02,
  'de-03': EXAM_03,
  'de-04': EXAM_04,
};

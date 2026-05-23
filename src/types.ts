export type ExamType =
  | 'WAEC'
  | 'NECO'
  | 'JAMB'
  | 'Post-UTME'
  | 'University Exams'
  | 'IELTS'
  | 'SAT'
  | 'Professional Exams';

export type UserRole = 'student' | 'parent';

export type EmotionalState =
  | 'scared'
  | 'behind'
  | 'trying-best'
  | 'somewhat-confident'
  | 'confident-well';

export type StudyFrequency = 'rarely' | 'few-times' | 'almost-daily' | 'daily';

export interface OnboardingAnswers {
  role?: UserRole;
  targetExam?: ExamType;
  granularPath?: {
    level?: string; // SS2, SS3, Private etc for WAEC; Dept, Level, School for Uni; Academic/General for IELTS
    detail1?: string;
    detail2?: string;
  };
  emotionalState?: EmotionalState;
  stressSubjects: string[];
  studyFrequency?: StudyFrequency;
  performanceFactors: string[];
  futureMotivations: string[];
}

export interface DiagnosticQuestion {
  id: number;
  subject: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'confident-stretch';
}

export interface ProfileInsight {
  headline: string;
  encouragement: string;
  strengths: string[];
  growthAreas: string[];
  estimatedImprovement: string;
  recommendedDailyMins: number;
  predictedReadiness: number; // e.g. 72%
}

export interface StudentStats {
  streakDays: number;
  lastStudyDate?: string;
  totalXP: number;
  completedLessons: number;
  savedAnswers: Record<string, number>;
}

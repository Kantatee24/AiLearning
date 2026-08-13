export interface Student {
  name: string;
  loginTime: string;
  preTestScore: number | null;
  preTestTotal: number;
  postTestScore: number | null;
  postTestTotal: number;
  completedPreTest: boolean;
  completedPostTest: boolean;
  preTestTimeSeconds?: number;
  postTestTimeSeconds?: number;
  logoutTime?: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // 0-indexed
  explanation: string;
  category?: string;
}

export interface MatchingPair {
  id: string;
  task: string;
  aiTool: string;
  description: string;
  icon: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  preScore: number;
  postScore: number;
  developmentPercent: number;
  qualityLevel: string;
  timestamp: string;
}

export type ActiveTab = 'pretest' | 'content' | 'posttest' | 'game' | 'scores' | 'gscode';

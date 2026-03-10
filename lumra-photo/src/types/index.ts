export type PhotoCategory =
  | "人像摄影"
  | "风光摄影"
  | "街头摄影"
  | "微距摄影"
  | "建筑摄影"
  | "夜景摄影"
  | "动物摄影"
  | "美食摄影";

export type UserLevel = "入门新手" | "摄影学徒" | "进阶玩家" | "资深摄手" | "摄影大师";

export interface PhotoAnalysis {
  id: string;
  imageUrl: string;
  uploadDate: string;
  overallScore: number;
  composition: number;
  exposure: number;
  focus: number;
  colorGrading: number;
  issues: AnalysisIssue[];
  suggestions: string[];
  highlights: string[];
  category: PhotoCategory;
}

export interface AnalysisIssue {
  type: "warning" | "error" | "info";
  title: string;
  description: string;
}

export interface LearningPath {
  id: string;
  category: PhotoCategory;
  title: string;
  description: string;
  totalLessons: number;
  completedLessons: number;
  coverImage: string;
  difficulty: "初级" | "中级" | "高级";
  estimatedDays: number;
  tags: string[];
}

export interface DailyTask {
  id: string;
  title: string;
  description: string;
  type: "拍摄" | "学习" | "练习" | "挑战";
  points: number;
  completed: boolean;
  deadline: string;
}

export interface UserStats {
  name: string;
  avatar: string;
  level: UserLevel;
  levelProgress: number;
  totalPoints: number;
  photosUploaded: number;
  averageScore: number;
  streakDays: number;
  badges: Badge[];
  weeklyScores: { day: string; score: number }[];
  skillRadar: { skill: string; value: number; fullMark: number }[];
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  earned: boolean;
  earnedDate?: string;
}

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  category: PhotoCategory;
  readTime: string;
  difficulty: "初级" | "中级" | "高级";
  coverImage: string;
  tags: string[];
  views: number;
  likes: number;
}

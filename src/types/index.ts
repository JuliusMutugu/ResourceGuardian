// Core type definitions for Resource Guardian App

export interface User {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  createdAt: Date;
  preferences: UserPreferences;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  language: 'en' | 'sw'; // English or Swahili
  notifications: NotificationSettings;
  behaviorControl: BehaviorControlSettings;
  financialSettings: FinancialSettings;
}

export interface NotificationSettings {
  enabled: boolean;
  motivationalQuotes: boolean;
  spendingAlerts: boolean;
  timeWarnings: boolean;
  goalReminders: boolean;
  biblicalQuotes: boolean;
  philosophicalWisdom: boolean;
}

export interface BehaviorControlSettings {
  socialMediaTimeLimit: number; // minutes, max 60
  contentBlockingEnabled: boolean;
  strictMode: boolean;
  warningThreshold: number; // percentage of time limit
}

export interface FinancialSettings {
  currency: string; // KES for Kenyan Shilling
  monthlyBudget: number;
  categoryLimits: Record<ExpenseCategory, number>;
  savingsGoals: SavingsGoal[];
  mpesaIntegration: boolean;
}

export interface Transaction {
  id: string;
  amount: number;
  category: ExpenseCategory;
  description: string;
  date: Date;
  type: 'income' | 'expense';
  source: 'manual' | 'mpesa' | 'bank';
  mpesaCode?: string;
  merchant?: string;
  location?: string;
}

export type ExpenseCategory = 
  | 'food'
  | 'transport'
  | 'entertainment'
  | 'education'
  | 'health'
  | 'shopping'
  | 'bills'
  | 'savings'
  | 'investment'
  | 'emergency'
  | 'other';

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: Date;
  isLocked: boolean;
  unlockDate?: Date;
  category: 'emergency' | 'investment' | 'purchase' | 'education' | 'other';
}

export interface AppUsage {
  id: string;
  appName: string;
  packageName: string;
  duration: number; // minutes
  date: Date;
  category: 'social_media' | 'productive' | 'entertainment' | 'education' | 'other';
  blocked: boolean;
  warningShown: boolean;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  type: 'financial' | 'behavioral' | 'personal';
  targetValue: number;
  currentValue: number;
  unit: string;
  deadline?: Date;
  isActive: boolean;
  streakCount: number;
  lastUpdated: Date;
}

export interface MotivationalContent {
  id: string;
  type: 'biblical' | 'philosophical' | 'financial' | 'personal';
  content: string;
  author?: string;
  reference?: string;
  category: string;
  language: 'en' | 'sw';
}

export interface DailyProgress {
  id: string;
  date: Date;
  spendingTotal: number;
  timeOnSocialMedia: number;
  goalsCompleted: number;
  totalGoals: number;
  motivationalQuotesViewed: number;
  behaviorScore: number; // 0-100
  notes?: string;
}

export interface MPesaMessage {
  id: string;
  messageBody: string;
  sender: string;
  timestamp: Date;
  parsed: boolean;
  transactionId?: string;
  amount?: number;
  type?: 'sent' | 'received' | 'deposit' | 'withdrawal';
  recipient?: string;
  balance?: number;
}

export interface ContentBlockRule {
  id: string;
  type: 'domain' | 'keyword' | 'app' | 'image_recognition';
  pattern: string;
  severity: 'warning' | 'block' | 'strict_block';
  category: 'adult_content' | 'social_media' | 'gaming' | 'other';
  isActive: boolean;
}

export interface NavigationParamList {
  Dashboard: undefined;
  Finances: undefined;
  BehaviorControl: undefined;
  Goals: undefined;
  Motivation: undefined;
  [key: string]: any;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface EducationalContent {
  id: string;
  title: string;
  description: string;
  content: string;
  category: 'investment' | 'budgeting' | 'savings' | 'entrepreneurship' | 'financial_planning';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  readTime: number; // minutes
  isOfflineAvailable: boolean;
  lastUpdated: Date;
  tags: string[];
}

// Constants and configuration for Resource Guardian App

export const APP_CONFIG = {
  NAME: 'Resource Guardian',
  VERSION: '1.0.0',
  BUILD: '1',
  
  // Default settings
  DEFAULT_SOCIAL_MEDIA_LIMIT: 30, // minutes
  MAX_SOCIAL_MEDIA_LIMIT: 60, // minutes
  DEFAULT_WARNING_THRESHOLD: 75, // percentage
  SAVINGS_UNLOCK_DELAY: 12, // hours
  
  // M-Pesa configuration
  MPESA_SENDER_PATTERNS: [
    'MPESA',
    'M-PESA',
    'SAFARICOM'
  ],
  
  // Financial defaults
  DEFAULT_CURRENCY: 'KES',
  DEFAULT_MONTHLY_BUDGET: 50000, // KES
};

export const COLORS = {
  primary: '#1976D2',
  primaryDark: '#1565C0',
  primaryLight: '#42A5F5',
  secondary: '#388E3C',
  secondaryDark: '#2E7D32',
  secondaryLight: '#66BB6A',
  
  // Semantic colors
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',
  
  // Background colors
  background: '#FAFAFA',
  surface: '#FFFFFF',
  
  // Text colors
  onPrimary: '#FFFFFF',
  onSecondary: '#FFFFFF',
  onBackground: '#212121',
  onSurface: '#212121',
  
  // Additional colors
  disabled: '#BDBDBD',
  placeholder: '#757575',
  border: '#E0E0E0',
  
  // Status colors
  blocked: '#D32F2F',
  warningStatus: '#F57C00',
  safe: '#388E3C',
};

export const SIZES = {
  // Spacing
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  
  // Font sizes
  fontXs: 12,
  fontSm: 14,
  fontMd: 16,
  fontLg: 18,
  fontXl: 24,
  fontXxl: 32,
  
  // Component sizes
  buttonHeight: 48,
  inputHeight: 56,
  cardRadius: 12,
  buttonRadius: 8,
};

export const ANIMATIONS = {
  quick: 200,
  normal: 300,
  slow: 500,
};

export const EXPENSE_CATEGORIES = [
  { key: 'food', label: 'Food & Drinks', icon: 'restaurant', color: '#FF7043' },
  { key: 'transport', label: 'Transport', icon: 'directions-car', color: '#42A5F5' },
  { key: 'entertainment', label: 'Entertainment', icon: 'movie', color: '#AB47BC' },
  { key: 'education', label: 'Education', icon: 'school', color: '#66BB6A' },
  { key: 'health', label: 'Health', icon: 'local-hospital', color: '#EF5350' },
  { key: 'shopping', label: 'Shopping', icon: 'shopping-cart', color: '#FFA726' },
  { key: 'bills', label: 'Bills & Utilities', icon: 'receipt', color: '#78909C' },
  { key: 'savings', label: 'Savings', icon: 'savings', color: '#4CAF50' },
  { key: 'investment', label: 'Investment', icon: 'trending-up', color: '#2E7D32' },
  { key: 'emergency', label: 'Emergency', icon: 'warning', color: '#F44336' },
  { key: 'other', label: 'Other', icon: 'category', color: '#9E9E9E' },
] as const;

export const SOCIAL_MEDIA_APPS = [
  { packageName: 'com.instagram.android', name: 'Instagram' },
  { packageName: 'com.facebook.katana', name: 'Facebook' },
  { packageName: 'com.twitter.android', name: 'Twitter' },
  { packageName: 'com.zhiliaoapp.musically', name: 'TikTok' },
  { packageName: 'com.snapchat.android', name: 'Snapchat' },
  { packageName: 'com.linkedin.android', name: 'LinkedIn' },
  { packageName: 'com.pinterest', name: 'Pinterest' },
  { packageName: 'com.reddit.frontpage', name: 'Reddit' },
  { packageName: 'com.tumblr', name: 'Tumblr' },
  { packageName: 'com.discord', name: 'Discord' },
] as const;

export const BLOCKED_CONTENT_KEYWORDS = [
  // Adult content keywords
  'porn', 'sex', 'adult', 'xxx', 'nude', 'naked',
  'erotic', 'sexual', 'mature', 'explicit',
  
  // Common adult sites
  'pornhub', 'xvideos', 'redtube', 'youporn',
  'xhamster', 'xnxx', 'tube8', 'spankbang',
] as const;

export const MOTIVATIONAL_QUOTES = {
  biblical: [
    {
      content: "For where your treasure is, there your heart will be also.",
      reference: "Matthew 6:21",
      category: "financial_wisdom"
    },
    {
      content: "The plans of the diligent lead to profit as surely as haste leads to poverty.",
      reference: "Proverbs 21:5",
      category: "planning"
    },
    {
      content: "Commit to the Lord whatever you do, and he will establish your plans.",
      reference: "Proverbs 16:3",
      category: "goal_setting"
    },
    {
      content: "She is clothed with strength and dignity; she can laugh at the days to come.",
      reference: "Proverbs 31:25",
      category: "confidence"
    }
  ],
  philosophical: [
    {
      content: "It is not the man who has too little, but the man who craves more, who is poor.",
      author: "Seneca",
      category: "contentment"
    },
    {
      content: "The best time to plant a tree was 20 years ago. The second best time is now.",
      author: "Chinese Proverb",
      category: "action"
    },
    {
      content: "Discipline is the bridge between goals and accomplishment.",
      author: "Jim Rohn",
      category: "discipline"
    },
    {
      content: "Success is the sum of small efforts repeated day in and day out.",
      author: "Robert Collier",
      category: "consistency"
    }
  ]
} as const;

export const STORAGE_KEYS = {
  USER_PREFERENCES: '@resource_guardian:user_preferences',
  TRANSACTIONS: '@resource_guardian:transactions',
  GOALS: '@resource_guardian:goals',
  APP_USAGE: '@resource_guardian:app_usage',
  SAVINGS_GOALS: '@resource_guardian:savings_goals',
  BLOCKED_CONTENT: '@resource_guardian:blocked_content',
  DAILY_PROGRESS: '@resource_guardian:daily_progress',
  MOTIVATIONAL_CONTENT: '@resource_guardian:motivational_content',
  MPESA_MESSAGES: '@resource_guardian:mpesa_messages',
  EDUCATIONAL_CONTENT: '@resource_guardian:educational_content',
} as const;

export const API_ENDPOINTS = {
  // External APIs for financial education content
  FINANCIAL_EDUCATION: 'https://api.resourceguardian.app/education',
  MOTIVATIONAL_CONTENT: 'https://api.resourceguardian.app/motivation',
  MARKET_DATA: 'https://api.resourceguardian.app/market',
  
  // Backup and sync (when online)
  BACKUP: 'https://api.resourceguardian.app/backup',
  SYNC: 'https://api.resourceguardian.app/sync',
} as const;

export const PERMISSIONS = {
  ANDROID: {
    READ_SMS: 'android.permission.READ_SMS',
    RECEIVE_SMS: 'android.permission.RECEIVE_SMS',
    PACKAGE_USAGE_STATS: 'android.permission.PACKAGE_USAGE_STATS',
    SYSTEM_ALERT_WINDOW: 'android.permission.SYSTEM_ALERT_WINDOW',
    CAMERA: 'android.permission.CAMERA',
    INTERNET: 'android.permission.INTERNET',
    ACCESS_NETWORK_STATE: 'android.permission.ACCESS_NETWORK_STATE',
  },
  IOS: {
    CAMERA: 'camera',
    NOTIFICATIONS: 'notifications',
  }
} as const;

export interface WorkoutPlan {
  id: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  description: string;
  imageUrl: string;
}

export interface Quote {
  id: string;
  text: string;
  category: string; // 'Motivational' | 'Inspirational' | 'Empowering'
  imageUrl: string;
  tags?: string[];
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  type: 'Workout' | 'Article';
  imageUrl: string;
  duration?: string;
}

export enum AppRoute {
  LANDING = '/',
  DASHBOARD = '/dashboard',
  WORKOUTS = '/workouts',
  ACTIVE_WORKOUT = '/workout/active',
  SUMMARY = '/workout/summary',
  QUOTES = '/quotes',
  RECOMMENDATIONS = '/recommendations',
  SETTINGS = '/settings'
}
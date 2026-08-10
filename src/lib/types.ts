export type UserRole = 'ADMIN';

export interface AuthSessionUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string | null;
}

export interface NavigationItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export interface StatItem {
  label: string;
  value: number | string;
  suffix?: string;
  description: string;
  icon: string;
}

export interface AccessibilitySettings {
  textScale: 'normal' | 'large' | 'xlarge'; // 100%, 115%, 130%
  contrast: 'normal' | 'high' | 'yellow-black';
  fontSpacing: 'normal' | 'wide' | 'extra-wide';
  reducedMotion: boolean;
  dyslexicFont: boolean;
  readingLine: boolean;
}

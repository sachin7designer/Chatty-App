export type ThemeColor = string;

export interface AppSettings {
  primaryColor: ThemeColor;
  darkMode: boolean;
  profession: string;
  vibe: string;
}

export interface ThemeContextType {
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  isChatOpen: boolean;
  toggleChat: (isOpen?: boolean) => void;
}

export const COLORS = {
  Green: '#36e27b',
  Orange: '#ec6d13',
  Yellow: '#FFC107',
  Teal: '#26A69A',
  Violet: '#7E57C2',
  Blue: '#42A5F5',
  Pink: '#EC4899'
};

export const VIBES = [
  { id: 'calm', label: 'Calm', desc: 'Peaceful & supportive', icon: 'spa' },
  { id: 'curious', label: 'Curious', desc: 'Inquisitive & engaging', icon: 'psychology' },
  { id: 'focused', label: 'Focused', desc: 'Direct & efficient', icon: 'center_focus_strong' },
  { id: 'playful', label: 'Playful', desc: 'Fun & witty', icon: 'sentiment_satisfied' },
  { id: 'adaptive', label: 'Adaptive', desc: 'Matches your energy', icon: 'auto_awesome' },
];
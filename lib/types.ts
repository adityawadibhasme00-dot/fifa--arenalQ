import { LucideIcon } from 'lucide-react';

export type TrendPoint = {
  time: string;
  value: number;
  secondary?: number;
};

export type Metric = {
  id: string;
  title: string;
  value: string;
  numericValue: number;
  unit: string;
  change: number;
  status: 'optimal' | 'warning' | 'critical';
  description: string;
  history: TrendPoint[];
};

export type ActionItem = {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  timestamp: string;
};

export type MapZone = {
  id: string;
  label: string;
  occupancy: number;
  queue: number;
  status: 'open' | 'busy' | 'restricted';
};

export type TableRow = Record<string, string | number>;

export type SectionConfig = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  theme: string;
  cardTitles: string[];
  panelType:
    | 'dashboard'
    | 'crowd'
    | 'navigation'
    | 'parking'
    | 'transport'
    | 'security'
    | 'medical'
    | 'accessibility'
    | 'volunteers'
    | 'assistant'
    | 'sustainability'
    | 'analytics'
    | 'settings'
    | 'admin'
    | 'profile';
  quickActions: string[];
  infoBullets: string[];
  icon: LucideIcon;
};

export type UserProfile = {
  name: string;
  role: string;
  location: string;
  language: string;
  trustScore: number;
};

import { Accessibility, Activity, Ambulance, Bot, Car, ChartNoAxesCombined, HeartPulse, LayoutDashboard, Route, ShieldAlert, Trees, UserRoundCog, Users, Wrench } from 'lucide-react';
import { ActionItem, MapZone, Metric, SectionConfig, TableRow, UserProfile } from './types';
import { randomBetween } from './utils';

export const partners = ['Google Cloud', 'FIFA Innovation Hub', 'Vertex AI', 'Metro 2026', 'Volunteer Grid', 'SafeStadium Ops'];
export const testimonials = [
  { quote: 'ArenalQ feels like an operating system, not a dashboard.', author: 'Venue Control Lead · Toronto' },
  { quote: 'Volunteers coordinate faster and fans feel guided at every touchpoint.', author: 'Event Operations · Mexico City' },
  { quote: 'The medical escalation flow is stunningly clear under pressure.', author: 'Medical Commander · Los Angeles' }
];

export const userProfile: UserProfile = {
  name: 'Alex Rivera',
  role: 'Tournament Command Center',
  location: 'North America Cluster',
  language: 'English / Español',
  trustScore: 96
};

export const sections: SectionConfig[] = [
  {
    id: 'dashboard',
    title: 'Mission Control Dashboard',
    tagline: 'Realtime awareness across crowd, mobility, safety and sustainability.',
    description: 'Unified operational intelligence with continuously updating cards, AI alerts, and decision support.',
    theme: 'from-cyan-500/20 via-slate-900 to-violet-500/20',
    cardTitles: ['Crowd Density', 'Parking Load', 'Traffic Index', 'Transport On-Time', 'Weather', 'Security Alerts', 'Medical Alerts', 'Carbon Score', 'Water Usage', 'Electricity Usage', 'Live Match'],
    panelType: 'dashboard',
    quickActions: ['Open command brief', 'Dispatch alert', 'Lock gate route'],
    infoBullets: ['Realtime polling every 4 seconds', 'Operational modal on every card', 'AI summary updated from live state'],
    icon: LayoutDashboard
  },
  {
    id: 'crowd',
    title: 'Crowd Management',
    tagline: 'Heatmaps, queue forecasting and evacuation-ready routing.',
    description: 'Monitor stands, gates and concourses with simulation-driven congestion insights.',
    theme: 'from-fuchsia-500/20 via-slate-900 to-cyan-500/20',
    cardTitles: ['Gate A Queue', 'North Stand Load', 'South Concourse Flow', 'Congestion Risk'],
    panelType: 'crowd',
    quickActions: ['Predict congestion', 'Broadcast reroute', 'Open emergency lanes'],
    infoBullets: ['Interactive stadium heatmap', 'Live gate status board', 'AI congestion prevention notes'],
    icon: Users
  },
  {
    id: 'navigation',
    title: 'AI Navigation',
    tagline: 'Find seats, washrooms, restaurants and fastest exits instantly.',
    description: 'Indoor routing with route alternatives, voice-ready prompts and smart accessibility aware paths.',
    theme: 'from-emerald-500/20 via-slate-900 to-sky-500/20',
    cardTitles: ['Seat Finder', 'Nearest Washroom', 'Food Court ETA', 'Fastest Exit'],
    panelType: 'navigation',
    quickActions: ['Find seat 114-C-08', 'Locate quiet route', 'Start voice guidance'],
    infoBullets: ['Alternative routing', 'Indoor navigation canvas', 'Voice prompts and route confidence'],
    icon: Route
  },
  {
    id: 'parking',
    title: 'Smart Parking',
    tagline: 'Live occupancy, EV support and intelligent exit planning.',
    description: 'Plan parking allocations, reserve spots and anticipate post-match egress pressure.',
    theme: 'from-orange-500/20 via-slate-900 to-cyan-500/20',
    cardTitles: ['Total Occupancy', 'EV Charging', 'VIP Availability', 'Exit Delay'],
    panelType: 'parking',
    quickActions: ['Reserve closest slot', 'Forecast exit traffic', 'Show walking time'],
    infoBullets: ['Reserve parking workflow', 'Exit prediction charts', 'Nearest spot discovery'],
    icon: Car
  },
  {
    id: 'transport',
    title: 'Transport Grid',
    tagline: 'Metro, bus, taxi and walking routes orchestrated by AI.',
    description: 'Optimize arrival and departure plans with travel time predictions across every mode.',
    theme: 'from-blue-500/20 via-slate-900 to-emerald-500/20',
    cardTitles: ['Metro Capacity', 'Bus Flow', 'Ride Share Wait', 'Traffic Prediction'],
    panelType: 'transport',
    quickActions: ['Optimize route', 'Compare modes', 'Push departure advisory'],
    infoBullets: ['Multi-modal planning', 'Travel time by mode', 'AI route optimizer'],
    icon: Activity
  },
  {
    id: 'security',
    title: 'Security Command',
    tagline: 'Incident detection, restricted zones and AI threat summaries.',
    description: 'Consolidate suspicious activity, lost-child reports and escalation workflows in one secure interface.',
    theme: 'from-red-500/20 via-slate-900 to-orange-500/20',
    cardTitles: ['Active Incidents', 'Restricted Zones', 'Threat Index', 'Lost Child Status'],
    panelType: 'security',
    quickActions: ['Report incident', 'Ping nearest unit', 'Generate threat summary'],
    infoBullets: ['Incident reporting form', 'Escalation feed', 'Emergency contact shortcuts'],
    icon: ShieldAlert
  },
  {
    id: 'medical',
    title: 'Medical Response',
    tagline: 'Fast access to teams, AEDs and first aid assistance.',
    description: 'Coordinate medical teams, handle assistance requests and issue AI-guided first aid advice.',
    theme: 'from-rose-500/20 via-slate-900 to-emerald-500/20',
    cardTitles: ['Nearest Team', 'AED Network', 'Pending Requests', 'Incident Severity'],
    panelType: 'medical',
    quickActions: ['Find nearest medic', 'Open hotline', 'First aid assistant'],
    infoBullets: ['AI first aid help', 'Medical request queue', 'Team proximity cards'],
    icon: Ambulance
  },
  {
    id: 'accessibility',
    title: 'Accessibility Hub',
    tagline: 'Inclusive routes, audio guidance and multilingual support.',
    description: 'Offer wheelchair-friendly routing, high-contrast mode, live translation and voice command support.',
    theme: 'from-violet-500/20 via-slate-900 to-sky-500/20',
    cardTitles: ['Wheelchair Routes', 'Audio Guides', 'Translation Sessions', 'Assist Requests'],
    panelType: 'accessibility',
    quickActions: ['Enable high contrast', 'Translate signage', 'Play audio navigation'],
    infoBullets: ['Language switching', 'Audio and voice interactions', 'Accessible route scoring'],
    icon: Accessibility
  },
  {
    id: 'volunteers',
    title: 'Volunteer Portal',
    tagline: 'Tasks, chat, QR check-in and leaderboard motivation.',
    description: 'Keep volunteer squads aligned with live duties, status tracking and instant announcements.',
    theme: 'from-teal-500/20 via-slate-900 to-indigo-500/20',
    cardTitles: ['Assigned Tasks', 'Live Check-ins', 'Response SLA', 'Ranking Score'],
    panelType: 'volunteers',
    quickActions: ['Complete task', 'Open squad chat', 'Generate QR pass'],
    infoBullets: ['Task management', 'Gamified ranking', 'Announcements stream'],
    icon: Users
  },
  {
    id: 'fan-assistant',
    title: 'Fan Assistant',
    tagline: 'Gemini-style help for match info, food, seats and lost & found.',
    description: 'Multimodal fan support experience with chat, quick answers and actionable stadium guidance.',
    theme: 'from-cyan-500/20 via-slate-900 to-indigo-500/20',
    cardTitles: ['Match Info', 'Seat Help', 'Food Picks', 'Lost & Found'],
    panelType: 'assistant',
    quickActions: ['Ask match rules', 'Suggest food nearby', 'Open voice assistant'],
    infoBullets: ['Chat and voice simulation', 'Smart merchandise tips', 'Contextual FAQ answers'],
    icon: Bot
  },
  {
    id: 'sustainability',
    title: 'Sustainability Intelligence',
    tagline: 'Track carbon, energy, solar, water and waste in real time.',
    description: 'Drive greener tournament operations with live environmental metrics and AI recommendations.',
    theme: 'from-lime-500/20 via-slate-900 to-cyan-500/20',
    cardTitles: ['Carbon Emissions', 'Energy Usage', 'Solar Output', 'Waste Recovery'],
    panelType: 'sustainability',
    quickActions: ['Reduce peak load', 'Balance water usage', 'Issue green alert'],
    infoBullets: ['Environmental dashboards', 'AI sustainability actions', 'Cross-stadium benchmarking'],
    icon: Trees
  },
  {
    id: 'analytics',
    title: 'Analytics Center',
    tagline: 'Operational charts, growth forecasting and export flows.',
    description: 'Explore revenue, crowd growth, parking utilization and incident trends with dynamic visualizations.',
    theme: 'from-blue-500/20 via-slate-900 to-fuchsia-500/20',
    cardTitles: ['Revenue', 'Crowd Growth', 'Energy', 'Incidents'],
    panelType: 'analytics',
    quickActions: ['Export PDF', 'Export CSV', 'Share board'],
    infoBullets: ['Recharts visualizations', 'Client-side CSV export', 'Printable PDF summary'],
    icon: ChartNoAxesCombined
  },
  {
    id: 'settings',
    title: 'Settings',
    tagline: 'Theme, privacy, notifications and personalization controls.',
    description: 'Tune platform behavior, language, accessibility and alert preferences.',
    theme: 'from-slate-400/20 via-slate-900 to-cyan-500/20',
    cardTitles: ['Theme', 'Notifications', 'Language', 'Privacy'],
    panelType: 'settings',
    quickActions: ['Save preferences', 'Toggle dark mode', 'Adjust alerts'],
    infoBullets: ['Working forms', 'Local persistence', 'Instant visual feedback'],
    icon: Wrench
  },
  {
    id: 'admin',
    title: 'Admin Panel',
    tagline: 'Manage users, volunteers, stadiums, matches and AI systems.',
    description: 'Operational administration for the tournament’s digital command surface.',
    theme: 'from-amber-500/20 via-slate-900 to-red-500/20',
    cardTitles: ['Users', 'Volunteers', 'Matches', 'AI Logs'],
    panelType: 'admin',
    quickActions: ['Create alert', 'Update stadium', 'Suspend user'],
    infoBullets: ['Tables and actions', 'Logs and governance', 'Platform management flows'],
    icon: UserRoundCog
  },
  {
    id: 'profile',
    title: 'Profile',
    tagline: 'Identity, trust level, preferences and mission role.',
    description: 'Review the operator profile, update personal details and see session readiness.',
    theme: 'from-cyan-500/20 via-slate-900 to-violet-500/20',
    cardTitles: ['Profile Score', 'Region', 'Language', 'Readiness'],
    panelType: 'profile',
    quickActions: ['Update identity', 'Sync language', 'Review access'],
    infoBullets: ['Profile edit form', 'Live readiness checks', 'Trust and permissions'],
    icon: HeartPulse
  }
];

export const sectionMap = Object.fromEntries(sections.map((section) => [section.id, section]));

export function buildMetric(title: string, index: number): Metric {
  const numericValue = Math.round(randomBetween(35, 98) * 10) / 10;
  const labels = ['optimal', 'warning', 'critical'] as const;
  return {
    id: `${title.toLowerCase().replace(/\s+/g, '-')}-${index}`,
    title,
    value: numericValue > 90 ? `${numericValue.toFixed(1)}` : `${Math.round(numericValue)}`,
    numericValue,
    unit: index % 3 === 0 ? '%' : index % 3 === 1 ? 'min' : 'pts',
    change: Math.round(randomBetween(-8, 14) * 10) / 10,
    status: labels[index % labels.length],
    description: `${title} is synchronized with the live event simulation and AI operational layer.`,
    history: Array.from({ length: 8 }).map((_, i) => ({
      time: `${12 + i}:00`,
      value: Math.round(randomBetween(20, 100)),
      secondary: Math.round(randomBetween(10, 90))
    }))
  };
}

export function buildActionFeed(sectionId: string): ActionItem[] {
  return Array.from({ length: 5 }).map((_, index) => ({
    id: `${sectionId}-${index}`,
    title: `${sectionId.toUpperCase()} Alert ${index + 1}`,
    description: `AI detected a ${index % 2 === 0 ? 'manageable' : 'priority'} pattern and suggested a guided response path.`,
    severity: index === 0 ? 'high' : index < 3 ? 'medium' : 'low',
    timestamp: `${8 + index}:2${index} UTC`
  }));
}

export function buildZones(): MapZone[] {
  return ['North Gate', 'South Gate', 'East Concourse', 'West Stand', 'VIP Tunnel', 'Medical Bay'].map((label, index) => ({
    id: `${label}-${index}`,
    label,
    occupancy: Math.round(randomBetween(30, 98)),
    queue: Math.round(randomBetween(2, 28)),
    status: index % 3 === 0 ? 'busy' : index % 5 === 0 ? 'restricted' : 'open'
  }));
}

export function buildTable(sectionId: string): TableRow[] {
  return Array.from({ length: 6 }).map((_, index) => ({
    id: `${sectionId}-${index + 1}`,
    unit: `Unit-${index + 1}`,
    status: index % 3 === 0 ? 'Monitoring' : index % 3 === 1 ? 'Ready' : 'Dispatched',
    priority: ['Low', 'Medium', 'High'][index % 3],
    eta: `${3 + index} min`,
    owner: ['Ops', 'Security', 'Medical', 'Transport'][index % 4]
  }));
}

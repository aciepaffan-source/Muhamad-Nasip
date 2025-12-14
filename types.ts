export enum ReportStatus {
  NEW = 'Baru',
  PROCESSING = 'Sedang Diproses',
  FINISHED = 'Selesai',
}

export enum ReportCategory {
  PKL = 'PKL',
  BUILDING = 'Bangunan',
  TRAFFIC = 'Lalu Lintas',
  OTHER = 'Lainnya',
  SECURITY = 'Siskamling'
}

export interface MapPoint {
  id: string;
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
  status: ReportStatus;
  category: ReportCategory;
  location: string;
  details: string;
  reporter?: string;
  timestamp?: string;
  evidence?: string[]; // URLs to images
}

export enum SensorStatus {
  NORMAL = 'Lancar',
  WARNING = 'Padat',
  CRITICAL = 'Macet',
}

export interface TrafficSensor {
  id: string;
  name: string;
  status: SensorStatus;
  value: number; // 0-100 density (vehicles per hour roughly mapped)
  trend: number[]; // Array of values for graph
}

export interface Staff {
  id: string;
  name: string;
  role: 'Satpol PP' | 'Linmas' | 'Patroli';
  status: 'Active' | 'Off Duty' | 'Leave';
  assignment?: string;
}

export interface CommunityGroup {
  id: string;
  name: string;
  location: string; // RT/RW
  score: number;
  members: number;
  activities: string[];
  level: 'Gold' | 'Silver' | 'Bronze';
}

export interface DashboardState {
  reports: MapPoint[];
  sensors: TrafficSensor[];
  staff: Staff[];
  communityGroups: CommunityGroup[];
  lastUpdated: Date;
}

export type ViewState = 'HOME' | 'REPORTS' | 'TRAFFIC' | 'COMMUNITY' | 'STAFF';
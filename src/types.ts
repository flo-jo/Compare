export type ViewMode = 'split-horizontal' | 'split-vertical' | 'curtain' | 'onion' | 'left-solo' | 'right-solo';

export type DevicePresetId = 'responsive' | 'desktop' | 'laptop' | 'tablet' | 'mobile';

export interface DevicePreset {
  id: DevicePresetId;
  name: string;
  width: number | null; // null for responsive 100%
  height: number | null;
  iconName: string;
}

export interface ReviewNote {
  id: string;
  category: 'Design' | 'UX' | 'Bug' | 'Performance' | 'General';
  title: string;
  description: string;
  side: 'left' | 'right' | 'both';
  status: 'pending' | 'resolved' | 'note';
  timestamp: string;
}

export interface PaneState {
  url: string;
  title: string;
  zoom: number; // 50 to 150 (percentage)
  refreshKey: number;
  isLoading: boolean;
  deviceFrame: boolean;
}

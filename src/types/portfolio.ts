export type ThemeMode = 'dark' | 'light';

export type ProjectCategory =
  | 'همه'
  | 'موشن‌گرافیک'
  | 'طراحی وب'
  | 'آموزش AI'
  | 'تامنیل';

export type CanvasSceneId =
  | 'sonic-identity'
  | 'spatial-3d'
  | 'festival-titles'
  | 'ui-micro';

export interface StyleframeItem {
  id: string;
  frameIndex: 0 | 1 | 2;
  timecode: string;
  label: string;
  caption: string;
}

export interface CaseStudy {
  id: string;
  sceneId: CanvasSceneId;
  visualType: 'image' | 'landing-ui' | 'thumbnail-ui';
  imageSrc?: string;
  badgeLabel: string;
  durationBadge?: string;
  title: string;
  englishSubtitle: string;
  client: string;
  category: Exclude<ProjectCategory, 'همه'>;
  yearFa: string;
  role: string;
  summary: string;
  concept: string;
  challenge: string;
  deliverables: string[];
  softwareStack: string[];
  styleframes: StyleframeItem[];
}

export interface CapabilityPillar {
  numberFa: string;
  title: string;
  englishTag: string;
  description: string;
}

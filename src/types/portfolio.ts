export type ThemeMode = 'dark' | 'light';

export type ProjectCategory =
  | 'همه'
  | 'هویت حرکتی'
  | 'موشن ۳D'
  | 'تیتراژ'
  | 'موشن UI';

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
  title: string;
  englishSubtitle: string;
  client: string;
  category: Exclude<ProjectCategory, 'همه'>;
  yearFa: string;
  yearEn: string;
  duration: string;
  fps: string;
  role: string;
  layoutSpan: 'wide' | 'tall';
  summary: string;
  concept: string;
  challenge: string;
  deliverables: string[];
  softwareStack: string[];
  styleframes: StyleframeItem[];
}

export interface ShowreelChapter {
  id: string;
  indexFa: string;
  title: string;
  subtitle: string;
  startSec: number;
  endSec: number;
  sceneIndex: 0 | 1 | 2 | 3;
}

export interface MotionService {
  numberFa: string;
  title: string;
  englishTag: string;
  description: string;
}

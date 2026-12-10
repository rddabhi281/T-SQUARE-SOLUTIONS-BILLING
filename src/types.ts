export type EditorMode = 'split' | 'single';
export type ActiveFile = 'html' | 'css' | 'js';
export type ViewportMode = 'desktop' | 'tablet' | 'mobile';
export type WorkspaceLayout = 'split' | 'editor' | 'preview';

export interface SiteProject {
  id: string;
  name: string;
  mode: EditorMode;
  html: string;
  css: string;
  js: string;
  singleFileHtml: string;
  title: string;
  description: string;
  enableTailwindCdn: boolean;
  updatedAt: number;
}

export interface ConsoleEntry {
  id: string;
  level: 'log' | 'warn' | 'error' | 'info';
  message: string;
  timestamp: string;
}

export interface StarterTemplate {
  id: string;
  name: string;
  category: string;
  summary: string;
  project: Omit<SiteProject, 'id' | 'updatedAt'>;
}

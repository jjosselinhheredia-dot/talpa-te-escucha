
export type View =
  | 'login'
  | 'dashboard'
  | 'new-report'
  | 'reports'
  | 'schedule'
  | 'chatbot'
  | 'image-editor';

export interface User {
  name: string;
  phone: string;
}

export enum ReportStatus {
  Received = 'Recibido',
  InProgress = 'En Proceso',
  Resolved = 'Resuelto',
}

export enum ReportCategory {
  Streetlight = 'Alumbrado Público',
  Roads = 'Vialidad / Infraestructura',
  Water = 'Agua y Drenaje',
  GreenAreas = 'Áreas Verdes',
  SecurityOther = 'Seguridad / Otros',
  Unclassified = 'Sin Clasificar',
}

export interface Report {
  id: string;
  title: string;
  description: string;
  photo?: string;
  location: {
    lat: number;
    lng: number;
  };
  category: ReportCategory;
  status: ReportStatus;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  isTyping?: boolean;
}

declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    aistudio?: AIStudio;
  }
}
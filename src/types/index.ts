export type ServiceSlug =
  | "commercial-refrigeration"
  | "industrial-refrigeration"
  | "cold-room-solutions"
  | "installation"
  | "maintenance"
  | "energy-efficiency";

export interface ServiceItem {
  number: string;
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  summary: string;
  overview: string;
  engineeringFocus: string[];
  deliverables: string[];
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  imageIsIllustrative?: boolean;
}

export interface EquipmentItem {
  id: string;
  code: string;
  title: string;
  category: string;
  summary: string;
  engineeringNotes: string;
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  imageIsIllustrative?: boolean;
  hasInteractive3D?: boolean;
  hotspots: {
    id: string;
    label: string;
    code: string;
    x: number; // percentage 0-100
    y: number; // percentage 0-100
    detail: string;
  }[];
}

export interface CycleStage {
  id: "compressor" | "condenser" | "expansion" | "evaporator";
  step: string;
  title: string;
  process: string;
  thermalState: "warm" | "cool" | "transition";
  summary: string;
  engineeringDetail: string;
}

export interface IndustryItem {
  id: string;
  code: string;
  name: string;
  summary: string;
  requirements: string[];
  relatedServices: ServiceSlug[];
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  imageIsIllustrative?: boolean;
}

export interface ProjectBrief {
  slug: string;
  code: string;
  title: string;
  sector: string;
  statusNote: string;
  location: string;
  scopeSummary: string;
  overview: string;
  challenge: string;
  solution: string;
  scopeItems: string[];
  outcomeNote: string;
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  imageIsIllustrative?: boolean;
  gallery: { src: string; alt: string; caption: string }[];
}

export interface InsightArticle {
  slug: string;
  code: string;
  category: string;
  title: string;
  summary: string;
  readTime: string;
  publishedNote: string;
  sections: { heading: string; body: string }[];
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  imageIsIllustrative?: boolean;
}

export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  imageIsIllustrative?: boolean;
}

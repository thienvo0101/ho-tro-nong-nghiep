export type Language = 'vi' | 'en';

export type Theme = 'light' | 'dark';

export type PageId = 'home' | 'diagnosis' | 'tracker' | 'contact';

export type HealthStatus = 'healthy' | 'mild' | 'critical';

export interface DiagnosisResult {
  plantName: string;
  scientificName: string;
  healthStatus: HealthStatus;
  diseaseName: string;
  confidenceLevel: string;
  summary: string;
  rootCauses: string[];
  organicTreatments: string[];
  chemicalTreatments: string[];
  preventionTips: string[];
  isSample?: boolean;
}

export type CropId =
  | 'rice'
  | 'durian'
  | 'coffee'
  | 'tomato'
  | 'greens'
  | 'dragonfruit';

export type GrowthStage = 'seedling' | 'vegetative' | 'flowering' | 'fruiting';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface StageSchedule {
  durationDays: string;
  watering: {
    frequency: LocalizedText;
    volume: LocalizedText;
    bestTime: LocalizedText;
    methodNote: LocalizedText;
  };
  fertilizing: {
    npkRatio: string;
    organicPlan: LocalizedText;
    mineralPlan: LocalizedText;
    interval: LocalizedText;
  };
  tasks: {
    id: string;
    label: LocalizedText;
    category: 'water' | 'fertilizer' | 'inspect';
  }[];
}

export interface CropProfile {
  id: CropId;
  name: LocalizedText;
  scientificName: string;
  idealTemp: string;
  idealPh: string;
  summary: LocalizedText;
  stages: Record<GrowthStage, StageSchedule>;
}

export interface CustomChecklistItem {
  id: string;
  text: string;
  done: boolean;
}

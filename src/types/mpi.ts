export type SectionId = 'home' | 'misteri' | 'lapisan' | 'rancang' | 'kuis';

export type ModuleKey = 'misteri' | 'lapisan' | 'rancang' | 'kuis';

export interface CompletedModules {
  misteri: boolean;
  lapisan: boolean;
  rancang: boolean;
  kuis: boolean;
}

export interface RiverSamplePoint {
  id: string;
  code: string;
  title: string;
  locationLabel: string;
  xPercent: number;
  yPercent: number;
  pollutantCategory: 'Fisika' | 'Kimia' | 'Biologi';
  turbidityNtu: number;
  phLevel: number;
  odorLevel: string;
  waterColorLabel: string;
  microObservation: string;
  findings: string;
  sourceCause: string;
}

export interface DiagnosisQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type MaterialId =
  | 'kerikil'
  | 'ijuk'
  | 'pasir_kasar'
  | 'arang_aktif'
  | 'pasir_halus'
  | 'kapas';

export interface FilterMaterial {
  id: MaterialId;
  name: string;
  shortName: string;
  costRp: number;
  poreSizeLabel: string;
  poreRank: number; // 1 (largest) to 6 (finest)
  mechanism: 'Filtrasi Mekanis' | 'Adsorpsi Kimia-Fisik' | 'Penahan Halus';
  primaryRole: string;
  description: string;
  howItWorks: string;
  singleTestResult: {
    ntuAfter: number;
    odorReductionPct: number;
    debrisTrapped: boolean;
    summary: string;
    waterTint: string;
  };
  visualColor: string;
  visualPattern: 'pebbles' | 'fibers' | 'coarse_sand' | 'charcoal' | 'fine_sand' | 'cotton';
}

export interface SimulationOutcome {
  success: boolean;
  clogged: boolean;
  charcoalLeak: boolean;
  totalCostRp: number;
  withinBudget: boolean;
  turbidityNtu: number;
  odorPct: number;
  flowRateLabel: 'Lancar' | 'Sedang' | 'Lambat (Tersumbat)';
  clarityLabel: 'Jernih' | 'Agak Keruh' | 'Keruh' | 'Keruh Kehitaman';
  odorLabel: 'Tidak Berbau' | 'Sedikit Berbau' | 'Berbau Menyengat';
  statusTitle: string;
  feedbackItems: {
    type: 'success' | 'warning' | 'error';
    text: string;
  }[];
  outputHex: string;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type ModuleId = 'knowledge' | 'method' | 'ecohouse' | 'business';

export type BadgeId = 'explorador' | 'rigor' | 'ecotech' | 'estratega';

export interface BadgeInfo {
  id: BadgeId;
  title: string;
  subtitle: string;
  module: string;
  xpBonus: number;
}

export interface GamificationState {
  xp: number;
  unlockedBadges: BadgeId[];
  completedActions: string[];
}

export interface KnowledgeQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface KnowledgeFormCard {
  id: 'cotidiano' | 'religioso' | 'filosofico' | 'cientifico';
  title: string;
  tagline: string;
  summary: string;
  characteristics: string[];
  realExamples: string[];
  accentColor: 'cyan' | 'amber' | 'emerald' | 'sky';
  quiz: KnowledgeQuiz;
}

export interface TimelineEra {
  id: string;
  period: string;
  title: string;
  figure: string;
  breakthrough: string;
  impact: string;
  category: string;
}

export interface ComparisonRow {
  criterion: string;
  leftTitle: string;
  leftText: string;
  rightTitle: string;
  rightText: string;
}

export interface ResearchCaseTemplate {
  id: string;
  title: string;
  context: string;
  observationPrompt: string;
  sampleObservation: string;
  objectiveOptions: string[];
  hypothesisOptions: string[];
  recommendedApproach: 'Cualitativa' | 'Cuantitativa' | 'Mixta';
  approachReason: string;
  environmentRecommendation: 'Campo' | 'Laboratorio';
  dataInsight: string;
  conclusionPrompt: string;
}

export interface EthicsCriterion {
  id: string;
  label: string;
  question: string;
  riskIfMissing: string;
}

export interface BusinessOption {
  id: string;
  label: string;
  techType: 'Dura' | 'Blanda' | 'Mixta' | 'Riesgo';
  description: string;
  kpiDelta: {
    organization: number;
    timeSaved: number;
    satisfaction: number;
    risk: number;
  };
  feedback: string;
  dialogueResponse: string;
  speaker: string;
}

export interface BusinessScene {
  id: string;
  sceneNumber: string;
  title: string;
  narrator: string;
  dialogueSpeaker: string;
  dialogueText: string;
  options: BusinessOption[];
}

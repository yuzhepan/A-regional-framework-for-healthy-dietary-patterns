export type Score = 0 | 1 | 2 | 3;

export type Recommendation =
  | "Insufficient evidence"
  | "Exploratory local pattern"
  | "Local guidance candidate"
  | "Regionally adaptable pattern"
  | "Candidate for national synthesis";

export type DomainId =
  | "purpose"
  | "food"
  | "health"
  | "heterogeneity"
  | "feasibility"
  | "transportability";

export interface Question {
  id: string;
  prompt: string;
  detail: string;
}

export interface Domain {
  id: DomainId;
  title: string;
  shortTitle: string;
  description: string;
  gateLabel: string;
  questions: Question[];
}

export interface PatternMetadata {
  name: string;
  region: string;
  evidenceSource: string;
  reviewer: string;
  notes: string;
}

export type ScoreMap = Record<string, Score>;
export type EvidenceMap = Record<string, string>;

export interface Assessment {
  metadata: PatternMetadata;
  scores: ScoreMap;
  evidence: EvidenceMap;
}

export interface DomainScore {
  domain: Domain;
  raw: number;
  max: number;
  average: number;
  percent: number;
  status: "Low" | "Developing" | "Adequate" | "Strong";
}

export interface GateWarning {
  domainId: DomainId;
  title: string;
  message: string;
}

export interface ScoringResult {
  domainScores: DomainScore[];
  totalRaw: number;
  totalMax: number;
  totalPercent: number;
  recommendation: Recommendation;
  warnings: GateWarning[];
  summary: string;
}

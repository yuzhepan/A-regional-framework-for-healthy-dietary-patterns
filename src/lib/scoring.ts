import { domains } from "../data/framework";
import type {
  Assessment,
  DomainId,
  DomainScore,
  GateWarning,
  Recommendation,
  ScoringResult,
} from "./types";

const gatingMessages: Record<DomainId, string> = {
  purpose: "Purpose clarity is below the guidance threshold; use for formal guidance is blocked.",
  food: "Food interpretability is below the translation threshold; the pattern cannot yet be converted into dietary advice.",
  health:
    "Health principle alignment is below the threshold; avoid labeling this as a healthy dietary pattern.",
  heterogeneity:
    "Heterogeneity evidence is below the threshold; conclusions should remain local or exploratory.",
  feasibility:
    "Feasibility is below the implementation threshold; the pattern should not be recommended for implementation.",
  transportability:
    "Transportability and guidance readiness are below the threshold; national synthesis is not supported.",
};

export function emptyAssessment(): Assessment {
  const scores: Assessment["scores"] = {};
  const evidence: Assessment["evidence"] = {};

  for (const domain of domains) {
    for (const question of domain.questions) {
      scores[question.id] = 0;
      evidence[question.id] = "";
    }
  }

  return {
    metadata: {
      name: "",
      region: "",
      evidenceSource: "",
      reviewer: "",
      notes: "",
    },
    scores,
    evidence,
  };
}

export function scoreAssessment(assessment: Assessment): ScoringResult {
  const domainScores = domains.map((domain): DomainScore => {
    const raw = domain.questions.reduce(
      (sum, question) => sum + (assessment.scores[question.id] ?? 0),
      0,
    );
    const max = domain.questions.length * 3;
    const average = raw / domain.questions.length;
    const percent = Math.round((raw / max) * 100);

    return {
      domain,
      raw,
      max,
      average,
      percent,
      status: getDomainStatus(average),
    };
  });

  const totalRaw = domainScores.reduce((sum, item) => sum + item.raw, 0);
  const totalMax = domainScores.reduce((sum, item) => sum + item.max, 0);
  const totalPercent = Math.round((totalRaw / totalMax) * 100);
  const warnings = getGateWarnings(domainScores);
  const recommendation = getRecommendation(totalPercent, domainScores, warnings);
  const summary = buildSummary(assessment, recommendation, totalPercent, domainScores, warnings);

  return {
    domainScores,
    totalRaw,
    totalMax,
    totalPercent,
    recommendation,
    warnings,
    summary,
  };
}

function getDomainStatus(average: number): DomainScore["status"] {
  if (average < 1) return "Low";
  if (average < 2) return "Developing";
  if (average < 2.75) return "Adequate";
  return "Strong";
}

function getGateWarnings(domainScores: DomainScore[]): GateWarning[] {
  return domainScores
    .filter((score) => score.average < 2)
    .map((score) => ({
      domainId: score.domain.id,
      title: score.domain.title,
      message: gatingMessages[score.domain.id],
    }));
}

function getRecommendation(
  totalPercent: number,
  domainScores: DomainScore[],
  warnings: GateWarning[],
): Recommendation {
  const blocked = new Set(warnings.map((warning) => warning.domainId));
  const minAverage = Math.min(...domainScores.map((score) => score.average));

  if (blocked.has("purpose") || blocked.has("food") || blocked.has("health")) {
    return "Insufficient evidence";
  }

  if (totalPercent < 45 || minAverage < 1.5) {
    return "Insufficient evidence";
  }

  if (blocked.has("heterogeneity") || blocked.has("feasibility")) {
    return "Exploratory local pattern";
  }

  if (blocked.has("transportability")) {
    return totalPercent >= 65 ? "Local guidance candidate" : "Exploratory local pattern";
  }

  if (totalPercent >= 85 && minAverage >= 2.5) {
    return "Candidate for national synthesis";
  }

  if (totalPercent >= 72) {
    return "Regionally adaptable pattern";
  }

  return "Local guidance candidate";
}

function buildSummary(
  assessment: Assessment,
  recommendation: Recommendation,
  totalPercent: number,
  domainScores: DomainScore[],
  warnings: GateWarning[],
): string {
  const patternName = assessment.metadata.name || "This candidate pattern";
  const strongest = [...domainScores].sort((a, b) => b.average - a.average)[0];
  const weakest = [...domainScores].sort((a, b) => a.average - b.average)[0];
  const warningText =
    warnings.length > 0
      ? ` Gate checks flagged ${warnings.map((warning) => warning.title).join(", ")}.`
      : " No gate checks blocked higher-level guidance consideration.";

  return `${patternName} receives a ${totalPercent}/100 framework score and is classified as "${recommendation}." The strongest domain is ${strongest.domain.title.toLowerCase()}, while the main constraint is ${weakest.domain.title.toLowerCase()}.${warningText} This output is a research and policy translation assessment, not medical advice or personal nutrition guidance.`;
}

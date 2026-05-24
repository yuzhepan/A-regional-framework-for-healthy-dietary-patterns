import { domains, scoreLabels } from "../data/framework";
import { scoreAssessment } from "./scoring";
import type { Assessment, ScoringResult } from "./types";

export function downloadAssessment(
  assessment: Assessment,
  result: ScoringResult,
  format: "json" | "markdown",
) {
  const fileBase = slugify(assessment.metadata.name || "regional-dietary-pattern-assessment");
  const content =
    format === "json"
      ? JSON.stringify({ assessment, result }, null, 2)
      : assessmentToMarkdown(assessment, result);
  const mime = format === "json" ? "application/json" : "text/markdown";
  const extension = format === "json" ? "json" : "md";

  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${fileBase}.${extension}`;
  link.click();
  URL.revokeObjectURL(url);
}

export function assessmentToMarkdown(
  assessment: Assessment,
  result = scoreAssessment(assessment),
): string {
  const lines = [
    "# Regional Healthy Dietary Pattern Framework Evaluator Report",
    "",
    "This report is a research and policy translation checklist. It is not medical advice or personal nutrition guidance.",
    "",
    "## Pattern metadata",
    "",
    `- Pattern name: ${assessment.metadata.name || "Not reported"}`,
    `- Region or setting: ${assessment.metadata.region || "Not reported"}`,
    `- Evidence source: ${assessment.metadata.evidenceSource || "Not reported"}`,
    `- Reviewer: ${assessment.metadata.reviewer || "Not reported"}`,
    `- Notes: ${assessment.metadata.notes || "None"}`,
    "",
    "## Decision output",
    "",
    `- Total score: ${result.totalPercent}/100 (${result.totalRaw}/${result.totalMax})`,
    `- Recommendation: ${result.recommendation}`,
    "",
    result.summary,
    "",
    "## Gate warnings",
    "",
    ...(result.warnings.length
      ? result.warnings.map((warning) => `- ${warning.title}: ${warning.message}`)
      : ["- No gate warnings triggered."]),
    "",
    "## Domain scores",
    "",
    "| Domain | Raw | Percent | Average | Status |",
    "| --- | ---: | ---: | ---: | --- |",
    ...result.domainScores.map(
      (score) =>
        `| ${score.domain.title} | ${score.raw}/${score.max} | ${score.percent}% | ${score.average.toFixed(
          2,
        )} | ${score.status} |`,
    ),
    "",
    "## Checklist responses",
    "",
  ];

  for (const domain of domains) {
    lines.push(`### ${domain.title}`, "");
    for (const question of domain.questions) {
      const score = assessment.scores[question.id] ?? 0;
      const evidence = assessment.evidence[question.id] || "No evidence note entered.";
      lines.push(
        `- ${question.prompt}: ${score} (${scoreLabels[score]})`,
        `  - Evidence note: ${evidence}`,
      );
    }
    lines.push("");
  }

  return lines.join("\n");
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

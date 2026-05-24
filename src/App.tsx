import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
  Download,
  FileJson,
  FileText,
  FlaskConical,
  RotateCcw,
} from "lucide-react";
import { BarChart } from "./components/BarChart";
import { ScorePill } from "./components/ScorePill";
import { domains, scoreLabels } from "./data/framework";
import { eastDietDemo } from "./data/demo";
import { downloadAssessment } from "./lib/exporters";
import { emptyAssessment, scoreAssessment } from "./lib/scoring";
import type { Assessment, Score } from "./lib/types";

const steps = ["Overview", "Pattern", ...domains.map((domain) => domain.shortTitle), "Results"];

export default function App() {
  const [assessment, setAssessment] = useState<Assessment>(() => emptyAssessment());
  const [step, setStep] = useState(0);
  const result = useMemo(() => scoreAssessment(assessment), [assessment]);
  const currentDomain = domains[step - 2];
  const isResults = step === steps.length - 1;

  function updateMetadata(field: keyof Assessment["metadata"], value: string) {
    setAssessment((current) => ({
      ...current,
      metadata: { ...current.metadata, [field]: value },
    }));
  }

  function updateScore(questionId: string, score: Score) {
    setAssessment((current) => ({
      ...current,
      scores: { ...current.scores, [questionId]: score },
    }));
  }

  function updateEvidence(questionId: string, value: string) {
    setAssessment((current) => ({
      ...current,
      evidence: { ...current.evidence, [questionId]: value },
    }));
  }

  function loadDemo() {
    setAssessment(eastDietDemo);
    setStep(steps.length - 1);
  }

  function resetAssessment() {
    setAssessment(emptyAssessment());
    setStep(0);
  }

  return (
    <main className="min-h-screen bg-paper">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-clay">
              Research and policy translation checklist
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-ink sm:text-3xl">
              Regional Healthy Dietary Pattern Framework Evaluator
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={loadDemo}
              className="inline-flex items-center gap-2 rounded-md border border-sage bg-white px-3 py-2 text-sm font-medium text-moss hover:bg-slate-50"
            >
              <FlaskConical className="h-4 w-4" />
              Load EastDiet demo
            </button>
            <button
              type="button"
              onClick={resetAssessment}
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
        <aside className="h-fit rounded-lg border border-slate-200 bg-white p-4 shadow-card">
          <nav className="space-y-2" aria-label="Assessment steps">
            {steps.map((label, index) => (
              <button
                key={label}
                type="button"
                onClick={() => setStep(index)}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm ${
                  step === index ? "bg-moss text-white" : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span>{label}</span>
                <span className="tabular-nums">{index + 1}</span>
              </button>
            ))}
          </nav>
          <div className="mt-5 rounded-md bg-slate-50 p-3 text-sm text-slate-600">
            <div className="font-medium text-ink">Current total</div>
            <div className="mt-1 text-2xl font-semibold text-moss">{result.totalPercent}/100</div>
            <div className="mt-1">{result.recommendation}</div>
          </div>
        </aside>

        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-card sm:p-6">
          {step === 0 && <Landing onStart={() => setStep(1)} />}
          {step === 1 && (
            <PatternForm assessment={assessment} updateMetadata={updateMetadata} />
          )}
          {currentDomain && (
            <DomainStep
              domain={currentDomain}
              assessment={assessment}
              updateScore={updateScore}
              updateEvidence={updateEvidence}
            />
          )}
          {isResults && <Results assessment={assessment} result={result} />}

          <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => setStep((current) => Math.max(0, current - 1))}
              disabled={step === 0}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>
            <button
              type="button"
              onClick={() => setStep((current) => Math.min(steps.length - 1, current + 1))}
              disabled={isResults}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-moss px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

function Landing({ onStart }: { onStart: () => void }) {
  return (
    <div>
      <div className="rounded-lg bg-slate-50 p-5">
        <div className="flex items-start gap-3">
          <ClipboardCheck className="mt-1 h-6 w-6 text-moss" />
          <div>
            <h2 className="text-xl font-semibold text-ink">
              Evaluate whether dietary-pattern evidence is ready for translation.
            </h2>
            <p className="mt-3 max-w-3xl text-slate-700">
              This client-side app operationalizes a conceptual framework for regional
              healthy dietary patterns in China. It helps researchers, evidence reviewers,
              and guideline panels judge whether a candidate pattern is interpretable,
              credible, feasible, transportable, and ready for local, regional, or national
              dietary guidance.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          ["Evidence input", "Record the pattern setting, evidence source, and notes for each checklist item."],
          ["Transparent scoring", "Score each question from 0 to 3 using consistent labels and visible domain logic."],
          ["Decision output", "Review domain scores, gate warnings, recommendation level, and exportable reports."],
        ].map(([title, text]) => (
          <article key={title} className="rounded-lg border border-slate-200 p-4">
            <h3 className="font-semibold text-ink">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
          </article>
        ))}
      </div>

      <button
        type="button"
        onClick={onStart}
        className="mt-6 inline-flex items-center gap-2 rounded-md bg-moss px-4 py-2 text-sm font-medium text-white"
      >
        Start assessment
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

interface PatternFormProps {
  assessment: Assessment;
  updateMetadata: (field: keyof Assessment["metadata"], value: string) => void;
}

function PatternForm({ assessment, updateMetadata }: PatternFormProps) {
  const fields: Array<[keyof Assessment["metadata"], string, string]> = [
    ["name", "Candidate pattern name", "Example: EastDiet illustrative example"],
    ["region", "Region or setting", "Province, region, cohort, or population context"],
    ["evidenceSource", "Evidence source", "Paper, report, dataset, or review source"],
    ["reviewer", "Reviewer or panel", "Name, group, or working panel"],
    ["notes", "Assessment notes", "Scope, limitations, or review assumptions"],
  ];

  return (
    <div>
      <SectionHeading
        title="Pattern information"
        text="Define the candidate pattern before scoring. The evaluator works best when claims, population, and evidence source are explicit."
      />
      <div className="mt-5 grid gap-4">
        {fields.map(([field, label, placeholder]) => (
          <label key={field} className="grid gap-2">
            <span className="text-sm font-medium text-ink">{label}</span>
            {field === "notes" ? (
              <textarea
                value={assessment.metadata[field]}
                onChange={(event) => updateMetadata(field, event.target.value)}
                placeholder={placeholder}
                className="min-h-24 rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-moss focus:ring-2 focus:ring-sage/20"
              />
            ) : (
              <input
                value={assessment.metadata[field]}
                onChange={(event) => updateMetadata(field, event.target.value)}
                placeholder={placeholder}
                className="rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-moss focus:ring-2 focus:ring-sage/20"
              />
            )}
          </label>
        ))}
      </div>
    </div>
  );
}

interface DomainStepProps {
  domain: (typeof domains)[number];
  assessment: Assessment;
  updateScore: (questionId: string, score: Score) => void;
  updateEvidence: (questionId: string, value: string) => void;
}

function DomainStep({ domain, assessment, updateScore, updateEvidence }: DomainStepProps) {
  return (
    <div>
      <SectionHeading title={domain.title} text={domain.description} />
      <div className="mt-3 rounded-md bg-wheat/20 p-3 text-sm text-slate-700">{domain.gateLabel}</div>
      <div className="mt-5 space-y-5">
        {domain.questions.map((question) => (
          <article key={question.id} className="rounded-lg border border-slate-200 p-4">
            <h3 className="font-semibold text-ink">{question.prompt}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">{question.detail}</p>
            <div className="mt-4 grid gap-2 md:grid-cols-4">
              {scoreLabels.map((label, index) => (
                <ScorePill
                  key={label}
                  value={index}
                  label={label}
                  active={(assessment.scores[question.id] ?? 0) === index}
                  onClick={() => updateScore(question.id, index as Score)}
                />
              ))}
            </div>
            <label className="mt-4 grid gap-2">
              <span className="text-sm font-medium text-ink">Evidence note</span>
              <textarea
                value={assessment.evidence[question.id] ?? ""}
                onChange={(event) => updateEvidence(question.id, event.target.value)}
                placeholder="Summarize the evidence, uncertainty, and review judgment for this item."
                className="min-h-20 rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-moss focus:ring-2 focus:ring-sage/20"
              />
            </label>
          </article>
        ))}
      </div>
    </div>
  );
}

function Results({
  assessment,
  result,
}: {
  assessment: Assessment;
  result: ReturnType<typeof scoreAssessment>;
}) {
  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <SectionHeading
          title="Decision output"
          text="The final category combines the 0-100 total score with gate rules that restrict unsupported guidance claims."
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => downloadAssessment(assessment, result, "markdown")}
            className="inline-flex items-center gap-2 rounded-md border border-moss px-3 py-2 text-sm font-medium text-moss hover:bg-slate-50"
          >
            <FileText className="h-4 w-4" />
            Markdown
          </button>
          <button
            type="button"
            onClick={() => downloadAssessment(assessment, result, "json")}
            className="inline-flex items-center gap-2 rounded-md border border-moss px-3 py-2 text-sm font-medium text-moss hover:bg-slate-50"
          >
            <FileJson className="h-4 w-4" />
            JSON
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="rounded-lg border border-slate-200 p-5">
          <div className="text-sm font-medium uppercase tracking-[0.14em] text-slate-500">
            Recommendation
          </div>
          <div className="mt-2 text-2xl font-semibold text-ink">{result.recommendation}</div>
          <p className="mt-3 leading-7 text-slate-700">{result.summary}</p>
        </div>
        <div className="rounded-lg border border-slate-200 p-5">
          <div className="text-sm font-medium uppercase tracking-[0.14em] text-slate-500">
            Total score
          </div>
          <div className="mt-2 text-5xl font-semibold text-moss">{result.totalPercent}</div>
          <div className="mt-1 text-sm text-slate-600">out of 100</div>
          <button
            type="button"
            onClick={() => downloadAssessment(assessment, result, "markdown")}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-moss px-3 py-2 text-sm font-medium text-white"
          >
            <Download className="h-4 w-4" />
            Export report
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {result.domainScores.map((score) => (
          <article key={score.domain.id} className="rounded-lg border border-slate-200 p-4">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-semibold text-ink">{score.domain.title}</h3>
              <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
                {score.status}
              </span>
            </div>
            <div className="mt-3 text-3xl font-semibold text-moss">{score.percent}%</div>
            <div className="mt-1 text-sm text-slate-600">
              {score.raw}/{score.max}, average {score.average.toFixed(2)}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-5 rounded-lg border border-slate-200 p-5">
        <h3 className="font-semibold text-ink">Domain score chart</h3>
        <div className="mt-4">
          <BarChart scores={result.domainScores} />
        </div>
      </div>

      <div className="mt-5 rounded-lg border border-slate-200 p-5">
        <h3 className="font-semibold text-ink">Gate warnings</h3>
        <div className="mt-4 space-y-3">
          {result.warnings.length === 0 ? (
            <p className="text-sm text-slate-600">No gate warnings triggered.</p>
          ) : (
            result.warnings.map((warning) => (
              <div key={warning.domainId} className="flex gap-3 rounded-md bg-clay/10 p-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-clay" />
                <div>
                  <div className="font-medium text-ink">{warning.title}</div>
                  <div className="text-sm leading-6 text-slate-700">{warning.message}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function SectionHeading({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-ink">{title}</h2>
      <p className="mt-2 max-w-3xl leading-7 text-slate-700">{text}</p>
    </div>
  );
}

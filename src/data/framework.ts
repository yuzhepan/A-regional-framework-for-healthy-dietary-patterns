import type { Domain } from "../lib/types";

export const scoreLabels = [
  "Missing or not reported",
  "Weak or insufficient",
  "Moderate or partly supported",
  "Strong or well supported",
] as const;

export const domains: Domain[] = [
  {
    id: "purpose",
    title: "Purpose clarity",
    shortTitle: "Purpose",
    description:
      "The pattern states what it is designed to do and avoids mixing surveillance, discovery, prediction, and guidance claims.",
    gateLabel: "Patterns with unclear purpose cannot be used for guidance.",
    questions: [
      {
        id: "purpose_goal",
        prompt: "Primary purpose is explicitly stated.",
        detail:
          "The report distinguishes adherence measurement, data-driven pattern recovery, risk prediction, or guideline translation.",
      },
      {
        id: "purpose_population",
        prompt: "Target population and setting are defined.",
        detail:
          "Population, geography, age range, data period, and intended policy or research setting are clear.",
      },
      {
        id: "purpose_boundary",
        prompt: "Claims match the evidence base.",
        detail:
          "The authors avoid extending a local or analytic pattern beyond the populations and outcomes actually studied.",
      },
      {
        id: "purpose_users",
        prompt: "Intended users are identified.",
        detail:
          "The pattern indicates whether it is for researchers, evidence reviewers, guideline panels, or local policy adaptation.",
      },
    ],
  },
  {
    id: "food",
    title: "Food interpretability",
    shortTitle: "Food meaning",
    description:
      "The pattern can be translated from coefficients, clusters, or scores into foods, substitutions, meals, and shopping baskets.",
    gateLabel:
      "Patterns without food interpretability cannot be translated into dietary advice.",
    questions: [
      {
        id: "food_groups",
        prompt: "Defining food groups are reported.",
        detail:
          "Foods or food groups with high loadings, scoring components, or cluster contrasts are visible and interpretable.",
      },
      {
        id: "food_direction",
        prompt: "Higher adherence has a clear food meaning.",
        detail:
          "The assessment explains what increases, decreases, or substitutes as the pattern score rises.",
      },
      {
        id: "food_meals",
        prompt: "The pattern can be expressed in meal or market terms.",
        detail:
          "The report links food groups to daily meals, procurement, canteen menus, or household shopping choices.",
      },
      {
        id: "food_processing",
        prompt: "Processing and preparation are described where relevant.",
        detail:
          "The pattern differentiates staple quality, frying, processed meats, sodium sources, added sugar, or similar exposures.",
      },
    ],
  },
  {
    id: "health",
    title: "Health principle alignment",
    shortTitle: "Health alignment",
    description:
      "The regional expression remains consistent with shared health principles rather than treating all local practices as healthy.",
    gateLabel:
      "Patterns with weak health alignment should not be labeled as healthy dietary patterns.",
    questions: [
      {
        id: "health_plants",
        prompt: "Supports minimally processed plant foods.",
        detail:
          "Vegetables, fruits, legumes, soy foods, whole or less refined staples, nuts, or similar foods are emphasized.",
      },
      {
        id: "health_risk_foods",
        prompt: "Limits adverse dietary exposures.",
        detail:
          "The pattern reduces or avoids excess sodium, fried foods, processed meats, added sugar, or ultra-processed foods.",
      },
      {
        id: "health_guidelines",
        prompt: "Connects to national dietary principles.",
        detail:
          "The interpretation is compatible with Chinese dietary guidance without forcing one uniform culinary model.",
      },
      {
        id: "health_outcomes",
        prompt: "Health outcome evidence is coherent.",
        detail:
          "Associations, trials, validation studies, or mechanistic evidence support the direction of health claims.",
      },
    ],
  },
  {
    id: "heterogeneity",
    title: "Heterogeneity evidence",
    shortTitle: "Heterogeneity",
    description:
      "The evidence tests whether pattern meaning and performance vary across people, places, and food environments.",
    gateLabel:
      "Patterns with limited heterogeneity evidence should remain local or exploratory evidence.",
    questions: [
      {
        id: "heterogeneity_demographics",
        prompt: "Demographic variation is examined.",
        detail:
          "Analyses consider sex, age, education, income, occupation, or related social gradients.",
      },
      {
        id: "heterogeneity_place",
        prompt: "Geographic or urban-rural variation is examined.",
        detail:
          "The pattern is compared across provinces, regions, ethnic settings, urbanicity, climate, or food environments.",
      },
      {
        id: "heterogeneity_methods",
        prompt: "Appropriate heterogeneity methods are used.",
        detail:
          "Subgroup analysis, interaction testing, external validation, calibration, or cross-cohort comparison is reported.",
      },
      {
        id: "heterogeneity_interpretation",
        prompt: "Variation is interpreted for guidance.",
        detail:
          "The report states where the pattern is stable, where it changes, and which groups require caution.",
      },
    ],
  },
  {
    id: "feasibility",
    title: "Feasibility",
    shortTitle: "Feasibility",
    description:
      "The pattern can plausibly be implemented within local food access, affordability, seasonality, and daily routines.",
    gateLabel:
      "Patterns with weak feasibility should not be recommended for implementation.",
    questions: [
      {
        id: "feasibility_affordability",
        prompt: "Affordability is assessed.",
        detail:
          "The key foods and substitutions are evaluated against household budgets or price constraints.",
      },
      {
        id: "feasibility_availability",
        prompt: "Availability and seasonality are assessed.",
        detail:
          "The evidence considers local production, trade flows, markets, canteens, retail, and seasonal supply.",
      },
      {
        id: "feasibility_culture",
        prompt: "Culinary and cultural fit is addressed.",
        detail:
          "The pattern respects local cooking practices while still applying shared health principles.",
      },
      {
        id: "feasibility_routines",
        prompt: "Implementation routines are realistic.",
        detail:
          "Workplace meals, school canteens, takeaway platforms, migration, household labor, or time constraints are considered.",
      },
    ],
  },
  {
    id: "transportability",
    title: "Transportability and guidance readiness",
    shortTitle: "Readiness",
    description:
      "The evidence clarifies whether the pattern should remain local, be adapted regionally, or contribute to national synthesis.",
    gateLabel:
      "Patterns with weak transportability should not be considered ready for national synthesis.",
    questions: [
      {
        id: "transportability_replication",
        prompt: "Replication or external validation is available.",
        detail:
          "The pattern or its health associations are tested beyond the original sample, cohort, or province.",
      },
      {
        id: "transportability_adaptation",
        prompt: "Adaptation requirements are explicit.",
        detail:
          "The report states which food expressions can change while preserving the health principle.",
      },
      {
        id: "transportability_guidance",
        prompt: "Guidance use level is justified.",
        detail:
          "The evidence supports a clear local, regional, or national role rather than assuming universal applicability.",
      },
      {
        id: "transportability_limits",
        prompt: "Limitations and implementation risks are stated.",
        detail:
          "Uncertainty, data gaps, equity issues, and monitoring needs are transparent for guideline panels.",
      },
    ],
  },
];

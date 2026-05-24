import type { Assessment, Score } from "../lib/types";

export const eastDietDemo: Assessment = {
  metadata: {
    name: "EastDiet illustrative example",
    region: "Eastern coastal China; WELL-China discovery with ABO cohort replication evidence",
    evidenceSource:
      "Shi Y, Kan J, Yu Y, et al. Eastern coastal Chinese diet associated with reduced obesity and improved cardiometabolic health. Nature Health. 2026. DOI: 10.1038/s44360-026-00079-0; supplementary tables and source data.",
    reviewer: "Framework demo evidence profile",
    notes:
      "Scores are based on public article metadata, supplementary information, source data files, and authors' figure code downloaded in research/eastdiet. The example is evidence-informed but remains a demo of the framework, not an official guideline judgment.",
  },
  scores: {
    purpose_goal: 3,
    purpose_population: 3,
    purpose_boundary: 2,
    purpose_users: 1,
    food_groups: 3,
    food_direction: 3,
    food_meals: 1,
    food_processing: 2,
    health_plants: 3,
    health_risk_foods: 3,
    health_guidelines: 2,
    health_outcomes: 3,
    heterogeneity_demographics: 2,
    heterogeneity_place: 2,
    heterogeneity_methods: 3,
    heterogeneity_interpretation: 2,
    feasibility_affordability: 1,
    feasibility_availability: 2,
    feasibility_culture: 2,
    feasibility_routines: 0,
    transportability_replication: 2,
    transportability_adaptation: 1,
    transportability_guidance: 2,
    transportability_limits: 2,
  } satisfies Record<string, Score>,
  evidence: {
    purpose_goal:
      "The article identifies EastDiet through unsupervised clustering of dietary data and evaluates associations with obesity, cardiometabolic outcomes, metabolites, and gut microbiota.",
    purpose_population:
      "The abstract reports 8,931 WELL-China participants from eastern coastal China. Supplementary tables report WELL-China omics subsets and an independent ABO cohort of 1,851 participants.",
    purpose_boundary:
      "Evidence is strongest for eastern coastal settings and central-obesity replication. The conclusion suggests a framework for healthy eating in China, but national generalization requires caution.",
    purpose_users:
      "The study is written as an epidemiologic and omics article. It is useful for reviewers, but explicit guideline-panel decision users are not fully specified.",
    food_groups:
      "Supplementary Table 1 reports concrete food groups distinguishing EastDiet, including whole grains, tubers, dairy, eggs, fish, seafood, soy products, nuts, vegetables, fungi, fruit, rice, fried foods, red meat, processed meat, beverages, and alcohol.",
    food_direction:
      "EastDiet is higher in vegetables, fruits, seafood, whole grains, dairy, nuts, eggs, freshwater fish, starchy tubers and roots, soy products, and edible fungi, and lower in refined rice, red meat, fried foods, beverages, alcohol, and processed meat.",
    food_meals:
      "Food-group contrasts are clear, but the paper does not provide detailed meal plans, canteen menus, shopping basket guidance, or substitution algorithms.",
    food_processing:
      "The pattern distinguishes fried foods and processed meat and contrasts refined rice with whole grains, but broader cooking methods, sodium sources, and preparation practices are not fully operationalized.",
    health_plants:
      "EastDiet emphasizes vegetables, fruit, whole grains, soy products, nuts, starchy tubers and roots, and edible fungi.",
    health_risk_foods:
      "EastDiet is lower in fried foods, red meat, processed meat, beverages, alcohol, and refined rice, aligning with several shared health principles.",
    health_guidelines:
      "The food profile is broadly compatible with Chinese dietary principles emphasizing diverse foods, plant foods, aquatic foods, dairy, soy, and moderation of less healthy exposures, but the paper does not formally map EastDiet to national guideline components.",
    health_outcomes:
      "The abstract reports central obesity OR 0.83 (95% CI 0.75-0.92) and incident MACE HR 0.78 (95% CI 0.64-0.96). Supplementary Table 4 reports ABO central obesity OR 0.73 (95% CI 0.55-0.98) and favourable body-fat distribution measures.",
    heterogeneity_demographics:
      "Supplementary Table 3 provides sex-stratified body-fat analyses, with several interaction P values suggesting different effect sizes by sex.",
    heterogeneity_place:
      "The evidence includes eastern coastal WELL-China data and ABO replication, but does not cover broad Chinese ecological, ethnic, western, northern, or rural gradients.",
    heterogeneity_methods:
      "The study uses clustering, multivariable association models, sex-stratified analyses, independent cohort replication for central obesity, and omics source data.",
    heterogeneity_interpretation:
      "Variation by sex and setting can be inferred, but guidance implications for different provinces, socioeconomic groups, and food environments are not fully developed.",
    feasibility_affordability:
      "No direct price, household budget, or affordability analysis was identified in the article metadata or supplementary files.",
    feasibility_availability:
      "Foods such as seafood, freshwater fish, dairy, fruit, nuts, soy products, and vegetables are plausible in eastern coastal settings, but seasonal supply, inland availability, and food-trade constraints are not evaluated.",
    feasibility_culture:
      "The article frames EastDiet as rooted in Chinese food traditions, and adherents were more likely to prefer lighter flavours, supporting some cultural fit in the source setting.",
    feasibility_routines:
      "No direct evidence was identified on school or workplace canteens, takeaway platforms, migration, household cooking labor, procurement routines, or implementation programs.",
    transportability_replication:
      "An independent ABO cohort replicated lower central obesity odds and related body-fat distribution findings, but replication remains within a limited regional/social context.",
    transportability_adaptation:
      "The paper does not provide explicit rules for adapting EastDiet foods to inland, arid, high-altitude, northern, minority, or lower-resource settings while preserving health principles.",
    transportability_guidance:
      "The evidence can inform local or regional hypothesis generation and guideline discussion, but feasibility and adaptation gaps limit national synthesis readiness.",
    transportability_limits:
      "Available supplementary evidence makes the evidence base transparent, but the framework review flags unresolved transportability, implementation, and equity gaps.",
  },
};

# Regional Healthy Dietary Pattern Framework Evaluator

A static React application for operationalizing a conceptual framework on regional healthy dietary patterns in China.

The evaluator is designed for researchers, evidence reviewers, and guideline panels. It helps assess whether a candidate dietary pattern is interpretable, credible, feasible, transportable, and ready for local, regional, or national dietary guidance.

This is not a personal diet calculator, not a DMI scoring tool, and not medical or personal nutrition advice. The app is fully client-side: no backend, no API keys, and no user data storage.

## Framework Domains

The checklist scores six domains from 0 to 3 for each question:

- `0` = missing or not reported
- `1` = weak or insufficient
- `2` = moderate or partly supported
- `3` = strong or well supported

Domains:

- Purpose clarity
- Food interpretability
- Health principle alignment
- Heterogeneity evidence
- Feasibility
- Transportability and guidance readiness

The scoring logic is transparent and maintained in `src/lib/scoring.ts`.

## Decision Logic

The app computes domain scores, a total score scaled to 0-100, and one recommendation:

- Insufficient evidence
- Exploratory local pattern
- Local guidance candidate
- Regionally adaptable pattern
- Candidate for national synthesis

Gate rules restrict unsupported claims:

- If Purpose clarity is below 2, the pattern cannot be used for guidance.
- If Food interpretability is below 2, the pattern cannot be translated into dietary advice.
- If Health principle alignment is below 2, the pattern should not be labeled as a healthy dietary pattern.
- If Heterogeneity evidence is below 2, the output should be limited to local or exploratory evidence.
- If Feasibility is below 2, the pattern should not be recommended for implementation.
- If Transportability is below 2, the pattern should not be considered ready for national synthesis.

## Demo Example

The app includes an illustrative pre-filled example called **EastDiet illustrative example**. It is clearly labeled as a demonstration and should not be treated as a definitive evaluation.

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the static site:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## GitHub Pages Deployment

1. Create a GitHub repository, for example `regional-framework-evaluator`.
2. Update the `homepage` field in `package.json` and the `base` value in `vite.config.ts` if the repository name changes.
3. Push the project to GitHub.
4. In GitHub, open **Settings > Pages**.
5. Set the source to **GitHub Actions**.
6. Use the included workflow in `.github/workflows/deploy.yml`.

The workflow builds the Vite app and publishes the `dist` folder to GitHub Pages.

## Citation Note

If you use or adapt this evaluator, cite the related Comment paper or manuscript describing the regional healthy dietary pattern framework. A recommended citation can be added after journal acceptance or preprint posting.

## License

Add an open-source license before public release. MIT, Apache-2.0, and CC-BY-4.0 are common options depending on whether you want to emphasize software reuse, patent clarity, or scholarly attribution.

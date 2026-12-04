# Sohayb Aboudar — Portfolio

A buildless, responsive portfolio for English-taught Master's applications in AI, Data Science and Computer Science. The existing HTML/CSS/JavaScript framework and GitHub Pages deployment setup are retained.

## Preview

From the parent directory (`Documents`), run:

```sh
python -m http.server 8000
```

Open `http://localhost:8000/portfolio/`. This also checks the production `/portfolio/` path. No installation or build command is needed. All rendered assets and fonts are local; the social-sharing image is not downloaded during ordinary page rendering.

## Content and evidence

Profile, education and language qualifications come from the supplied brief. No graduation year, thesis, employment, awards or quantitative project results are inferred.

Public repository source and documentation reviewed on 4 December 2026:

- [XTR90](https://github.com/Sohaybherr/XTR90): README, frontend dependencies/routes, Express application, team model and repository tree. Implemented source is distinguished from a validated deployment. Prediction and machine learning remain future work.
- [WeatherAUS script](https://github.com/Sohaybherr/local-projects/blob/main/scientific-python/ClassMod.py): five features, stratified 80/20 split, scaling/logistic regression and separate train/test accuracy outputs. No data or reproduced scores were available. The case study identifies pre-split imputation leakage and evaluation improvements.
- [AI algorithms](https://github.com/Sohaybherr/local-projects/tree/main/ai-algorithms): graph-search procedures in `ex1.py` and Prolog exercises. Unfinished Prolog work is explicitly acknowledged.
- [Weather client](https://github.com/Sohaybherr/weather-forecast): source, README and isolated test descriptions. Forecast retrieval is distinguished from model training.

Diagrams illustrate source architecture/workflows, not measured results or live application screenshots. Java/C skills are also supported by the existing documented university-scheduler/compiler coursework. The personal-project versus coursework labels and individual contribution descriptions should be confirmed by Sohayb, especially if collaborators contributed to XTRA90.

No suitable public CV exists in this checkout, so no download action is shown. No certificate scans, transcripts or other application documents are published. The pre-existing untracked PNG is preserved as a repository asset and is not loaded by the page.

## Validation

Checked locally with headless Chrome via Playwright:

- Responsive layout at 320, 375, 390, 768, 1024 and 1440 pixels; no horizontal overflow.
- Navigation anchors, unique IDs and stylesheet/script/favicon responses under `/portfolio/`.
- Case-study links, native keyboard expansion and direct case-study fragments.
- Theme switching and persistence after reload; disabled-storage operations are guarded.
- Reduced-motion scroll behavior and keyboard skip navigation.
- Content and native case studies with JavaScript disabled.
- No browser JavaScript errors; `node --check script.js` passed.
- All five distinct external project/profile links returned HTTP 200.
- Desktop dark/light and mobile light screenshots visually reviewed.

This is a static site with no production compilation step. Project database integration, weather-model metrics and external API behaviour were not evaluated as part of the portfolio update.

## Publication

Live URL: https://sohaybherr.github.io/portfolio/

The approved update is published by pushing `main`. The existing workflow and repository Pages settings are preserved.

## Preserved earlier work

The featured projects are followed by a separate catalogue retaining the previous 375Scores snapshot, housing regression, DFA minimisation, Java scheduling model, networking lab, Arduino exercise, 2FA prototype, MyLinks page and academic collection. The skills section also retains Linux/networking, C++, Arduino, academic foundations and practical habits from the earlier portfolio. The networking lab is attributed to the earlier portfolio because no public source archive is available. The 2FA description follows the actual client-supplied-code implementation rather than the README’s unsupported TOTP claim.

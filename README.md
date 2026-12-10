# Basis

An interactive study app for the CFA® Level I exam (2027 curriculum).

**Run it:** https://auxt.github.io/basis/ — or open `index.html` in a browser. It runs offline from this folder; progress is saved in that browser and can be exported from **Progress**. The hosted copy on claude.ai also syncs progress across devices and adds the Claude tutor.

## What's in it

- All 10 topics and 102 learning modules of the 2027 Level I outline, drawn as a metro map: each topic is a line, each module a station that fills as you master it.
- Each module: lesson cards, an animated explanation, a step-by-step worked example with real-world applications, a formula sheet and 5 exam-style questions (510 in total).
- Animations come in four scene types — discounting timelines, flows between parties, waterfall/bar builds and moving curves — 102 scenes in all. Tools have a Play button that sweeps their key input.
- 28 interactive tools: TVM solver with BA II Plus keystrokes, return measures, normal and hypothesis-test visualisers, Monte Carlo, regression, efficient frontier, CAPM/SML, NPV/IRR, cash conversion cycle, capital structure, linked three-statement sandbox, inventory methods, depreciation, DuPont, DDM, bond pricer with duration and convexity, spot/forward/par curves, credit loss, securitisation waterfall, option payoff builder, forward pricing, put–call parity, binomial tree, FX cross rates and forwards, hedge fund fees, cap rates, commodity futures returns.
- Spaced review of missed questions (1, 3, 7 and 21 days), a "fix my weakest" session ranked by exam weight, a mistake log, and timed mock exams (full, session 1, session 2, quarter) drawn by the 2027 topic weights.

## Build

The app is one self-contained file built from sources:

```
python3 build.py      # writes dist/index.html
node validate.js      # checks every module against the official outline
```

- `src/shell.html` — page shell and styles
- `src/app.js` — engine: map, module player, runner, review, mocks, progress, sync
- `src/tools.js` — interactive tools
- `src/anim.js` — animation player and scene types
- `content/<topic>.js` — lessons, formulas and questions per topic
- `content/x-<topic>.js` — worked examples, real-world applications and animation scripts per topic

Content format per module: `[name, toolKey, cards[[title, body]], formulas[], questions[[stem, [3 choices], correctIndex, explanation, skill]]]`. Choices are shuffled at runtime.

## Licence

PolyForm Noncommercial 1.0.0 — see [LICENSE.md](LICENSE.md).

## Notes

All content is original. Basis is not affiliated with or endorsed by CFA Institute and does not replace the official curriculum. CFA® and Chartered Financial Analyst® are trademarks owned by CFA Institute.

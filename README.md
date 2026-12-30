# // DAILY-DIFF

```text
SYSTEM_STATUS:  OPERATIONAL
CADENCE:        1 COMMIT / DAY @ 07:00 ASIA/TEHRAN
LANGUAGES:      EN · FA
FILTER:         ENGINEERING IMPACT > NOISE
BUILD_STEP:     NONE
```

**[ LIVE ]** → https://kiarashakbari.github.io/daily-diff/

The AI and software news that changes how engineers build, ship and run AI systems. Three to seven stories a day, fewer on slow days, never padded. Every story carries its source, a *why it matters* line and a confidence tag (confirmed / early / disputed).

## // 01_WHAT_GETS_IN
- Model releases with real availability (weights, API, pricing, licence)
- Inference, serving, quantization, local / CPU runtimes
- Frameworks and tooling: PyTorch, TensorFlow/Keras, JAX, inference servers, agents tooling
- ML and AI security: prompt injection, model supply chain, vulnerabilities
- Evaluation practice and benchmarks that hold up
- Persian and low-resource language, speech and ASR
- Policy only when it changes what engineers can ship

## // 02_WHAT_STAYS_OUT
Funding rounds, opinion pieces, unreproducible benchmark claims, launch-event fluff, rumours without a primary source.

## // 03_LAYOUT
```text
index.html · assets/          static site, vanilla JS, zero dependencies
data/index.json               list of edition dates
data/editions/YYYY-MM-DD.json one edition, EN + FA
editions/YYYY-MM-DD.md        same edition, readable on GitHub
.github/workflows/pages.yml   validates JSON, deploys to Pages on every push
```

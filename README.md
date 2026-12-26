# Security portfolio

[![Would you trust this job offer? Five messages in English and German](scamshield.jpg)](https://vedkolambkarterna-ops.github.io/scamshield.html)

## ScamShield challenge

[Play in English](https://vedkolambkarterna-ops.github.io/scamshield.html) · [Auf Deutsch spielen](https://vedkolambkarterna-ops.github.io/scamshield.html#de)

Decide which recruiting messages contain warning signs. Each answer gives a reason and a practical next step. Five fictional examples, randomized order and no registration. The quiz keeps your answers in memory. Copying a result includes your score and the challenge link. It cannot verify a real recruiter.

Open `scamshield.html` locally with `scamshield.js` alongside it. Run `node --test test-scamshield.js` to check all 32 possible choices per language, translation switching, replay and score sharing. The tests use a simulated DOM.

### Help improve the examples

[Suggest a scenario](https://github.com/vedkolambkarterna-ops/vedkolambkarterna-ops.github.io/issues/new) using invented text only. Describe the request, why it is or is not risky, a safe next step and a public reference. Leave out personal details, real messages and screenshots. Translation corrections are welcome.

The examples draw on [Verbraucherzentrale](https://www.verbraucherzentrale.de/wissen/digitale-welt/datenschutz/gefaelschte-stellenanzeigen-was-ist-jobscamming-28475) and [FTC student guidance](https://consumer.ftc.gov/consumer-alerts/2025/05/college-students-avoid-scammers-while-you-job-hunt). AI assisted with code, illustration and translation.

## Portfolio

Static GitHub Pages site with five interactive case studies and a link to CRA Ready EU. Each case embeds precomputed results from its linked project. Open index.html locally or serve the repository root with a static server.

Run `node test-portfolio.js` from the repository root to exercise the controls and JSON downloads with a simulated DOM. No dependencies are required beyond Node.js.

To refresh a case, run `python scenarios.py` in the corresponding project and replace the JSON value of `results` in its HTML file with the sample output. Use only fictional public examples. Recheck the interpretation and run the tests before publishing.

# Security portfolio

Static GitHub Pages site with five interactive case studies and a link to CRA Ready EU. Each case embeds precomputed results from its linked project. Open docs/index.html locally or serve the docs folder with a static server.

Run `node test-portfolio.js` from the repository root to exercise the controls and JSON downloads with a simulated DOM. No dependencies are required beyond Node.js.

To refresh a case, run `python scenarios.py` in the corresponding project and replace the JSON value of `results` in its HTML file with the sample output. Use only fictional public examples. Recheck the interpretation and run the tests before publishing.

# Modernization path (Grunt 0.4.5 edition)

Target: **Vite, esbuild or Turbopack**.

Vite, esbuild or Turbopack: replace the concat list with ES modules (`import`/`export`), replace the global `Pins` namespace with module imports, replace `uglify` with the bundler's minifier, keep `src/index.html` as the entry and `/api` as a dev-server proxy to the backend.

What carries over unchanged: the business rules in `rules.js` ([BUSINESS_RULES.md](BUSINESS_RULES.md)), the API contract ([API_CONTRACT.md](API_CONTRACT.md)) and the test oracle (the backend plus `tests/js/browser_test.py`, which can be pointed at the new build output).
What has to be replaced: the build configuration (`Gruntfile.js` (jshint, clean, concat, uglify, cssmin, copy, watch) and `package.json` with exact versions), the module system, and the dev loop.
Caution: the baseline for comparison is the **emulated** build, not the real Grunt; run the real build first (see [BRING-UP](../BRING-UP.md)) before treating this edition as a baseline.

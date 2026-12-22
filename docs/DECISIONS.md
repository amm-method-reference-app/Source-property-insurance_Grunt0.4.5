# Decisions and sources (Grunt 0.4.5 edition)

Web **search was unavailable** in the build session. Facts come from pages fetched directly on 2026-12-21 (Wikipedia, and the official download sites for the vendored files): secondary sources only, nothing was checked against project documentation.

## Era and version facts used
* Checked against the public npm registry on 2026-12-21: every pinned package version in package.json exists there (several declare old Node engines such as >= 0.8.0). That shows the versions exist, **not** that they install or run on any particular Node.
* Grunt is a Node.js task runner distributed through npm, configured in `Gruntfile.js` and `package.json`; Grunt 1.0.0 was released 2016-04-04 and 1.6.1 is the latest in the Wikipedia infobox read on 2026-12-21.
* **Not confirmed by any fetched page (UNVERIFIED):** that 0.4.5 and the listed `grunt-contrib-*` versions are the right 2014 set, their option names, and the Node version they ran on.

## Choices
* Classic Grunt 0.4.x config style (`grunt.initConfig`, `loadNpmTasks`), one task per concern, `build` as the default.
* Source in `src/`, generated output in `web/` (git-ignored), because the PINS backend serves `web/`.
* Plain browser globals under `Pins`, concatenated in a fixed order (the era-typical approach without a module system).

## Deviations
* No Node.js or npm was installed (the owner chose source-complete only), so **the real Grunt was never run**; the tests use a Python emulation of the build step.
* The requested era is 2010-2018; only the profile in the title is implemented.
* Backend reused unchanged from the other PINS editions. The client is deliberately small (9 operations).

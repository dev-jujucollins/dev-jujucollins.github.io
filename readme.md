# Julius Collins Portfolio

Static HTML, CSS, and vanilla JavaScript portfolio hosted on GitHub Pages.
No build step or runtime dependencies.

## Local preview

```sh
uv run python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000.

## Validation

### Unit tests

Run the dependency-free JavaScript tests with Node.js 22 or later:

```sh
node --test --test-reporter=spec tests/main.test.cjs
node --check scripts/main.js
```

`--test-reporter=spec` prints one line per test with a summary. Node only uses
that format by default in an interactive terminal, so CI asks for it explicitly.

They cover page navigation, contact links, system theme changes, blocked
storage, local links, link-preview tags and image sizes, and unused files in
`assets/`.

### Browser tests

The browser tests in `tests/e2e/` serve the site locally and drive Chromium with
pytest-playwright. Python packages are for testing only; the site itself still
has no dependencies.

```sh
uv sync --quiet
uv run playwright install --only-shell chromium
uv run pytest
```

Results print one line per test, grouped by area, with a short failure summary
at the end (see `tests/conftest.py`). Add `-v` for pytest's standard output with
full test IDs, or `-k theme` to run one area. `tests/unit/` covers the CI
report script.

The browser suite checks page loading, the résumé download, skip-link focus,
theme persistence, navigation, and the video dialog. It checks that the play
link fits the first screen and that content is usable without JavaScript.
It also covers reduced motion and scans for axe-core violations on desktop
and mobile in both themes. A failing test saves a trace and screenshot under
`test-results/`. Open a trace with
`uv run playwright show-trace <path-to-trace.zip>`.

Still look at layouts in a browser after visual changes.

## CI and deployment

`.github/workflows/site.yml` runs both suites on every push and pull request.
Each run's summary page shows a results table, and each failure is flagged on
the test line that failed (`tests/ci_report.py` reads both suites' JUnit XML).
Pushes to `main` deploy to GitHub Pages only after the tests pass, and publish
only the site files (`index.html`, `404.html`, `robots.txt`, `sitemap.xml`,
`assets/`, `scripts/`, and `styles/`). This requires **GitHub Actions** as the
Pages source in Settings → Pages → Build and deployment.

## Updating the portfolio

The opening pairs the iOS project with a Maps recording. Both the phone and
the play link open the same native video dialog. Without JavaScript, each link
opens the MP4 directly. Keep the recording’s date and device information with
the player when updating the case study below it.

- **Recording.** The October 2, 2026 Appium run on an iPhone 18 Pro simulator
  with iOS 27.0 routes from simulated Apple Park to the Golden Gate Bridge.
  It starts and ends navigation. The source was `aaf6879` in UIAutomation.
  The run took 66.38 seconds including setup and cleanup. The captioned clip
  shortens waits. Playback starts on request with native controls.
- **Maps case study.** The iOS 27.3 round trip and travel mode tests use the
  Palace of Fine Arts as their origin. Both passed in local Python and Swift
  simulator runs on December 13, 2026. Links point to the corresponding test
  code in [UIAutomation](https://github.com/dev-jujucollins/UIAutomation).
- **Other work.** The eBay example illustrates repeat alert suppression in
  watch mode. The Valorant 2.0 preview links to the dashboard commit on
  `feat/vct-2-dashboard`. Check the published default branch before changing
  its status. Keep the project entries in the downloadable résumé in sync.
- **Site checks.** The footer links to the deployment workflow.
  `test_footer_shows_the_real_number_of_checks` compares `data-test-count`
  with the Node and pytest totals. Run the full suites when adding tests and
  update the number in `index.html` if needed.

## Content and layout

The home page uses a responsive header, a Maps demo, three project stories,
a short experience section and direct contact links. Headings use Georgia
with a system serif fallback. Body text uses self-hosted
[Allo](https://allo.joshpuckett.me) by Josh Puckett under the SIL Open Font
License (`assets/fonts/OFL.txt`). The shared stylesheet includes the 404 page.

Keep project claims specific and link to the tests that demonstrate them.
Check both themes and the no-script layout, then refresh the 1200 × 630 social
preview and its metadata if the opening or project focus changes.

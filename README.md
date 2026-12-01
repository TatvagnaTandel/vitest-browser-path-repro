# Vitest Browser Mode path reproduction

Tested on macOS 27.2.1 arm64 with Node 26.13.0, Vitest 5.1.2, and Chromium via Playwright.

Extract in a parent path with no apostrophe, then run both cases from that parent:

```sh
cp -R vitest-browser-path-repro "vitest's-browser-path-repro"
(cd vitest-browser-path-repro && npm ci && npx playwright install chromium && npx vitest run --testTimeout 4000 --hookTimeout 4000 --teardownTimeout 3000)
(cd "vitest's-browser-path-repro" && npm ci && npx vitest run --testTimeout 4000 --hookTimeout 4000 --teardownTimeout 3000)
```

The plain path produces one passing browser test. The apostrophe path produces a Vite import-analysis error in the generated `vitest/browser` module before the test can finish. Both paths should produce one passing test.

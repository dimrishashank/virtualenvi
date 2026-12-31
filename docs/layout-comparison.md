# Comparing the same UI interaction across builds

The existing component tests and production bundle sizes cover correctness and download size. Measure rendering work separately. This procedure does not require a production deployment.

1. Record the two source revisions. Build each in production mode with the same dependencies, browser, viewport, CPU settings and cache state. Use a clean browser profile, a single application tab and synthetic form input.
2. Choose a repeatable interaction such as opening and closing the same menu. Warm both builds first. For each run start a fresh Chrome DevTools Performance recording immediately before the interaction and stop after the same animation and wait interval. Exclude initial loading and unrelated interactions. Alternate which version runs first.
3. Export at least three matched trial pairs as JSON or JSON.GZ. Give paired files the same name, for example `before/01.json` and `after/01.json`. Keep the traces outside the repository because they may contain private data.
4. Run `python tools/compare_layout.py before after`. This standard-library tool counts the union of complete Layout event intervals on a single renderer main thread in each recording. It rejects missing pairs and ambiguous recordings. It reports each total and the relative reduction between the two medians.

Record all trial values alongside any summary. Cumulative layout work is one part of visual response time. It cannot establish engagement, overall user-perceived delay or historical performance. Those require their own baseline measurements. The existing commit history and attribution remain the source for who changed the code.

## Source checks

Reviewed [revision 2d57393ac7](https://github.com/dimrishashank/virtualenvi/commit/2d57393ac71a8241fa801c47a7e51baba5100875) on 2026-12-31 14:33 UTC.

The reviewed tree contains 15 source modules under `src/components` and 5 under `src/pages`, excluding index and test files. File counts cannot identify who implemented a component or how users reacted. For a concrete change, see [the reload handling patch](https://github.com/dimrishashank/virtualenvi/commit/443a9b16c12bbaae8ad107426ef440812151aab1) and [the component tests](https://github.com/dimrishashank/virtualenvi/blob/2d57393ac71a8241fa801c47a7e51baba5100875/src/App.test.js). The repository credits the original collaborators. A successful build gives no historical engagement or sprint metric.

# Recording reader verification

The public `footprint-explainable-ui/record` entry reads saved records with `foottrace@^3.3.1` or `foottrace@^4.0.0` on
Node 22+. The Node 22 CI lane runs these narrow reader tests and then checks the
built package from isolated consumers. The saved Flow and HCI fixtures include
their original producer versions and hashes. The tests read their existing bytes
at every Foottrace stop, including the separate child history, and assert known
states, historical writers, redaction and missing evidence.

Run the full package build, then run `npm run test:record-pilot`.
`npm run typecheck:record-pilot` checks source and fixtures with library type
checking enabled. The package gate checks the actual packed archive, both ESM and
CommonJS, and declarations under NodeNext and bundler resolution. The isolated
record-only consumer excludes engine and diagram dependencies. It checks the installed
reader at 3.3.1 and 4.0.0 in separate installations. CI uses the same packed
archive for both and requires npm to reject 1.7.0, 2.3.0, 2.3.1 and 3.3.0.
The graph-only consumer still checks installation without a reader.

`shared-reader.pilot.ts` exercises both branches of the saved total of 35,
a tagged stop strategy with a prologue, and source updates. The UI tests cover
controlled step and key callbacks. The recording [examples and source
contract](../../src/record/README.md) show how to reuse the reader across views.

For the basic saved Flow/HCI browser fixture, run
`npx vite --config pilots/record-lens/browser/vite.config.ts` and open
`http://localhost:5320`. Its Vite configuration resolves the source checkout.

# VisualCode DSA Visualizer

VisualCode contains 161 catalog problems organized into 27 topics, 26 problems in the practice archive, and nine JavaScript data-structure labs. The 536 built-in problem cases support JavaScript and C++ playback. C++ traces record the displayed implementation's executed lines, changing variables, and data structures.

## Open and run

Open the included `VisualCode-Visualizer.html` in a modern browser to use it offline. To serve the editable source, run `py -m http.server 3000` on Windows or `python3 -m http.server 3000` on macOS or Linux. Then open `http://localhost:3000`.

Use the moon or sun icon in the header to switch appearance. The browser remembers your preference where browser storage is available.

Choose **Test cases** or **+ Custom input** in the trace selector. Edit the example JSON and select **Run custom case**. Cases and bookmarks are stored in the current browser where browser storage is available. The visualizer limits the size of custom inputs and samples long traces to keep playback usable.

Select **C++** on **Visualizer** or **Solution** and choose a built-in case. **Play**, the step buttons, and the slider keep the highlighted C++ code and live state in sync. Use **Copy** on the Solution tab for the clean implementation. C++ cases replay recorded native runs and work offline. Custom inputs run with JavaScript.

## Verify and rebuild

- `npm test` checks all 536 bundled C++ traces, the catalog's 483 JavaScript cases, custom cases from each topic, and the original practice and structure labs.
- `npm run test:js` runs the JavaScript suite used by the Pages workflow.
- `npm run test:watch` reruns the suite as source files change.
- Click the verification badge to check the selected language.
- With Node.js 24, run `npm ci` to install the build tools. If you change JavaScript in `catalog/data.js`, run `npm run build:traces` before testing. If you change a C++ solution or its fixtures, regenerate the corresponding trace with `npm run build:cpp-traces -- lc-239`, or omit the problem ID to rebuild all traces. The generator uses a C++23 compiler and clangd. Set `CXX` and `CLANGD` to their executable names or paths. On Windows, run from a Visual Studio Developer Command Prompt to use MSVC. Run `npm run build:offline` after regenerating traces to update the single-file version.

The catalog links to the original LeetCode pages and the specific Doocs reference revision. The 387 published examples and 96 VisualCode practice cases are labeled in the interface. [Catalog sources](catalog/SOURCES.md)

## GitHub Pages

Set **Settings → Pages → Source** to **GitHub Actions**. On pushes to `main`, the workflow installs the site bundler, runs the JavaScript tests, bundles the checked-in C++ traces into the standalone HTML, and publishes the site. C++ generation and verification happen locally before committing trace changes. [Open VisualCode on GitHub Pages](https://mhsatgit.github.io/dsa-visualizer/)

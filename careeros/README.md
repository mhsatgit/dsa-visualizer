# CareerOS DSA Visualizer

This project contains the 161 problems from the supplied CareerOS catalog, organized into 27 topics. Each problem has three runnable cases, a JavaScript solution, time and space complexity, and a trace that shows the active code and changing state. The problem library also includes the original practice collection and nine data-structure labs.

## Open and run

Open the included `CareerOS-Visualizer.html` in a modern browser to use it offline. For the editable source, go into the `careeros` directory and run `py -m http.server 3000` on Windows or `python3 -m http.server 3000` on macOS or Linux. Then open `http://localhost:3000`.

Choose **Test cases** or **+ Custom input** in the trace selector. Edit the example JSON and select **Run custom case**. Cases and bookmarks are stored in the current browser where browser storage is available. The visualizer limits the size of custom inputs and samples long traces to keep playback usable.

## Verify and rebuild

- `npm test` checks all 483 built-in cases, custom cases from each topic, and the original practice and structure labs.
- `npm run test:watch` reruns the suite as source files change.
- The **483 cases verified** indicator reruns the catalog checks on demand.
- With Node.js 24, run `npm ci` to install the build tools. If you change the solution source in `catalog/data.js`, run `npm run build:traces` before testing. Run `npm run build:offline` to regenerate the standalone HTML.

The catalog links to the original LeetCode pages and the specific Doocs reference revision. The 387 published examples and 96 CareerOS practice cases are labeled in the interface. [Catalog sources](catalog/SOURCES.md)

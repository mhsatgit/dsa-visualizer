# VisualCode DSA Visualizer

This project contains the 161 problems from the supplied VisualCode catalog, organized into 27 topics. Each problem has three runnable cases, JavaScript and C++ solutions, time and space complexity, and a JavaScript trace that shows the active code and changing state. The problem library also includes 26 practice problems with both languages and nine JavaScript data-structure labs.

## Open and run

Open the included `VisualCode-Visualizer.html` in a modern browser to use it offline. To serve the editable source, run `py -m http.server 3000` on Windows or `python3 -m http.server 3000` on macOS or Linux. Then open `http://localhost:3000`.

Use the moon or sun icon in the header to switch appearance. The browser remembers your preference where browser storage is available.

Choose **Test cases** or **+ Custom input** in the trace selector. Edit the example JSON and select **Run custom case**. Cases and bookmarks are stored in the current browser where browser storage is available. The visualizer limits the size of custom inputs and samples long traces to keep playback usable.

On a problem's **Solution** tab, select **JavaScript** or **C++**, then use **Copy** to get the selected implementation. The browser visualizer executes the JavaScript solution; the C++ solutions are provided as readable LeetCode-style implementations. LeetCode supplies node definitions and standard library types for submissions.

## Verify and rebuild

- `npm test` checks all 483 built-in cases, custom cases from each topic, and the original practice and structure labs.
- `npm run test:watch` reruns the suite as source files change.
- The **483 cases verified** indicator reruns the catalog checks on demand.
- With Node.js 24, run `npm ci` to install the build tools. If you change the solution source in `catalog/data.js`, run `npm run build:traces` before testing. Run `npm run build:offline` to regenerate the standalone HTML.

The catalog links to the original LeetCode pages and the specific Doocs reference revision. The 387 published examples and 96 VisualCode practice cases are labeled in the interface. [Catalog sources](catalog/SOURCES.md)

## GitHub Pages

Set **Settings → Pages → Source** to **GitHub Actions**. The deploy workflow runs the tests, rebuilds the standalone HTML, and publishes the site on pushes to `main`. [Open VisualCode on GitHub Pages](https://mhsatgit.github.io/dsa-visualizer/)

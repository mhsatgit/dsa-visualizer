import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { catalogData } from '../catalog/data.js';
import { judgeSupport } from '../catalog/runtime.js';
import { cppProblems } from './cpp-cases.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
const html = await fs.readFile(path.join(root, 'index.html'), 'utf8');
let css = await fs.readFile(path.join(root, 'style.css'), 'utf8');
for (const match of [...css.matchAll(/url\((assets\/fonts\/[^)]+)\)/g)]) {
  const data = await fs.readFile(path.join(root, match[1]));
  css = css.replace(match[0], 'url(data:font/woff2;base64,' + data.toString('base64') + ')');
}
const helperCode = Object.fromEntries(
  catalogData.map((problem) => [problem.number, judgeSupport(problem)]).filter(([, code]) => code)
);
const cppTraces = Object.fromEntries(await Promise.all(cppProblems.map(async ({ id }) => [
  id, JSON.parse(await fs.readFile(path.join(root, 'catalog', 'cpp-traces', id + '.json'), 'utf8'))
])));
const result = await build({
  entryPoints: [path.join(root, 'app.js')],
  bundle: true,
  write: false,
  format: 'iife',
  target: 'es2022',
  define: {
    __VISUALCODE_HELPER_CODE__: JSON.stringify(helperCode),
    __VISUALCODE_CPP_TRACES__: JSON.stringify(cppTraces)
  }
});
const script = result.outputFiles[0].text.replaceAll(/<\/script/gi, '<\\/script');
const licenses = [];
for (const name of await fs.readdir(path.join(root, 'assets/fonts'))) {
  if (name.endsWith('.txt'))
    licenses.push(await fs.readFile(path.join(root, 'assets/fonts', name), 'utf8'));
}
licenses.push(
  await fs.readFile(path.join(root, 'catalog/SOURCES.md'), 'utf8'),
  await fs.readFile(path.join(root, 'catalog/LICENSE.txt'), 'utf8')
);
const standalone = html
  .replace(/<link rel="stylesheet" href="style.css"\s*\/?>/, () => '<style>' + css + '</style>')
  .replace(/<script type="module" src="app.js"><\/script>/, '')
  .replace('</body>', () => '<script>' + script + '</script>\n</body>')
  .replace(
    '</html>',
    () =>
      '<!-- Bundled licenses\n' + licenses.join('\n\n').replaceAll('-->', '-- >') + '\n-->\n</html>'
  );
await fs.writeFile(path.join(root, 'VisualCode-Visualizer.html'), standalone);

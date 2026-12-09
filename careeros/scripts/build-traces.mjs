import fs from 'node:fs';
import { parse } from '@babel/parser';
import traverse from '@babel/traverse';
import * as t from '@babel/types';
import generate from '@babel/generator';
import { catalogData } from '../catalog/data.js';

const output = new URL('../catalog/algorithms.js', import.meta.url);
const traced = [];
for (const row of catalogData) {
  const num = row.number;
  const clean = row.code;
  const ast = parse(clean, { sourceType: 'script' });
  const entry = row.entry;
  // Wrap single-statement control bodies so every loop is metered, even an empty scan loop.
  traverse(ast, {
    enter(path) {
      if (path.isLoop() && !t.isBlockStatement(path.node.body))
        path.node.body = t.blockStatement([path.node.body]);
      if (path.isIfStatement()) {
        if (!t.isBlockStatement(path.node.consequent))
          path.node.consequent = t.blockStatement([path.node.consequent]);
        if (
          path.node.alternate &&
          !t.isBlockStatement(path.node.alternate) &&
          !t.isIfStatement(path.node.alternate)
        )
          path.node.alternate = t.blockStatement([path.node.alternate]);
      }
    }
  });
  const marks = [];
  traverse(ast, {
    Statement(path) {
      if (
        !path.parentPath.isBlockStatement() ||
        !path.node.loc ||
        path.isFunctionDeclaration() ||
        path.isClassDeclaration() ||
        path.isBlockStatement()
      )
        return;
      const names = Object.keys(path.scope.getAllBindings()).filter((name) => {
        const b = path.scope.getBinding(name);
        return (
          !['hoisted', 'module'].includes(b.kind) &&
          !b.path.isClassDeclaration() &&
          (b.kind === 'param' || b.identifier.start < path.node.start) &&
          !b.path.isFunctionDeclaration()
        );
      });
      const vars = names.map((n) =>
        t.objectMethod(
          'get',
          t.identifier(n),
          [],
          t.blockStatement([t.returnStatement(t.identifier(n))])
        )
      );
      if (path.findParent((v) => v.isClassMethod()))
        vars.push(t.objectProperty(t.identifier('instance'), t.thisExpression()));
      marks.push([
        path,
        t.expressionStatement(
          t.callExpression(t.identifier('recordStep'), [
            t.numericLiteral(path.node.loc.start.line),
            t.arrowFunctionExpression([], t.objectExpression(vars))
          ])
        )
      ]);
    }
  });
  for (const [path, node] of marks) path.insertBefore(node);
  traced.push(
    `  ${num}(recordStep, support) {\n    const { ListNode, TreeNode, _Node, PriorityQueue, MinPriorityQueue, MaxPriorityQueue${/class Node\b/.test(clean) ? '' : ', Node'}${/class Deque\b/.test(clean) ? '' : ', Deque'} } = support;\n${generate(ast, { comments: false }).code}\nreturn ${entry};\n}`
  );
}
fs.writeFileSync(
  output,
  '// Instrumented JavaScript adaptations. Sources are linked in each catalog entry.\nexport const algorithms = {\n' +
    traced.join(',\n') +
    '\n};\n'
);

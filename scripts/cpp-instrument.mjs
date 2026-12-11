const children = (node) => node.children || [];
const bodies = new Set(['Compound', 'If', 'For', 'CXXForRange', 'While', 'Do']);

export function instrumentCpp(problem, namespace, lineStarts, firstLine) {
  const { source: original } = problem;
  const start = lineStarts[firstLine];
  const offsets = (position) => lineStarts[position.line] + position.character - start;
  const begin = (node) => offsets(node.range.start);
  const end = (node) => offsets(node.range.end);
  const edits = new Map();
  const visitedLambdas = new Set();

  function insert(at, text) {
    if (at < 0 || at > original.length) throw Error('C++ AST position outside ' + problem.id);
    edits.set(at, (edits.get(at) || '') + text);
  }

  function mark(node, bindings, phase = 'before', position = begin(node)) {
    const point = node.range.start;
    const fallback = original.slice(begin(node), end(node)).trim() === '';
    if (fallback) return;
    const watches = [...bindings].map(([name, expression]) =>
      'vc_frame.add(' + JSON.stringify(name) + ',' + expression + ');'
    ).join('');
    insert(position, '::vc::frame(' + (point.line - firstLine + 1) + ',' +
      (point.character + 1) + ',"' + phase + '",[&](::vc::Snapshot& vc_frame){' + watches + '});');
  }

  function track(declaration, bindings) {
    for (const v of children(declaration)) {
      if (v.kind === 'Decomposition') {
        for (const binding of children(v).filter((x) => x.kind === 'Binding' && x.detail))
          bindings.set(binding.detail, binding.detail);
      }
      if (v.kind !== 'Var' || !v.detail || v.detail.startsWith('__')) continue;
      // A default-initialized scalar has no value to read. Class objects still need
      // to be observed after their default constructors.
      if (!children(v).some((x) => x.role === 'expression') && !/\b(?:cinit|listinit|callinit)\b/.test(v.arcana || '')) continue;
      bindings.set(v.detail, v.detail);
    }
  }

  function scanExpressions(node, bindings) {
    if (node.kind === 'Lambda' && node.role === 'expression') {
      const at = begin(node);
      if (visitedLambdas.has(at)) return;
      visitedLambdas.add(at);
      const capture = /^\s*\[\s*([&=])\s*[\],]/.test(original.slice(at));
      const scope = new Map(capture ? bindings : []);
      // Explicit captures are valid watch expressions even without a default capture.
      const captures = /^\s*\[([^\]]*)\]/.exec(original.slice(at))?.[1] || '';
      for (const item of captures.split(',')) {
        const name = /^\s*&?\s*([A-Za-z_]\w*)\s*(?:=|$)/.exec(item)?.[1];
        if (name && name !== 'this') scope.set(name, name);
      }
      const body = children(node).find((x) => x.kind === 'Compound');
      if (body) {
        addParameters(node, scope);
        compound(body, scope, true);
      }
      return;
    }
    for (const child of children(node)) if (child.range) scanExpressions(child, bindings);
  }

  function addParameters(node, scope) {
    const params = children(node).flatMap((x) => x.kind === 'FunctionProto' ? children(x) : [x]);
    for (const param of params.filter((x) => x.kind === 'ParmVar' && x.detail))
      scope.set(param.detail, param.detail);
  }

  function afterStatement(node, next) {
    let at = end(node);
    if (original[at - 1] === ';') return at;
    while (/\s/.test(original[at] || '')) at++;
    // Expression and return ranges usually exclude the terminating semicolon.
    return original[at] === ';' && (next === undefined || at < next) ? at + 1 : end(node);
  }

  function branch(node, scope, next) {
    if (node.kind === 'Compound') return compound(node, scope);
    if (node.kind === 'Null') return;
    insert(begin(node), '{');
    statement(node, new Map(scope));
    insert(afterStatement(node, next), '}');
  }

  function statement(node, scope, following) {
    if (!node.range || node.kind === 'Null') return;
    if (node.kind === 'Compound') return compound(node, scope);
    mark(node, scope);
    const parts = children(node).filter((x) => x.range);
    if (!bodies.has(node.kind)) {
      scanExpressions(node, scope);
      if (node.kind === 'Decl') track(node, scope);
      if (node.role === 'expression') mark(node, scope, 'after', afterStatement(node, following));
      return;
    }
    const inner = new Map(scope);
    const branches = node.kind === 'If' && /\bhas_else\b/.test(node.arcana) ? 2 : 1;
    const control = node.kind === 'Do' ? parts.slice(1) : parts.slice(0, -branches);
    for (const part of control) {
      scanExpressions(part, inner);
      if (part.kind === 'Decl') track(part, inner);
    }
    // Clang supplies the implicit range bookkeeping plus the user-declared loop variable.
    // Only the latter is a legal name to reference in the loop body.
    const arms = node.kind === 'Do' ? parts.slice(0, 1) : parts.slice(-branches);
    arms.forEach((arm, i) => branch(arm, inner, arms[i + 1] ? begin(arms[i + 1]) : following));
  }

  function compound(node, outer, functionBody = false) {
    const scope = new Map(outer);
    if (functionBody) insert(begin(node) + 1, '::vc::Scope vc_function_scope;');
    const statements = children(node).filter((x) => x.range);
    statements.forEach((item, i) => statement(item, scope, statements[i + 1] && begin(statements[i + 1])));
  }

  function walk(node, fields = []) {
    if (!node.range) return;
    if (node.kind === 'CXXRecord') {
      const members = children(node).filter((item) => item.kind === 'Field' && item.detail);
      fields = members.map((item) => item.detail);
      if (fields.includes('children') && problem.group === 'Trie') {
        const head = original.slice(begin(node), end(node));
        const brace = head.indexOf('{');
        if (brace >= 0) insert(begin(node) + brace + 1, 'friend struct ::vc::TrieAccess;');
      }
    }
    if (['CXXMethod', 'CXXConstructor', 'Function', 'CXXConversion'].includes(node.kind)) {
      const body = children(node).find((x) => x.kind === 'Compound');
      if (body) {
        const scope = new Map();
        if (node.kind === 'CXXMethod' && !/\bstatic\b/.test(node.arcana)) {
          for (const field of fields) scope.set(field, 'this->' + field);
          if (fields.includes('children') && problem.group === 'Trie') scope.set('trieNode', 'this');
        }
        addParameters(node, scope);
        compound(body, scope, true);
        return;
      }
    }
    for (const child of children(node)) walk(child, fields);
  }

  for (const node of children(namespace))
    if (node.range?.start.line >= firstLine) walk(node);
  if (edits.size === 0) throw Error(problem.id + ': no C++ trace hooks were generated');
  let code = original;
  for (const [position, text] of [...edits].sort(([a], [b]) => b - a))
    code = code.slice(0, position) + text + code.slice(position);
  return code;
}


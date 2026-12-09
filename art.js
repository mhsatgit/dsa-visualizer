// An isometric diagram drawn at the display's native pixel density.
export function drawArtwork(canvas) {
  const render = () => {
    const rect = canvas.getBoundingClientRect(),
      dpr = Math.min(devicePixelRatio, 2);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = rect.width,
      h = rect.height;
    ctx.scale(dpr, dpr);
    const s = Math.min(w / 570, h / 211) * 1.02;
    ctx.translate(w * 0.53, h * 0.62);
    ctx.scale(s, s);
    const project = (x, y, z = 0) => [(x - y) * 0.94, (x + y) * 0.45 - z];
    const path = (pts, fill, stroke, width = 1, dashes = []) => {
      ctx.beginPath();
      ctx.setLineDash(dashes);
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      if (fill) {
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width;
        ctx.stroke();
      }
      ctx.setLineDash([]);
    };
    const face = (pts, fill, stroke, width) =>
      path(
        pts.map((p) => project(...p)),
        fill,
        stroke,
        width
      );
    for (let i = -560; i <= 560; i += 24) {
      face(
        [
          [i, -560],
          [i, 560]
        ],
        null,
        '#92c4a21d',
        0.7
      );
      face(
        [
          [-560, i],
          [560, i]
        ],
        null,
        '#92c4a21d',
        0.7
      );
    }
    const route = [
      [-180, 35, 1],
      [-144, 35, 1],
      [-144, -6, 1],
      [-84, -6, 1],
      [-84, 40, 1],
      [12, 40, 1],
      [12, -14, 1],
      [104, -14, 1],
      [104, -70, 1],
      [196, -70, 1]
    ];
    path(
      route.map((p) => project(...p)),
      null,
      '#9bdfac',
      1.3,
      [4, 4]
    );
    function cube(x, y, size, height, color, index) {
      const base = 4,
        top = height + base;
      const A = [x, y, top],
        B = [x + size, y, top],
        C = [x + size, y + size, top],
        D = [x, y + size, top];
      face(
        [
          [x - 4, y - 4, 0],
          [x + size + 4, y - 4, 0],
          [x + size + 4, y + size + 4, 0],
          [x - 4, y + size + 4, 0]
        ],
        '#7cd69a15',
        '#a5d5ad77',
        0.8
      );
      face([D, C, [x + size, y + size, base], [x, y + size, base]], color[1], color[4], 1);
      face([B, C, [x + size, y + size, base], [x + size, y, base]], color[2], color[4], 1);
      const glow = ctx.createLinearGradient(
        ...project(x, y, top),
        ...project(x + size, y + size, top)
      );
      glow.addColorStop(0, color[4]);
      glow.addColorStop(0.75, color[0]);
      glow.addColorStop(1, color[1]);
      face([A, B, C, D], glow, color[4], 1.2);
      face(
        [
          [x + 3, y + 3, top + 0.3],
          [x + size - 3, y + 3, top + 0.3],
          [x + size - 3, y + size - 3, top + 0.3],
          [x + 3, y + size - 3, top + 0.3]
        ],
        null,
        '#ffffff55',
        0.65
      );
      for (let tick = 8; tick < size; tick += 9)
        face(
          [
            [x + tick, y + size, top - 2],
            [x + tick, y + size, top - 5]
          ],
          null,
          '#ffffff77',
          0.8
        );
      for (let layer = 8; layer < height; layer += 9) {
        face(
          [
            [x, y + size, layer],
            [x + size, y + size, layer],
            [x + size, y, layer]
          ],
          null,
          color[4] + '65',
          0.8
        );
      }
      ctx.save();
      const a = project(x + size / 2, y + size / 2, top);
      ctx.transform(0.94, 0.45, -0.94, 0.45, ...a);
      ctx.font = '500 22px monospace';
      ctx.fillStyle = color[3];
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(index, 0, 0);
      ctx.restore();
    }
    const green = ['#93e7ad', '#3e996a', '#2c7755', '#235d40', '#b9f8c7'],
      lav = ['#ceceff', '#8587b6', '#696e9e', '#444469', '#dee0ff'],
      gold = ['#f5df9e', '#af945d', '#917b50', '#79612f', '#f7e9bd'];
    cube(-120, -27, 51, 27, green, '02');
    cube(-39, -70, 50, 52, lav, '07');
    cube(-31, 36, 53, 17, gold, '11');
    cube(43, -14, 60, 38, green, '15');
    // Orthogonal callouts anchor the diagram to its index and output annotations.
    const callout = (x, y, z, txt, dx, dy) => {
      const a = project(x, y, z),
        e = [a[0] + dx, a[1] + dy];
      path([a, [a[0] + dx * 0.4, e[1]], e], null, '#bbd9bcaa', 0.85);
      ctx.fillStyle = '#c1dbbe';
      ctx.font = '9px monospace';
      ctx.textAlign = dx > 0 ? 'left' : 'right';
      ctx.fillText(txt, e[0] + (dx > 0 ? 5 : -5), e[1] + 3);
      ctx.beginPath();
      ctx.arc(...a, 1.8, 0, Math.PI * 2);
      ctx.fill();
    };
    callout(-120, 0, 31, 'arr[0]', -33, -18);
    callout(105, -14, 40, 'arr[3]', 32, -18);
    callout(-3, 89, 19, 'index', -27, 21);
  };
  new ResizeObserver(render).observe(canvas);
  render();
}

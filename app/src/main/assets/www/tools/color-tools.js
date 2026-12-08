// ==========================================
// Color Tools (55 Working Tools)
// ==========================================
const _col = {
  parseHex(h) {
    h = (h || '').trim().replace(/^#/, '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
    return { r: parseInt(h.slice(0,2),16), g: parseInt(h.slice(2,4),16), b: parseInt(h.slice(4,6),16), hex: '#' + h.toLowerCase() };
  },
  toHex(r, g, b) {
    const c = v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
    return '#' + c(r) + c(g) + c(b);
  },
  rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r,g,b), min = Math.min(r,g,b);
    let h, s, l = (max + min) / 2;
    if (max === min) { h = s = 0; }
    else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  },
  hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360 / 360; s /= 100; l /= 100;
    if (s === 0) { const v = Math.round(l * 255); return { r: v, g: v, b: v }; }
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1; if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    return {
      r: Math.round(hue2rgb(p, q, h + 1/3) * 255),
      g: Math.round(hue2rgb(p, q, h) * 255),
      b: Math.round(hue2rgb(p, q, h - 1/3) * 255)
    };
  },
  lum(r, g, b) {
    const a = [r, g, b].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  },
  contrast(c1, c2) {
    const l1 = this.lum(c1.r, c1.g, c1.b), l2 = this.lum(c2.r, c2.g, c2.b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }
};

const TOOLS_COLOR = [
  {
    id: 'hex-to-rgb', name: 'HEX to RGB Converter', category: 'color',
    description: 'Convert a HEX color code to RGB values.',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX color.' };
      return { output: `rgb(${c.r}, ${c.g}, ${c.b})\nR: ${c.r}, G: ${c.g}, B: ${c.b}`, colors: [c.hex] };
    }
  },
  {
    id: 'rgb-to-hex', name: 'RGB to HEX Converter', category: 'color',
    description: 'Convert RGB values (0-255) to HEX color code.',
    inputs: [
      { id: 'r', label: 'Red (0-255)', type: 'number', min: 0, max: 255, placeholder: '99', required: true },
      { id: 'g', label: 'Green (0-255)', type: 'number', min: 0, max: 255, placeholder: '102', required: true },
      { id: 'b', label: 'Blue (0-255)', type: 'number', min: 0, max: 255, placeholder: '241', required: true }
    ],
    run(inputs) {
      const hex = _col.toHex(inputs.r, inputs.g, inputs.b);
      return { output: `HEX: ${hex}\nUppercase: ${hex.toUpperCase()}`, colors: [hex] };
    }
  },
  {
    id: 'hex-to-hsl', name: 'HEX to HSL Converter', category: 'color',
    description: 'Convert HEX color to HSL (Hue, Saturation, Lightness).',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX color.' };
      const hsl = _col.rgbToHsl(c.r, c.g, c.b);
      return { output: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`, colors: [c.hex] };
    }
  },
  {
    id: 'hsl-to-hex', name: 'HSL to HEX Converter', category: 'color',
    description: 'Convert HSL values to HEX color.',
    inputs: [
      { id: 'h', label: 'Hue (0-360)', type: 'number', min: 0, max: 360, placeholder: '239', required: true },
      { id: 's', label: 'Saturation (0-100)', type: 'number', min: 0, max: 100, placeholder: '84', required: true },
      { id: 'l', label: 'Lightness (0-100)', type: 'number', min: 0, max: 100, placeholder: '67', required: true }
    ],
    run(inputs) {
      const rgb = _col.hslToRgb(inputs.h, inputs.s, inputs.l);
      const hex = _col.toHex(rgb.r, rgb.g, rgb.b);
      return { output: `HEX: ${hex}\nRGB: rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`, colors: [hex] };
    }
  },
  {
    id: 'rgb-to-hsl', name: 'RGB to HSL Converter', category: 'color',
    description: 'Convert RGB values to HSL.',
    inputs: [
      { id: 'r', label: 'Red', type: 'number', min: 0, max: 255, required: true },
      { id: 'g', label: 'Green', type: 'number', min: 0, max: 255, required: true },
      { id: 'b', label: 'Blue', type: 'number', min: 0, max: 255, required: true }
    ],
    run(inputs) {
      const hsl = _col.rgbToHsl(inputs.r, inputs.g, inputs.b);
      const hex = _col.toHex(inputs.r, inputs.g, inputs.b);
      return { output: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`, colors: [hex] };
    }
  },
  {
    id: 'hsl-to-rgb', name: 'HSL to RGB Converter', category: 'color',
    description: 'Convert HSL values to RGB.',
    inputs: [
      { id: 'h', label: 'Hue (0-360)', type: 'number', required: true },
      { id: 's', label: 'Saturation (%)', type: 'number', required: true },
      { id: 'l', label: 'Lightness (%)', type: 'number', required: true }
    ],
    run(inputs) {
      const rgb = _col.hslToRgb(inputs.h, inputs.s, inputs.l);
      return { output: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`, colors: [_col.toHex(rgb.r, rgb.g, rgb.b)] };
    }
  },
  {
    id: 'hex-to-cmyk', name: 'HEX to CMYK Converter', category: 'color',
    description: 'Convert HEX color to print CMYK percentages.',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const r = c.r/255, g = c.g/255, b = c.b/255;
      const k = 1 - Math.max(r, g, b);
      if (k === 1) return { output: 'cmyk(0%, 0%, 0%, 100%)', colors: [c.hex] };
      const cy = Math.round(((1-r-k)/(1-k))*100), mg = Math.round(((1-g-k)/(1-k))*100), yl = Math.round(((1-b-k)/(1-k))*100), bk = Math.round(k*100);
      return { output: `cmyk(${cy}%, ${mg}%, ${yl}%, ${bk}%)`, colors: [c.hex] };
    }
  },
  {
    id: 'cmyk-to-rgb', name: 'CMYK to RGB Converter', category: 'color',
    description: 'Convert CMYK percentages (0-100) to RGB and HEX.',
    inputs: [
      { id: 'c', label: 'Cyan (%)', type: 'number', min: 0, max: 100, required: true },
      { id: 'm', label: 'Magenta (%)', type: 'number', min: 0, max: 100, required: true },
      { id: 'y', label: 'Yellow (%)', type: 'number', min: 0, max: 100, required: true },
      { id: 'k', label: 'Key/Black (%)', type: 'number', min: 0, max: 100, required: true }
    ],
    run(inputs) {
      const r = Math.round(255 * (1 - inputs.c/100) * (1 - inputs.k/100));
      const g = Math.round(255 * (1 - inputs.m/100) * (1 - inputs.k/100));
      const b = Math.round(255 * (1 - inputs.y/100) * (1 - inputs.k/100));
      const hex = _col.toHex(r, g, b);
      return { output: `RGB: rgb(${r}, ${g}, ${b})\nHEX: ${hex}`, colors: [hex] };
    }
  },
  {
    id: 'rgb-to-cmyk', name: 'RGB to CMYK Converter', category: 'color',
    description: 'Convert RGB values to CMYK.',
    inputs: [
      { id: 'r', label: 'Red', type: 'number', required: true },
      { id: 'g', label: 'Green', type: 'number', required: true },
      { id: 'b', label: 'Blue', type: 'number', required: true }
    ],
    run(inputs) {
      const r = inputs.r/255, g = inputs.g/255, b = inputs.b/255;
      const k = 1 - Math.max(r, g, b);
      if (k === 1) return { output: 'cmyk(0%, 0%, 0%, 100%)' };
      return { output: `cmyk(${Math.round(((1-r-k)/(1-k))*100)}%, ${Math.round(((1-g-k)/(1-k))*100)}%, ${Math.round(((1-b-k)/(1-k))*100)}%, ${Math.round(k*100)}%)` };
    }
  },
  {
    id: 'color-brightness', name: 'Color Perceived Brightness',
    category: 'color', description: 'Calculate perceived brightness (0-255) using YIQ formula.',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const yiq = (c.r * 299 + c.g * 587 + c.b * 114) / 1000;
      return { output: `Perceived Brightness: ${yiq.toFixed(2)} / 255 (${((yiq/255)*100).toFixed(1)}%)`, colors: [c.hex] };
    }
  },
  {
    id: 'light-or-dark', name: 'Light or Dark Color Checker',
    category: 'color', description: 'Determine whether a color is light or dark and recommend text color.',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const yiq = (c.r * 299 + c.g * 587 + c.b * 114) / 1000;
      const isLight = yiq >= 128;
      return { output: `Color is: ${isLight ? 'LIGHT' : 'DARK'}\nRecommended Foreground Text: ${isLight ? '#000000 (Black)' : '#ffffff (White)'}`, colors: [c.hex] };
    }
  },
  {
    id: 'complementary-color', name: 'Complementary Color Finder',
    category: 'color', description: 'Find the opposite (180° hue shift) complementary color.',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const hsl = _col.rgbToHsl(c.r, c.g, c.b);
      const compRgb = _col.hslToRgb((hsl.h + 180) % 360, hsl.s, hsl.l);
      const compHex = _col.toHex(compRgb.r, compRgb.g, compRgb.b);
      return { output: `Original: ${c.hex}\nComplementary: ${compHex}`, colors: [c.hex, compHex] };
    }
  },
  {
    id: 'analogous-colors', name: 'Analogous Color Scheme',
    category: 'color', description: 'Generate analogous colors (±30° hue).',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const hsl = _col.rgbToHsl(c.r, c.g, c.b);
      const c1 = _col.hslToRgb(hsl.h - 30, hsl.s, hsl.l);
      const c2 = _col.hslToRgb(hsl.h + 30, hsl.s, hsl.l);
      const h1 = _col.toHex(c1.r, c1.g, c1.b), h2 = _col.toHex(c2.r, c2.g, c2.b);
      return { output: `Analogous Colors:\n-30°: ${h1}\nBase: ${c.hex}\n+30°: ${h2}`, colors: [h1, c.hex, h2] };
    }
  },
  {
    id: 'triadic-colors', name: 'Triadic Color Scheme',
    category: 'color', description: 'Generate 3 evenly spaced triadic colors (±120°).',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const hsl = _col.rgbToHsl(c.r, c.g, c.b);
      const c1 = _col.hslToRgb(hsl.h + 120, hsl.s, hsl.l);
      const c2 = _col.hslToRgb(hsl.h + 240, hsl.s, hsl.l);
      const h1 = _col.toHex(c1.r, c1.g, c1.b), h2 = _col.toHex(c2.r, c2.g, c2.b);
      return { output: `Triadic Palette:\n1: ${c.hex}\n2: ${h1}\n3: ${h2}`, colors: [c.hex, h1, h2] };
    }
  },
  {
    id: 'tetradic-colors', name: 'Tetradic / Square Color Scheme',
    category: 'color', description: 'Generate 4 square harmony colors (±90°).',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const hsl = _col.rgbToHsl(c.r, c.g, c.b);
      const cols = [0, 90, 180, 270].map(off => {
        const rgb = _col.hslToRgb(hsl.h + off, hsl.s, hsl.l);
        return _col.toHex(rgb.r, rgb.g, rgb.b);
      });
      return { output: `Square Palette:\n${cols.join('\n')}`, colors: cols };
    }
  },
  {
    id: 'split-complementary', name: 'Split-Complementary Colors',
    category: 'color', description: 'Generate split-complementary scheme (±150°).',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const hsl = _col.rgbToHsl(c.r, c.g, c.b);
      const c1 = _col.hslToRgb(hsl.h + 150, hsl.s, hsl.l);
      const c2 = _col.hslToRgb(hsl.h + 210, hsl.s, hsl.l);
      const h1 = _col.toHex(c1.r, c1.g, c1.b), h2 = _col.toHex(c2.r, c2.g, c2.b);
      return { output: `Split-Complementary:\nBase: ${c.hex}\n+150°: ${h1}\n+210°: ${h2}`, colors: [c.hex, h1, h2] };
    }
  },
  {
    id: 'color-lighten', name: 'Lighten Color',
    category: 'color', description: 'Lighten a HEX color by a percentage.',
    inputs: [
      { id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true },
      { id: 'pct', label: 'Amount (%)', type: 'number', placeholder: '20', required: true }
    ],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const hsl = _col.rgbToHsl(c.r, c.g, c.b);
      const rgb = _col.hslToRgb(hsl.h, hsl.s, Math.min(100, hsl.l + Number(inputs.pct)));
      const out = _col.toHex(rgb.r, rgb.g, rgb.b);
      return { output: `Original: ${c.hex}\nLightened (+${inputs.pct}%): ${out}`, colors: [c.hex, out] };
    }
  },
  {
    id: 'color-darken', name: 'Darken Color',
    category: 'color', description: 'Darken a HEX color by a percentage.',
    inputs: [
      { id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true },
      { id: 'pct', label: 'Amount (%)', type: 'number', placeholder: '20', required: true }
    ],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const hsl = _col.rgbToHsl(c.r, c.g, c.b);
      const rgb = _col.hslToRgb(hsl.h, hsl.s, Math.max(0, hsl.l - Number(inputs.pct)));
      const out = _col.toHex(rgb.r, rgb.g, rgb.b);
      return { output: `Original: ${c.hex}\nDarkened (-${inputs.pct}%): ${out}`, colors: [c.hex, out] };
    }
  },
  {
    id: 'color-saturate', name: 'Saturate Color',
    category: 'color', description: 'Increase color saturation by N%.',
    inputs: [
      { id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true },
      { id: 'pct', label: 'Amount (%)', type: 'number', placeholder: '20', required: true }
    ],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const hsl = _col.rgbToHsl(c.r, c.g, c.b);
      const rgb = _col.hslToRgb(hsl.h, Math.min(100, hsl.s + Number(inputs.pct)), hsl.l);
      const out = _col.toHex(rgb.r, rgb.g, rgb.b);
      return { output: `Result: ${out}`, colors: [c.hex, out] };
    }
  },
  {
    id: 'color-desaturate', name: 'Desaturate Color',
    category: 'color', description: 'Decrease color saturation by N%.',
    inputs: [
      { id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true },
      { id: 'pct', label: 'Amount (%)', type: 'number', placeholder: '30', required: true }
    ],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const hsl = _col.rgbToHsl(c.r, c.g, c.b);
      const rgb = _col.hslToRgb(hsl.h, Math.max(0, hsl.s - Number(inputs.pct)), hsl.l);
      const out = _col.toHex(rgb.r, rgb.g, rgb.b);
      return { output: `Result: ${out}`, colors: [c.hex, out] };
    }
  },
  {
    id: 'color-grayscale', name: 'Grayscale Converter',
    category: 'color', description: 'Convert a color to its luminance-equivalent grayscale.',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const g = Math.round(0.299 * c.r + 0.587 * c.g + 0.114 * c.b);
      const out = _col.toHex(g, g, g);
      return { output: `Grayscale: ${out} (rgb(${g}, ${g}, ${g}))`, colors: [c.hex, out] };
    }
  },
  {
    id: 'color-invert', name: 'Invert Color',
    category: 'color', description: 'Find the negative/inverted RGB color.',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const out = _col.toHex(255 - c.r, 255 - c.g, 255 - c.b);
      return { output: `Original: ${c.hex}\nInverted: ${out}`, colors: [c.hex, out] };
    }
  },
  {
    id: 'color-mix', name: 'Color Mixer',
    category: 'color', description: 'Blend two HEX colors at a custom mix ratio.',
    inputs: [
      { id: 'c1', label: 'Color 1 (HEX)', type: 'text', placeholder: '#6366f1', required: true },
      { id: 'c2', label: 'Color 2 (HEX)', type: 'text', placeholder: '#ec4899', required: true },
      { id: 'ratio', label: 'Color 2 Weight (%)', type: 'number', min: 0, max: 100, placeholder: '50' }
    ],
    run(inputs) {
      const a = _col.parseHex(inputs.c1), b = _col.parseHex(inputs.c2);
      if (!a || !b) return { error: 'Invalid HEX colors.' };
      const t = (Number(inputs.ratio) || 50) / 100;
      const out = _col.toHex(a.r + (b.r - a.r) * t, a.g + (b.g - a.g) * t, a.b + (b.b - a.b) * t);
      return { output: `Mixed Color (${Math.round(t*100)}%): ${out}`, colors: [a.hex, out, b.hex] };
    }
  },
  {
    id: 'color-gradient-steps', name: 'Gradient Steps Generator',
    category: 'color', description: 'Generate N intermediate color steps between two colors.',
    inputs: [
      { id: 'c1', label: 'Start HEX', type: 'text', placeholder: '#6366f1', required: true },
      { id: 'c2', label: 'End HEX', type: 'text', placeholder: '#06b6d4', required: true },
      { id: 'steps', label: 'Steps (2-20)', type: 'number', min: 2, max: 20, placeholder: '5' }
    ],
    run(inputs) {
      const a = _col.parseHex(inputs.c1), b = _col.parseHex(inputs.c2);
      if (!a || !b) return { error: 'Invalid HEX.' };
      const n = Math.max(2, Math.min(20, parseInt(inputs.steps, 10) || 5));
      const cols = [];
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        cols.push(_col.toHex(a.r + (b.r - a.r) * t, a.g + (b.g - a.g) * t, a.b + (b.b - a.b) * t));
      }
      return { output: cols.join('\n'), colors: cols };
    }
  },
  {
    id: 'random-color', name: 'Random Color Generator',
    category: 'color', description: 'Generate random HEX colors.',
    inputs: [{ id: 'count', label: 'Count', type: 'number', placeholder: '5' }],
    run(inputs) {
      const n = Math.min(20, Math.max(1, parseInt(inputs.count, 10) || 5));
      const cols = Array.from({ length: n }, () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
      return { output: cols.join('\n'), colors: cols };
    }
  },
  {
    id: 'random-pastel', name: 'Random Pastel Color Generator',
    category: 'color', description: 'Generate soft random pastel colors.',
    inputs: [{ id: 'count', label: 'Count', type: 'number', placeholder: '5' }],
    run(inputs) {
      const n = Math.min(20, Math.max(1, parseInt(inputs.count, 10) || 5));
      const cols = Array.from({ length: n }, () => {
        const rgb = _col.hslToRgb(Math.random() * 360, 60 + Math.random() * 20, 80 + Math.random() * 10);
        return _col.toHex(rgb.r, rgb.g, rgb.b);
      });
      return { output: cols.join('\n'), colors: cols };
    }
  },
  {
    id: 'random-dark', name: 'Random Dark Color Generator',
    category: 'color', description: 'Generate deep random dark colors.',
    inputs: [{ id: 'count', label: 'Count', type: 'number', placeholder: '5' }],
    run(inputs) {
      const n = Math.min(20, Math.max(1, parseInt(inputs.count, 10) || 5));
      const cols = Array.from({ length: n }, () => {
        const rgb = _col.hslToRgb(Math.random() * 360, 40 + Math.random() * 40, 10 + Math.random() * 18);
        return _col.toHex(rgb.r, rgb.g, rgb.b);
      });
      return { output: cols.join('\n'), colors: cols };
    }
  },
  {
    id: 'contrast-ratio', name: 'WCAG Contrast Ratio Calculator',
    category: 'color', description: 'Calculate accessibility contrast ratio between foreground and background.',
    inputs: [
      { id: 'fg', label: 'Foreground HEX', type: 'text', placeholder: '#ffffff', required: true },
      { id: 'bg', label: 'Background HEX', type: 'text', placeholder: '#6366f1', required: true }
    ],
    run(inputs) {
      const a = _col.parseHex(inputs.fg), b = _col.parseHex(inputs.bg);
      if (!a || !b) return { error: 'Invalid HEX.' };
      const ratio = _col.contrast(a, b);
      return { output: `Contrast Ratio: ${ratio.toFixed(2)}:1\nWCAG AA Normal (4.5:1): ${ratio >= 4.5 ? 'PASS' : 'FAIL'}\nWCAG AA Large (3.0:1): ${ratio >= 3 ? 'PASS' : 'FAIL'}\nWCAG AAA Normal (7.0:1): ${ratio >= 7 ? 'PASS' : 'FAIL'}`, colors: [a.hex, b.hex] };
    }
  },
  {
    id: 'wcag-aa', name: 'WCAG AA Compliance Checker',
    category: 'color', description: 'Check if a color pair meets WCAG 2.1 AA standards.',
    inputs: [
      { id: 'fg', label: 'Text HEX', type: 'text', placeholder: '#e2e8f0', required: true },
      { id: 'bg', label: 'Background HEX', type: 'text', placeholder: '#0f0f1a', required: true }
    ],
    run(inputs) {
      const a = _col.parseHex(inputs.fg), b = _col.parseHex(inputs.bg);
      if (!a || !b) return { error: 'Invalid HEX.' };
      const r = _col.contrast(a, b);
      return { output: `Ratio: ${r.toFixed(2)}:1\nAA Normal Text: ${r >= 4.5 ? '✅ PASS' : '❌ FAIL'}\nAA Large Text: ${r >= 3 ? '✅ PASS' : '❌ FAIL'}`, colors: [a.hex, b.hex] };
    }
  },
  {
    id: 'wcag-aaa', name: 'WCAG AAA Compliance Checker',
    category: 'color', description: 'Check if a color pair meets strict WCAG AAA standards.',
    inputs: [
      { id: 'fg', label: 'Text HEX', type: 'text', placeholder: '#ffffff', required: true },
      { id: 'bg', label: 'Background HEX', type: 'text', placeholder: '#000000', required: true }
    ],
    run(inputs) {
      const a = _col.parseHex(inputs.fg), b = _col.parseHex(inputs.bg);
      if (!a || !b) return { error: 'Invalid HEX.' };
      const r = _col.contrast(a, b);
      return { output: `Ratio: ${r.toFixed(2)}:1\nAAA Normal Text (7:1): ${r >= 7 ? '✅ PASS' : '❌ FAIL'}\nAAA Large Text (4.5:1): ${r >= 4.5 ? '✅ PASS' : '❌ FAIL'}`, colors: [a.hex, b.hex] };
    }
  },
  {
    id: 'named-color-finder', name: 'Nearest CSS Named Color',
    category: 'color', description: 'Find the closest standard CSS color name to a HEX code.',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const named = { Red:'#ff0000',Green:'#008000',Blue:'#0000ff',Yellow:'#ffff00',Cyan:'#00ffff',Magenta:'#ff00ff',Black:'#000000',White:'#ffffff',Gray:'#808080',Orange:'#ffa500',Purple:'#800080',Pink:'#ffc0cb',Indigo:'#4b0082',Violet:'#ee82ee',Teal:'#008080',Navy:'#000080',Maroon:'#800000',Olive:'#808000',Lime:'#00ff00',Coral:'#ff7f50',Gold:'#ffd700',Silver:'#c0c0c0',Crimson:'#dc143c',Turquoise:'#40e0d0',SlateBlue:'#6a5acd' };
      let best = '', minD = Infinity;
      for (const [name, hx] of Object.entries(named)) {
        const nc = _col.parseHex(hx);
        const d = Math.hypot(c.r - nc.r, c.g - nc.g, c.b - nc.b);
        if (d < minD) { minD = d; best = `${name} (${hx})`; }
      }
      return { output: `Nearest CSS Named Color: ${best}\nEuclidean RGB Distance: ${minD.toFixed(2)}`, colors: [c.hex] };
    }
  },
  {
    id: 'css-variable', name: 'Color to CSS Variable',
    category: 'color', description: 'Generate CSS custom property declarations for a color.',
    inputs: [
      { id: 'name', label: 'Variable Name', type: 'text', placeholder: 'primary-color', required: true },
      { id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }
    ],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const hsl = _col.rgbToHsl(c.r, c.g, c.b);
      const vn = inputs.name.trim().replace(/^--/, '');
      return { output: `:root {\n  --${vn}: ${c.hex};\n  --${vn}-rgb: ${c.r}, ${c.g}, ${c.b};\n  --${vn}-hsl: ${hsl.h}, ${hsl.s}%, ${hsl.l}%;\n}`, colors: [c.hex] };
    }
  },
  {
    id: 'opacity-applier', name: 'RGBA / HSLA Opacity Applier',
    category: 'color', description: 'Apply an alpha opacity (0-1) to a HEX color.',
    inputs: [
      { id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true },
      { id: 'alpha', label: 'Opacity (0 - 1)', type: 'number', step: '0.05', min: 0, max: 1, placeholder: '0.5', required: true }
    ],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const a = Math.max(0, Math.min(1, Number(inputs.alpha)));
      const hsl = _col.rgbToHsl(c.r, c.g, c.b);
      const hexA = c.hex + Math.round(a * 255).toString(16).padStart(2, '0');
      return { output: `RGBA: rgba(${c.r}, ${c.g}, ${c.b}, ${a})\nHSLA: hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, ${a})\n8-digit HEX: ${hexA}`, colors: [c.hex] };
    }
  },
  {
    id: 'hex-to-hsv', name: 'HEX to HSV Converter',
    category: 'color', description: 'Convert HEX color to HSV (Hue, Saturation, Value).',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const r = c.r/255, g = c.g/255, b = c.b/255;
      const max = Math.max(r,g,b), min = Math.min(r,g,b), d = max - min;
      let h = 0;
      if (d !== 0) {
        if (max === r) h = ((g - b) / d) % 6;
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h = Math.round(h * 60); if (h < 0) h += 360;
      }
      const s = max === 0 ? 0 : Math.round((d / max) * 100);
      const v = Math.round(max * 100);
      return { output: `hsv(${h}, ${s}%, ${v}%)`, colors: [c.hex] };
    }
  },
  {
    id: 'hsv-to-hex', name: 'HSV to HEX Converter',
    category: 'color', description: 'Convert HSV values to HEX and RGB.',
    inputs: [
      { id: 'h', label: 'Hue (0-360)', type: 'number', required: true },
      { id: 's', label: 'Saturation (0-100)', type: 'number', required: true },
      { id: 'v', label: 'Value (0-100)', type: 'number', required: true }
    ],
    run(inputs) {
      const h = ((Number(inputs.h) % 360) + 360) % 360, s = Number(inputs.s)/100, v = Number(inputs.v)/100;
      const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
      let r1=0, g1=0, b1=0;
      if (h < 60) [r1,g1,b1]=[c,x,0]; else if (h < 120) [r1,g1,b1]=[x,c,0];
      else if (h < 180) [r1,g1,b1]=[0,c,x]; else if (h < 240) [r1,g1,b1]=[0,x,c];
      else if (h < 300) [r1,g1,b1]=[x,0,c]; else [r1,g1,b1]=[c,0,x];
      const r = Math.round((r1+m)*255), g = Math.round((g1+m)*255), b = Math.round((b1+m)*255);
      const hex = _col.toHex(r, g, b);
      return { output: `HEX: ${hex}\nRGB: rgb(${r}, ${g}, ${b})`, colors: [hex] };
    }
  },
  {
    id: 'rgb-to-hsv', name: 'RGB to HSV Converter',
    category: 'color', description: 'Convert RGB to HSV.',
    inputs: [
      { id: 'r', label: 'Red', type: 'number', required: true },
      { id: 'g', label: 'Green', type: 'number', required: true },
      { id: 'b', label: 'Blue', type: 'number', required: true }
    ],
    run(inputs) {
      const hex = _col.toHex(inputs.r, inputs.g, inputs.b);
      return TOOLS_COLOR.find(t => t.id === 'hex-to-hsv').run({ hex });
    }
  },
  {
    id: 'hsv-to-rgb', name: 'HSV to RGB Converter',
    category: 'color', description: 'Convert HSV to RGB.',
    inputs: [
      { id: 'h', label: 'Hue (0-360)', type: 'number', required: true },
      { id: 's', label: 'Saturation (%)', type: 'number', required: true },
      { id: 'v', label: 'Value (%)', type: 'number', required: true }
    ],
    run(inputs) {
      return TOOLS_COLOR.find(t => t.id === 'hsv-to-hex').run(inputs);
    }
  },
  {
    id: 'color-temp', name: 'Color Temperature Classifier',
    category: 'color', description: 'Classify a color as Warm, Cool, or Neutral based on hue.',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#f59e0b', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const hsl = _col.rgbToHsl(c.r, c.g, c.b);
      let temp = 'Neutral';
      if (hsl.s >= 10) {
        if ((hsl.h >= 0 && hsl.h <= 70) || hsl.h >= 290) temp = 'Warm';
        else if (hsl.h >= 120 && hsl.h <= 260) temp = 'Cool';
        else temp = 'Transitional (Warm/Cool)';
      }
      return { output: `Color: ${c.hex}\nHue: ${hsl.h}°\nClassification: ${temp}`, colors: [c.hex] };
    }
  },
  {
    id: 'monochromatic-palette', name: 'Monochromatic Palette Generator',
    category: 'color', description: 'Generate a 5-shade monochromatic palette from a base color.',
    inputs: [{ id: 'hex', label: 'Base HEX', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const hsl = _col.rgbToHsl(c.r, c.g, c.b);
      const cols = [20, 35, 50, 65, 80].map(l => {
        const rgb = _col.hslToRgb(hsl.h, hsl.s, l);
        return _col.toHex(rgb.r, rgb.g, rgb.b);
      });
      return { output: cols.join('\n'), colors: cols };
    }
  },
  {
    id: 'tints-generator', name: 'Color Tints Generator',
    category: 'color', description: 'Generate 5 lighter tints by mixing with white.',
    inputs: [{ id: 'hex', label: 'Base HEX', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const cols = [0, 0.2, 0.4, 0.6, 0.8].map(t => _col.toHex(c.r + (255-c.r)*t, c.g + (255-c.g)*t, c.b + (255-c.b)*t));
      return { output: cols.join('\n'), colors: cols };
    }
  },
  {
    id: 'shades-generator', name: 'Color Shades Generator',
    category: 'color', description: 'Generate 5 darker shades by mixing with black.',
    inputs: [{ id: 'hex', label: 'Base HEX', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const cols = [1, 0.8, 0.6, 0.4, 0.2].map(f => _col.toHex(c.r*f, c.g*f, c.b*f));
      return { output: cols.join('\n'), colors: cols };
    }
  },
  {
    id: 'websafe-check', name: 'Web-Safe Color Checker',
    category: 'color', description: 'Check if a color is web-safe and find nearest web-safe equivalent.',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const snap = v => Math.round(v / 51) * 51;
      const ws = _col.toHex(snap(c.r), snap(c.g), snap(c.b));
      return { output: `Is Web-Safe: ${ws === c.hex ? 'YES' : 'NO'}\nNearest Web-Safe: ${ws}`, colors: [c.hex, ws] };
    }
  },
  {
    id: 'colorblind-sim', name: 'Color Blindness Simulator',
    category: 'color', description: 'Simulate how a color appears under Protanopia, Deuteranopia, and Tritanopia.',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#ef4444', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const p = _col.toHex(0.567*c.r + 0.433*c.g, 0.558*c.r + 0.442*c.g, 0.242*c.g + 0.758*c.b);
      const d = _col.toHex(0.625*c.r + 0.375*c.g, 0.70*c.r + 0.30*c.g, 0.30*c.g + 0.70*c.b);
      const t = _col.toHex(0.95*c.r + 0.05*c.g, 0.433*c.g + 0.567*c.b, 0.475*c.g + 0.525*c.b);
      return { output: `Original: ${c.hex}\nProtanopia (Red-blind): ${p}\nDeuteranopia (Green-blind): ${d}\nTritanopia (Blue-blind): ${t}`, colors: [c.hex, p, d, t] };
    }
  },
  {
    id: 'css-bg-output', name: 'CSS Background Rule Generator',
    category: 'color', description: 'Generate full CSS rules with fallback and rgba.',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      return { output: `.element {\n  background-color: ${c.hex};\n  background-color: rgba(${c.r}, ${c.g}, ${c.b}, 1);\n}`, colors: [c.hex] };
    }
  },
  {
    id: 'tailwind-finder', name: 'Nearest Tailwind Color Finder',
    category: 'color', description: 'Find the closest Tailwind CSS palette color.',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const tw = { 'slate-500':'#64748b','red-500':'#ef4444','orange-500':'#f97316','amber-500':'#f59e0b','green-500':'#22c55e','emerald-500':'#10b981','teal-500':'#14b8a6','cyan-500':'#06b6d4','sky-500':'#0ea5e9','blue-500':'#3b82f6','indigo-500':'#6366f1','violet-500':'#8b5cf6','purple-500':'#a855f7','pink-500':'#ec4899','rose-500':'#f43f5e' };
      let best = '', minD = Infinity;
      for (const [k, v] of Object.entries(tw)) {
        const tc = _col.parseHex(v);
        const d = Math.hypot(c.r-tc.r, c.g-tc.g, c.b-tc.b);
        if (d < minD) { minD = d; best = `${k} (${v})`; }
      }
      return { output: `Nearest Tailwind Color: ${best}`, colors: [c.hex] };
    }
  },
  {
    id: 'material-finder', name: 'Nearest Material Color Finder',
    category: 'color', description: 'Find the closest Google Material Design 500 color.',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#3f51b5', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const md = { 'Red 500':'#f44336','Pink 500':'#e91e63','Purple 500':'#9c27b0','Deep Purple 500':'#673ab7','Indigo 500':'#3f51b5','Blue 500':'#2196f3','Cyan 500':'#00bcd4','Teal 500':'#009688','Green 500':'#4caf50','Amber 500':'#ffc107','Orange 500':'#ff9800','Brown 500':'#795548' };
      let best = '', minD = Infinity;
      for (const [k, v] of Object.entries(md)) {
        const mc = _col.parseHex(v);
        const d = Math.hypot(c.r-mc.r, c.g-mc.g, c.b-mc.b);
        if (d < minD) { minD = d; best = `${k} (${v})`; }
      }
      return { output: `Nearest Material Color: ${best}`, colors: [c.hex] };
    }
  },
  {
    id: 'bootstrap-finder', name: 'Nearest Bootstrap Color',
    category: 'color', description: 'Match a color to the closest Bootstrap theme color.',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#0d6efd', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const bs = { primary:'#0d6efd', secondary:'#6c757d', success:'#198754', danger:'#dc3545', warning:'#ffc107', info:'#0dcaf0', light:'#f8f9fa', dark:'#212529' };
      let best = '', minD = Infinity;
      for (const [k, v] of Object.entries(bs)) {
        const bc = _col.parseHex(v);
        const d = Math.hypot(c.r-bc.r, c.g-bc.g, c.b-bc.b);
        if (d < minD) { minD = d; best = `text-${k} / bg-${k} (${v})`; }
      }
      return { output: `Nearest Bootstrap Class: ${best}`, colors: [c.hex] };
    }
  },
  {
    id: 'harmony-score', name: 'Palette Harmony Analyzer',
    category: 'color', description: 'Analyze contrast and hue balance of two colors.',
    inputs: [
      { id: 'c1', label: 'Color 1 HEX', type: 'text', placeholder: '#6366f1', required: true },
      { id: 'c2', label: 'Color 2 HEX', type: 'text', placeholder: '#06b6d4', required: true }
    ],
    run(inputs) {
      const a = _col.parseHex(inputs.c1), b = _col.parseHex(inputs.c2);
      if (!a || !b) return { error: 'Invalid HEX.' };
      const h1 = _col.rgbToHsl(a.r, a.g, a.b), h2 = _col.rgbToHsl(b.r, b.g, b.b);
      const hueDiff = Math.abs(h1.h - h2.h);
      const contrast = _col.contrast(a, b);
      return { output: `Hue Difference: ${hueDiff}°\nContrast Ratio: ${contrast.toFixed(2)}:1\nLightness Diff: ${Math.abs(h1.l - h2.l)}%`, colors: [a.hex, b.hex] };
    }
  },
  {
    id: 'average-color', name: 'Average Color Calculator',
    category: 'color', description: 'Compute the average RGB color of a list of HEX codes.',
    inputs: [{ id: 'list', label: 'HEX Colors (comma/newline separated)', type: 'textarea', placeholder: '#ff0000, #00ff00, #0000ff', required: true }],
    run(inputs) {
      const items = inputs.list.split(/[\s,]+/).filter(Boolean).map(x => _col.parseHex(x)).filter(Boolean);
      if (!items.length) return { error: 'No valid HEX colors found.' };
      const avg = items.reduce((acc, c) => ({ r: acc.r+c.r, g: acc.g+c.g, b: acc.b+c.b }), { r:0, g:0, b:0 });
      const hex = _col.toHex(avg.r/items.length, avg.g/items.length, avg.b/items.length);
      return { output: `Average of ${items.length} colors: ${hex}`, colors: [hex] };
    }
  },
  {
    id: 'color-distance', name: 'Color Distance (Euclidean)',
    category: 'color', description: 'Calculate Euclidean distance in RGB space between two colors.',
    inputs: [
      { id: 'c1', label: 'Color 1 HEX', type: 'text', placeholder: '#6366f1', required: true },
      { id: 'c2', label: 'Color 2 HEX', type: 'text', placeholder: '#4f46e5', required: true }
    ],
    run(inputs) {
      const a = _col.parseHex(inputs.c1), b = _col.parseHex(inputs.c2);
      if (!a || !b) return { error: 'Invalid HEX.' };
      const dist = Math.hypot(a.r - b.r, a.g - b.g, a.b - b.b);
      const sim = (1 - dist / 441.67) * 100;
      return { output: `RGB Distance: ${dist.toFixed(2)} / 441.67\nSimilarity: ${sim.toFixed(1)}%`, colors: [a.hex, b.hex] };
    }
  },
  {
    id: 'sort-by-hue', name: 'Sort Colors by Hue',
    category: 'color', description: 'Sort a list of HEX colors in rainbow (hue) order.',
    inputs: [{ id: 'list', label: 'HEX Colors', type: 'textarea', placeholder: '#ef4444, #3b82f6, #10b981, #f59e0b', required: true }],
    run(inputs) {
      const items = inputs.list.split(/[\s,]+/).filter(Boolean).map(x => _col.parseHex(x)).filter(Boolean);
      if (!items.length) return { error: 'No valid HEX colors.' };
      items.sort((a, b) => _col.rgbToHsl(a.r, a.g, a.b).h - _col.rgbToHsl(b.r, b.g, b.b).h);
      const hexes = items.map(c => c.hex);
      return { output: hexes.join('\n'), colors: hexes };
    }
  },
  {
    id: 'sort-by-brightness', name: 'Sort Colors by Brightness',
    category: 'color', description: 'Sort HEX colors from darkest to brightest.',
    inputs: [{ id: 'list', label: 'HEX Colors', type: 'textarea', placeholder: '#ffffff, #000000, #6366f1', required: true }],
    run(inputs) {
      const items = inputs.list.split(/[\s,]+/).filter(Boolean).map(x => _col.parseHex(x)).filter(Boolean);
      if (!items.length) return { error: 'No valid HEX colors.' };
      items.sort((a, b) => (a.r*299+a.g*587+a.b*114) - (b.r*299+b.g*587+b.b*114));
      const hexes = items.map(c => c.hex);
      return { output: hexes.join('\n'), colors: hexes };
    }
  },
  {
    id: 'hex-validator', name: 'HEX Color Validator',
    category: 'color', description: 'Validate whether a string is a valid 3, 6, or 8-digit HEX color.',
    inputs: [{ id: 'hex', label: 'HEX String', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const valid = /^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(inputs.hex.trim());
      return { output: valid ? `✅ "${inputs.hex}" is a VALID HEX color.` : `❌ "${inputs.hex}" is NOT a valid HEX color.` };
    }
  },
  {
    id: 'full-color-info', name: 'Full Color Inspector',
    category: 'color', description: 'Get HEX, RGB, HSL, luminance, contrast vs black/white, and temperature.',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const c = _col.parseHex(inputs.hex);
      if (!c) return { error: 'Invalid HEX.' };
      const hsl = _col.rgbToHsl(c.r, c.g, c.b);
      const cw = _col.contrast(c, { r:255, g:255, b:255 }).toFixed(2);
      const cb = _col.contrast(c, { r:0, g:0, b:0 }).toFixed(2);
      return { output: `HEX: ${c.hex}\nRGB: rgb(${c.r}, ${c.g}, ${c.b})\nHSL: hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)\nContrast vs White: ${cw}:1\nContrast vs Black: ${cb}:1`, colors: [c.hex] };
    }
  },
  {
    id: 'css-gradient-output', name: 'CSS Linear Gradient Output',
    category: 'color', description: 'Generate a CSS linear-gradient() rule for two colors.',
    inputs: [
      { id: 'c1', label: 'Color 1 HEX', type: 'text', placeholder: '#6366f1', required: true },
      { id: 'c2', label: 'Color 2 HEX', type: 'text', placeholder: '#06b6d4', required: true },
      { id: 'deg', label: 'Angle (degrees)', type: 'number', placeholder: '135' }
    ],
    run(inputs) {
      const a = _col.parseHex(inputs.c1), b = _col.parseHex(inputs.c2);
      if (!a || !b) return { error: 'Invalid HEX.' };
      const deg = Number(inputs.deg) || 135;
      return { output: `background: linear-gradient(${deg}deg, ${a.hex}, ${b.hex});`, colors: [a.hex, b.hex] };
    }
  }
];

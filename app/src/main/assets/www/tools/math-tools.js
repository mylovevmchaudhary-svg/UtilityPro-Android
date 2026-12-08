// ==========================================
// Math Tools (55 Working Tools)
// ==========================================
const TOOLS_MATH = [
  {
    id: 'basic-calc', name: 'Basic Arithmetic Calculator', category: 'math',
    description: 'Perform addition, subtraction, multiplication, or division on two numbers.',
    inputs: [
      { id: 'a', label: 'Number A', type: 'number', step: 'any', required: true },
      { id: 'op', label: 'Operation', type: 'select', options: ['+', '-', '*', '/'] },
      { id: 'b', label: 'Number B', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const a = Number(inputs.a), b = Number(inputs.b);
      if (inputs.op === '/' && b === 0) return { error: 'Division by zero.' };
      const res = inputs.op === '+' ? a + b : inputs.op === '-' ? a - b : inputs.op === '*' ? a * b : a / b;
      return { output: `${a} ${inputs.op} ${b} = ${res}` };
    }
  },
  {
    id: 'expr-eval', name: 'Scientific Expression Evaluator', category: 'math',
    description: 'Evaluate mathematical expressions with sin, cos, sqrt, pow, pi, e.',
    inputs: [{ id: 'expr', label: 'Expression', type: 'text', placeholder: 'sqrt(16) + 2 * pi', required: true }],
    run(inputs) {
      try {
        const clean = inputs.expr.replace(/[^0-9+\-*/().,%\s\w]/g, '');
        const fn = new Function('sin','cos','tan','sqrt','abs','log','pow','pi','e', `return (${clean});`);
        const res = fn(Math.sin, Math.cos, Math.tan, Math.sqrt, Math.abs, Math.log, Math.pow, Math.PI, Math.E);
        return { output: `Result: ${res}` };
      } catch (e) { return { error: 'Invalid expression.' }; }
    }
  },
  {
    id: 'quadratic-solver', name: 'Quadratic Equation Solver', category: 'math',
    description: 'Solve ax² + bx + c = 0 including complex roots.',
    inputs: [
      { id: 'a', label: 'a', type: 'number', step: 'any', required: true },
      { id: 'b', label: 'b', type: 'number', step: 'any', required: true },
      { id: 'c', label: 'c', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const a = Number(inputs.a), b = Number(inputs.b), c = Number(inputs.c);
      if (a === 0) return { error: 'Coefficient "a" cannot be 0.' };
      const d = b * b - 4 * a * c;
      if (d > 0) {
        const x1 = (-b + Math.sqrt(d)) / (2 * a), x2 = (-b - Math.sqrt(d)) / (2 * a);
        return { output: `Discriminant: ${d}\nTwo Real Roots:\nx1 = ${x1}\nx2 = ${x2}` };
      } else if (d === 0) {
        return { output: `Discriminant: 0\nOne Real Root: x = ${-b / (2 * a)}` };
      } else {
        const re = (-b / (2 * a)).toFixed(4), im = (Math.sqrt(-d) / (2 * a)).toFixed(4);
        return { output: `Discriminant: ${d}\nComplex Roots:\nx1 = ${re} + ${im}i\nx2 = ${re} - ${im}i` };
      }
    }
  },
  {
    id: 'linear-solver', name: 'Linear Equation Solver (ax + b = 0)', category: 'math',
    description: 'Solve a simple linear equation ax + b = 0.',
    inputs: [
      { id: 'a', label: 'a', type: 'number', step: 'any', required: true },
      { id: 'b', label: 'b', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const a = Number(inputs.a), b = Number(inputs.b);
      if (a === 0) return { error: b === 0 ? 'Infinite solutions.' : 'No solution.' };
      return { output: `x = ${-b / a}` };
    }
  },
  {
    id: 'system-2x2', name: '2x2 Linear System Solver', category: 'math',
    description: 'Solve a1x + b1y = c1 and a2x + b2y = c2 using Cramer\'s rule.',
    inputs: [
      { id: 'a1', label: 'a1', type: 'number', step: 'any', required: true },
      { id: 'b1', label: 'b1', type: 'number', step: 'any', required: true },
      { id: 'c1', label: 'c1', type: 'number', step: 'any', required: true },
      { id: 'a2', label: 'a2', type: 'number', step: 'any', required: true },
      { id: 'b2', label: 'b2', type: 'number', step: 'any', required: true },
      { id: 'c2', label: 'c2', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const { a1, b1, c1, a2, b2, c2 } = inputs;
      const det = a1 * b2 - a2 * b1;
      if (det === 0) return { error: 'Determinant is 0 (no unique solution).' };
      return { output: `x = ${(c1 * b2 - c2 * b1) / det}\ny = ${(a1 * c2 - a2 * c1) / det}` };
    }
  },
  {
    id: 'triangle-area', name: 'Triangle Area (Base & Height)', category: 'math',
    description: 'Calculate triangle area from base and height.',
    inputs: [
      { id: 'base', label: 'Base', type: 'number', step: 'any', required: true },
      { id: 'height', label: 'Height', type: 'number', step: 'any', required: true }
    ],
    run(inputs) { return { output: `Area = ${0.5 * inputs.base * inputs.height}` }; }
  },
  {
    id: 'triangle-heron', name: 'Triangle Area (Heron\'s Formula)', category: 'math',
    description: 'Calculate triangle area from 3 side lengths.',
    inputs: [
      { id: 'a', label: 'Side A', type: 'number', step: 'any', required: true },
      { id: 'b', label: 'Side B', type: 'number', step: 'any', required: true },
      { id: 'c', label: 'Side C', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const { a, b, c } = inputs;
      if (a + b <= c || a + c <= b || b + c <= a) return { error: 'Invalid triangle sides.' };
      const s = (a + b + c) / 2;
      const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
      return { output: `Semi-perimeter: ${s}\nArea: ${area.toFixed(4)}` };
    }
  },
  {
    id: 'rectangle-calc', name: 'Rectangle Area & Perimeter', category: 'math',
    description: 'Calculate area, perimeter, and diagonal of a rectangle.',
    inputs: [
      { id: 'w', label: 'Width', type: 'number', step: 'any', required: true },
      { id: 'h', label: 'Height', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const { w, h } = inputs;
      return { output: `Area: ${w * h}\nPerimeter: ${2 * (w + h)}\nDiagonal: ${Math.hypot(w, h).toFixed(4)}` };
    }
  },
  {
    id: 'circle-calc', name: 'Circle Area & Circumference', category: 'math',
    description: 'Calculate circle area, circumference, and diameter from radius.',
    inputs: [{ id: 'r', label: 'Radius', type: 'number', step: 'any', required: true }],
    run(inputs) {
      const r = Number(inputs.r);
      return { output: `Diameter: ${2 * r}\nCircumference: ${(2 * Math.PI * r).toFixed(4)}\nArea: ${(Math.PI * r * r).toFixed(4)}` };
    }
  },
  {
    id: 'ellipse-calc', name: 'Ellipse Area & Perimeter', category: 'math',
    description: 'Calculate area and Ramanujan\'s approximate perimeter of an ellipse.',
    inputs: [
      { id: 'a', label: 'Semi-major axis (a)', type: 'number', step: 'any', required: true },
      { id: 'b', label: 'Semi-minor axis (b)', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const { a, b } = inputs;
      const area = Math.PI * a * b;
      const perim = Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)));
      return { output: `Area: ${area.toFixed(4)}\nApprox Perimeter: ${perim.toFixed(4)}` };
    }
  },
  {
    id: 'trapezoid-area', name: 'Trapezoid Area Calculator', category: 'math',
    description: 'Calculate area of a trapezoid from parallel bases and height.',
    inputs: [
      { id: 'a', label: 'Base A', type: 'number', step: 'any', required: true },
      { id: 'b', label: 'Base B', type: 'number', step: 'any', required: true },
      { id: 'h', label: 'Height', type: 'number', step: 'any', required: true }
    ],
    run(inputs) { return { output: `Area = ${((inputs.a + inputs.b) / 2) * inputs.h}` }; }
  },
  {
    id: 'parallelogram-area', name: 'Parallelogram Area Calculator', category: 'math',
    description: 'Calculate area of a parallelogram.',
    inputs: [
      { id: 'b', label: 'Base', type: 'number', step: 'any', required: true },
      { id: 'h', label: 'Height', type: 'number', step: 'any', required: true }
    ],
    run(inputs) { return { output: `Area = ${inputs.b * inputs.h}` }; }
  },
  {
    id: 'rhombus-area', name: 'Rhombus Area (from Diagonals)', category: 'math',
    description: 'Calculate rhombus area from its two diagonals.',
    inputs: [
      { id: 'd1', label: 'Diagonal 1', type: 'number', step: 'any', required: true },
      { id: 'd2', label: 'Diagonal 2', type: 'number', step: 'any', required: true }
    ],
    run(inputs) { return { output: `Area = ${(inputs.d1 * inputs.d2) / 2}` }; }
  },
  {
    id: 'polygon-area', name: 'Regular Polygon Area', category: 'math',
    description: 'Calculate area and perimeter of a regular N-sided polygon.',
    inputs: [
      { id: 'n', label: 'Number of Sides (N >= 3)', type: 'number', min: 3, required: true },
      { id: 's', label: 'Side Length', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const { n, s } = inputs;
      if (n < 3) return { error: 'N must be >= 3.' };
      const area = (n * s * s) / (4 * Math.tan(Math.PI / n));
      return { output: `Area: ${area.toFixed(4)}\nPerimeter: ${n * s}` };
    }
  },
  {
    id: 'sector-area', name: 'Circular Sector Area & Arc', category: 'math',
    description: 'Calculate sector area and arc length from radius and angle (degrees).',
    inputs: [
      { id: 'r', label: 'Radius', type: 'number', step: 'any', required: true },
      { id: 'deg', label: 'Angle (degrees)', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const { r, deg } = inputs;
      const rad = deg * Math.PI / 180;
      return { output: `Sector Area: ${(0.5 * r * r * rad).toFixed(4)}\nArc Length: ${(r * rad).toFixed(4)}` };
    }
  },
  {
    id: 'sphere-calc', name: 'Sphere Volume & Surface Area', category: 'math',
    description: 'Calculate sphere volume and surface area from radius.',
    inputs: [{ id: 'r', label: 'Radius', type: 'number', step: 'any', required: true }],
    run(inputs) {
      const r = inputs.r;
      return { output: `Volume: ${((4/3) * Math.PI * r**3).toFixed(4)}\nSurface Area: ${(4 * Math.PI * r**2).toFixed(4)}` };
    }
  },
  {
    id: 'cylinder-calc', name: 'Cylinder Volume & Surface Area', category: 'math',
    description: 'Calculate cylinder volume and surface area.',
    inputs: [
      { id: 'r', label: 'Radius', type: 'number', step: 'any', required: true },
      { id: 'h', label: 'Height', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const { r, h } = inputs;
      return { output: `Volume: ${(Math.PI * r * r * h).toFixed(4)}\nSurface Area: ${(2 * Math.PI * r * (r + h)).toFixed(4)}` };
    }
  },
  {
    id: 'cone-calc', name: 'Cone Volume & Surface Area', category: 'math',
    description: 'Calculate right circular cone volume and surface area.',
    inputs: [
      { id: 'r', label: 'Radius', type: 'number', step: 'any', required: true },
      { id: 'h', label: 'Height', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const { r, h } = inputs;
      const l = Math.hypot(r, h);
      return { output: `Volume: ${((1/3) * Math.PI * r * r * h).toFixed(4)}\nSurface Area: ${(Math.PI * r * (r + l)).toFixed(4)}\nSlant Height: ${l.toFixed(4)}` };
    }
  },
  {
    id: 'cube-calc', name: 'Cube Volume & Surface Area', category: 'math',
    description: 'Calculate volume, surface area, and space diagonal of a cube.',
    inputs: [{ id: 'a', label: 'Side Length', type: 'number', step: 'any', required: true }],
    run(inputs) {
      const a = inputs.a;
      return { output: `Volume: ${a**3}\nSurface Area: ${6 * a * a}\nSpace Diagonal: ${(a * Math.sqrt(3)).toFixed(4)}` };
    }
  },
  {
    id: 'cuboid-calc', name: 'Cuboid Volume & Surface Area', category: 'math',
    description: 'Calculate volume and surface area of a rectangular prism.',
    inputs: [
      { id: 'l', label: 'Length', type: 'number', step: 'any', required: true },
      { id: 'w', label: 'Width', type: 'number', step: 'any', required: true },
      { id: 'h', label: 'Height', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const { l, w, h } = inputs;
      return { output: `Volume: ${l * w * h}\nSurface Area: ${2 * (l*w + w*h + h*l)}` };
    }
  },
  {
    id: 'pyramid-volume', name: 'Square Pyramid Volume', category: 'math',
    description: 'Calculate volume of a square-base pyramid.',
    inputs: [
      { id: 'b', label: 'Base Side', type: 'number', step: 'any', required: true },
      { id: 'h', label: 'Height', type: 'number', step: 'any', required: true }
    ],
    run(inputs) { return { output: `Volume = ${((1/3) * inputs.b * inputs.b * inputs.h).toFixed(4)}` }; }
  },
  {
    id: 'torus-calc', name: 'Torus Volume & Surface Area', category: 'math',
    description: 'Calculate volume and surface area of a torus (major R, minor r).',
    inputs: [
      { id: 'R', label: 'Major Radius (R)', type: 'number', step: 'any', required: true },
      { id: 'r', label: 'Minor Radius (r)', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const { R, r } = inputs;
      return { output: `Volume: ${(2 * Math.PI**2 * R * r**2).toFixed(4)}\nSurface Area: ${(4 * Math.PI**2 * R * r).toFixed(4)}` };
    }
  },
  {
    id: 'dist-2d', name: '2D Distance Calculator', category: 'math',
    description: 'Calculate Euclidean distance between two 2D points.',
    inputs: [
      { id: 'x1', label: 'x1', type: 'number', step: 'any', required: true },
      { id: 'y1', label: 'y1', type: 'number', step: 'any', required: true },
      { id: 'x2', label: 'x2', type: 'number', step: 'any', required: true },
      { id: 'y2', label: 'y2', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const d = Math.hypot(inputs.x2 - inputs.x1, inputs.y2 - inputs.y1);
      return { output: `Distance = ${d.toFixed(6)}` };
    }
  },
  {
    id: 'dist-3d', name: '3D Distance Calculator', category: 'math',
    description: 'Calculate Euclidean distance between two 3D points.',
    inputs: [
      { id: 'x1', label: 'x1', type: 'number', step: 'any', required: true },
      { id: 'y1', label: 'y1', type: 'number', step: 'any', required: true },
      { id: 'z1', label: 'z1', type: 'number', step: 'any', required: true },
      { id: 'x2', label: 'x2', type: 'number', step: 'any', required: true },
      { id: 'y2', label: 'y2', type: 'number', step: 'any', required: true },
      { id: 'z2', label: 'z2', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const d = Math.hypot(inputs.x2 - inputs.x1, inputs.y2 - inputs.y1, inputs.z2 - inputs.z1);
      return { output: `3D Distance = ${d.toFixed(6)}` };
    }
  },
  {
    id: 'midpoint-2d', name: 'Midpoint Calculator', category: 'math',
    description: 'Find the midpoint between two 2D coordinates.',
    inputs: [
      { id: 'x1', label: 'x1', type: 'number', step: 'any', required: true },
      { id: 'y1', label: 'y1', type: 'number', step: 'any', required: true },
      { id: 'x2', label: 'x2', type: 'number', step: 'any', required: true },
      { id: 'y2', label: 'y2', type: 'number', step: 'any', required: true }
    ],
    run(inputs) { return { output: `Midpoint = (${(inputs.x1 + inputs.x2)/2}, ${(inputs.y1 + inputs.y2)/2})` }; }
  },
  {
    id: 'slope-calc', name: 'Slope Calculator', category: 'math',
    description: 'Calculate the slope (m) of a line passing through two points.',
    inputs: [
      { id: 'x1', label: 'x1', type: 'number', step: 'any', required: true },
      { id: 'y1', label: 'y1', type: 'number', step: 'any', required: true },
      { id: 'x2', label: 'x2', type: 'number', step: 'any', required: true },
      { id: 'y2', label: 'y2', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      if (inputs.x2 === inputs.x1) return { output: 'Slope: Undefined (Vertical Line)' };
      const m = (inputs.y2 - inputs.y1) / (inputs.x2 - inputs.x1);
      return { output: `Slope (m) = ${m}\nAngle = ${(Math.atan(m) * 180 / Math.PI).toFixed(2)}°` };
    }
  },
  {
    id: 'line-equation', name: 'Line Equation (y = mx + b)', category: 'math',
    description: 'Find the slope-intercept form of a line through two points.',
    inputs: [
      { id: 'x1', label: 'x1', type: 'number', step: 'any', required: true },
      { id: 'y1', label: 'y1', type: 'number', step: 'any', required: true },
      { id: 'x2', label: 'x2', type: 'number', step: 'any', required: true },
      { id: 'y2', label: 'y2', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      if (inputs.x2 === inputs.x1) return { output: `x = ${inputs.x1}` };
      const m = (inputs.y2 - inputs.y1) / (inputs.x2 - inputs.x1);
      const b = inputs.y1 - m * inputs.x1;
      return { output: `y = ${m}x ${b >= 0 ? '+' : '-'} ${Math.abs(b)}` };
    }
  },
  {
    id: 'point-on-line', name: 'Collinearity / Point on Line Check', category: 'math',
    description: 'Check if point (x3, y3) lies on the line through (x1, y1) and (x2, y2).',
    inputs: [
      { id: 'x1', label: 'x1', type: 'number', step: 'any', required: true },
      { id: 'y1', label: 'y1', type: 'number', step: 'any', required: true },
      { id: 'x2', label: 'x2', type: 'number', step: 'any', required: true },
      { id: 'y2', label: 'y2', type: 'number', step: 'any', required: true },
      { id: 'x3', label: 'Test x3', type: 'number', step: 'any', required: true },
      { id: 'y3', label: 'Test y3', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const area2 = inputs.x1*(inputs.y2-inputs.y3) + inputs.x2*(inputs.y3-inputs.y1) + inputs.x3*(inputs.y1-inputs.y2);
      return { output: Math.abs(area2) < 1e-9 ? '✅ Point IS on the line (Collinear).' : '❌ Point is NOT on the line.' };
    }
  },
  {
    id: 'angle-between-lines', name: 'Angle Between Two Lines', category: 'math',
    description: 'Find the acute angle between two lines given their slopes m1 and m2.',
    inputs: [
      { id: 'm1', label: 'Slope m1', type: 'number', step: 'any', required: true },
      { id: 'm2', label: 'Slope m2', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const { m1, m2 } = inputs;
      if (1 + m1 * m2 === 0) return { output: 'Angle = 90° (Perpendicular)' };
      const deg = Math.atan(Math.abs((m2 - m1) / (1 + m1 * m2))) * 180 / Math.PI;
      return { output: `Acute Angle = ${deg.toFixed(4)}°` };
    }
  },
  {
    id: 'circle-3-points', name: 'Circle from 3 Points', category: 'math',
    description: 'Find center (h, k) and radius of a circle passing through 3 points.',
    inputs: [
      { id: 'x1', label: 'x1', type: 'number', step: 'any', required: true },
      { id: 'y1', label: 'y1', type: 'number', step: 'any', required: true },
      { id: 'x2', label: 'x2', type: 'number', step: 'any', required: true },
      { id: 'y2', label: 'y2', type: 'number', step: 'any', required: true },
      { id: 'x3', label: 'x3', type: 'number', step: 'any', required: true },
      { id: 'y3', label: 'y3', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const { x1, y1, x2, y2, x3, y3 } = inputs;
      const D = 2 * (x1*(y2-y3) + x2*(y3-y1) + x3*(y1-y2));
      if (Math.abs(D) < 1e-9) return { error: 'Points are collinear.' };
      const ux = ((x1**2+y1**2)*(y2-y3) + (x2**2+y2**2)*(y3-y1) + (x3**2+y3**2)*(y1-y2)) / D;
      const uy = ((x1**2+y1**2)*(x3-x2) + (x2**2+y2**2)*(x1-x3) + (x3**2+y3**2)*(x2-x1)) / D;
      const r = Math.hypot(x1 - ux, y1 - uy);
      return { output: `Center: (${ux.toFixed(4)}, ${uy.toFixed(4)})\nRadius: ${r.toFixed(4)}` };
    }
  },
  {
    id: 'pythagorean', name: 'Pythagorean Theorem Solver', category: 'math',
    description: 'Find hypotenuse c = sqrt(a² + b²).',
    inputs: [
      { id: 'a', label: 'Side a', type: 'number', step: 'any', required: true },
      { id: 'b', label: 'Side b', type: 'number', step: 'any', required: true }
    ],
    run(inputs) { return { output: `Hypotenuse (c) = ${Math.hypot(inputs.a, inputs.b).toFixed(6)}` }; }
  },
  {
    id: 'trig-calc', name: 'Trigonometric Calculator', category: 'math',
    description: 'Compute sin, cos, tan, csc, sec, cot for any angle.',
    inputs: [
      { id: 'angle', label: 'Angle', type: 'number', step: 'any', required: true },
      { id: 'unit', label: 'Unit', type: 'select', options: ['Degrees', 'Radians'] }
    ],
    run(inputs) {
      const rad = inputs.unit === 'Degrees' ? inputs.angle * Math.PI / 180 : inputs.angle;
      const s = Math.sin(rad), c = Math.cos(rad), t = Math.tan(rad);
      return { output: `sin: ${s.toFixed(6)}\ncos: ${c.toFixed(6)}\ntan: ${t.toFixed(6)}\ncsc: ${(1/s).toFixed(6)}\nsec: ${(1/c).toFixed(6)}\ncot: ${(1/t).toFixed(6)}` };
    }
  },
  {
    id: 'inverse-trig', name: 'Inverse Trig Calculator', category: 'math',
    description: 'Compute asin, acos, atan in degrees and radians.',
    inputs: [{ id: 'val', label: 'Value (-1 to 1 for asin/acos)', type: 'number', step: 'any', required: true }],
    run(inputs) {
      const v = inputs.val;
      const deg = r => (r * 180 / Math.PI).toFixed(4) + '°';
      const as = Math.abs(v) <= 1 ? `${Math.asin(v).toFixed(4)} rad (${deg(Math.asin(v))})` : 'Out of domain [-1,1]';
      const ac = Math.abs(v) <= 1 ? `${Math.acos(v).toFixed(4)} rad (${deg(Math.acos(v))})` : 'Out of domain [-1,1]';
      const at = `${Math.atan(v).toFixed(4)} rad (${deg(Math.atan(v))})`;
      return { output: `asin: ${as}\nacos: ${ac}\natan: ${at}` };
    }
  },
  {
    id: 'deg-to-rad', name: 'Degrees to Radians', category: 'math',
    description: 'Convert angle from degrees to radians.',
    inputs: [{ id: 'deg', label: 'Degrees', type: 'number', step: 'any', required: true }],
    run(inputs) { return { output: `${inputs.deg}° = ${(inputs.deg * Math.PI / 180).toFixed(6)} radians` }; }
  },
  {
    id: 'rad-to-deg', name: 'Radians to Degrees', category: 'math',
    description: 'Convert angle from radians to degrees.',
    inputs: [{ id: 'rad', label: 'Radians', type: 'number', step: 'any', required: true }],
    run(inputs) { return { output: `${inputs.rad} rad = ${(inputs.rad * 180 / Math.PI).toFixed(6)}°` }; }
  },
  {
    id: 'vector-add-2d', name: '2D Vector Addition', category: 'math',
    description: 'Add two 2D vectors (x1, y1) + (x2, y2).',
    inputs: [
      { id: 'x1', label: 'x1', type: 'number', step: 'any', required: true },
      { id: 'y1', label: 'y1', type: 'number', step: 'any', required: true },
      { id: 'x2', label: 'x2', type: 'number', step: 'any', required: true },
      { id: 'y2', label: 'y2', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const rx = inputs.x1 + inputs.x2, ry = inputs.y1 + inputs.y2;
      return { output: `Resultant: (${rx}, ${ry})\nMagnitude: ${Math.hypot(rx, ry).toFixed(4)}` };
    }
  },
  {
    id: 'vector-dot', name: 'Vector Dot Product (3D)', category: 'math',
    description: 'Compute dot product of two 3D vectors.',
    inputs: [
      { id: 'v1', label: 'Vector A (comma-separated)', type: 'text', placeholder: '1, 2, 3', required: true },
      { id: 'v2', label: 'Vector B (comma-separated)', type: 'text', placeholder: '4, 5, 6', required: true }
    ],
    run(inputs) {
      const a = inputs.v1.split(',').map(Number), b = inputs.v2.split(',').map(Number);
      if (a.length !== b.length || a.some(isNaN) || b.some(isNaN)) return { error: 'Vectors must have equal length and valid numbers.' };
      const dot = a.reduce((s, v, i) => s + v * b[i], 0);
      return { output: `Dot Product = ${dot}` };
    }
  },
  {
    id: 'vector-cross', name: '3D Vector Cross Product', category: 'math',
    description: 'Compute cross product A × B of two 3D vectors.',
    inputs: [
      { id: 'v1', label: 'Vector A (x, y, z)', type: 'text', placeholder: '1, 0, 0', required: true },
      { id: 'v2', label: 'Vector B (x, y, z)', type: 'text', placeholder: '0, 1, 0', required: true }
    ],
    run(inputs) {
      const a = inputs.v1.split(',').map(Number), b = inputs.v2.split(',').map(Number);
      if (a.length !== 3 || b.length !== 3 || a.some(isNaN) || b.some(isNaN)) return { error: 'Enter 3D vectors (x,y,z).' };
      const x = a[1]*b[2] - a[2]*b[1], y = a[2]*b[0] - a[0]*b[2], z = a[0]*b[1] - a[1]*b[0];
      return { output: `A × B = (${x}, ${y}, ${z})` };
    }
  },
  {
    id: 'vector-mag', name: 'Vector Magnitude Calculator', category: 'math',
    description: 'Calculate Euclidean norm (length) of an N-dimensional vector.',
    inputs: [{ id: 'v', label: 'Vector (comma-separated)', type: 'text', placeholder: '3, 4, 12', required: true }],
    run(inputs) {
      const a = inputs.v.split(',').map(Number);
      if (a.some(isNaN)) return { error: 'Invalid numbers.' };
      return { output: `Magnitude ||v|| = ${Math.sqrt(a.reduce((s,x)=>s+x*x, 0)).toFixed(6)}` };
    }
  },
  {
    id: 'vector-norm', name: 'Vector Normalizer', category: 'math',
    description: 'Normalize a vector to a unit vector (length = 1).',
    inputs: [{ id: 'v', label: 'Vector (comma-separated)', type: 'text', placeholder: '3, 4', required: true }],
    run(inputs) {
      const a = inputs.v.split(',').map(Number);
      if (a.some(isNaN)) return { error: 'Invalid numbers.' };
      const mag = Math.sqrt(a.reduce((s,x)=>s+x*x, 0));
      if (mag === 0) return { error: 'Cannot normalize zero vector.' };
      return { output: `Unit Vector: (${a.map(x => (x/mag).toFixed(4)).join(', ')})` };
    }
  },
  {
    id: 'matrix-add-2x2', name: '2x2 Matrix Addition', category: 'math',
    description: 'Add two 2x2 matrices.',
    inputs: [
      { id: 'm1', label: 'Matrix A (a,b,c,d)', type: 'text', placeholder: '1,2,3,4', required: true },
      { id: 'm2', label: 'Matrix B (e,f,g,h)', type: 'text', placeholder: '5,6,7,8', required: true }
    ],
    run(inputs) {
      const a = inputs.m1.split(',').map(Number), b = inputs.m2.split(',').map(Number);
      if (a.length !== 4 || b.length !== 4) return { error: 'Enter 4 comma-separated numbers per matrix.' };
      const r = a.map((v, i) => v + b[i]);
      return { output: `[ ${r[0]}  ${r[1]} ]\n[ ${r[2]}  ${r[3]} ]` };
    }
  },
  {
    id: 'matrix-mul-2x2', name: '2x2 Matrix Multiplication', category: 'math',
    description: 'Multiply two 2x2 matrices A × B.',
    inputs: [
      { id: 'm1', label: 'Matrix A (a,b,c,d)', type: 'text', placeholder: '1,2,3,4', required: true },
      { id: 'm2', label: 'Matrix B (e,f,g,h)', type: 'text', placeholder: '5,6,7,8', required: true }
    ],
    run(inputs) {
      const a = inputs.m1.split(',').map(Number), b = inputs.m2.split(',').map(Number);
      if (a.length !== 4 || b.length !== 4) return { error: 'Enter 4 numbers per matrix.' };
      const r0 = a[0]*b[0]+a[1]*b[2], r1 = a[0]*b[1]+a[1]*b[3], r2 = a[2]*b[0]+a[3]*b[2], r3 = a[2]*b[1]+a[3]*b[3];
      return { output: `[ ${r0}  ${r1} ]\n[ ${r2}  ${r3} ]` };
    }
  },
  {
    id: 'matrix-det', name: 'Matrix Determinant (2x2 or 3x3)', category: 'math',
    description: 'Calculate determinant of a 2x2 (4 nums) or 3x3 (9 nums) matrix.',
    inputs: [{ id: 'm', label: 'Matrix entries (comma-separated)', type: 'text', placeholder: '1,2,3,4', required: true }],
    run(inputs) {
      const m = inputs.m.split(',').map(Number);
      if (m.length === 4) return { output: `Determinant (2x2) = ${m[0]*m[3] - m[1]*m[2]}` };
      if (m.length === 9) {
        const det = m[0]*(m[4]*m[8]-m[5]*m[7]) - m[1]*(m[3]*m[8]-m[5]*m[6]) + m[2]*(m[3]*m[7]-m[4]*m[6]);
        return { output: `Determinant (3x3) = ${det}` };
      }
      return { error: 'Enter 4 numbers (2x2) or 9 numbers (3x3).' };
    }
  },
  {
    id: 'matrix-transpose', name: 'Matrix Transpose (2x2 / 3x3)', category: 'math',
    description: 'Transpose a 2x2 or 3x3 matrix.',
    inputs: [{ id: 'm', label: 'Matrix entries (comma-separated)', type: 'text', placeholder: '1,2,3,4', required: true }],
    run(inputs) {
      const m = inputs.m.split(',').map(Number);
      if (m.length === 4) return { output: `[ ${m[0]}  ${m[2]} ]\n[ ${m[1]}  ${m[3]} ]` };
      if (m.length === 9) return { output: `[ ${m[0]}  ${m[3]}  ${m[6]} ]\n[ ${m[1]}  ${m[4]}  ${m[7]} ]\n[ ${m[2]}  ${m[5]}  ${m[8]} ]` };
      return { error: 'Enter 4 or 9 numbers.' };
    }
  },
  {
    id: 'matrix-inv-2x2', name: '2x2 Matrix Inverse', category: 'math',
    description: 'Calculate the inverse of a 2x2 matrix.',
    inputs: [{ id: 'm', label: 'Matrix (a,b,c,d)', type: 'text', placeholder: '4,7,2,6', required: true }],
    run(inputs) {
      const m = inputs.m.split(',').map(Number);
      if (m.length !== 4) return { error: 'Enter 4 numbers.' };
      const det = m[0]*m[3] - m[1]*m[2];
      if (det === 0) return { error: 'Matrix is singular (determinant = 0).' };
      return { output: `[ ${(m[3]/det).toFixed(4)}  ${(-m[1]/det).toFixed(4)} ]\n[ ${(-m[2]/det).toFixed(4)}  ${(m[0]/det).toFixed(4)} ]` };
    }
  },
  {
    id: 'permutations', name: 'Permutations Calculator (nPr)', category: 'math',
    description: 'Calculate nPr = n! / (n - r)!',
    inputs: [
      { id: 'n', label: 'n', type: 'number', min: 0, required: true },
      { id: 'r', label: 'r', type: 'number', min: 0, required: true }
    ],
    run(inputs) {
      const n = parseInt(inputs.n, 10), r = parseInt(inputs.r, 10);
      if (r > n || n < 0 || r < 0) return { error: 'Require 0 <= r <= n.' };
      let res = 1; for (let i = 0; i < r; i++) res *= (n - i);
      return { output: `${n}P${r} = ${res}` };
    }
  },
  {
    id: 'combinations', name: 'Combinations Calculator (nCr)', category: 'math',
    description: 'Calculate nCr = n! / (r!(n - r)!)',
    inputs: [
      { id: 'n', label: 'n', type: 'number', min: 0, required: true },
      { id: 'r', label: 'r', type: 'number', min: 0, required: true }
    ],
    run(inputs) {
      const n = parseInt(inputs.n, 10), r = parseInt(inputs.r, 10);
      if (r > n || n < 0 || r < 0) return { error: 'Require 0 <= r <= n.' };
      let res = 1;
      for (let i = 1; i <= Math.min(r, n - r); i++) res = res * (n - i + 1) / i;
      return { output: `${n}C${r} = ${Math.round(res)}` };
    }
  },
  {
    id: 'binomial-prob', name: 'Binomial Probability P(X = k)', category: 'math',
    description: 'Calculate exact binomial probability for n trials, k successes, probability p.',
    inputs: [
      { id: 'n', label: 'Trials (n)', type: 'number', min: 1, required: true },
      { id: 'k', label: 'Successes (k)', type: 'number', min: 0, required: true },
      { id: 'p', label: 'Probability (0-1)', type: 'number', step: 'any', min: 0, max: 1, required: true }
    ],
    run(inputs) {
      const n = parseInt(inputs.n, 10), k = parseInt(inputs.k, 10), p = Number(inputs.p);
      if (k > n || p < 0 || p > 1) return { error: 'Invalid parameters.' };
      let c = 1; for (let i = 1; i <= Math.min(k, n-k); i++) c = c * (n - i + 1) / i;
      const prob = c * Math.pow(p, k) * Math.pow(1 - p, n - k);
      return { output: `P(X = ${k}) = ${prob.toFixed(6)} (${(prob*100).toFixed(4)}%)` };
    }
  },
  {
    id: 'normal-pdf', name: 'Normal Distribution PDF', category: 'math',
    description: 'Calculate Normal distribution probability density at x.',
    inputs: [
      { id: 'x', label: 'x', type: 'number', step: 'any', required: true },
      { id: 'mean', label: 'Mean (μ)', type: 'number', step: 'any', placeholder: '0' },
      { id: 'std', label: 'Std Dev (σ)', type: 'number', step: 'any', placeholder: '1' }
    ],
    run(inputs) {
      const x = Number(inputs.x), mu = Number(inputs.mean) || 0, s = Number(inputs.std) || 1;
      if (s <= 0) return { error: 'Std Dev must be > 0.' };
      const pdf = (1 / (s * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * ((x - mu) / s) ** 2);
      return { output: `f(${x}) = ${pdf.toFixed(6)}` };
    }
  },
  {
    id: 'z-score', name: 'Z-Score Calculator', category: 'math',
    description: 'Compute standard Z-score = (x - μ) / σ.',
    inputs: [
      { id: 'x', label: 'Value (x)', type: 'number', step: 'any', required: true },
      { id: 'mean', label: 'Mean (μ)', type: 'number', step: 'any', required: true },
      { id: 'std', label: 'Std Dev (σ)', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      if (inputs.std <= 0) return { error: 'Std Dev must be > 0.' };
      return { output: `Z-Score = ${((inputs.x - inputs.mean) / inputs.std).toFixed(4)}` };
    }
  },
  {
    id: 'mad-calc', name: 'Mean Absolute Deviation (MAD)', category: 'math',
    description: 'Calculate Mean Absolute Deviation of a dataset.',
    inputs: [{ id: 'list', label: 'Numbers (comma-separated)', type: 'text', placeholder: '10, 15, 20, 25, 30', required: true }],
    run(inputs) {
      const nums = inputs.list.split(',').map(Number).filter(n => !isNaN(n));
      if (!nums.length) return { error: 'No valid numbers.' };
      const mean = nums.reduce((a,b)=>a+b, 0) / nums.length;
      const mad = nums.reduce((a,b)=>a+Math.abs(b-mean), 0) / nums.length;
      return { output: `Mean: ${mean.toFixed(4)}\nMAD: ${mad.toFixed(4)}` };
    }
  },
  {
    id: 'geom-mean', name: 'Geometric Mean Calculator', category: 'math',
    description: 'Calculate the geometric mean of positive numbers.',
    inputs: [{ id: 'list', label: 'Numbers (comma-separated)', type: 'text', placeholder: '2, 8, 32', required: true }],
    run(inputs) {
      const nums = inputs.list.split(',').map(Number).filter(n => !isNaN(n) && n > 0);
      if (!nums.length) return { error: 'Enter positive numbers.' };
      const gm = Math.pow(nums.reduce((a,b)=>a*b, 1), 1 / nums.length);
      return { output: `Geometric Mean = ${gm.toFixed(6)}` };
    }
  },
  {
    id: 'harm-mean', name: 'Harmonic Mean Calculator', category: 'math',
    description: 'Calculate the harmonic mean of non-zero numbers.',
    inputs: [{ id: 'list', label: 'Numbers (comma-separated)', type: 'text', placeholder: '1, 2, 4', required: true }],
    run(inputs) {
      const nums = inputs.list.split(',').map(Number).filter(n => !isNaN(n) && n !== 0);
      if (!nums.length) return { error: 'Enter non-zero numbers.' };
      const hm = nums.length / nums.reduce((a,b)=>a + 1/b, 0);
      return { output: `Harmonic Mean = ${hm.toFixed(6)}` };
    }
  },
  {
    id: 'euler-power', name: 'Euler\'s Number (e^x) Calculator', category: 'math',
    description: 'Compute e^x and ln(x).',
    inputs: [{ id: 'x', label: 'x', type: 'number', step: 'any', required: true }],
    run(inputs) {
      const x = Number(inputs.x);
      return { output: `e^${x} = ${Math.exp(x)}\nln(${x}) = ${x > 0 ? Math.log(x) : 'Undefined (x <= 0)'}` };
    }
  },
  {
    id: 'complex-ops', name: 'Complex Number Calculator', category: 'math',
    description: 'Add, subtract, multiply, or divide two complex numbers (a + bi) and (c + di).',
    inputs: [
      { id: 'a', label: 'a (Real 1)', type: 'number', step: 'any', required: true },
      { id: 'b', label: 'b (Imag 1)', type: 'number', step: 'any', required: true },
      { id: 'op', label: 'Operation', type: 'select', options: ['+', '-', '*', '/'] },
      { id: 'c', label: 'c (Real 2)', type: 'number', step: 'any', required: true },
      { id: 'd', label: 'd (Imag 2)', type: 'number', step: 'any', required: true }
    ],
    run(inputs) {
      const { a, b, c, d, op } = inputs;
      let re = 0, im = 0;
      if (op === '+') { re = a+c; im = b+d; }
      else if (op === '-') { re = a-c; im = b-d; }
      else if (op === '*') { re = a*c - b*d; im = a*d + b*c; }
      else {
        const den = c*c + d*d;
        if (den === 0) return { error: 'Division by zero.' };
        re = (a*c + b*d) / den; im = (b*c - a*d) / den;
      }
      return { output: `Result: ${re.toFixed(4)} ${im >= 0 ? '+' : '-'} ${Math.abs(im).toFixed(4)}i` };
    }
  }
];

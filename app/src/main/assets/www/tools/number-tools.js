// number-tools.js
// 55 fully working number utility tools

// ─── Helpers ─────────────────────────────────────────────────────────────────

function parseNumberList(str) {
  return str
    .split(/[\s,]+/)
    .map((s) => s.trim())
    .filter((s) => s !== "")
    .map((s) => {
      const n = Number(s);
      if (isNaN(n)) throw new Error(`"${s}" is not a valid number.`);
      return n;
    });
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}

// ─── Number-to-Words ─────────────────────────────────────────────────────────

const ONES = [
  "", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
  "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
  "seventeen", "eighteen", "nineteen",
];
const TENS = [
  "", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety",
];
const SCALES = ["", "thousand", "million", "billion", "trillion", "quadrillion"];

function chunkToWords(n) {
  if (n === 0) return "";
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : "");
  return (
    ONES[Math.floor(n / 100)] +
    " hundred" +
    (n % 100 ? " " + chunkToWords(n % 100) : "")
  );
}

function numberToWords(n) {
  if (!Number.isInteger(n)) throw new Error("Only integers are supported.");
  if (n === 0) return "zero";
  let result = "";
  if (n < 0) {
    result = "negative ";
    n = -n;
  }
  const chunks = [];
  while (n > 0) {
    chunks.push(n % 1000);
    n = Math.floor(n / 1000);
  }
  const parts = [];
  for (let i = chunks.length - 1; i >= 0; i--) {
    if (chunks[i] !== 0) {
      const words = chunkToWords(chunks[i]);
      parts.push(words + (SCALES[i] ? " " + SCALES[i] : ""));
    }
  }
  return result + parts.join(", ");
}

// ─── Words-to-Number ─────────────────────────────────────────────────────────

const WORD_MAP = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7,
  eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13,
  fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18,
  nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60,
  seventy: 70, eighty: 80, ninety: 90, hundred: 100, thousand: 1000,
  million: 1_000_000, billion: 1_000_000_000, trillion: 1_000_000_000_000,
};

function wordsToNumber(input) {
  const isNeg = /^negative\s+/i.test(input);
  const str = input.replace(/^negative\s+/i, "").toLowerCase().replace(/[-,]+/g, " ");
  const tokens = str.trim().split(/\s+/);
  let total = 0;
  let current = 0;
  for (const token of tokens) {
    if (!(token in WORD_MAP)) throw new Error(`Unknown word: "${token}"`);
    const val = WORD_MAP[token];
    if (val === 100) {
      current = current === 0 ? 100 : current * 100;
    } else if (val >= 1000) {
      current = (current + 0) * val;
      total += current;
      current = 0;
    } else {
      current += val;
    }
  }
  total += current;
  return isNeg ? -total : total;
}

// ─── Roman numeral helpers ────────────────────────────────────────────────────

const ROMAN_MAP = [
  [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
  [100, "C"],  [90, "XC"],  [50, "L"],  [40, "XL"],
  [10, "X"],   [9, "IX"],   [5, "V"],   [4, "IV"],   [1, "I"],
];

// ─── TOOLS ARRAY ─────────────────────────────────────────────────────────────

export const TOOLS_NUMBERS = [
  // ── 1. Number to Words ────────────────────────────────────────────────────
  {
    id: "num-to-words",
    name: "Number to Words",
    category: "numbers",
    description: "Convert an integer to its English word representation (e.g. 42 → forty-two).",
    inputs: [{ id: "number", label: "Number", type: "number", placeholder: "e.g. 42" }],
    run({ number }) {
      const n = parseInt(number, 10);
      if (isNaN(n)) throw new Error("Please enter a valid integer.");
      return { result: numberToWords(n) };
    },
  },

  // ── 2. Words to Number ───────────────────────────────────────────────────
  {
    id: "words-to-num",
    name: "Words to Number",
    category: "numbers",
    description: "Parse English words into a number (e.g. 'forty-two' → 42).",
    inputs: [{ id: "words", label: "Words", type: "text", placeholder: "e.g. forty-two" }],
    run({ words }) {
      if (!words || !words.trim()) throw new Error("Please enter number words.");
      return { result: wordsToNumber(words.trim()) };
    },
  },

  // ── 3. Roman Numeral Converter ───────────────────────────────────────────
  {
    id: "num-to-roman",
    name: "Roman Numeral Converter",
    category: "numbers",
    description: "Convert a decimal integer (1–3999) to Roman numerals.",
    inputs: [{ id: "number", label: "Number (1–3999)", type: "number", placeholder: "e.g. 2024" }],
    run({ number }) {
      const n = parseInt(number, 10);
      if (isNaN(n) || n < 1 || n > 3999)
        throw new Error("Number must be between 1 and 3999.");
      let result = "";
      let remaining = n;
      for (const [value, numeral] of ROMAN_MAP) {
        while (remaining >= value) {
          result += numeral;
          remaining -= value;
        }
      }
      return { result };
    },
  },

  // ── 4. Roman to Number ───────────────────────────────────────────────────
  {
    id: "roman-to-num",
    name: "Roman to Number",
    category: "numbers",
    description: "Convert Roman numerals to a decimal integer.",
    inputs: [{ id: "roman", label: "Roman Numerals", type: "text", placeholder: "e.g. MMXXIV" }],
    run({ roman }) {
      if (!roman || !roman.trim()) throw new Error("Please enter Roman numerals.");
      const val = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
      const str = roman.trim().toUpperCase();
      let result = 0;
      for (let i = 0; i < str.length; i++) {
        const curr = val[str[i]];
        const next = val[str[i + 1]] || 0;
        if (curr === undefined) throw new Error(`Invalid Roman character: '${str[i]}'`);
        result += curr < next ? -curr : curr;
      }
      return { result };
    },
  },

  // ── 5. Binary Converter ──────────────────────────────────────────────────
  {
    id: "dec-to-binary",
    name: "Binary Converter",
    category: "numbers",
    description: "Convert a decimal integer to binary.",
    inputs: [{ id: "number", label: "Decimal Number", type: "number", placeholder: "e.g. 255" }],
    run({ number }) {
      const n = parseInt(number, 10);
      if (isNaN(n)) throw new Error("Please enter a valid integer.");
      return { result: (n >>> 0).toString(2) };
    },
  },

  // ── 6. Binary to Decimal ─────────────────────────────────────────────────
  {
    id: "binary-to-dec",
    name: "Binary to Decimal",
    category: "numbers",
    description: "Convert a binary string to decimal.",
    inputs: [{ id: "binary", label: "Binary String", type: "text", placeholder: "e.g. 11111111" }],
    run({ binary }) {
      if (!/^[01]+$/.test(binary?.trim()))
        throw new Error("Invalid binary string (only 0 and 1 allowed).");
      return { result: parseInt(binary.trim(), 2) };
    },
  },

  // ── 7. Octal Converter ───────────────────────────────────────────────────
  {
    id: "dec-to-octal",
    name: "Octal Converter",
    category: "numbers",
    description: "Convert a decimal integer to octal.",
    inputs: [{ id: "number", label: "Decimal Number", type: "number", placeholder: "e.g. 255" }],
    run({ number }) {
      const n = parseInt(number, 10);
      if (isNaN(n)) throw new Error("Please enter a valid integer.");
      return { result: (n >>> 0).toString(8) };
    },
  },

  // ── 8. Octal to Decimal ──────────────────────────────────────────────────
  {
    id: "octal-to-dec",
    name: "Octal to Decimal",
    category: "numbers",
    description: "Convert an octal string to decimal.",
    inputs: [{ id: "octal", label: "Octal String", type: "text", placeholder: "e.g. 377" }],
    run({ octal }) {
      if (!/^[0-7]+$/.test(octal?.trim()))
        throw new Error("Invalid octal string (only digits 0–7 allowed).");
      return { result: parseInt(octal.trim(), 8) };
    },
  },

  // ── 9. Hex Converter ─────────────────────────────────────────────────────
  {
    id: "dec-to-hex",
    name: "Hex Converter",
    category: "numbers",
    description: "Convert a decimal integer to hexadecimal.",
    inputs: [{ id: "number", label: "Decimal Number", type: "number", placeholder: "e.g. 255" }],
    run({ number }) {
      const n = parseInt(number, 10);
      if (isNaN(n)) throw new Error("Please enter a valid integer.");
      return { result: (n >>> 0).toString(16).toUpperCase() };
    },
  },

  // ── 10. Hex to Decimal ───────────────────────────────────────────────────
  {
    id: "hex-to-dec",
    name: "Hex to Decimal",
    category: "numbers",
    description: "Convert a hexadecimal string to decimal.",
    inputs: [{ id: "hex", label: "Hex String", type: "text", placeholder: "e.g. FF" }],
    run({ hex }) {
      if (!/^[0-9a-fA-F]+$/.test(hex?.trim()))
        throw new Error("Invalid hex string.");
      return { result: parseInt(hex.trim(), 16) };
    },
  },

  // ── 11. Base Converter ───────────────────────────────────────────────────
  {
    id: "base-converter",
    name: "Base Converter",
    category: "numbers",
    description: "Convert a number from one base to another (bases 2–36).",
    inputs: [
      { id: "number", label: "Number (as string)", type: "text", placeholder: "e.g. FF" },
      { id: "fromBase", label: "From Base", type: "number", placeholder: "e.g. 16" },
      { id: "toBase", label: "To Base", type: "number", placeholder: "e.g. 2" },
    ],
    run({ number, fromBase, toBase }) {
      const from = parseInt(fromBase, 10);
      const to = parseInt(toBase, 10);
      if (isNaN(from) || from < 2 || from > 36) throw new Error("From base must be 2–36.");
      if (isNaN(to) || to < 2 || to > 36) throw new Error("To base must be 2–36.");
      const decimal = parseInt(String(number).trim(), from);
      if (isNaN(decimal)) throw new Error(`"${number}" is not valid in base ${from}.`);
      return { result: decimal.toString(to).toUpperCase() };
    },
  },

  // ── 12. Factorial Calculator ─────────────────────────────────────────────
  {
    id: "factorial",
    name: "Factorial Calculator",
    category: "numbers",
    description: "Compute n! for non-negative integer n.",
    inputs: [{ id: "n", label: "n (0–170)", type: "number", placeholder: "e.g. 10" }],
    run({ n }) {
      const num = parseInt(n, 10);
      if (isNaN(num) || num < 0) throw new Error("n must be a non-negative integer.");
      if (num > 170) throw new Error("n must be ≤ 170 (JavaScript number limit).");
      let result = 1;
      for (let i = 2; i <= num; i++) result *= i;
      return { result };
    },
  },

  // ── 13. Fibonacci Generator ──────────────────────────────────────────────
  {
    id: "fibonacci",
    name: "Fibonacci Generator",
    category: "numbers",
    description: "Generate the first N Fibonacci numbers.",
    inputs: [{ id: "count", label: "Count (N)", type: "number", placeholder: "e.g. 10" }],
    run({ count }) {
      const n = parseInt(count, 10);
      if (isNaN(n) || n < 1) throw new Error("Count must be a positive integer.");
      if (n > 1000) throw new Error("Count must be ≤ 1000.");
      const seq = [0, 1];
      for (let i = 2; i < n; i++) seq.push(seq[i - 1] + seq[i - 2]);
      return { result: seq.slice(0, n).join(", ") };
    },
  },

  // ── 14. Prime Checker ────────────────────────────────────────────────────
  {
    id: "prime-check",
    name: "Prime Checker",
    category: "numbers",
    description: "Check if a number is prime.",
    inputs: [{ id: "number", label: "Number", type: "number", placeholder: "e.g. 97" }],
    run({ number }) {
      const n = parseInt(number, 10);
      if (isNaN(n) || n < 2) return { result: `${n} is NOT prime.` };
      if (n === 2) return { result: `${n} IS prime.` };
      if (n % 2 === 0) return { result: `${n} is NOT prime.` };
      for (let i = 3; i <= Math.sqrt(n); i += 2) {
        if (n % i === 0) return { result: `${n} is NOT prime. (Divisible by ${i})` };
      }
      return { result: `${n} IS prime.` };
    },
  },

  // ── 15. Prime Factorization ──────────────────────────────────────────────
  {
    id: "prime-factors",
    name: "Prime Factorization",
    category: "numbers",
    description: "Find the prime factors of a positive integer.",
    inputs: [{ id: "number", label: "Number", type: "number", placeholder: "e.g. 360" }],
    run({ number }) {
      let n = parseInt(number, 10);
      if (isNaN(n) || n < 2) throw new Error("Number must be an integer ≥ 2.");
      const factors = [];
      for (let d = 2; d * d <= n; d++) {
        while (n % d === 0) {
          factors.push(d);
          n = Math.floor(n / d);
        }
      }
      if (n > 1) factors.push(n);
      return { result: factors.join(" × ") };
    },
  },

  // ── 16. GCD Calculator ───────────────────────────────────────────────────
  {
    id: "gcd-calc",
    name: "GCD Calculator",
    category: "numbers",
    description: "Find the greatest common divisor (GCD) of two integers.",
    inputs: [
      { id: "a", label: "Number A", type: "number", placeholder: "e.g. 48" },
      { id: "b", label: "Number B", type: "number", placeholder: "e.g. 18" },
    ],
    run({ a, b }) {
      const x = parseInt(a, 10), y = parseInt(b, 10);
      if (isNaN(x) || isNaN(y)) throw new Error("Please enter two valid integers.");
      return { result: gcd(x, y) };
    },
  },

  // ── 17. LCM Calculator ───────────────────────────────────────────────────
  {
    id: "lcm-calc",
    name: "LCM Calculator",
    category: "numbers",
    description: "Find the least common multiple (LCM) of two integers.",
    inputs: [
      { id: "a", label: "Number A", type: "number", placeholder: "e.g. 4" },
      { id: "b", label: "Number B", type: "number", placeholder: "e.g. 6" },
    ],
    run({ a, b }) {
      const x = parseInt(a, 10), y = parseInt(b, 10);
      if (isNaN(x) || isNaN(y)) throw new Error("Please enter two valid integers.");
      if (x === 0 || y === 0) return { result: 0 };
      return { result: Math.abs(x * y) / gcd(x, y) };
    },
  },

  // ── 18. Percentage Calculator ────────────────────────────────────────────
  {
    id: "percentage-calc",
    name: "Percentage Calculator",
    category: "numbers",
    description: "Calculate X% of Y.",
    inputs: [
      { id: "percent", label: "Percentage (X)", type: "number", placeholder: "e.g. 15" },
      { id: "value", label: "Of Value (Y)", type: "number", placeholder: "e.g. 200" },
    ],
    run({ percent, value }) {
      const p = parseFloat(percent), v = parseFloat(value);
      if (isNaN(p) || isNaN(v)) throw new Error("Please enter valid numbers.");
      return { result: `${p}% of ${v} = ${(p / 100) * v}` };
    },
  },

  // ── 19. Percentage Change ────────────────────────────────────────────────
  {
    id: "percentage-change",
    name: "Percentage Change",
    category: "numbers",
    description: "Calculate the percentage change from A to B.",
    inputs: [
      { id: "from", label: "From (A)", type: "number", placeholder: "e.g. 80" },
      { id: "to", label: "To (B)", type: "number", placeholder: "e.g. 100" },
    ],
    run({ from, to }) {
      const a = parseFloat(from), b = parseFloat(to);
      if (isNaN(a) || isNaN(b)) throw new Error("Please enter valid numbers.");
      if (a === 0) throw new Error("'From' value cannot be zero.");
      const change = ((b - a) / Math.abs(a)) * 100;
      return { result: `${change >= 0 ? "+" : ""}${change.toFixed(4)}%` };
    },
  },

  // ── 20. Percentage Difference ────────────────────────────────────────────
  {
    id: "percentage-diff",
    name: "Percentage Difference",
    category: "numbers",
    description: "Calculate the percentage difference between two values.",
    inputs: [
      { id: "a", label: "Value A", type: "number", placeholder: "e.g. 50" },
      { id: "b", label: "Value B", type: "number", placeholder: "e.g. 70" },
    ],
    run({ a, b }) {
      const x = parseFloat(a), y = parseFloat(b);
      if (isNaN(x) || isNaN(y)) throw new Error("Please enter valid numbers.");
      const avg = (Math.abs(x) + Math.abs(y)) / 2;
      if (avg === 0) throw new Error("Average of values cannot be zero.");
      const diff = (Math.abs(x - y) / avg) * 100;
      return { result: `${diff.toFixed(4)}%` };
    },
  },

  // ── 21. Ratio Simplifier ─────────────────────────────────────────────────
  {
    id: "ratio-simplify",
    name: "Ratio Simplifier",
    category: "numbers",
    description: "Simplify a ratio to its lowest terms (e.g. 6:4 → 3:2).",
    inputs: [
      { id: "a", label: "A", type: "number", placeholder: "e.g. 6" },
      { id: "b", label: "B", type: "number", placeholder: "e.g. 4" },
    ],
    run({ a, b }) {
      const x = parseInt(a, 10), y = parseInt(b, 10);
      if (isNaN(x) || isNaN(y) || y === 0) throw new Error("Please enter valid non-zero integers.");
      const g = gcd(Math.abs(x), Math.abs(y));
      return { result: `${x / g}:${y / g}` };
    },
  },

  // ── 22. Random Number Generator ──────────────────────────────────────────
  {
    id: "random-num",
    name: "Random Number Generator",
    category: "numbers",
    description: "Generate a random number (integer or float) within a specified range.",
    inputs: [
      { id: "min", label: "Min", type: "number", placeholder: "e.g. 1" },
      { id: "max", label: "Max", type: "number", placeholder: "e.g. 100" },
      { id: "integer", label: "Integer only? (yes/no)", type: "text", placeholder: "yes" },
    ],
    run({ min, max, integer }) {
      const lo = parseFloat(min), hi = parseFloat(max);
      if (isNaN(lo) || isNaN(hi)) throw new Error("Please enter valid min and max.");
      if (lo > hi) throw new Error("Min must be ≤ Max.");
      const isInt = !integer || integer.trim().toLowerCase() !== "no";
      if (isInt) {
        return { result: Math.floor(Math.random() * (Math.floor(hi) - Math.ceil(lo) + 1)) + Math.ceil(lo) };
      }
      return { result: parseFloat((Math.random() * (hi - lo) + lo).toFixed(6)) };
    },
  },

  // ── 23. Random Integer List Generator ───────────────────────────────────
  {
    id: "random-int-list",
    name: "Random Integer List Generator",
    category: "numbers",
    description: "Generate N random integers within a range.",
    inputs: [
      { id: "count", label: "Count (N)", type: "number", placeholder: "e.g. 10" },
      { id: "min", label: "Min", type: "number", placeholder: "e.g. 1" },
      { id: "max", label: "Max", type: "number", placeholder: "e.g. 100" },
    ],
    run({ count, min, max }) {
      const n = parseInt(count, 10);
      const lo = parseInt(min, 10), hi = parseInt(max, 10);
      if (isNaN(n) || n < 1 || n > 10000) throw new Error("Count must be 1–10,000.");
      if (isNaN(lo) || isNaN(hi) || lo > hi) throw new Error("Invalid range.");
      const list = Array.from({ length: n }, () =>
        Math.floor(Math.random() * (hi - lo + 1)) + lo
      );
      return { result: list.join(", ") };
    },
  },

  // ── 24. Number Sorter ────────────────────────────────────────────────────
  {
    id: "num-sorter",
    name: "Number Sorter",
    category: "numbers",
    description: "Sort a comma-separated list of numbers in ascending or descending order.",
    inputs: [
      { id: "numbers", label: "Numbers (comma-separated)", type: "text", placeholder: "e.g. 5, 3, 8, 1" },
      { id: "order", label: "Order (asc/desc)", type: "text", placeholder: "asc" },
    ],
    run({ numbers, order }) {
      const list = parseNumberList(numbers);
      const desc = order?.trim().toLowerCase() === "desc";
      list.sort((a, b) => desc ? b - a : a - b);
      return { result: list.join(", ") };
    },
  },

  // ── 25. Number Reverser ──────────────────────────────────────────────────
  {
    id: "num-reverser",
    name: "Number Reverser",
    category: "numbers",
    description: "Reverse the digits of a number.",
    inputs: [{ id: "number", label: "Number", type: "text", placeholder: "e.g. 12345" }],
    run({ number }) {
      const str = String(number).trim();
      const isNeg = str.startsWith("-");
      const digits = isNeg ? str.slice(1) : str;
      if (!/^\d+$/.test(digits)) throw new Error("Please enter a valid integer.");
      const reversed = digits.split("").reverse().join("").replace(/^0+/, "") || "0";
      return { result: parseInt((isNeg ? "-" : "") + reversed, 10) };
    },
  },

  // ── 26. Digit Sum ────────────────────────────────────────────────────────
  {
    id: "digit-sum",
    name: "Digit Sum",
    category: "numbers",
    description: "Sum all digits of a number.",
    inputs: [{ id: "number", label: "Number", type: "text", placeholder: "e.g. 12345" }],
    run({ number }) {
      const str = String(number).trim().replace(/^-/, "");
      if (!/^\d+$/.test(str)) throw new Error("Please enter a valid integer.");
      const sum = str.split("").reduce((acc, d) => acc + parseInt(d, 10), 0);
      return { result: sum };
    },
  },

  // ── 27. Digital Root ─────────────────────────────────────────────────────
  {
    id: "digital-root",
    name: "Digital Root",
    category: "numbers",
    description: "Repeatedly sum digits until a single digit remains.",
    inputs: [{ id: "number", label: "Number", type: "text", placeholder: "e.g. 9875" }],
    run({ number }) {
      let str = String(number).trim().replace(/^-/, "");
      if (!/^\d+$/.test(str)) throw new Error("Please enter a valid integer.");
      let steps = [];
      while (str.length > 1) {
        const sum = str.split("").reduce((a, d) => a + parseInt(d, 10), 0);
        steps.push(`${str} → ${sum}`);
        str = String(sum);
      }
      return { result: parseInt(str, 10), steps: steps.join(", ") };
    },
  },

  // ── 28. Number Palindrome Check ──────────────────────────────────────────
  {
    id: "num-palindrome",
    name: "Number Palindrome Check",
    category: "numbers",
    description: "Check if a number reads the same forwards and backwards.",
    inputs: [{ id: "number", label: "Number", type: "text", placeholder: "e.g. 121" }],
    run({ number }) {
      const str = String(number).trim().replace(/^-/, "");
      if (!/^\d+$/.test(str)) throw new Error("Please enter a valid integer.");
      const isPalin = str === str.split("").reverse().join("");
      return { result: isPalin ? `${number} IS a palindrome.` : `${number} is NOT a palindrome.` };
    },
  },

  // ── 29. Armstrong Number Check ───────────────────────────────────────────
  {
    id: "armstrong-check",
    name: "Armstrong Number Check",
    category: "numbers",
    description: "Check if a number equals the sum of its own digits each raised to the power of the number of digits (narcissistic number).",
    inputs: [{ id: "number", label: "Number", type: "text", placeholder: "e.g. 153" }],
    run({ number }) {
      const str = String(number).trim();
      if (!/^\d+$/.test(str)) throw new Error("Please enter a non-negative integer.");
      const n = str.length;
      const sum = str.split("").reduce((acc, d) => acc + Math.pow(parseInt(d, 10), n), 0);
      const isArmstrong = sum === parseInt(str, 10);
      return {
        result: isArmstrong
          ? `${number} IS an Armstrong (narcissistic) number.`
          : `${number} is NOT an Armstrong number. (sum = ${sum})`,
      };
    },
  },

  // ── 30. Perfect Number Check ─────────────────────────────────────────────
  {
    id: "perfect-check",
    name: "Perfect Number Check",
    category: "numbers",
    description: "Check if a number equals the sum of its proper divisors.",
    inputs: [{ id: "number", label: "Number", type: "number", placeholder: "e.g. 28" }],
    run({ number }) {
      const n = parseInt(number, 10);
      if (isNaN(n) || n < 1) throw new Error("Please enter a positive integer.");
      let sum = 1;
      for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
          sum += i;
          if (i !== n / i) sum += n / i;
        }
      }
      if (n === 1) sum = 0;
      return {
        result:
          sum === n
            ? `${n} IS a perfect number. (divisors sum = ${sum})`
            : `${n} is NOT a perfect number. (divisors sum = ${sum})`,
      };
    },
  },

  // ── 31. Abundant/Deficient Number ────────────────────────────────────────
  {
    id: "abundant-deficient",
    name: "Abundant/Deficient Number",
    category: "numbers",
    description: "Classify a number as abundant, deficient, or perfect based on its proper divisors.",
    inputs: [{ id: "number", label: "Number", type: "number", placeholder: "e.g. 12" }],
    run({ number }) {
      const n = parseInt(number, 10);
      if (isNaN(n) || n < 1) throw new Error("Please enter a positive integer.");
      let sum = 1;
      for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
          sum += i;
          if (i !== n / i) sum += n / i;
        }
      }
      if (n === 1) sum = 0;
      let classification;
      if (sum > n) classification = "Abundant";
      else if (sum < n) classification = "Deficient";
      else classification = "Perfect";
      return { result: `${n} is ${classification}. (proper divisors sum = ${sum})` };
    },
  },

  // ── 32. Triangular Number Check ──────────────────────────────────────────
  {
    id: "triangular-check",
    name: "Triangular Number Check",
    category: "numbers",
    description: "Check if N is a triangular number (1, 3, 6, 10, 15, …).",
    inputs: [{ id: "number", label: "Number", type: "number", placeholder: "e.g. 10" }],
    run({ number }) {
      const n = parseInt(number, 10);
      if (isNaN(n) || n < 0) throw new Error("Please enter a non-negative integer.");
      // N is triangular iff 8N+1 is a perfect square
      const discriminant = 8 * n + 1;
      const sqrt = Math.round(Math.sqrt(discriminant));
      const isTriangular = sqrt * sqrt === discriminant;
      const k = isTriangular ? (-1 + sqrt) / 2 : null;
      return {
        result: isTriangular
          ? `${n} IS a triangular number. (T_${k} = ${n})`
          : `${n} is NOT a triangular number.`,
      };
    },
  },

  // ── 33. Square Root Calculator ───────────────────────────────────────────
  {
    id: "sqrt-calc",
    name: "Square Root Calculator",
    category: "numbers",
    description: "Compute the square root of a non-negative number.",
    inputs: [{ id: "number", label: "Number", type: "number", placeholder: "e.g. 144" }],
    run({ number }) {
      const n = parseFloat(number);
      if (isNaN(n) || n < 0) throw new Error("Please enter a non-negative number.");
      return { result: Math.sqrt(n) };
    },
  },

  // ── 34. Cube Root Calculator ─────────────────────────────────────────────
  {
    id: "cbrt-calc",
    name: "Cube Root Calculator",
    category: "numbers",
    description: "Compute the cube root of a number.",
    inputs: [{ id: "number", label: "Number", type: "number", placeholder: "e.g. 27" }],
    run({ number }) {
      const n = parseFloat(number);
      if (isNaN(n)) throw new Error("Please enter a valid number.");
      return { result: Math.cbrt(n) };
    },
  },

  // ── 35. Power Calculator ─────────────────────────────────────────────────
  {
    id: "power-calc",
    name: "Power Calculator",
    category: "numbers",
    description: "Compute base raised to an exponent (base^exponent).",
    inputs: [
      { id: "base", label: "Base", type: "number", placeholder: "e.g. 2" },
      { id: "exponent", label: "Exponent", type: "number", placeholder: "e.g. 10" },
    ],
    run({ base, exponent }) {
      const b = parseFloat(base), e = parseFloat(exponent);
      if (isNaN(b) || isNaN(e)) throw new Error("Please enter valid numbers.");
      return { result: Math.pow(b, e) };
    },
  },

  // ── 36. Logarithm Calculator ─────────────────────────────────────────────
  {
    id: "log-calc",
    name: "Logarithm Calculator",
    category: "numbers",
    description: "Compute log base b of x. Use base 'e' for natural log, '10' for common log.",
    inputs: [
      { id: "x", label: "x (must be > 0)", type: "number", placeholder: "e.g. 100" },
      { id: "base", label: "Base (number or 'e')", type: "text", placeholder: "e.g. 10" },
    ],
    run({ x, base }) {
      const val = parseFloat(x);
      if (isNaN(val) || val <= 0) throw new Error("x must be a positive number.");
      const baseStr = String(base).trim().toLowerCase();
      let result;
      if (baseStr === "e") {
        result = Math.log(val);
      } else {
        const b = parseFloat(baseStr);
        if (isNaN(b) || b <= 0 || b === 1) throw new Error("Base must be a positive number ≠ 1.");
        result = Math.log(val) / Math.log(b);
      }
      return { result };
    },
  },

  // ── 37. Modulo Calculator ────────────────────────────────────────────────
  {
    id: "modulo-calc",
    name: "Modulo Calculator",
    category: "numbers",
    description: "Compute a mod b (remainder of a divided by b).",
    inputs: [
      { id: "a", label: "Dividend (a)", type: "number", placeholder: "e.g. 17" },
      { id: "b", label: "Divisor (b)", type: "number", placeholder: "e.g. 5" },
    ],
    run({ a, b }) {
      const x = parseFloat(a), y = parseFloat(b);
      if (isNaN(x) || isNaN(y)) throw new Error("Please enter valid numbers.");
      if (y === 0) throw new Error("Divisor cannot be zero.");
      return { result: x % y };
    },
  },

  // ── 38. Absolute Value ───────────────────────────────────────────────────
  {
    id: "abs-value",
    name: "Absolute Value",
    category: "numbers",
    description: "Compute the absolute value |x| of a number.",
    inputs: [{ id: "number", label: "Number", type: "number", placeholder: "e.g. -42" }],
    run({ number }) {
      const n = parseFloat(number);
      if (isNaN(n)) throw new Error("Please enter a valid number.");
      return { result: Math.abs(n) };
    },
  },

  // ── 39. Floor / Ceiling / Round ──────────────────────────────────────────
  {
    id: "floor-ceil-round",
    name: "Floor / Ceiling / Round",
    category: "numbers",
    description: "Compute the floor, ceiling, and rounded value of a decimal number.",
    inputs: [{ id: "number", label: "Number", type: "number", placeholder: "e.g. 3.7" }],
    run({ number }) {
      const n = parseFloat(number);
      if (isNaN(n)) throw new Error("Please enter a valid number.");
      return {
        floor: Math.floor(n),
        ceiling: Math.ceil(n),
        rounded: Math.round(n),
      };
    },
  },

  // ── 40. Number Range Generator ───────────────────────────────────────────
  {
    id: "range-gen",
    name: "Number Range Generator",
    category: "numbers",
    description: "Generate a sequence of numbers from start to end with a given step.",
    inputs: [
      { id: "start", label: "Start", type: "number", placeholder: "e.g. 1" },
      { id: "end", label: "End", type: "number", placeholder: "e.g. 10" },
      { id: "step", label: "Step", type: "number", placeholder: "e.g. 1" },
    ],
    run({ start, end, step }) {
      const s = parseFloat(start), e = parseFloat(end), st = parseFloat(step);
      if (isNaN(s) || isNaN(e) || isNaN(st)) throw new Error("Please enter valid numbers.");
      if (st === 0) throw new Error("Step cannot be zero.");
      if ((e - s) / st < 0) throw new Error("Step direction mismatch (would generate infinite loop).");
      const seq = [];
      for (let v = s; st > 0 ? v <= e : v >= e; v = parseFloat((v + st).toFixed(10))) {
        seq.push(v);
        if (seq.length > 100000) throw new Error("Range too large (> 100,000 items).");
      }
      return { result: seq.join(", "), count: seq.length };
    },
  },

  // ── 41. Sum of Range ─────────────────────────────────────────────────────
  {
    id: "sum-range",
    name: "Sum of Range",
    category: "numbers",
    description: "Compute the sum of all integers from A to B (inclusive).",
    inputs: [
      { id: "a", label: "From (A)", type: "number", placeholder: "e.g. 1" },
      { id: "b", label: "To (B)", type: "number", placeholder: "e.g. 100" },
    ],
    run({ a, b }) {
      const lo = parseInt(a, 10), hi = parseInt(b, 10);
      if (isNaN(lo) || isNaN(hi)) throw new Error("Please enter valid integers.");
      const [mn, mx] = lo <= hi ? [lo, hi] : [hi, lo];
      // Gauss formula: n*(first+last)/2
      const count = mx - mn + 1;
      const sum = (count * (mn + mx)) / 2;
      return { result: sum, count };
    },
  },

  // ── 42. Average Calculator ───────────────────────────────────────────────
  {
    id: "average-calc",
    name: "Average Calculator",
    category: "numbers",
    description: "Calculate the arithmetic mean (average) of a list of numbers.",
    inputs: [{ id: "numbers", label: "Numbers (comma-separated)", type: "text", placeholder: "e.g. 10, 20, 30" }],
    run({ numbers }) {
      const list = parseNumberList(numbers);
      if (list.length === 0) throw new Error("Please enter at least one number.");
      const sum = list.reduce((a, b) => a + b, 0);
      return { result: sum / list.length, sum, count: list.length };
    },
  },

  // ── 43. Median Calculator ────────────────────────────────────────────────
  {
    id: "median-calc",
    name: "Median Calculator",
    category: "numbers",
    description: "Calculate the median of a list of numbers.",
    inputs: [{ id: "numbers", label: "Numbers (comma-separated)", type: "text", placeholder: "e.g. 3, 1, 4, 1, 5" }],
    run({ numbers }) {
      const list = parseNumberList(numbers).sort((a, b) => a - b);
      if (list.length === 0) throw new Error("Please enter at least one number.");
      const mid = Math.floor(list.length / 2);
      const median =
        list.length % 2 === 0 ? (list[mid - 1] + list[mid]) / 2 : list[mid];
      return { result: median };
    },
  },

  // ── 44. Mode Calculator ──────────────────────────────────────────────────
  {
    id: "mode-calc",
    name: "Mode Calculator",
    category: "numbers",
    description: "Find the mode(s) of a list of numbers (most frequently occurring values).",
    inputs: [{ id: "numbers", label: "Numbers (comma-separated)", type: "text", placeholder: "e.g. 1, 2, 2, 3, 3, 3" }],
    run({ numbers }) {
      const list = parseNumberList(numbers);
      if (list.length === 0) throw new Error("Please enter at least one number.");
      const freq = {};
      for (const n of list) freq[n] = (freq[n] || 0) + 1;
      const maxFreq = Math.max(...Object.values(freq));
      const modes = Object.keys(freq)
        .filter((k) => freq[k] === maxFreq)
        .map(Number);
      return {
        result: modes.join(", "),
        frequency: maxFreq,
        isMultimodal: modes.length > 1,
      };
    },
  },

  // ── 45. Standard Deviation ───────────────────────────────────────────────
  {
    id: "std-dev",
    name: "Standard Deviation",
    category: "numbers",
    description: "Calculate the population standard deviation of a list of numbers.",
    inputs: [{ id: "numbers", label: "Numbers (comma-separated)", type: "text", placeholder: "e.g. 2, 4, 4, 4, 5, 5, 7, 9" }],
    run({ numbers }) {
      const list = parseNumberList(numbers);
      if (list.length < 2) throw new Error("Please enter at least two numbers.");
      const mean = list.reduce((a, b) => a + b, 0) / list.length;
      const variance = list.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / list.length;
      return { result: Math.sqrt(variance), mean, variance };
    },
  },

  // ── 46. Variance Calculator ──────────────────────────────────────────────
  {
    id: "variance-calc",
    name: "Variance Calculator",
    category: "numbers",
    description: "Calculate the population variance of a list of numbers.",
    inputs: [{ id: "numbers", label: "Numbers (comma-separated)", type: "text", placeholder: "e.g. 2, 4, 4, 4, 5, 5, 7, 9" }],
    run({ numbers }) {
      const list = parseNumberList(numbers);
      if (list.length < 2) throw new Error("Please enter at least two numbers.");
      const mean = list.reduce((a, b) => a + b, 0) / list.length;
      const variance = list.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / list.length;
      return { result: variance, mean };
    },
  },

  // ── 47. Min/Max Finder ───────────────────────────────────────────────────
  {
    id: "min-max",
    name: "Min/Max Finder",
    category: "numbers",
    description: "Find the minimum and maximum values in a list of numbers.",
    inputs: [{ id: "numbers", label: "Numbers (comma-separated)", type: "text", placeholder: "e.g. 5, 3, 8, 1, 9" }],
    run({ numbers }) {
      const list = parseNumberList(numbers);
      if (list.length === 0) throw new Error("Please enter at least one number.");
      return {
        min: Math.min(...list),
        max: Math.max(...list),
        range: Math.max(...list) - Math.min(...list),
      };
    },
  },

  // ── 48. Product of List ──────────────────────────────────────────────────
  {
    id: "product-list",
    name: "Product of List",
    category: "numbers",
    description: "Multiply all numbers in a list together.",
    inputs: [{ id: "numbers", label: "Numbers (comma-separated)", type: "text", placeholder: "e.g. 2, 3, 4, 5" }],
    run({ numbers }) {
      const list = parseNumberList(numbers);
      if (list.length === 0) throw new Error("Please enter at least one number.");
      const product = list.reduce((acc, v) => acc * v, 1);
      return { result: product };
    },
  },

  // ── 49. Collatz Sequence ─────────────────────────────────────────────────
  {
    id: "collatz",
    name: "Collatz Sequence",
    category: "numbers",
    description: "Generate the Collatz (3n+1) sequence for a positive integer N.",
    inputs: [{ id: "n", label: "Starting Number (N)", type: "number", placeholder: "e.g. 27" }],
    run({ n }) {
      let num = parseInt(n, 10);
      if (isNaN(num) || num < 1) throw new Error("N must be a positive integer.");
      const seq = [num];
      while (num !== 1) {
        num = num % 2 === 0 ? num / 2 : 3 * num + 1;
        seq.push(num);
        if (seq.length > 100000) throw new Error("Sequence exceeded 100,000 steps.");
      }
      return { result: seq.join(", "), steps: seq.length - 1, maxValue: Math.max(...seq) };
    },
  },

  // ── 50. Number to Scientific Notation ────────────────────────────────────
  {
    id: "to-sci-notation",
    name: "Number to Scientific Notation",
    category: "numbers",
    description: "Convert a number to scientific notation (e.g. 1234 → 1.234 × 10³).",
    inputs: [
      { id: "number", label: "Number", type: "number", placeholder: "e.g. 1234" },
      { id: "decimals", label: "Decimal Places", type: "number", placeholder: "e.g. 3" },
    ],
    run({ number, decimals }) {
      const n = parseFloat(number);
      if (isNaN(n)) throw new Error("Please enter a valid number.");
      const dp = decimals !== undefined && decimals !== "" ? parseInt(decimals, 10) : 4;
      if (isNaN(dp) || dp < 0) throw new Error("Decimal places must be a non-negative integer.");
      return { result: n.toExponential(dp) };
    },
  },

  // ── 51. Scientific Notation to Number ────────────────────────────────────
  {
    id: "sci-notation-to-num",
    name: "Scientific Notation to Number",
    category: "numbers",
    description: "Parse a scientific notation string and convert it to a full number.",
    inputs: [{ id: "sci", label: "Scientific Notation", type: "text", placeholder: "e.g. 1.234e3" }],
    run({ sci }) {
      const str = String(sci).trim();
      const n = parseFloat(str);
      if (isNaN(n)) throw new Error("Invalid scientific notation string.");
      // Format as a full number string without exponential
      let result;
      if (Math.abs(n) < 1e21 && Math.abs(n) >= 1e-6 || n === 0) {
        result = n.toLocaleString("fullwide", { maximumFractionDigits: 20 }).replace(/,/g, "");
        // Use toPrecision to avoid floating-point artifacts
        result = parseFloat(n.toPrecision(15)).toString();
      } else {
        result = n.toString();
      }
      return { result };
    },
  },

  // ── 52. Currency Formatter ───────────────────────────────────────────────
  {
    id: "currency-format",
    name: "Currency Formatter",
    category: "numbers",
    description: "Format a number as a currency string (USD, EUR, GBP, JPY, INR, etc.).",
    inputs: [
      { id: "amount", label: "Amount", type: "number", placeholder: "e.g. 1234567.89" },
      { id: "currency", label: "Currency Code (USD, EUR, GBP, JPY, INR...)", type: "text", placeholder: "USD" },
      { id: "locale", label: "Locale (optional, e.g. en-US, en-IN)", type: "text", placeholder: "en-US" },
    ],
    run({ amount, currency, locale }) {
      const n = parseFloat(amount);
      if (isNaN(n)) throw new Error("Please enter a valid amount.");
      const curr = (currency || "USD").trim().toUpperCase();
      const loc = (locale || "en-US").trim();
      try {
        const formatted = new Intl.NumberFormat(loc, {
          style: "currency",
          currency: curr,
        }).format(n);
        return { result: formatted };
      } catch {
        throw new Error(`Invalid currency code "${curr}" or locale "${loc}".`);
      }
    },
  },

  // ── 53. Integer to Ordinal ───────────────────────────────────────────────
  {
    id: "int-to-ordinal",
    name: "Integer to Ordinal",
    category: "numbers",
    description: "Convert an integer to its ordinal form (1 → 1st, 2 → 2nd, 3 → 3rd, etc.).",
    inputs: [{ id: "number", label: "Number", type: "number", placeholder: "e.g. 42" }],
    run({ number }) {
      const n = parseInt(number, 10);
      if (isNaN(n)) throw new Error("Please enter a valid integer.");
      const abs = Math.abs(n);
      const lastTwo = abs % 100;
      const lastOne = abs % 10;
      let suffix;
      if (lastTwo >= 11 && lastTwo <= 13) {
        suffix = "th";
      } else if (lastOne === 1) {
        suffix = "st";
      } else if (lastOne === 2) {
        suffix = "nd";
      } else if (lastOne === 3) {
        suffix = "rd";
      } else {
        suffix = "th";
      }
      return { result: `${n}${suffix}` };
    },
  },

  // ── 54. Clamp Number ─────────────────────────────────────────────────────
  {
    id: "clamp-num",
    name: "Clamp Number",
    category: "numbers",
    description: "Clamp a value between a minimum and maximum bound.",
    inputs: [
      { id: "value", label: "Value", type: "number", placeholder: "e.g. 150" },
      { id: "min", label: "Min", type: "number", placeholder: "e.g. 0" },
      { id: "max", label: "Max", type: "number", placeholder: "e.g. 100" },
    ],
    run({ value, min, max }) {
      const v = parseFloat(value), lo = parseFloat(min), hi = parseFloat(max);
      if (isNaN(v) || isNaN(lo) || isNaN(hi)) throw new Error("Please enter valid numbers.");
      if (lo > hi) throw new Error("Min must be ≤ Max.");
      const clamped = Math.min(Math.max(v, lo), hi);
      return {
        result: clamped,
        clamped: clamped !== v,
        message:
          clamped !== v
            ? `${v} was clamped to ${clamped}.`
            : `${v} is already within [${lo}, ${hi}].`,
      };
    },
  },

  // ── 55. Even/Odd Checker ─────────────────────────────────────────────────
  {
    id: "even-odd",
    name: "Even/Odd Checker",
    category: "numbers",
    description: "Check whether one or more integers are even or odd.",
    inputs: [
      {
        id: "numbers",
        label: "Number(s) (comma-separated)",
        type: "text",
        placeholder: "e.g. 1, 2, 3, 4, 5",
      },
    ],
    run({ numbers }) {
      const list = parseNumberList(numbers);
      if (list.length === 0) throw new Error("Please enter at least one number.");
      const results = list.map((n) => {
        if (!Number.isInteger(n)) return `${n} → not an integer`;
        return `${n} → ${n % 2 === 0 ? "Even" : "Odd"}`;
      });
      return { result: results.join("\n") };
    },
  },
];

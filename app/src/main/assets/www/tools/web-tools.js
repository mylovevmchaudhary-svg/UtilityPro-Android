// ==========================================
// Web & Developer Tools (55 Working Tools)
// ==========================================
function _md5(str) {
  function cmn(q,a,b,x,s,t){a=(((a+q)|0)+((x+t)|0))|0;return(((a<<s)|(a>>>(32-s)))+b)|0;}
  function ff(a,b,c,d,x,s,t){return cmn((b&c)|((~b)&d),a,b,x,s,t);}
  function gg(a,b,c,d,x,s,t){return cmn((b&d)|(c&(~d)),a,b,x,s,t);}
  function hh(a,b,c,d,x,s,t){return cmn(b^c^d,a,b,x,s,t);}
  function ii(a,b,c,d,x,s,t){return cmn(c^(b|(~d)),a,b,x,s,t);}
  const bytes = new TextEncoder().encode(str), n = bytes.length;
  const words = new Int32Array((((n + 8) >> 6) + 1) * 16);
  for (let i = 0; i < n; i++) words[i >> 2] |= bytes[i] << ((i % 4) * 8);
  words[n >> 2] |= 0x80 << ((n % 4) * 8);
  words[words.length - 2] = n * 8;
  let a=1732584193, b=-271733879, c=-1732584194, d=271733878;
  for (let i = 0; i < words.length; i += 16) {
    const oa=a, ob=b, oc=c, od=d;
    const x = words.subarray(i, i + 16);
    a=ff(a,b,c,d,x[0],7,-680876936);d=ff(d,a,b,c,x[1],12,-389564586);c=ff(c,d,a,b,x[2],17,606105819);b=ff(b,c,d,a,x[3],22,-1044525330);
    a=ff(a,b,c,d,x[4],7,-176418897);d=ff(d,a,b,c,x[5],12,1200080426);c=ff(c,d,a,b,x[6],17,-1473231341);b=ff(b,c,d,a,x[7],22,-45705983);
    a=ff(a,b,c,d,x[8],7,1770035416);d=ff(d,a,b,c,x[9],12,-1958414417);c=ff(c,d,a,b,x[10],17,-42063);b=ff(b,c,d,a,x[11],22,-1990404162);
    a=ff(a,b,c,d,x[12],7,1804603682);d=ff(d,a,b,c,x[13],12,-40341101);c=ff(c,d,a,b,x[14],17,-1502002290);b=ff(b,c,d,a,x[15],22,1236535329);
    a=gg(a,b,c,d,x[1],5,-165796510);d=gg(d,a,b,c,x[6],9,-1069501632);c=gg(c,d,a,b,x[11],14,643717713);b=gg(b,c,d,a,x[0],20,-373897302);
    a=gg(a,b,c,d,x[5],5,-701558691);d=gg(d,a,b,c,x[10],9,38016083);c=gg(c,d,a,b,x[15],14,-660478335);b=gg(b,c,d,a,x[4],20,-405537848);
    a=gg(a,b,c,d,x[9],5,568446438);d=gg(d,a,b,c,x[14],9,-1019803690);c=gg(c,d,a,b,x[3],14,-187363961);b=gg(b,c,d,a,x[8],20,1163531501);
    a=gg(a,b,c,d,x[13],5,-1444681467);d=gg(d,a,b,c,x[2],9,-51403784);c=gg(c,d,a,b,x[7],14,1735328473);b=gg(b,c,d,a,x[12],20,-1926607734);
    a=hh(a,b,c,d,x[5],4,-378558);d=hh(d,a,b,c,x[8],11,-2022574463);c=hh(c,d,a,b,x[11],16,1839030562);b=hh(b,c,d,a,x[14],23,-35309556);
    a=hh(a,b,c,d,x[1],4,-1530992060);d=hh(d,a,b,c,x[4],11,1272893353);c=hh(c,d,a,b,x[7],16,-155497632);b=hh(b,c,d,a,x[10],23,-1094730640);
    a=hh(a,b,c,d,x[13],4,681279174);d=hh(d,a,b,c,x[0],11,-358537222);c=hh(c,d,a,b,x[3],16,-722521979);b=hh(b,c,d,a,x[6],23,76029189);
    a=hh(a,b,c,d,x[9],4,-640364487);d=hh(d,a,b,c,x[12],11,-421815835);c=hh(c,d,a,b,x[15],16,530742520);b=hh(b,c,d,a,x[2],23,-995338651);
    a=ii(a,b,c,d,x[0],6,-198630844);d=ii(d,a,b,c,x[7],10,1126891415);c=ii(c,d,a,b,x[14],15,-1416354905);b=ii(b,c,d,a,x[5],21,-57434055);
    a=ii(a,b,c,d,x[12],6,1700485571);d=ii(d,a,b,c,x[3],10,-1894986606);c=ii(c,d,a,b,x[10],15,-1051523);b=ii(b,c,d,a,x[1],21,-2054922799);
    a=ii(a,b,c,d,x[8],6,1873313359);d=ii(d,a,b,c,x[15],10,-30611744);c=ii(c,d,a,b,x[6],15,-1560198380);b=ii(b,c,d,a,x[13],21,1309151649);
    a=ii(a,b,c,d,x[4],6,-145523070);d=ii(d,a,b,c,x[11],10,-1120210379);c=ii(c,d,a,b,x[2],15,718787259);b=ii(b,c,d,a,x[9],21,-343485551);
    a=(a+oa)|0;b=(b+ob)|0;c=(c+oc)|0;d=(d+od)|0;
  }
  return [a,b,c,d].map(v => [0,8,16,24].map(s => ((v>>>s)&255).toString(16).padStart(2,'0')).join('')).join('');
}

const TOOLS_WEB = [
  {
    id: 'json-format', name: 'JSON Formatter / Pretty Print', category: 'web',
    description: 'Format and indent JSON with customizable spacing.',
    inputs: [
      { id: 'json', label: 'JSON Input', type: 'textarea', placeholder: '{"a":1,"b":[2,3]}', required: true },
      { id: 'spaces', label: 'Indent Spaces', type: 'number', placeholder: '2' }
    ],
    run(inputs) {
      try { return { output: JSON.stringify(JSON.parse(inputs.json), null, Number(inputs.spaces) || 2) }; }
      catch (e) { return { error: 'Invalid JSON: ' + e.message }; }
    }
  },
  {
    id: 'json-minify', name: 'JSON Minifier', category: 'web',
    description: 'Remove all whitespace from JSON.',
    inputs: [{ id: 'json', label: 'JSON Input', type: 'textarea', required: true }],
    run(inputs) {
      try { return { output: JSON.stringify(JSON.parse(inputs.json)) }; }
      catch (e) { return { error: 'Invalid JSON: ' + e.message }; }
    }
  },
  {
    id: 'json-validate', name: 'JSON Validator', category: 'web',
    description: 'Validate JSON syntax and report exact error details.',
    inputs: [{ id: 'json', label: 'JSON Input', type: 'textarea', required: true }],
    run(inputs) {
      try { const p = JSON.parse(inputs.json); return { output: `✅ Valid JSON! Type: ${Array.isArray(p) ? 'Array ('+p.length+' items)' : typeof p}` }; }
      catch (e) { return { error: 'Invalid JSON: ' + e.message }; }
    }
  },
  {
    id: 'json-to-csv', name: 'JSON to CSV Converter', category: 'web',
    description: 'Convert an array of JSON objects to CSV.',
    inputs: [{ id: 'json', label: 'JSON Array', type: 'textarea', placeholder: '[{"name":"Alice","age":25},{"name":"Bob","age":30}]', required: true }],
    run(inputs) {
      try {
        const arr = JSON.parse(inputs.json);
        if (!Array.isArray(arr) || !arr.length) return { error: 'Provide a non-empty JSON array of objects.' };
        const keys = [...new Set(arr.flatMap(o => Object.keys(o)))];
        const rows = [keys.join(','), ...arr.map(o => keys.map(k => JSON.stringify(o[k] ?? '')).join(','))];
        return { output: rows.join('\n') };
      } catch (e) { return { error: e.message }; }
    }
  },
  {
    id: 'csv-to-json', name: 'CSV to JSON Converter', category: 'web',
    description: 'Convert CSV text with headers into a JSON array.',
    inputs: [{ id: 'csv', label: 'CSV Input', type: 'textarea', placeholder: 'name,age\nAlice,25\nBob,30', required: true }],
    run(inputs) {
      const lines = inputs.csv.trim().split(/\r?\n/);
      if (lines.length < 2) return { error: 'Need header row + at least 1 data row.' };
      const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
      const res = lines.slice(1).map(l => {
        const vals = l.split(',').map(v => v.trim().replace(/^"|"$/g, ''));
        const obj = {}; headers.forEach((h, i) => obj[h] = vals[i] ?? '');
        return obj;
      });
      return { output: JSON.stringify(res, null, 2) };
    }
  },
  {
    id: 'json-to-xml', name: 'JSON to XML Converter', category: 'web',
    description: 'Convert a JSON object to XML markup.',
    inputs: [{ id: 'json', label: 'JSON Input', type: 'textarea', placeholder: '{"user":{"name":"Alice","age":25}}', required: true }],
    run(inputs) {
      try {
        const obj = JSON.parse(inputs.json);
        const toXml = (o, indent = '') => Object.entries(o).map(([k, v]) => {
          if (Array.isArray(v)) return v.map(item => typeof item === 'object' ? `${indent}<${k}>\n${toXml(item, indent+'  ')}\n${indent}</${k}>` : `${indent}<${k}>${item}</${k}>`).join('\n');
          if (v && typeof v === 'object') return `${indent}<${k}>\n${toXml(v, indent+'  ')}\n${indent}</${k}>`;
          return `${indent}<${k}>${v}</${k}>`;
        }).join('\n');
        return { output: `<?xml version="1.0" encoding="UTF-8"?>\n<root>\n${toXml(obj, '  ')}\n</root>` };
      } catch (e) { return { error: 'Invalid JSON: ' + e.message }; }
    }
  },
  {
    id: 'xml-to-json', name: 'XML to JSON Converter', category: 'web',
    description: 'Parse XML markup into a JSON object using DOMParser.',
    inputs: [{ id: 'xml', label: 'XML Input', type: 'textarea', placeholder: '<user><name>Alice</name><age>25</age></user>', required: true }],
    run(inputs) {
      const doc = new DOMParser().parseFromString(inputs.xml, 'text/xml');
      if (doc.querySelector('parsererror')) return { error: 'Invalid XML.' };
      const parseNode = node => {
        if (node.children.length === 0) return node.textContent;
        const obj = {};
        for (const ch of node.children) {
          const val = parseNode(ch);
          if (obj[ch.nodeName] !== undefined) {
            if (!Array.isArray(obj[ch.nodeName])) obj[ch.nodeName] = [obj[ch.nodeName]];
            obj[ch.nodeName].push(val);
          } else obj[ch.nodeName] = val;
        }
        return obj;
      };
      return { output: JSON.stringify({ [doc.documentElement.nodeName]: parseNode(doc.documentElement) }, null, 2) };
    }
  },
  {
    id: 'html-format', name: 'HTML Formatter', category: 'web',
    description: 'Pretty-print HTML with clean indentation.',
    inputs: [{ id: 'html', label: 'HTML Input', type: 'textarea', placeholder: '<div><h1>Hello</h1><p>World</p></div>', required: true }],
    run(inputs) {
      let indent = 0;
      const tokens = inputs.html.replace(/>\s*</g, '><').split(/(?=<)|(?<=>)/).filter(Boolean);
      const out = tokens.map(t => {
        if (/^<\//.test(t)) indent = Math.max(0, indent - 1);
        const line = '  '.repeat(indent) + t;
        if (/^<[^/!][^>]*[^/]>$/.test(t) && !/^<(br|hr|img|input|meta|link)/i.test(t)) indent++;
        return line;
      });
      return { output: out.join('\n') };
    }
  },
  {
    id: 'html-minify', name: 'HTML Minifier', category: 'web',
    description: 'Remove comments and collapse whitespace in HTML.',
    inputs: [{ id: 'html', label: 'HTML Input', type: 'textarea', required: true }],
    run(inputs) {
      return { output: inputs.html.replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').replace(/>\s+</g, '><').trim() };
    }
  },
  {
    id: 'css-format', name: 'CSS Formatter', category: 'web',
    description: 'Format minified CSS into readable multi-line rules.',
    inputs: [{ id: 'css', label: 'CSS Input', type: 'textarea', placeholder: 'body{margin:0;color:#fff;}', required: true }],
    run(inputs) {
      return { output: inputs.css.replace(/\s*\{\s*/g, ' {\n  ').replace(/;\s*/g, ';\n  ').replace(/\s*\}\s*/g, '\n}\n').replace(/\n  \n\}/g, '\n}').trim() };
    }
  },
  {
    id: 'css-minify', name: 'CSS Minifier', category: 'web',
    description: 'Minify CSS by removing comments and unnecessary spaces.',
    inputs: [{ id: 'css', label: 'CSS Input', type: 'textarea', required: true }],
    run(inputs) {
      return { output: inputs.css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,])\s*/g, '$1').replace(/;}/g, '}').trim() };
    }
  },
  {
    id: 'js-minify', name: 'JavaScript Minifier (Basic)', category: 'web',
    description: 'Strip comments and collapse whitespace from JavaScript.',
    inputs: [{ id: 'js', label: 'JavaScript Input', type: 'textarea', required: true }],
    run(inputs) {
      return { output: inputs.js.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/\s+/g, ' ').trim() };
    }
  },
  {
    id: 'sql-format', name: 'SQL Query Formatter', category: 'web',
    description: 'Format SQL queries with uppercase keywords and line breaks.',
    inputs: [{ id: 'sql', label: 'SQL Query', type: 'textarea', placeholder: 'select id, name from users where active = 1 order by name', required: true }],
    run(inputs) {
      const kws = ['SELECT','FROM','WHERE','AND','OR','ORDER BY','GROUP BY','HAVING','JOIN','LEFT JOIN','RIGHT JOIN','INNER JOIN','ON','LIMIT','INSERT INTO','VALUES','UPDATE','SET','DELETE FROM'];
      let out = inputs.sql.replace(/\s+/g, ' ').trim();
      kws.forEach(k => { out = out.replace(new RegExp('\\b' + k + '\\b', 'gi'), '\n' + k); });
      return { output: out.trim() };
    }
  },
  {
    id: 'md-to-html', name: 'Markdown to HTML Converter', category: 'web',
    description: 'Convert Markdown syntax to clean HTML.',
    inputs: [{ id: 'md', label: 'Markdown', type: 'textarea', placeholder: '# Title\n**Bold** and *italic* with `code`', required: true }],
    run(inputs) {
      let h = inputs.md
        .replace(/^### (.*$)/gm, '<h3>$1</h3>')
        .replace(/^## (.*$)/gm, '<h2>$1</h2>')
        .replace(/^# (.*$)/gm, '<h1>$1</h1>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
        .replace(/^\s*[-*] (.*$)/gm, '<li>$1</li>');
      return { output: h };
    }
  },
  {
    id: 'html-to-md', name: 'HTML to Markdown Converter', category: 'web',
    description: 'Convert basic HTML tags into Markdown.',
    inputs: [{ id: 'html', label: 'HTML', type: 'textarea', placeholder: '<h1>Hello</h1><p><strong>Bold</strong></p>', required: true }],
    run(inputs) {
      let m = inputs.html
        .replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n')
        .replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1\n')
        .replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1\n')
        .replace(/<(strong|b)[^>]*>(.*?)<\/\1>/gi, '**$2**')
        .replace(/<(em|i)[^>]*>(.*?)<\/\1>/gi, '*$2*')
        .replace(/<code[^>]*>(.*?)<\/code>/gi, '`$1`')
        .replace(/<a[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gi, '[$2]($1)')
        .replace(/<[^>]+>/g, '');
      return { output: m.trim() };
    }
  },
  {
    id: 'regex-tester', name: 'RegEx Tester', category: 'web',
    description: 'Test a regular expression against text and list all matches.',
    inputs: [
      { id: 'pattern', label: 'RegEx Pattern', type: 'text', placeholder: '\\b[A-Z][a-z]+\\b', required: true },
      { id: 'flags', label: 'Flags', type: 'text', placeholder: 'g' },
      { id: 'text', label: 'Test String', type: 'textarea', placeholder: 'Hello World from UtilityPro', required: true }
    ],
    run(inputs) {
      try {
        const re = new RegExp(inputs.pattern, inputs.flags || 'g');
        const matches = [...inputs.text.matchAll(re.global ? re : new RegExp(re.source, re.flags + 'g'))].map((m, i) => `${i+1}. "${m[0]}" (index ${m.index})`);
        return { output: `Total Matches: ${matches.length}\n${matches.join('\n')}` };
      } catch (e) { return { error: 'Invalid RegEx: ' + e.message }; }
    }
  },
  {
    id: 'regex-explainer', name: 'RegEx Token Explainer', category: 'web',
    description: 'Break down and explain common regex tokens in a pattern.',
    inputs: [{ id: 'pattern', label: 'RegEx Pattern', type: 'text', placeholder: '^[a-z0-9]+$', required: true }],
    run(inputs) {
      const tokens = [
        ['^', 'Start of string/line'], ['$', 'End of string/line'], ['\\d', 'Any digit (0-9)'],
        ['\\w', 'Word character (a-z, A-Z, 0-9, _)'], ['\\s', 'Whitespace'], ['.', 'Any character except newline'],
        ['+', '1 or more times'], ['*', '0 or more times'], ['?', '0 or 1 time (optional)'], ['\\b', 'Word boundary']
      ];
      const found = tokens.filter(([k]) => inputs.pattern.includes(k)).map(([k, d]) => `${k.padEnd(5)} -> ${d}`);
      return { output: found.length ? found.join('\n') : 'Pattern uses literal characters or custom groups.' };
    }
  },
  {
    id: 'jwt-decoder', name: 'JWT Token Decoder', category: 'web',
    description: 'Decode a JSON Web Token header and payload (client-side).',
    inputs: [{ id: 'jwt', label: 'JWT Token', type: 'textarea', placeholder: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIn0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c', required: true }],
    run(inputs) {
      try {
        const parts = inputs.jwt.trim().split('.');
        if (parts.length < 2) return { error: 'Invalid JWT format.' };
        const dec = s => JSON.parse(atob(s.replace(/-/g, '+').replace(/_/g, '/')));
        return { output: `HEADER:\n${JSON.stringify(dec(parts[0]), null, 2)}\n\nPAYLOAD:\n${JSON.stringify(dec(parts[1]), null, 2)}` };
      } catch (e) { return { error: 'Failed to decode JWT: ' + e.message }; }
    }
  },
  {
    id: 'web-b64-enc', name: 'Base64 Encoder (UTF-8)', category: 'web',
    description: 'Encode any UTF-8 string to Base64.',
    inputs: [{ id: 'text', label: 'Text', type: 'textarea', required: true }],
    run(inputs) { return { output: btoa(unescape(encodeURIComponent(inputs.text))) }; }
  },
  {
    id: 'web-b64-dec', name: 'Base64 Decoder (UTF-8)', category: 'web',
    description: 'Decode Base64 back to UTF-8 text.',
    inputs: [{ id: 'b64', label: 'Base64', type: 'textarea', required: true }],
    run(inputs) {
      try { return { output: decodeURIComponent(escape(atob(inputs.b64.trim()))) }; }
      catch (e) { return { error: 'Invalid Base64.' }; }
    }
  },
  {
    id: 'b64-to-hex', name: 'Base64 to Hex Converter', category: 'web',
    description: 'Convert Base64 string to hexadecimal bytes.',
    inputs: [{ id: 'b64', label: 'Base64', type: 'text', required: true }],
    run(inputs) {
      try {
        const bin = atob(inputs.b64.trim());
        return { output: Array.from(bin, c => c.charCodeAt(0).toString(16).padStart(2, '0')).join('') };
      } catch { return { error: 'Invalid Base64.' }; }
    }
  },
  {
    id: 'hex-to-b64', name: 'Hex to Base64 Converter', category: 'web',
    description: 'Convert hexadecimal string to Base64.',
    inputs: [{ id: 'hex', label: 'Hex String', type: 'text', placeholder: '48656c6c6f', required: true }],
    run(inputs) {
      const h = inputs.hex.replace(/\s+/g, '');
      if (!/^[0-9a-fA-F]+$/.test(h) || h.length % 2) return { error: 'Invalid even-length hex.' };
      const bin = h.match(/.{2}/g).map(b => String.fromCharCode(parseInt(b, 16))).join('');
      return { output: btoa(bin) };
    }
  },
  {
    id: 'web-url-enc', name: 'URL Component Encoder', category: 'web',
    description: 'Percent-encode a string for URLs.',
    inputs: [{ id: 'text', label: 'Text/URL', type: 'textarea', required: true }],
    run(inputs) { return { output: encodeURIComponent(inputs.text) }; }
  },
  {
    id: 'web-url-dec', name: 'URL Component Decoder', category: 'web',
    description: 'Decode a percent-encoded URL string.',
    inputs: [{ id: 'text', label: 'Encoded Text', type: 'textarea', required: true }],
    run(inputs) {
      try { return { output: decodeURIComponent(inputs.text) }; }
      catch { return { error: 'Malformed URL encoding.' }; }
    }
  },
  {
    id: 'url-parser', name: 'URL Parser', category: 'web',
    description: 'Parse a URL into protocol, host, port, path, query params, and hash.',
    inputs: [{ id: 'url', label: 'Full URL', type: 'text', placeholder: 'https://example.com:8080/path?a=1&b=2#top', required: true }],
    run(inputs) {
      try {
        const u = new URL(inputs.url.trim());
        const params = [...u.searchParams.entries()].map(([k, v]) => `  ${k} = ${v}`).join('\n');
        return { output: `Protocol: ${u.protocol}\nHost: ${u.hostname}\nPort: ${u.port || '(default)'}\nPathname: ${u.pathname}\nHash: ${u.hash || '(none)'}\nQuery Params:\n${params || '  (none)'}` };
      } catch { return { error: 'Invalid URL (include http:// or https://).' }; }
    }
  },
  {
    id: 'qs-builder', name: 'Query String Builder', category: 'web',
    description: 'Build a URL query string from key=value lines.',
    inputs: [{ id: 'pairs', label: 'Key=Value (one per line)', type: 'textarea', placeholder: 'utm_source=google\nutm_medium=cpc', required: true }],
    run(inputs) {
      const sp = new URLSearchParams();
      inputs.pairs.split(/\r?\n/).filter(Boolean).forEach(l => {
        const [k, ...v] = l.split('=');
        if (k) sp.append(k.trim(), v.join('=').trim());
      });
      return { output: '?' + sp.toString() };
    }
  },
  {
    id: 'qs-parser', name: 'Query String Parser', category: 'web',
    description: 'Parse a query string into JSON key-value pairs.',
    inputs: [{ id: 'qs', label: 'Query String', type: 'text', placeholder: '?name=John&age=30&tag=a&tag=b', required: true }],
    run(inputs) {
      const sp = new URLSearchParams(inputs.qs.trim().replace(/^\?/, ''));
      const obj = {};
      for (const [k, v] of sp.entries()) obj[k] = obj[k] !== undefined ? [].concat(obj[k], v) : v;
      return { output: JSON.stringify(obj, null, 2) };
    }
  },
  {
    id: 'http-header-gen', name: 'HTTP Security Headers Generator', category: 'web',
    description: 'Generate recommended HTTP security headers for web servers.',
    inputs: [{ id: 'origin', label: 'Allowed CORS Origin', type: 'text', placeholder: 'https://example.com' }],
    run(inputs) {
      const org = inputs.origin || '*';
      return { output: `Content-Security-Policy: default-src 'self';\nX-Content-Type-Options: nosniff\nX-Frame-Options: DENY\nStrict-Transport-Security: max-age=31536000; includeSubDomains\nReferrer-Policy: strict-origin-when-cross-origin\nAccess-Control-Allow-Origin: ${org}` };
    }
  },
  {
    id: 'mime-lookup', name: 'MIME Type Lookup', category: 'web',
    description: 'Look up the standard MIME type for a file extension.',
    inputs: [{ id: 'ext', label: 'File Extension', type: 'text', placeholder: 'json', required: true }],
    run(inputs) {
      const m = { html:'text/html',css:'text/css',js:'application/javascript',json:'application/json',xml:'application/xml',pdf:'application/pdf',zip:'application/zip',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',svg:'image/svg+xml',webp:'image/webp',mp3:'audio/mpeg',mp4:'video/mp4',txt:'text/plain',csv:'text/csv',woff2:'font/woff2',wasm:'application/wasm' };
      const k = inputs.ext.trim().replace(/^\./, '').toLowerCase();
      return { output: m[k] ? `.${k} -> ${m[k]}` : `Unknown extension ".${k}" (fallback: application/octet-stream)` };
    }
  },
  {
    id: 'ext-from-mime', name: 'File Extension from MIME Type', category: 'web',
    description: 'Find the file extension for a MIME type.',
    inputs: [{ id: 'mime', label: 'MIME Type', type: 'text', placeholder: 'application/json', required: true }],
    run(inputs) {
      const m = { 'text/html':'.html','text/css':'.css','application/javascript':'.js','application/json':'.json','application/pdf':'.pdf','image/png':'.png','image/jpeg':'.jpg','image/svg+xml':'.svg','image/webp':'.webp','text/plain':'.txt','text/csv':'.csv','video/mp4':'.mp4','audio/mpeg':'.mp3' };
      const k = inputs.mime.trim().toLowerCase();
      return { output: m[k] ? `${k} -> ${m[k]}` : 'Extension not found in standard map.' };
    }
  },
  {
    id: 'web-html-enc', name: 'HTML Entity Encoder', category: 'web',
    description: 'Escape <, >, &, ", \' into HTML entities.',
    inputs: [{ id: 'text', label: 'HTML/Text', type: 'textarea', required: true }],
    run(inputs) { return { output: inputs.text.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])) }; }
  },
  {
    id: 'web-html-dec', name: 'HTML Entity Decoder', category: 'web',
    description: 'Decode HTML entities back to characters.',
    inputs: [{ id: 'text', label: 'Encoded HTML', type: 'textarea', required: true }],
    run(inputs) {
      const el = document.createElement('textarea'); el.innerHTML = inputs.text;
      return { output: el.value };
    }
  },
  {
    id: 'lorem-ipsum', name: 'Lorem Ipsum Generator', category: 'web',
    description: 'Generate placeholder Lorem Ipsum paragraphs.',
    inputs: [{ id: 'paras', label: 'Paragraphs (1-20)', type: 'number', min: 1, max: 20, placeholder: '3' }],
    run(inputs) {
      const base = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.';
      const n = Math.min(20, Math.max(1, parseInt(inputs.paras, 10) || 3));
      return { output: Array.from({ length: n }, () => base).join('\n\n') };
    }
  },
  {
    id: 'uuid-v4', name: 'UUID v4 Generator', category: 'web',
    description: 'Generate cryptographically random UUID v4 identifiers.',
    inputs: [{ id: 'count', label: 'Count (1-50)', type: 'number', placeholder: '5' }],
    run(inputs) {
      const n = Math.min(50, Math.max(1, parseInt(inputs.count, 10) || 5));
      return { output: Array.from({ length: n }, () => crypto.randomUUID()).join('\n') };
    }
  },
  {
    id: 'uuid-v5', name: 'UUID v5 Generator (SHA-1)', category: 'web',
    description: 'Generate deterministic UUID v5 from a namespace and name.',
    inputs: [
      { id: 'ns', label: 'Namespace', type: 'text', placeholder: 'example.com', required: true },
      { id: 'name', label: 'Name', type: 'text', placeholder: 'user-123', required: true }
    ],
    async run(inputs) {
      const data = new TextEncoder().encode(inputs.ns + ':' + inputs.name);
      const hash = new Uint8Array(await crypto.subtle.digest('SHA-1', data));
      hash[6] = (hash[6] & 0x0f) | 0x50;
      hash[8] = (hash[8] & 0x3f) | 0x80;
      const hex = Array.from(hash.slice(0, 16), b => b.toString(16).padStart(2, '0')).join('');
      return { output: `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20)}` };
    }
  },
  {
    id: 'cuid-gen', name: 'CUID-like ID Generator', category: 'web',
    description: 'Generate collision-resistant timestamped CUID-style IDs.',
    inputs: [{ id: 'count', label: 'Count', type: 'number', placeholder: '5' }],
    run(inputs) {
      const n = Math.min(50, Math.max(1, parseInt(inputs.count, 10) || 5));
      const gen = () => 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
      return { output: Array.from({ length: n }, gen).join('\n') };
    }
  },
  {
    id: 'nanoid-gen', name: 'NanoID Generator', category: 'web',
    description: 'Generate compact URL-safe NanoID strings.',
    inputs: [
      { id: 'len', label: 'Length', type: 'number', placeholder: '21' },
      { id: 'count', label: 'Count', type: 'number', placeholder: '5' }
    ],
    run(inputs) {
      const abc = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz-';
      const len = Math.min(64, Math.max(4, parseInt(inputs.len, 10) || 21));
      const cnt = Math.min(50, Math.max(1, parseInt(inputs.count, 10) || 5));
      const one = () => Array.from(crypto.getRandomValues(new Uint8Array(len)), b => abc[b & 63]).join('');
      return { output: Array.from({ length: cnt }, one).join('\n') };
    }
  },
  {
    id: 'web-slug', name: 'URL Slug Generator', category: 'web',
    description: 'Convert any title or phrase to a clean URL slug.',
    inputs: [{ id: 'text', label: 'Title', type: 'text', placeholder: '10 Best Utility Tools in 2026!', required: true }],
    run(inputs) { return { output: inputs.text.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-') }; }
  },
  {
    id: 'web-pass-gen', name: 'Random Password Generator', category: 'web',
    description: 'Generate a strong cryptographic password.',
    inputs: [
      { id: 'len', label: 'Length', type: 'number', placeholder: '16' },
      { id: 'sym', label: 'Include Symbols', type: 'checkbox' }
    ],
    run(inputs) {
      const len = Math.min(128, Math.max(6, parseInt(inputs.len, 10) || 16));
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789' + (inputs.sym ? '!@#$%^&*()-_=+[]{}' : '');
      const arr = crypto.getRandomValues(new Uint32Array(len));
      return { output: Array.from(arr, x => chars[x % chars.length]).join('') };
    }
  },
  {
    id: 'web-pass-strength', name: 'Password Strength Checker', category: 'web',
    description: 'Evaluate password strength, character classes, and entropy.',
    inputs: [{ id: 'pw', label: 'Password', type: 'text', required: true }],
    run(inputs) {
      const p = inputs.pw;
      let pool = 0;
      if (/[a-z]/.test(p)) pool += 26;
      if (/[A-Z]/.test(p)) pool += 26;
      if (/[0-9]/.test(p)) pool += 10;
      if (/[^a-zA-Z0-9]/.test(p)) pool += 32;
      const entropy = p.length * Math.log2(pool || 1);
      const label = entropy < 35 ? 'Weak' : entropy < 60 ? 'Moderate' : entropy < 80 ? 'Strong' : 'Very Strong';
      return { output: `Strength: ${label}\nEntropy: ${entropy.toFixed(1)} bits\nLength: ${p.length} chars` };
    }
  },
  {
    id: 'web-sha256', name: 'SHA-256 Hash Generator', category: 'web',
    description: 'Compute SHA-256 cryptographic hash using Web Crypto API.',
    inputs: [{ id: 'text', label: 'Input Text', type: 'textarea', required: true }],
    async run(inputs) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(inputs.text));
      return { output: Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('') };
    }
  },
  {
    id: 'web-sha1', name: 'SHA-1 Hash Generator', category: 'web',
    description: 'Compute SHA-1 hash using Web Crypto API.',
    inputs: [{ id: 'text', label: 'Input Text', type: 'textarea', required: true }],
    async run(inputs) {
      const buf = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(inputs.text));
      return { output: Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('') };
    }
  },
  {
    id: 'web-md5', name: 'MD5 Hash Generator', category: 'web',
    description: 'Compute MD5 checksum (pure JavaScript).',
    inputs: [{ id: 'text', label: 'Input Text', type: 'textarea', required: true }],
    run(inputs) { return { output: _md5(inputs.text) }; }
  },
  {
    id: 'web-hmac', name: 'HMAC-SHA256 Generator', category: 'web',
    description: 'Compute HMAC-SHA256 signature for a message and secret key.',
    inputs: [
      { id: 'key', label: 'Secret Key', type: 'text', required: true },
      { id: 'msg', label: 'Message', type: 'textarea', required: true }
    ],
    async run(inputs) {
      const enc = new TextEncoder();
      const k = await crypto.subtle.importKey('raw', enc.encode(inputs.key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
      const sig = await crypto.subtle.sign('HMAC', k, enc.encode(inputs.msg));
      return { output: Array.from(new Uint8Array(sig), b => b.toString(16).padStart(2, '0')).join('') };
    }
  },
  {
    id: 'web-color-conv', name: 'CSS Color Code Converter', category: 'web',
    description: 'Convert CSS HEX color to RGB and HSL.',
    inputs: [{ id: 'hex', label: 'HEX Color', type: 'text', placeholder: '#6366f1', required: true }],
    run(inputs) {
      const h = inputs.hex.trim().replace(/^#/, '');
      if (!/^[0-9a-fA-F]{6}$/.test(h)) return { error: 'Enter 6-digit HEX.' };
      const r = parseInt(h.slice(0,2),16), g = parseInt(h.slice(2,4),16), b = parseInt(h.slice(4,6),16);
      return { output: `HEX: #${h}\nRGB: rgb(${r}, ${g}, ${b})`, colors: ['#'+h] };
    }
  },
  {
    id: 'css-unit-conv', name: 'CSS px to rem/em/pt Converter', category: 'web',
    description: 'Convert CSS pixels to rem, em, pt, and %.',
    inputs: [
      { id: 'px', label: 'Pixels (px)', type: 'number', step: 'any', placeholder: '24', required: true },
      { id: 'base', label: 'Root Font Size (px)', type: 'number', placeholder: '16' }
    ],
    run(inputs) {
      const px = Number(inputs.px), base = Number(inputs.base) || 16;
      return { output: `px: ${px}px\nrem: ${(px/base).toFixed(4)}rem\nem: ${(px/base).toFixed(4)}em\npt: ${(px*0.75).toFixed(2)}pt\n%: ${((px/base)*100).toFixed(2)}%` };
    }
  },
  {
    id: 'css-specificity', name: 'CSS Specificity Calculator', category: 'web',
    description: 'Calculate specificity (ID, Class/Attr/Pseudo, Element) of a CSS selector.',
    inputs: [{ id: 'sel', label: 'CSS Selector', type: 'text', placeholder: '#nav .item > a:hover', required: true }],
    run(inputs) {
      const s = inputs.sel;
      const ids = (s.match(/#[a-zA-Z0-9_-]+/g) || []).length;
      const cls = (s.match(/(\.[a-zA-Z0-9_-]+|\[[^\]]+\]|:[a-zA-Z0-9_-]+)/g) || []).length;
      const elem = (s.replace(/#[a-zA-Z0-9_-]+|\.[a-zA-Z0-9_-]+|\[[^\]]+\]|:[a-zA-Z0-9_-]+/g, ' ').match(/\b[a-zA-Z]+\b/g) || []).length;
      return { output: `Specificity: (${ids}, ${cls}, ${elem})\nIDs: ${ids}\nClasses/Attrs/Pseudo-classes: ${cls}\nElements: ${elem}` };
    }
  },
  {
    id: 'flexbox-gen', name: 'CSS Flexbox Generator', category: 'web',
    description: 'Generate Flexbox container CSS from alignment options.',
    inputs: [
      { id: 'dir', label: 'flex-direction', type: 'select', options: ['row', 'column', 'row-reverse', 'column-reverse'] },
      { id: 'jc', label: 'justify-content', type: 'select', options: ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'] },
      { id: 'ai', label: 'align-items', type: 'select', options: ['stretch', 'center', 'flex-start', 'flex-end'] },
      { id: 'gap', label: 'gap (px)', type: 'number', placeholder: '16' }
    ],
    run(inputs) {
      return { output: `.flex-container {\n  display: flex;\n  flex-direction: ${inputs.dir};\n  justify-content: ${inputs.jc};\n  align-items: ${inputs.ai};\n  gap: ${inputs.gap || 0}px;\n}` };
    }
  },
  {
    id: 'grid-gen', name: 'CSS Grid Generator', category: 'web',
    description: 'Generate responsive CSS Grid layout code.',
    inputs: [
      { id: 'cols', label: 'Columns', type: 'number', placeholder: '3', required: true },
      { id: 'gap', label: 'Gap (px)', type: 'number', placeholder: '16' }
    ],
    run(inputs) {
      return { output: `.grid-container {\n  display: grid;\n  grid-template-columns: repeat(${inputs.cols || 3}, minmax(0, 1fr));\n  gap: ${inputs.gap || 16}px;\n}` };
    }
  },
  {
    id: 'media-query-gen', name: 'CSS Media Query Generator', category: 'web',
    description: 'Generate responsive CSS media query breakpoints.',
    inputs: [{ id: 'bp', label: 'Breakpoint', type: 'select', options: ['Mobile (max-width: 640px)', 'Tablet (max-width: 768px)', 'Laptop (min-width: 1024px)', 'Desktop (min-width: 1280px)'] }],
    run(inputs) {
      const m = inputs.bp.match(/\(([^)]+)\)/)[1];
      return { output: `@media screen and (${m}) {\n  /* Your styles here */\n}` };
    }
  },
  {
    id: 'css-grad-gen', name: 'CSS Gradient Generator', category: 'web',
    description: 'Generate cross-browser CSS linear-gradient code.',
    inputs: [
      { id: 'c1', label: 'Start Color', type: 'text', placeholder: '#6366f1', required: true },
      { id: 'c2', label: 'End Color', type: 'text', placeholder: '#06b6d4', required: true },
      { id: 'deg', label: 'Angle (deg)', type: 'number', placeholder: '135' }
    ],
    run(inputs) {
      const deg = inputs.deg || 135;
      return { output: `background: ${inputs.c1};\nbackground: linear-gradient(${deg}deg, ${inputs.c1} 0%, ${inputs.c2} 100%);`, colors: [inputs.c1, inputs.c2] };
    }
  },
  {
    id: 'box-shadow-gen', name: 'CSS Box Shadow Generator', category: 'web',
    description: 'Generate CSS box-shadow property.',
    inputs: [
      { id: 'x', label: 'Offset X (px)', type: 'number', placeholder: '0' },
      { id: 'y', label: 'Offset Y (px)', type: 'number', placeholder: '10' },
      { id: 'blur', label: 'Blur (px)', type: 'number', placeholder: '25' },
      { id: 'spread', label: 'Spread (px)', type: 'number', placeholder: '0' },
      { id: 'color', label: 'Color', type: 'text', placeholder: 'rgba(0,0,0,0.25)' }
    ],
    run(inputs) {
      return { output: `box-shadow: ${inputs.x||0}px ${inputs.y||10}px ${inputs.blur||25}px ${inputs.spread||0}px ${inputs.color||'rgba(0,0,0,0.25)'};` };
    }
  },
  {
    id: 'text-shadow-gen', name: 'CSS Text Shadow Generator', category: 'web',
    description: 'Generate CSS text-shadow property.',
    inputs: [
      { id: 'x', label: 'Offset X (px)', type: 'number', placeholder: '2' },
      { id: 'y', label: 'Offset Y (px)', type: 'number', placeholder: '2' },
      { id: 'blur', label: 'Blur (px)', type: 'number', placeholder: '4' },
      { id: 'color', label: 'Color', type: 'text', placeholder: 'rgba(0,0,0,0.5)' }
    ],
    run(inputs) {
      return { output: `text-shadow: ${inputs.x||2}px ${inputs.y||2}px ${inputs.blur||4}px ${inputs.color||'rgba(0,0,0,0.5)'};` };
    }
  },
  {
    id: 'border-radius-gen', name: 'CSS Border Radius Generator', category: 'web',
    description: 'Generate CSS border-radius for all 4 corners.',
    inputs: [
      { id: 'tl', label: 'Top-Left (px)', type: 'number', placeholder: '12' },
      { id: 'tr', label: 'Top-Right (px)', type: 'number', placeholder: '12' },
      { id: 'br', label: 'Bottom-Right (px)', type: 'number', placeholder: '12' },
      { id: 'bl', label: 'Bottom-Left (px)', type: 'number', placeholder: '12' }
    ],
    run(inputs) {
      return { output: `border-radius: ${inputs.tl||0}px ${inputs.tr||0}px ${inputs.br||0}px ${inputs.bl||0}px;` };
    }
  },
  {
    id: 'keyframes-gen', name: 'CSS @keyframes Animation Generator', category: 'web',
    description: 'Generate starter CSS @keyframes animation.',
    inputs: [
      { id: 'name', label: 'Animation Name', type: 'text', placeholder: 'fadeInUp', required: true },
      { id: 'dur', label: 'Duration (s)', type: 'number', step: '0.1', placeholder: '0.5' }
    ],
    run(inputs) {
      const n = inputs.name.trim(), d = inputs.dur || 0.5;
      return { output: `@keyframes ${n} {\n  from { opacity: 0; transform: translateY(12px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n.animated {\n  animation: ${n} ${d}s ease-out forwards;\n}` };
    }
  }
];

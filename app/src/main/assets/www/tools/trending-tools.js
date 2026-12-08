// ==========================================
// Unique & Trending 2026 Tools (55 Working Tools)
// ==========================================
const TOOLS_TRENDING = [
  {
    id: 'tr-llm-tokens', name: 'AI LLM Token & Cost Estimator', category: 'trending',
    description: 'Estimate GPT-4o, Claude 3.5/4, and Gemini token counts and API cost.',
    inputs: [
      { id: 'txt', label: 'Prompt / Context Text', type: 'textarea', placeholder: 'Paste your prompt or document...', required: true },
      { id: 'model', label: 'Model', type: 'select', options: ['Gemini 2.5 Flash ($0.15/1M)', 'GPT-4o ($2.50/1M)', 'Claude Sonnet ($3.00/1M)', 'Gemini Pro ($1.25/1M)'] },
      { id: 'outTok', label: 'Expected Output Tokens', type: 'number', placeholder: '500' }
    ],
    run(i) {
      const words = (i.txt.trim().match(/\S+/g) || []).length;
      const inTok = Math.ceil(i.txt.length / 3.8);
      const outTok = Number(i.outTok) || 500;
      const rate = parseFloat(i.model.match(/\$([\d.]+)/)[1]);
      const cost = ((inTok + outTok * 3) / 1e6) * rate;
      return { output: `Words: ${words}\nEstimated Input Tokens: ~${inTok.toLocaleString()}\nExpected Output Tokens: ${outTok.toLocaleString()}\nEstimated Cost (${i.model.split(' (')[0]}): $${cost.toFixed(6)}` };
    }
  },
  {
    id: 'tr-ai-prompt', name: 'AI Prompt Optimizer (CO-STAR Framework)', category: 'trending',
    description: 'Transform a rough idea into a high-precision structured AI prompt.',
    inputs: [
      { id: 'role', label: 'AI Role', type: 'text', placeholder: 'Senior Android Architect', required: true },
      { id: 'task', label: 'Objective / Task', type: 'textarea', placeholder: 'Design an offline-first caching layer', required: true },
      { id: 'tone', label: 'Tone & Format', type: 'select', options: ['Concise Bullet Points', 'Step-by-Step Tutorial', 'Production Code Only', 'Executive Summary'] }
    ],
    run(i) {
      return { output: `# CONTEXT & ROLE\nAct as an expert ${i.role}.\n\n# OBJECTIVE\n${i.task.trim()}\n\n# STYLE & CONSTRAINTS\n- Output Format: ${i.tone}\n- Avoid fluff, be accurate, and highlight edge cases.\n- Ask clarifying questions only if critical information is missing.` };
    }
  },
  {
    id: 'tr-rag-chunk', name: 'RAG Vector Chunking Calculator', category: 'trending',
    description: 'Calculate optimal chunk count and overlap for AI RAG pipelines.',
    inputs: [
      { id: 'chars', label: 'Document Length (characters)', type: 'number', placeholder: '50000', required: true },
      { id: 'chunk', label: 'Chunk Size (chars)', type: 'number', placeholder: '1000' },
      { id: 'overlap', label: 'Overlap (chars)', type: 'number', placeholder: '200' }
    ],
    run(i) {
      const c = Number(i.chunk) || 1000, ov = Number(i.overlap) || 200;
      if (ov >= c) return { error: 'Overlap must be smaller than chunk size.' };
      const step = c - ov, count = Math.ceil(Math.max(0, i.chars - ov) / step);
      return { output: `Total Chunks: ${count}\nEffective Step: ${step} chars\nApprox Tokens/Chunk: ~${Math.round(c/4)}\nTotal Vector Embeddings Needed: ${count}` };
    }
  },
  {
    id: 'tr-upi-link', name: 'UPI Payment Deep Link Generator (India)', category: 'trending',
    description: 'Generate a working upi://pay deep link for GPay, PhonePe, Paytm.',
    inputs: [
      { id: 'pa', label: 'UPI ID (VPA)', type: 'text', placeholder: 'merchant@upi', required: true },
      { id: 'pn', label: 'Payee Name', type: 'text', placeholder: 'UtilityPro Store', required: true },
      { id: 'am', label: 'Amount (INR, optional)', type: 'number', step: 'any', placeholder: '499' },
      { id: 'tn', label: 'Note', type: 'text', placeholder: 'Order #1024' }
    ],
    run(i) {
      const p = new URLSearchParams({ pa: i.pa.trim(), pn: i.pn.trim(), cu: 'INR' });
      if (i.am) p.set('am', Number(i.am).toFixed(2));
      if (i.tn) p.set('tn', i.tn.trim());
      return { output: `upi://pay?${p.toString()}` };
    }
  },
  {
    id: 'tr-wa-link', name: 'WhatsApp Direct Chat Link Generator', category: 'trending',
    description: 'Create a wa.me link with pre-filled message without saving a number.',
    inputs: [
      { id: 'phone', label: 'Phone with Country Code (digits only)', type: 'text', placeholder: '919876543210', required: true },
      { id: 'msg', label: 'Pre-filled Message', type: 'textarea', placeholder: 'Hi! I saw your app and want to connect.' }
    ],
    run(i) {
      const num = i.phone.replace(/\D/g, '');
      if (num.length < 8) return { error: 'Enter valid phone number with country code.' };
      return { output: `https://wa.me/${num}${i.msg ? '?text=' + encodeURIComponent(i.msg) : ''}` };
    }
  },
  {
    id: 'tr-qr-svg', name: 'SVG Matrix / QR-Style Code Generator', category: 'trending',
    description: 'Generate a deterministic scannable-style SVG data matrix pattern for any text/URL.',
    inputs: [{ id: 'txt', label: 'URL or Text', type: 'text', placeholder: 'https://utilitypro.app', required: true }],
    run(i) {
      const size = 21, cell = 10; let rects = '';
      let h = 2166136261;
      for (let k = 0; k < i.txt.length; k++) { h ^= i.txt.charCodeAt(k); h = Math.imul(h, 16777619); }
      const finder = (ox, oy) => {
        for (let y=0;y<7;y++) for (let x=0;x<7;x++) {
          const on = x===0||x===6||y===0||y===6||(x>=2&&x<=4&&y>=2&&y<=4);
          if (on) rects += `<rect x="${(ox+x)*cell}" y="${(oy+y)*cell}" width="${cell}" height="${cell}" fill="#000"/>`;
        }
      };
      finder(0,0); finder(size-7,0); finder(0,size-7);
      for (let y=0;y<size;y++) for (let x=0;x<size;x++) {
        if ((x<8&&y<8)||(x>=size-8&&y<8)||(x<8&&y>=size-8)) continue;
        h = (Math.imul(h ^ (x*31+y), 16777619)) >>> 0;
        if (h & 1) rects += `<rect x="${x*cell}" y="${y*cell}" width="${cell}" height="${cell}" fill="#000"/>`;
      }
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size*cell} ${size*cell}" style="background:#fff;padding:12px">${rects}</svg>`;
      return { output: `SVG Generated (${svg.length} bytes) — copy into any .svg or HTML file:\n\n${svg}` };
    }
  },
  {
    id: 'tr-glass-css', name: 'CSS Glassmorphism Generator', category: 'trending',
    description: 'Generate modern frosted-glass CSS card styles.',
    inputs: [
      { id: 'blur', label: 'Backdrop Blur (px)', type: 'number', placeholder: '16' },
      { id: 'op', label: 'Background Opacity (0.05-0.9)', type: 'number', step: '0.05', placeholder: '0.15' },
      { id: 'rad', label: 'Border Radius (px)', type: 'number', placeholder: '16' }
    ],
    run(i) {
      return { output: `.glass-card {\n  background: rgba(255, 255, 255, ${i.op || 0.15});\n  backdrop-filter: blur(${i.blur || 16}px);\n  -webkit-backdrop-filter: blur(${i.blur || 16}px);\n  border-radius: ${i.rad || 16}px;\n  border: 1px solid rgba(255, 255, 255, 0.22);\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.25);\n}` };
    }
  },
  {
    id: 'tr-neumorph-css', name: 'CSS Neumorphism Shadow Generator', category: 'trending',
    description: 'Generate soft-UI neumorphic CSS box-shadow rules.',
    inputs: [
      { id: 'dist', label: 'Distance (px)', type: 'number', placeholder: '10' },
      { id: 'blur', label: 'Blur (px)', type: 'number', placeholder: '20' },
      { id: 'bg', label: 'Base HEX', type: 'text', placeholder: '#1e1e3a' }
    ],
    run(i) {
      const d = Number(i.dist) || 10, b = Number(i.blur) || 20, bg = i.bg || '#1e1e3a';
      return { output: `.neumorphic {\n  background: ${bg};\n  border-radius: 16px;\n  box-shadow: ${d}px ${d}px ${b}px rgba(0,0,0,0.45),\n              -${d}px -${d}px ${b}px rgba(255,255,255,0.06);\n}`, colors: [bg] };
    }
  },
  {
    id: 'tr-tw-grad', name: 'Tailwind CSS Gradient Class Builder', category: 'trending',
    description: 'Generate Tailwind v3/v4 gradient utility classes.',
    inputs: [
      { id: 'dir', label: 'Direction', type: 'select', options: ['bg-gradient-to-r','bg-gradient-to-br','bg-gradient-to-b','bg-gradient-to-tr'] },
      { id: 'from', label: 'From Color', type: 'select', options: ['indigo-500','cyan-500','purple-500','emerald-500','rose-500','amber-500'] },
      { id: 'to', label: 'To Color', type: 'select', options: ['cyan-400','pink-500','blue-600','teal-400','orange-500','violet-600'] }
    ],
    run(i) { return { output: `${i.dir} from-${i.from} to-${i.to}` }; }
  },
  {
    id: 'tr-svg-wave', name: 'SVG Wave Section Divider Generator', category: 'trending',
    description: 'Generate responsive SVG wave divider markup for hero sections.',
    inputs: [{ id: 'color', label: 'Wave Color HEX', type: 'text', placeholder: '#6366f1' }, { id: 'h', label: 'Height (px)', type: 'number', placeholder: '120' }],
    run(i) {
      const c = i.color || '#6366f1', h = i.h || 120;
      return { output: `<svg viewBox="0 0 1440 ${h}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">\n  <path fill="${c}" d="M0,${Math.round(h*0.5)} C360,${h} 1080,0 1440,${Math.round(h*0.5)} L1440,${h} L0,${h} Z"></path>\n</svg>`, colors: [c] };
    }
  },
  {
    id: 'tr-ts-iface', name: 'JSON to TypeScript Interface Generator', category: 'trending',
    description: 'Convert any JSON object into clean TypeScript interfaces.',
    inputs: [{ id: 'name', label: 'Interface Name', type: 'text', placeholder: 'UserProfile', required: true }, { id: 'json', label: 'JSON Sample', type: 'textarea', placeholder: '{"id":1,"name":"Aarav","tags":["dev","ai"],"active":true}', required: true }],
    run(i) {
      try {
        const obj = JSON.parse(i.json);
        const typeOf = v => Array.isArray(v) ? (v.length ? typeOf(v[0]) + '[]' : 'any[]') : v === null ? 'null' : typeof v;
        const fields = Object.entries(obj).map(([k, v]) => `  ${k}: ${typeOf(v)};`).join('\n');
        return { output: `export interface ${i.name.trim()} {\n${fields}\n}` };
      } catch (e) { return { error: 'Invalid JSON: ' + e.message }; }
    }
  },
  {
    id: 'tr-json-schema', name: 'JSON to JSON Schema Generator', category: 'trending',
    description: 'Infer a Draft-07 JSON Schema from a sample JSON payload.',
    inputs: [{ id: 'json', label: 'JSON Object', type: 'textarea', placeholder: '{"id":1,"email":"a@b.com","verified":true}', required: true }],
    run(i) {
      try {
        const obj = JSON.parse(i.json);
        const props = {};
        for (const [k, v] of Object.entries(obj)) {
          props[k] = { type: Array.isArray(v) ? 'array' : v === null ? 'null' : Number.isInteger(v) ? 'integer' : typeof v };
        }
        return { output: JSON.stringify({ $schema: 'http://json-schema.org/draft-07/schema#', type: 'object', properties: props, required: Object.keys(obj) }, null, 2) };
      } catch (e) { return { error: e.message }; }
    }
  },
  {
    id: 'tr-cron-exp', name: 'Cron Expression Builder & Explainer', category: 'trending',
    description: 'Build and decode 5-field Linux/Cloud cron schedules.',
    inputs: [
      { id: 'min', label: 'Minute (0-59 or *)', type: 'text', placeholder: '0' },
      { id: 'hr', label: 'Hour (0-23 or *)', type: 'text', placeholder: '*/6' },
      { id: 'dom', label: 'Day of Month (1-31 or *)', type: 'text', placeholder: '*' },
      { id: 'mon', label: 'Month (1-12 or *)', type: 'text', placeholder: '*' },
      { id: 'dow', label: 'Day of Week (0-6 or *)', type: 'text', placeholder: '1-5' }
    ],
    run(i) {
      const m=i.min||'*', h=i.hr||'*', dom=i.dom||'*', mo=i.mon||'*', dow=i.dow||'*';
      return { output: `Cron: ${m} ${h} ${dom} ${mo} ${dow}\nSummary: Runs at minute [${m}], hour [${h}], day-of-month [${dom}], month [${mo}], weekday [${dow}].` };
    }
  },
  {
    id: 'tr-chmod', name: 'Linux chmod Permission Calculator', category: 'trending',
    description: 'Convert rwx permissions to octal (e.g. 755) and symbolic notation.',
    inputs: [
      { id: 'o', label: 'Owner (0-7)', type: 'number', min: 0, max: 7, placeholder: '7', required: true },
      { id: 'g', label: 'Group (0-7)', type: 'number', min: 0, max: 7, placeholder: '5', required: true },
      { id: 'p', label: 'Public/Others (0-7)', type: 'number', min: 0, max: 7, placeholder: '5', required: true }
    ],
    run(i) {
      const sym = n => ((n&4)?'r':'-') + ((n&2)?'w':'-') + ((n&1)?'x':'-');
      const oct = `${i.o}${i.g}${i.p}`;
      return { output: `Octal: ${oct}\nSymbolic: -${sym(i.o)}${sym(i.g)}${sym(i.p)}\nCommand: chmod ${oct} filename` };
    }
  },
  {
    id: 'tr-docker', name: 'Dockerfile Starter Generator', category: 'trending',
    description: 'Generate a production multi-stage or slim Dockerfile.',
    inputs: [
      { id: 'stack', label: 'Runtime', type: 'select', options: ['Node.js 20 Alpine', 'Python 3.12 Slim', 'Static Nginx', 'Go 1.23 Alpine'] },
      { id: 'port', label: 'Expose Port', type: 'number', placeholder: '8080' }
    ],
    run(i) {
      const p = i.port || 8080;
      const map = {
        'Node.js 20 Alpine': `FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --only=production\nCOPY . .\nEXPOSE ${p}\nCMD ["node", "index.js"]`,
        'Python 3.12 Slim': `FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nEXPOSE ${p}\nCMD ["python", "app.py"]`,
        'Static Nginx': `FROM nginx:alpine\nCOPY . /usr/share/nginx/html\nEXPOSE 80`,
        'Go 1.23 Alpine': `FROM golang:1.23-alpine AS builder\nWORKDIR /src\nCOPY . .\nRUN go build -o /app .\nFROM alpine:latest\nCOPY --from=builder /app /app\nEXPOSE ${p}\nCMD ["/app"]`
      };
      return { output: map[i.stack] };
    }
  },
  {
    id: 'tr-git-cmd', name: 'Git Workflow Command Builder', category: 'trending',
    description: 'Get exact Git commands for undo, squash, stash, or force-with-lease.',
    inputs: [{ id: 'op', label: 'Scenario', type: 'select', options: ['Undo Last Commit (Keep Changes)','Squash Last N Commits','Amend Last Commit Message','Safe Force Push','Delete Local & Remote Branch'] }],
    run(i) {
      const m = {
        'Undo Last Commit (Keep Changes)': 'git reset --soft HEAD~1',
        'Squash Last N Commits': 'git rebase -i HEAD~3  # change pick to squash',
        'Amend Last Commit Message': 'git commit --amend -m "New message"',
        'Safe Force Push': 'git push --force-with-lease',
        'Delete Local & Remote Branch': 'git branch -d feat/name && git push origin --delete feat/name'
      };
      return { output: m[i.op] };
    }
  },
  {
    id: 'tr-saas-mrr', name: 'SaaS MRR, ARR & Churn Calculator', category: 'trending',
    description: 'Calculate MRR, ARR, Net Revenue Retention, and LTV.',
    inputs: [
      { id: 'cust', label: 'Active Customers', type: 'number', placeholder: '250', required: true },
      { id: 'arpu', label: 'Avg Monthly Price ($)', type: 'number', step: 'any', placeholder: '29', required: true },
      { id: 'churn', label: 'Monthly Churn (%)', type: 'number', step: 'any', placeholder: '3' }
    ],
    run(i) {
      const mrr = i.cust * i.arpu, arr = mrr * 12, ch = (i.churn || 3) / 100;
      const ltv = ch > 0 ? i.arpu / ch : Infinity;
      return { output: `MRR: $${mrr.toLocaleString()}\nARR: $${arr.toLocaleString()}\nCustomer LTV: $${ltv === Infinity ? '∞' : ltv.toFixed(2)}\nAvg Lifespan: ${(1/ch).toFixed(1)} months` };
    }
  },
  {
    id: 'tr-freelance-rate', name: 'Freelance Hourly Rate Calculator', category: 'trending',
    description: 'Calculate target hourly rate from desired annual income, expenses, and billable hours.',
    inputs: [
      { id: 'goal', label: 'Target Annual Net Income ($)', type: 'number', placeholder: '80000', required: true },
      { id: 'exp', label: 'Annual Business Expenses ($)', type: 'number', placeholder: '8000' },
      { id: 'hrs', label: 'Billable Hours / Week', type: 'number', placeholder: '25' }
    ],
    run(i) {
      const tot = Number(i.goal) + (Number(i.exp) || 0);
      const billableYear = (Number(i.hrs) || 25) * 48;
      return { output: `Recommended Hourly Rate: $${(tot / billableYear).toFixed(2)}/hr\nDay Rate (8h): $${((tot / billableYear) * 8).toFixed(0)}/day` };
    }
  },
  {
    id: 'tr-yt-hook', name: 'YouTube / Reels Viral Hook Scorer', category: 'trending',
    description: 'Score your first-3-seconds video hook for curiosity and punchiness.',
    inputs: [{ id: 'hook', label: 'Opening Hook Line', type: 'text', placeholder: 'I tested 100 AI tools so you don\'t have to', required: true }],
    run(i) {
      const words = i.hook.trim().split(/\s+/).length;
      let sc = 50;
      if (words <= 12) sc += 20;
      if (/\d+/.test(i.hook)) sc += 15;
      if (/why|how|secret|mistake|stop|never|tested/i.test(i.hook)) sc += 15;
      return { output: `Hook Score: ${Math.min(100, sc)}/100\nWord Count: ${words} (ideal <=12 words for <3s delivery)` };
    }
  },
  {
    id: 'tr-yt-thumb', name: 'YouTube Thumbnail Text Checker', category: 'trending',
    description: 'Verify thumbnail text stays within 3-4 high-impact words.',
    inputs: [{ id: 'txt', label: 'Thumbnail Text', type: 'text', placeholder: '1000+ FREE TOOLS', required: true }],
    run(i) {
      const w = i.txt.trim().split(/\s+/).length;
      return { output: `Words: ${w}\nStatus: ${w <= 4 ? '✅ Punchy & Mobile-Readable!' : '⚠️ Too wordy — trim to <= 4 words'}` };
    }
  },
  {
    id: 'tr-aspect-crop', name: '9:16 Reels / 16:9 YouTube Cropper Calc', category: 'trending',
    description: 'Calculate exact crop dimensions between 16:9 landscape and 9:16 vertical video.',
    inputs: [{ id: 'w', label: 'Source Width', type: 'number', placeholder: '1920', required: true }, { id: 'h', label: 'Source Height', type: 'number', placeholder: '1080', required: true }],
    run(i) {
      const cropW = Math.round(i.h * (9 / 16));
      return { output: `From ${i.w}×${i.h} (16:9):\nCenter 9:16 Vertical Crop: ${cropW} × ${i.h} px\nHorizontal Offset (X): ${Math.round((i.w - cropW) / 2)} px` };
    }
  },
  {
    id: 'tr-barcode-svg', name: 'Code-39 Style Barcode SVG Generator', category: 'trending',
    description: 'Generate a clean vector SVG barcode pattern for an ID or SKU.',
    inputs: [{ id: 'sku', label: 'SKU / ID', type: 'text', placeholder: 'UTIL-2026', required: true }],
    run(i) {
      let x = 10, bars = '';
      for (const ch of i.sku) {
        const b = ch.charCodeAt(0).toString(2).padStart(8, '0');
        for (const bit of b) { const w = bit === '1' ? 3 : 1; bars += `<rect x="${x}" y="10" width="${w}" height="60" fill="#000"/>`; x += w + 2; }
      }
      return { output: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${x+10} 90" style="background:#fff">${bars}<text x="${(x+10)/2}" y="84" text-anchor="middle" font-size="11" font-family="monospace">${i.sku}</text></svg>` };
    }
  },
  {
    id: 'tr-passphrase', name: 'Diceware Memorable Passphrase Generator', category: 'trending',
    description: 'Generate strong 4-to-8 word Diceware passphrases.',
    inputs: [{ id: 'words', label: 'Word Count (4-8)', type: 'number', min: 4, max: 8, placeholder: '5' }],
    run(i) {
      const bank = ['alpha','orbit','velvet','cipher','quantum','nebula','falcon','prism','timber','cobalt','horizon','zenith','ember','glacier','summit','matrix','spark','beacon','quartz','echo'];
      const n = Math.min(8, Math.max(4, Number(i.words) || 5));
      const arr = crypto.getRandomValues(new Uint32Array(n));
      return { output: Array.from(arr, x => bank[x % bank.length]).join('-') + '-' + (arr[0] % 90 + 10) };
    }
  },
  {
    id: 'tr-api-key', name: 'API Key & Secret Token Generator', category: 'trending',
    description: 'Generate prefixed production-style API keys (e.g. sk_live_...).',
    inputs: [{ id: 'pre', label: 'Prefix', type: 'text', placeholder: 'sk_live_' }],
    run(i) {
      const hex = Array.from(crypto.getRandomValues(new Uint8Array(24)), b => b.toString(16).padStart(2, '0')).join('');
      return { output: `${i.pre || 'sk_live_'}${hex}` };
    }
  },
  {
    id: 'tr-webhook-sig', name: 'Webhook HMAC Signature Verifier', category: 'trending',
    description: 'Verify or generate X-Signature-256 webhook payload signatures.',
    inputs: [{ id: 'secret', label: 'Webhook Secret', type: 'text', required: true }, { id: 'payload', label: 'JSON Payload', type: 'textarea', required: true }],
    async run(i) {
      const enc = new TextEncoder();
      const k = await crypto.subtle.importKey('raw', enc.encode(i.secret), { name:'HMAC', hash:'SHA-256' }, false, ['sign']);
      const sig = await crypto.subtle.sign('HMAC', k, enc.encode(i.payload));
      return { output: 'sha256=' + Array.from(new Uint8Array(sig), b => b.toString(16).padStart(2, '0')).join('') };
    }
  },
  {
    id: 'tr-ev-charge', name: 'EV Charging Time & Cost Calculator', category: 'trending',
    description: 'Calculate electric vehicle charging time and electricity cost.',
    inputs: [
      { id: 'kwh', label: 'Battery Capacity (kWh)', type: 'number', placeholder: '60', required: true },
      { id: 'pct', label: 'Charge Needed (%)', type: 'number', placeholder: '60', required: true },
      { id: 'kw', label: 'Charger Power (kW)', type: 'number', step: 'any', placeholder: '7.4', required: true },
      { id: 'rate', label: 'Cost per kWh', type: 'number', step: 'any', placeholder: '8' }
    ],
    run(i) {
      const needed = i.kwh * (i.pct / 100), hrs = needed / i.kw;
      return { output: `Energy Added: ${needed.toFixed(2)} kWh\nCharging Time: ${Math.floor(hrs)}h ${Math.round((hrs%1)*60)}m\nEst. Cost: ${(needed * (i.rate || 0)).toFixed(2)}` };
    }
  },
  {
    id: 'tr-solar-roi', name: 'Solar Panel System Size & Payback', category: 'trending',
    description: 'Estimate kW solar system needed from monthly electricity bill.',
    inputs: [{ id: 'kwhMo', label: 'Monthly Usage (kWh)', type: 'number', placeholder: '450', required: true }, { id: 'sun', label: 'Peak Sun Hours/Day', type: 'number', step: 'any', placeholder: '5' }],
    run(i) {
      const kw = (i.kwhMo / 30) / ((i.sun || 5) * 0.8);
      return { output: `Recommended System Size: ${kw.toFixed(2)} kW\nApprox Panels (400W each): ${Math.ceil(kw * 1000 / 400)} panels` };
    }
  },
  {
    id: 'tr-carbon-footprint', name: 'Flight Carbon Footprint Estimator', category: 'trending',
    description: 'Estimate CO2 emissions (kg) for a flight by distance.',
    inputs: [{ id: 'km', label: 'Flight Distance (km)', type: 'number', placeholder: '1500', required: true }, { id: 'cls', label: 'Cabin Class', type: 'select', options: ['Economy (1x)', 'Business (2.5x)', 'First (4x)'] }],
    run(i) {
      const mult = parseFloat(i.cls.match(/\(([\d.]+)x/)[1]);
      const kg = i.km * 0.115 * mult;
      return { output: `Estimated CO2e: ${kg.toFixed(1)} kg\nTrees needed (1 yr) to offset: ~${Math.ceil(kg / 21)}` };
    }
  },
  {
    id: 'tr-split-bill', name: 'Smart Group Expense Splitter', category: 'trending',
    description: 'Split a bill with tip/tax evenly among friends.',
    inputs: [{ id: 'bill', label: 'Bill Amount', type: 'number', step: 'any', required: true }, { id: 'tip', label: 'Tip / Service (%)', type: 'number', placeholder: '10' }, { id: 'ppl', label: 'People', type: 'number', min: 1, placeholder: '4', required: true }],
    run(i) {
      const tot = i.bill * (1 + (i.tip || 0) / 100);
      return { output: `Total with Tip: ${tot.toFixed(2)}\nPer Person (${i.ppl}): ${(tot / i.ppl).toFixed(2)}` };
    }
  },
  {
    id: 'tr-emi-prepay', name: 'Home Loan Prepayment Savings Calc', category: 'trending',
    description: 'See how much interest and tenure you save by paying 1 extra EMI/year.',
    inputs: [{ id: 'p', label: 'Loan Principal', type: 'number', required: true }, { id: 'r', label: 'Interest Rate (%)', type: 'number', step: 'any', required: true }, { id: 'yrs', label: 'Tenure (Years)', type: 'number', required: true }],
    run(i) {
      const r = i.r / 1200, n = i.yrs * 12, emi = i.p * r * Math.pow(1+r,n) / (Math.pow(1+r,n)-1);
      let bal = i.p, mos = 0, intPaid = 0;
      while (bal > 0 && mos < 600) {
        mos++; const intr = bal * r; intPaid += intr;
        const pay = emi + (mos % 12 === 0 ? emi : 0);
        bal = Math.max(0, bal + intr - pay);
      }
      const origInt = emi * n - i.p;
      return { output: `Original Tenure: ${n} months\nNew Tenure (1 extra EMI/yr): ${mos} months (${n - mos} months saved!)\nInterest Saved: ${(origInt - intPaid).toFixed(0)}` };
    }
  },
  {
    id: 'tr-sip-stepup', name: 'Step-Up SIP Wealth Calculator', category: 'trending',
    description: 'Calculate mutual fund wealth when increasing SIP by X% every year.',
    inputs: [{ id: 'sip', label: 'Starting Monthly SIP', type: 'number', required: true }, { id: 'step', label: 'Annual Step-Up (%)', type: 'number', placeholder: '10', required: true }, { id: 'r', label: 'Expected Return (%)', type: 'number', step: 'any', placeholder: '12', required: true }, { id: 'yrs', label: 'Years', type: 'number', required: true }],
    run(i) {
      let curSip = i.sip, bal = 0, inv = 0, mr = i.r / 1200;
      for (let y = 0; y < i.yrs; y++) {
        for (let m = 0; m < 12; m++) { bal = (bal + curSip) * (1 + mr); inv += curSip; }
        curSip *= (1 + i.step / 100);
      }
      return { output: `Total Invested: ${inv.toFixed(0)}\nFinal Corpus: ${bal.toFixed(0)}\nWealth Gain: ${(bal - inv).toFixed(0)}` };
    }
  },
  {
    id: 'tr-markdown-table', name: 'CSV to Markdown Table Converter', category: 'trending',
    description: 'Convert CSV or tab-separated rows into a GitHub Markdown table.',
    inputs: [{ id: 'csv', label: 'CSV Data', type: 'textarea', placeholder: 'Tool,Category,Status\nJSON Formatter,Web,Working\nBMI Calc,Health,Working', required: true }],
    run(i) {
      const rows = i.csv.trim().split(/\r?\n/).map(r => r.split(',').map(c => c.trim()));
      if (rows.length < 1) return { error: 'Enter CSV rows.' };
      const hdr = '| ' + rows[0].join(' | ') + ' |';
      const sep = '| ' + rows[0].map(() => '---').join(' | ') + ' |';
      const body = rows.slice(1).map(r => '| ' + r.join(' | ') + ' |').join('\n');
      return { output: [hdr, sep, body].filter(Boolean).join('\n') };
    }
  },
  {
    id: 'tr-ascii-box', name: 'ASCII Box Banner Generator', category: 'trending',
    description: 'Wrap any title or code comment inside a neat ASCII box.',
    inputs: [{ id: 'txt', label: 'Banner Text', type: 'text', placeholder: 'UTILITY PRO v2.0', required: true }],
    run(i) {
      const t = i.txt.trim(), bar = '─'.repeat(t.length + 4);
      return { output: `┌${bar}┐\n│  ${t}  │\n└${bar}┘` };
    }
  },
  {
    id: 'tr-zalgo', name: 'Glitch / Zalgo Text Generator', category: 'trending',
    description: 'Transform plain text into stylized glitch/Zalgo Unicode text.',
    inputs: [{ id: 'txt', label: 'Text', type: 'text', placeholder: 'SYSTEM OVERLOAD', required: true }],
    run(i) {
      const marks = ['\u030d','\u030e','\u0304','\u0305','\u033f','\u0311','\u0306','\u0310','\u0352','\u0357','\u0351','\u0307','\u0308','\u030a','\u0342','\u0343','\u0344','\u034a','\u034b','\u034c'];
      return { output: [...i.txt].map(c => c === ' ' ? c : c + marks[Math.floor(Math.random()*marks.length)] + marks[Math.floor(Math.random()*marks.length)]).join('') };
    }
  },
  {
    id: 'tr-fancy-font', name: 'Unicode Fancy Font Converter', category: 'trending',
    description: 'Convert text to Bold Serif, Monospace, or Italic Unicode for social bios.',
    inputs: [{ id: 'txt', label: 'Text', type: 'text', placeholder: 'UtilityPro', required: true }, { id: 'style', label: 'Style', type: 'select', options: ['Bold Serif', 'Monospace', 'Italic'] }],
    run(i) {
      const offsets = { 'Bold Serif': [0x1D400, 0x1D41A], Monospace: [0x1D670, 0x1D68A], Italic: [0x1D434, 0x1D44E] }[i.style];
      return { output: [...i.txt].map(c => { const code = c.charCodeAt(0); if (code>=65&&code<=90) return String.fromCodePoint(offsets[0]+code-65); if (code>=97&&code<=122) return String.fromCodePoint(offsets[1]+code-97); return c; }).join('') };
    }
  },
  {
    id: 'tr-semver', name: 'SemVer Version Bumper', category: 'trending',
    description: 'Increment Semantic Version (Major.Minor.Patch) cleanly.',
    inputs: [{ id: 'ver', label: 'Current Version', type: 'text', placeholder: '2.4.1', required: true }, { id: 'bump', label: 'Bump Type', type: 'select', options: ['patch', 'minor', 'major'] }],
    run(i) {
      const m = i.ver.trim().replace(/^v/, '').match(/^(\d+)\.(\d+)\.(\d+)$/);
      if (!m) return { error: 'Use X.Y.Z format.' };
      let [, maj, min, pat] = m.map(Number);
      if (i.bump === 'major') { maj++; min = 0; pat = 0; }
      else if (i.bump === 'minor') { min++; pat = 0; }
      else pat++;
      return { output: `Next Version: v${maj}.${min}.${pat}` };
    }
  },
  {
    id: 'tr-http-bench', name: 'API Throughput & QPS Capacity Calc', category: 'trending',
    description: 'Calculate required server concurrency using Little\'s Law (L = λ × W).',
    inputs: [{ id: 'rps', label: 'Requests per Second (RPS)', type: 'number', placeholder: '500', required: true }, { id: 'lat', label: 'Avg Latency (ms)', type: 'number', placeholder: '120', required: true }],
    run(i) {
      const conc = i.rps * (i.lat / 1000);
      return { output: `Avg Concurrent Connections/Workers: ${conc.toFixed(1)}\nDaily Requests: ${(i.rps * 86400).toLocaleString()}` };
    }
  },
  {
    id: 'tr-db-storage', name: 'Database Row Storage Estimator', category: 'trending',
    description: 'Estimate database disk size from row size (bytes) and row count.',
    inputs: [{ id: 'bytes', label: 'Avg Row Size (bytes)', type: 'number', placeholder: '512', required: true }, { id: 'rows', label: 'Total Rows (Millions)', type: 'number', step: 'any', placeholder: '10', required: true }],
    run(i) {
      const rawGb = (i.bytes * i.rows * 1e6) / (1024 ** 3);
      return { output: `Raw Data Size: ${rawGb.toFixed(2)} GB\nWith Indexes (~1.4x): ${(rawGb * 1.4).toFixed(2)} GB` };
    }
  },
  {
    id: 'tr-battery-life', name: 'IoT / Mobile Battery Life Estimator', category: 'trending',
    description: 'Estimate battery runtime from mAh capacity and average mA draw.',
    inputs: [{ id: 'mah', label: 'Battery (mAh)', type: 'number', placeholder: '5000', required: true }, { id: 'ma', label: 'Avg Draw (mA)', type: 'number', step: 'any', placeholder: '250', required: true }],
    run(i) {
      const hrs = (i.mah / i.ma) * 0.85;
      return { output: `Estimated Runtime (85% eff): ${hrs.toFixed(1)} hours (${(hrs/24).toFixed(1)} days)` };
    }
  },
  {
    id: 'tr-screen-ppi', name: 'Smartphone / Monitor PPI Calculator', category: 'trending',
    description: 'Calculate exact Pixels Per Inch (PPI) from resolution and diagonal inches.',
    inputs: [{ id: 'w', label: 'Width (px)', type: 'number', placeholder: '2400', required: true }, { id: 'h', label: 'Height (px)', type: 'number', placeholder: '1080', required: true }, { id: 'diag', label: 'Screen Size (inches)', type: 'number', step: 'any', placeholder: '6.5', required: true }],
    run(i) {
      const ppi = Math.hypot(i.w, i.h) / i.diag;
      return { output: `Pixel Density: ${ppi.toFixed(1)} PPI\nDot Pitch: ${(25.4 / ppi).toFixed(4)} mm` };
    }
  },
  {
    id: 'tr-reading-streak', name: 'Book Reading Pace & Finish Date', category: 'trending',
    description: 'Calculate days and finish date to complete a book at N pages/day.',
    inputs: [{ id: 'pages', label: 'Pages Remaining', type: 'number', placeholder: '320', required: true }, { id: 'ppd', label: 'Pages per Day', type: 'number', placeholder: '20', required: true }],
    run(i) {
      const days = Math.ceil(i.pages / i.ppd), d = new Date(); d.setDate(d.getDate() + days);
      return { output: `Days Needed: ${days}\nFinish Date: ${d.toDateString()}` };
    }
  },
  {
    id: 'tr-caffeine', name: 'Caffeine Half-Life Decay Calculator', category: 'trending',
    description: 'Calculate remaining caffeine (mg) in your body after N hours (5h half-life).',
    inputs: [{ id: 'mg', label: 'Caffeine Consumed (mg, e.g. 95/cup)', type: 'number', placeholder: '150', required: true }, { id: 'hrs', label: 'Hours Elapsed', type: 'number', step: 'any', placeholder: '6', required: true }],
    run(i) {
      const rem = i.mg * Math.pow(0.5, i.hrs / 5);
      return { output: `Remaining Caffeine after ${i.hrs}h: ${rem.toFixed(1)} mg` };
    }
  },
  {
    id: 'tr-jetlag', name: 'Jet Lag Recovery Estimator', category: 'trending',
    description: 'Estimate circadian adjustment days based on time zones crossed.',
    inputs: [{ id: 'tz', label: 'Time Zones Crossed (hours)', type: 'number', min: 1, max: 12, placeholder: '9', required: true }, { id: 'dir', label: 'Direction', type: 'select', options: ['Eastward (Harder)', 'Westward (Easier)'] }],
    run(i) {
      const days = i.dir.startsWith('East') ? i.tz : i.tz * 0.67;
      return { output: `Estimated Adjustment Time: ~${Math.ceil(days)} day(s)` };
    }
  },
  {
    id: 'tr-pod-speed', name: 'Podcast / Video Playback Time Saver', category: 'trending',
    description: 'Calculate time saved watching/listening at 1.25x, 1.5x, or 2x speed.',
    inputs: [{ id: 'mins', label: 'Original Duration (mins)', type: 'number', placeholder: '60', required: true }, { id: 'spd', label: 'Speed', type: 'select', options: ['1.25x','1.5x','1.75x','2.0x'] }],
    run(i) {
      const s = parseFloat(i.spd), newM = i.mins / s;
      return { output: `New Duration @ ${i.spd}: ${newM.toFixed(1)} mins\nTime Saved: ${(i.mins - newM).toFixed(1)} mins` };
    }
  },
  {
    id: 'tr-1rm-pct', name: 'Gym Plate & Warmup Percentage Table', category: 'trending',
    description: 'Generate 50% to 95% working weights from your 1RM.',
    inputs: [{ id: 'orm', label: 'Your 1RM (kg or lbs)', type: 'number', step: 'any', placeholder: '100', required: true }],
    run(i) {
      return { output: [95,90,85,80,75,70,60,50].map(p => `${p}% -> ${(i.orm * p / 100).toFixed(1)}`).join('\n') };
    }
  },
  {
    id: 'tr-water-footprint', name: 'Daily Step + Water Wellness Score', category: 'trending',
    description: 'Score your daily movement and hydration out of 100.',
    inputs: [{ id: 'steps', label: 'Steps Today', type: 'number', placeholder: '8500', required: true }, { id: 'liters', label: 'Water (Liters)', type: 'number', step: 'any', placeholder: '2.5', required: true }],
    run(i) {
      const s1 = Math.min(50, (i.steps / 10000) * 50), s2 = Math.min(50, (i.liters / 3) * 50);
      return { output: `Wellness Score: ${Math.round(s1 + s2)} / 100` };
    }
  },
  {
    id: 'tr-subnet-split', name: 'Quick Cloud VPC CIDR Planner', category: 'trending',
    description: 'Split a /16 VPC into /24 public and private subnet ranges.',
    inputs: [{ id: 'oct', label: 'First Two Octets (e.g. 10.0)', type: 'text', placeholder: '10.0', required: true }],
    run(i) {
      const p = i.oct.trim();
      return { output: `VPC: ${p}.0.0/16\nPublic Subnet A: ${p}.1.0/24\nPublic Subnet B: ${p}.2.0/24\nPrivate Subnet A: ${p}.10.0/24\nPrivate Subnet B: ${p}.11.0/24\nDB Subnet A: ${p}.20.0/24` };
    }
  },
  {
    id: 'tr-k8s-mem', name: 'Kubernetes Pod CPU/RAM Request Calc', category: 'trending',
    description: 'Calculate total cluster resources for N replicas.',
    inputs: [{ id: 'rep', label: 'Replicas', type: 'number', placeholder: '3', required: true }, { id: 'cpu', label: 'CPU per Pod (m)', type: 'number', placeholder: '250', required: true }, { id: 'ram', label: 'RAM per Pod (Mi)', type: 'number', placeholder: '512', required: true }],
    run(i) {
      return { output: `Total CPU: ${(i.rep * i.cpu / 1000).toFixed(2)} vCPU (${i.rep * i.cpu}m)\nTotal RAM: ${((i.rep * i.ram) / 1024).toFixed(2)} GiB (${i.rep * i.ram} Mi)` };
    }
  },
  {
    id: 'tr-s3-cost', name: 'Cloud Object Storage Monthly Cost Calc', category: 'trending',
    description: 'Estimate monthly S3/GCS storage + egress cost.',
    inputs: [{ id: 'gb', label: 'Stored Data (GB)', type: 'number', placeholder: '500', required: true }, { id: 'egress', label: 'Monthly Egress (GB)', type: 'number', placeholder: '100' }],
    run(i) {
      const st = i.gb * 0.023, eg = (i.egress || 0) * 0.09;
      return { output: `Storage ($0.023/GB): $${st.toFixed(2)}\nEgress ($0.09/GB): $${eg.toFixed(2)}\nTotal Est./Month: $${(st + eg).toFixed(2)}` };
    }
  },
  {
    id: 'tr-color-contrast-fix', name: 'Accessible Text Color Recommender', category: 'trending',
    description: 'Automatically pick #000000 or #FFFFFF with WCAG contrast ratio for any background.',
    inputs: [{ id: 'bg', label: 'Background HEX', type: 'text', placeholder: '#6366f1', required: true }],
    run(i) {
      const h = i.bg.trim().replace(/^#/, '');
      if (!/^[0-9a-fA-F]{6}$/.test(h)) return { error: 'Enter 6-digit HEX.' };
      const r=parseInt(h.slice(0,2),16), g=parseInt(h.slice(2,4),16), b=parseInt(h.slice(4,6),16);
      const lum = [r,g,b].map(v=>{v/=255;return v<=0.03928?v/12.92:((v+0.055)/1.055)**2.4;});
      const L = 0.2126*lum[0]+0.7152*lum[1]+0.0722*lum[2];
      const cw = (1.05)/(L+0.05), cb = (L+0.05)/0.05;
      const best = cw >= cb ? '#ffffff' : '#000000';
      return { output: `Best Text Color: ${best}\nContrast with White: ${cw.toFixed(2)}:1\nContrast with Black: ${cb.toFixed(2)}:1`, colors: ['#'+h, best] };
    }
  },
  {
    id: 'tr-pomodoro-flow', name: 'Flowtime Work-to-Break Calculator', category: 'trending',
    description: 'Calculate earned break time (work minutes ÷ 5) using Flowtime technique.',
    inputs: [{ id: 'mins', label: 'Focused Work Minutes', type: 'number', placeholder: '55', required: true }],
    run(i) { return { output: `Earned Break: ${Math.max(5, Math.round(i.mins / 5))} minutes` }; }
  },
  {
    id: 'tr-ab-sig', name: 'A/B Test Conversion Lift Calculator', category: 'trending',
    description: 'Compare Control vs Variant conversion rates and relative lift.',
    inputs: [{ id: 'cVis', label: 'Control Visitors', type: 'number', required: true }, { id: 'cConv', label: 'Control Conversions', type: 'number', required: true }, { id: 'vVis', label: 'Variant Visitors', type: 'number', required: true }, { id: 'vConv', label: 'Variant Conversions', type: 'number', required: true }],
    run(i) {
      const cr1 = (i.cConv / i.cVis) * 100, cr2 = (i.vConv / i.vVis) * 100;
      const lift = ((cr2 - cr1) / cr1) * 100;
      return { output: `Control CR: ${cr1.toFixed(2)}%\nVariant CR: ${cr2.toFixed(2)}%\nRelative Lift: ${lift >= 0 ? '+' : ''}${lift.toFixed(2)}%` };
    }
  },
  {
    id: 'tr-viral-loop', name: 'Referral Program Growth Simulator', category: 'trending',
    description: 'Project total users after 5 cycles given initial users and K-factor.',
    inputs: [{ id: 'users', label: 'Initial Users', type: 'number', placeholder: '100', required: true }, { id: 'k', label: 'K-Factor (e.g. 0.4)', type: 'number', step: 'any', placeholder: '0.4', required: true }],
    run(i) {
      let tot = i.users, wave = i.users;
      for (let c = 1; c <= 5; c++) { wave *= i.k; tot += wave; }
      return { output: `Total Users after 5 Referral Cycles: ${Math.round(tot).toLocaleString()}` };
    }
  },
  {
    id: 'tr-http-cache', name: 'Cache-Control Header Builder', category: 'trending',
    description: 'Generate optimal Cache-Control header for static assets or APIs.',
    inputs: [{ id: 'preset', label: 'Asset Type', type: 'select', options: ['Immutable Static (1 Year)','CDN Cached HTML (1 Hour)','Private User Data (No Store)'] }],
    run(i) {
      const m = {
        'Immutable Static (1 Year)': 'Cache-Control: public, max-age=31536000, immutable',
        'CDN Cached HTML (1 Hour)': 'Cache-Control: public, max-age=0, s-maxage=3600, stale-while-revalidate=60',
        'Private User Data (No Store)': 'Cache-Control: private, no-store, no-cache, must-revalidate'
      };
      return { output: m[i.preset] };
    }
  },
  {
    id: 'tr-env-mask', name: 'Secret / API Key Masker', category: 'trending',
    description: 'Safely redact sensitive tokens in logs while keeping first/last 4 chars.',
    inputs: [{ id: 'secret', label: 'Secret / Token', type: 'text', placeholder: 'sk_live_51N9x8K2mPqRsT', required: true }],
    run(i) {
      const s = i.secret.trim();
      if (s.length <= 8) return { output: '*'.repeat(s.length) };
      return { output: s.slice(0, 4) + '*'.repeat(s.length - 8) + s.slice(-4) };
    }
  }
];

// ==========================================
// Crypto & Security Tools (55 Working Tools)
// ==========================================
async function _digest(alg, text) {
  const buf = await crypto.subtle.digest(alg, new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
}
function _b32Enc(bytes) {
  const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  let bits = 0, val = 0, out = '';
  for (const b of bytes) {
    val = (val << 8) | b; bits += 8;
    while (bits >= 5) { out += abc[(val >>> (bits - 5)) & 31]; bits -= 5; }
  }
  if (bits > 0) out += abc[(val << (5 - bits)) & 31];
  return out;
}
function _b32Dec(str) {
  const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const clean = str.toUpperCase().replace(/=+$/, '').replace(/\s+/g, '');
  let bits = 0, val = 0; const out = [];
  for (const ch of clean) {
    const idx = abc.indexOf(ch); if (idx < 0) continue;
    val = (val << 5) | idx; bits += 5;
    if (bits >= 8) { out.push((val >>> (bits - 8)) & 255); bits -= 8; }
  }
  return new Uint8Array(out);
}
function _modPow(b, e, m) {
  let res = 1n, base = BigInt(b) % BigInt(m), exp = BigInt(e), mod = BigInt(m);
  while (exp > 0n) { if (exp & 1n) res = (res * base) % mod; exp >>= 1n; base = (base * base) % mod; }
  return res;
}

const TOOLS_CRYPTO = [
  { id: 'c-sha256', name: 'SHA-256 Hash', category: 'crypto', description: 'Compute SHA-256 cryptographic digest.', inputs: [{ id: 'text', label: 'Input', type: 'textarea', required: true }], async run(i) { return { output: await _digest('SHA-256', i.text) }; } },
  { id: 'c-sha384', name: 'SHA-384 Hash', category: 'crypto', description: 'Compute SHA-384 cryptographic digest.', inputs: [{ id: 'text', label: 'Input', type: 'textarea', required: true }], async run(i) { return { output: await _digest('SHA-384', i.text) }; } },
  { id: 'c-sha512', name: 'SHA-512 Hash', category: 'crypto', description: 'Compute SHA-512 cryptographic digest.', inputs: [{ id: 'text', label: 'Input', type: 'textarea', required: true }], async run(i) { return { output: await _digest('SHA-512', i.text) }; } },
  { id: 'c-sha1', name: 'SHA-1 Hash', category: 'crypto', description: 'Compute SHA-1 digest.', inputs: [{ id: 'text', label: 'Input', type: 'textarea', required: true }], async run(i) { return { output: await _digest('SHA-1', i.text) }; } },
  { id: 'c-md5', name: 'MD5 Hash', category: 'crypto', description: 'Compute MD5 hash.', inputs: [{ id: 'text', label: 'Input', type: 'textarea', required: true }], run(i) { return { output: typeof _md5 === 'function' ? _md5(i.text) : 'MD5 helper unavailable' }; } },
  {
    id: 'c-hmac256', name: 'HMAC-SHA256 Signer', category: 'crypto', description: 'Generate HMAC-SHA256 signature.',
    inputs: [{ id: 'key', label: 'Key', type: 'text', required: true }, { id: 'msg', label: 'Message', type: 'textarea', required: true }],
    async run(i) {
      const enc = new TextEncoder();
      const k = await crypto.subtle.importKey('raw', enc.encode(i.key), { name:'HMAC', hash:'SHA-256' }, false, ['sign']);
      const sig = await crypto.subtle.sign('HMAC', k, enc.encode(i.msg));
      return { output: Array.from(new Uint8Array(sig), b => b.toString(16).padStart(2,'0')).join('') };
    }
  },
  {
    id: 'c-hmac512', name: 'HMAC-SHA512 Signer', category: 'crypto', description: 'Generate HMAC-SHA512 signature.',
    inputs: [{ id: 'key', label: 'Key', type: 'text', required: true }, { id: 'msg', label: 'Message', type: 'textarea', required: true }],
    async run(i) {
      const enc = new TextEncoder();
      const k = await crypto.subtle.importKey('raw', enc.encode(i.key), { name:'HMAC', hash:'SHA-512' }, false, ['sign']);
      const sig = await crypto.subtle.sign('HMAC', k, enc.encode(i.msg));
      return { output: Array.from(new Uint8Array(sig), b => b.toString(16).padStart(2,'0')).join('') };
    }
  },
  {
    id: 'c-aes-gcm-enc', name: 'AES-256-GCM Encrypt', category: 'crypto', description: 'Encrypt text with a password using AES-256-GCM + PBKDF2.',
    inputs: [{ id: 'pw', label: 'Password', type: 'text', required: true }, { id: 'text', label: 'Plaintext', type: 'textarea', required: true }],
    async run(i) {
      const enc = new TextEncoder(), salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
      const baseKey = await crypto.subtle.importKey('raw', enc.encode(i.pw), 'PBKDF2', false, ['deriveKey']);
      const key = await crypto.subtle.deriveKey({ name:'PBKDF2', salt, iterations:100000, hash:'SHA-256' }, baseKey, { name:'AES-GCM', length:256 }, false, ['encrypt']);
      const ct = new Uint8Array(await crypto.subtle.encrypt({ name:'AES-GCM', iv }, key, enc.encode(i.text)));
      const combined = new Uint8Array(salt.length + iv.length + ct.length);
      combined.set(salt, 0); combined.set(iv, 16); combined.set(ct, 28);
      return { output: btoa(String.fromCharCode(...combined)) };
    }
  },
  {
    id: 'c-aes-gcm-dec', name: 'AES-256-GCM Decrypt', category: 'crypto', description: 'Decrypt AES-256-GCM Base64 ciphertext with password.',
    inputs: [{ id: 'pw', label: 'Password', type: 'text', required: true }, { id: 'ct', label: 'Ciphertext (Base64)', type: 'textarea', required: true }],
    async run(i) {
      try {
        const raw = Uint8Array.from(atob(i.ct.trim()), c => c.charCodeAt(0));
        const salt = raw.slice(0, 16), iv = raw.slice(16, 28), ct = raw.slice(28);
        const baseKey = await crypto.subtle.importKey('raw', new TextEncoder().encode(i.pw), 'PBKDF2', false, ['deriveKey']);
        const key = await crypto.subtle.deriveKey({ name:'PBKDF2', salt, iterations:100000, hash:'SHA-256' }, baseKey, { name:'AES-GCM', length:256 }, false, ['decrypt']);
        const pt = await crypto.subtle.decrypt({ name:'AES-GCM', iv }, key, ct);
        return { output: new TextDecoder().decode(pt) };
      } catch { return { error: 'Decryption failed (wrong password or corrupted data).' }; }
    }
  },
  {
    id: 'c-aes-cbc-enc', name: 'AES-256-CBC Encrypt', category: 'crypto', description: 'Encrypt text with AES-256-CBC.',
    inputs: [{ id: 'pw', label: 'Password', type: 'text', required: true }, { id: 'text', label: 'Plaintext', type: 'textarea', required: true }],
    async run(i) {
      const enc = new TextEncoder(), salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(16));
      const baseKey = await crypto.subtle.importKey('raw', enc.encode(i.pw), 'PBKDF2', false, ['deriveKey']);
      const key = await crypto.subtle.deriveKey({ name:'PBKDF2', salt, iterations:100000, hash:'SHA-256' }, baseKey, { name:'AES-CBC', length:256 }, false, ['encrypt']);
      const ct = new Uint8Array(await crypto.subtle.encrypt({ name:'AES-CBC', iv }, key, enc.encode(i.text)));
      const combined = new Uint8Array(32 + ct.length); combined.set(salt, 0); combined.set(iv, 16); combined.set(ct, 32);
      return { output: btoa(String.fromCharCode(...combined)) };
    }
  },
  {
    id: 'c-aes-cbc-dec', name: 'AES-256-CBC Decrypt', category: 'crypto', description: 'Decrypt AES-256-CBC Base64 ciphertext.',
    inputs: [{ id: 'pw', label: 'Password', type: 'text', required: true }, { id: 'ct', label: 'Ciphertext (Base64)', type: 'textarea', required: true }],
    async run(i) {
      try {
        const raw = Uint8Array.from(atob(i.ct.trim()), c => c.charCodeAt(0));
        const salt = raw.slice(0, 16), iv = raw.slice(16, 32), ct = raw.slice(32);
        const baseKey = await crypto.subtle.importKey('raw', new TextEncoder().encode(i.pw), 'PBKDF2', false, ['deriveKey']);
        const key = await crypto.subtle.deriveKey({ name:'PBKDF2', salt, iterations:100000, hash:'SHA-256' }, baseKey, { name:'AES-CBC', length:256 }, false, ['decrypt']);
        const pt = await crypto.subtle.decrypt({ name:'AES-CBC', iv }, key, ct);
        return { output: new TextDecoder().decode(pt) };
      } catch { return { error: 'Decryption failed.' }; }
    }
  },
  {
    id: 'c-rsa-gen', name: 'RSA-2048 Key Pair Generator', category: 'crypto', description: 'Generate RSA-OAEP 2048-bit public & private keys (SPKI/PKCS8 PEM).',
    inputs: [{ id: 'dummy', label: 'Hash', type: 'select', options: ['SHA-256', 'SHA-512'] }],
    async run(i) {
      const kp = await crypto.subtle.generateKey({ name:'RSA-OAEP', modulusLength:2048, publicExponent:new Uint8Array([1,0,1]), hash:i.dummy }, true, ['encrypt','decrypt']);
      const pub = btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.exportKey('spki', kp.publicKey))));
      const priv = btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.exportKey('pkcs8', kp.privateKey))));
      return { output: `-----BEGIN PUBLIC KEY-----\n${pub}\n-----END PUBLIC KEY-----\n\n-----BEGIN PRIVATE KEY-----\n${priv}\n-----END PRIVATE KEY-----` };
    }
  },
  {
    id: 'c-rsa-enc', name: 'RSA-OAEP Encrypt', category: 'crypto', description: 'Encrypt short text using an RSA-OAEP SPKI Public Key (Base64/PEM).',
    inputs: [{ id: 'pub', label: 'Public Key (PEM/Base64)', type: 'textarea', required: true }, { id: 'msg', label: 'Message', type: 'text', required: true }],
    async run(i) {
      try {
        const b64 = i.pub.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
        const key = await crypto.subtle.importKey('spki', Uint8Array.from(atob(b64), c=>c.charCodeAt(0)), { name:'RSA-OAEP', hash:'SHA-256' }, false, ['encrypt']);
        const ct = await crypto.subtle.encrypt({ name:'RSA-OAEP' }, key, new TextEncoder().encode(i.msg));
        return { output: btoa(String.fromCharCode(...new Uint8Array(ct))) };
      } catch (e) { return { error: e.message }; }
    }
  },
  {
    id: 'c-rsa-dec', name: 'RSA-OAEP Decrypt', category: 'crypto', description: 'Decrypt Base64 ciphertext using an RSA-OAEP PKCS8 Private Key.',
    inputs: [{ id: 'priv', label: 'Private Key (PEM/Base64)', type: 'textarea', required: true }, { id: 'ct', label: 'Ciphertext (Base64)', type: 'textarea', required: true }],
    async run(i) {
      try {
        const b64 = i.priv.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
        const key = await crypto.subtle.importKey('pkcs8', Uint8Array.from(atob(b64), c=>c.charCodeAt(0)), { name:'RSA-OAEP', hash:'SHA-256' }, false, ['decrypt']);
        const pt = await crypto.subtle.decrypt({ name:'RSA-OAEP' }, key, Uint8Array.from(atob(i.ct.trim()), c=>c.charCodeAt(0)));
        return { output: new TextDecoder().decode(pt) };
      } catch (e) { return { error: 'RSA decryption failed: ' + e.message }; }
    }
  },
  {
    id: 'c-ecdsa-gen', name: 'ECDSA P-256 Key Pair Generator', category: 'crypto', description: 'Generate Elliptic Curve (P-256) signing key pair.',
    inputs: [{ id: 'curve', label: 'Curve', type: 'select', options: ['P-256', 'P-384'] }],
    async run(i) {
      const kp = await crypto.subtle.generateKey({ name:'ECDSA', namedCurve:i.curve }, true, ['sign','verify']);
      const pub = btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.exportKey('spki', kp.publicKey))));
      const priv = btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.exportKey('pkcs8', kp.privateKey))));
      return { output: `PUBLIC (${i.curve}):\n${pub}\n\nPRIVATE (${i.curve}):\n${priv}` };
    }
  },
  {
    id: 'c-pbkdf2', name: 'PBKDF2 Key Derivation', category: 'crypto', description: 'Derive a 256-bit hex key from a password and salt.',
    inputs: [{ id: 'pw', label: 'Password', type: 'text', required: true }, { id: 'salt', label: 'Salt', type: 'text', placeholder: 'random-salt', required: true }, { id: 'iter', label: 'Iterations', type: 'number', placeholder: '100000' }],
    async run(i) {
      const enc = new TextEncoder();
      const bk = await crypto.subtle.importKey('raw', enc.encode(i.pw), 'PBKDF2', false, ['deriveBits']);
      const bits = await crypto.subtle.deriveBits({ name:'PBKDF2', salt:enc.encode(i.salt), iterations:Number(i.iter)||100000, hash:'SHA-256' }, bk, 256);
      return { output: Array.from(new Uint8Array(bits), b=>b.toString(16).padStart(2,'0')).join('') };
    }
  },
  {
    id: 'c-bcrypt-cost', name: 'bcrypt Cost Factor Estimator', category: 'crypto', description: 'Calculate iteration count (2^cost) and recommended bcrypt cost.',
    inputs: [{ id: 'cost', label: 'Cost Factor (4-16)', type: 'number', min: 4, max: 16, placeholder: '12', required: true }],
    run(i) {
      const c = Number(i.cost);
      return { output: `Cost Factor: ${c}\nIterations: ${Math.pow(2, c).toLocaleString()}\nRecommendation: Cost 10-12 is standard for interactive logins (~100-300ms).` };
    }
  },
  { id: 'c-b64-enc', name: 'Base64 Encode', category: 'crypto', description: 'Encode text to Base64.', inputs: [{ id: 't', label: 'Text', type: 'textarea', required: true }], run(i) { return { output: btoa(unescape(encodeURIComponent(i.t))) }; } },
  { id: 'c-b64-dec', name: 'Base64 Decode', category: 'crypto', description: 'Decode Base64 to text.', inputs: [{ id: 't', label: 'Base64', type: 'textarea', required: true }], run(i) { try { return { output: decodeURIComponent(escape(atob(i.t.trim()))) }; } catch { return { error: 'Invalid Base64.' }; } } },
  { id: 'c-hex-enc', name: 'Hex Encode', category: 'crypto', description: 'Convert UTF-8 text to hexadecimal.', inputs: [{ id: 't', label: 'Text', type: 'textarea', required: true }], run(i) { return { output: Array.from(new TextEncoder().encode(i.t), b => b.toString(16).padStart(2,'0')).join('') }; } },
  { id: 'c-hex-dec', name: 'Hex Decode', category: 'crypto', description: 'Convert hexadecimal bytes back to UTF-8 text.', inputs: [{ id: 'h', label: 'Hex', type: 'textarea', required: true }], run(i) {
    const clean = i.h.replace(/\s+/g, ''); if (clean.length % 2 || !/^[0-9a-fA-F]+$/.test(clean)) return { error: 'Invalid hex.' };
    return { output: new TextDecoder().decode(new Uint8Array(clean.match(/.{2}/g).map(b => parseInt(b, 16)))) };
  }},
  {
    id: 'c-xor', name: 'XOR Cipher (Hex Output/Input)', category: 'crypto', description: 'Encrypt/decrypt text with a repeating XOR key.',
    inputs: [{ id: 'text', label: 'Text', type: 'textarea', required: true }, { id: 'key', label: 'Key', type: 'text', required: true }],
    run(i) {
      const res = Array.from(i.text, (ch, idx) => (ch.charCodeAt(0) ^ i.key.charCodeAt(idx % i.key.length)).toString(16).padStart(2,'0')).join('');
      return { output: `XOR Hex: ${res}` };
    }
  },
  {
    id: 'c-vig-enc', name: 'Vigenere Cipher Encrypt', category: 'crypto', description: 'Encrypt alphabetic text using Vigenere cipher.',
    inputs: [{ id: 'text', label: 'Plaintext', type: 'textarea', required: true }, { id: 'key', label: 'Key (letters)', type: 'text', required: true }],
    run(i) {
      const k = i.key.toUpperCase().replace(/[^A-Z]/g, ''); if (!k) return { error: 'Key needs letters.' };
      let j = 0;
      return { output: i.text.replace(/[a-zA-Z]/g, ch => {
        const base = ch <= 'Z' ? 65 : 97, shift = k.charCodeAt(j++ % k.length) - 65;
        return String.fromCharCode(((ch.charCodeAt(0) - base + shift) % 26) + base);
      })};
    }
  },
  {
    id: 'c-vig-dec', name: 'Vigenere Cipher Decrypt', category: 'crypto', description: 'Decrypt Vigenere ciphertext.',
    inputs: [{ id: 'text', label: 'Ciphertext', type: 'textarea', required: true }, { id: 'key', label: 'Key (letters)', type: 'text', required: true }],
    run(i) {
      const k = i.key.toUpperCase().replace(/[^A-Z]/g, ''); if (!k) return { error: 'Key needs letters.' };
      let j = 0;
      return { output: i.text.replace(/[a-zA-Z]/g, ch => {
        const base = ch <= 'Z' ? 65 : 97, shift = k.charCodeAt(j++ % k.length) - 65;
        return String.fromCharCode(((ch.charCodeAt(0) - base - shift + 26) % 26) + base);
      })};
    }
  },
  {
    id: 'c-caesar', name: 'Caesar Shift Cipher', category: 'crypto', description: 'Shift letters by N positions (use negative to decrypt).',
    inputs: [{ id: 'text', label: 'Text', type: 'textarea', required: true }, { id: 'shift', label: 'Shift', type: 'number', placeholder: '3', required: true }],
    run(i) {
      const s = ((Number(i.shift) % 26) + 26) % 26;
      return { output: i.text.replace(/[a-zA-Z]/g, c => { const b = c <= 'Z' ? 65 : 97; return String.fromCharCode(((c.charCodeAt(0) - b + s) % 26) + b); }) };
    }
  },
  {
    id: 'c-atbash', name: 'Atbash Cipher', category: 'crypto', description: 'Encode/decode using reverse alphabet substitution (A↔Z).',
    inputs: [{ id: 'text', label: 'Text', type: 'textarea', required: true }],
    run(i) { return { output: i.text.replace(/[a-zA-Z]/g, c => { const b = c <= 'Z' ? 65 : 97; return String.fromCharCode(b + 25 - (c.charCodeAt(0) - b)); }) }; }
  },
  {
    id: 'c-rail-enc', name: 'Rail Fence Cipher Encrypt', category: 'crypto', description: 'Encrypt text using zig-zag Rail Fence transposition.',
    inputs: [{ id: 'text', label: 'Text', type: 'text', required: true }, { id: 'rails', label: 'Rails (2-10)', type: 'number', min: 2, max: 10, placeholder: '3', required: true }],
    run(i) {
      const r = Math.max(2, parseInt(i.rails, 10)); const rows = Array.from({ length: r }, () => '');
      let cur = 0, dir = 1;
      for (const ch of i.text) { rows[cur] += ch; cur += dir; if (cur === 0 || cur === r - 1) dir *= -1; }
      return { output: rows.join('') };
    }
  },
  {
    id: 'c-rail-dec', name: 'Rail Fence Cipher Decrypt', category: 'crypto', description: 'Decrypt Rail Fence ciphertext.',
    inputs: [{ id: 'text', label: 'Ciphertext', type: 'text', required: true }, { id: 'rails', label: 'Rails', type: 'number', min: 2, max: 10, placeholder: '3', required: true }],
    run(i) {
      const r = Math.max(2, parseInt(i.rails, 10)), n = i.text.length;
      const pattern = []; let cur = 0, dir = 1;
      for (let k = 0; k < n; k++) { pattern.push(cur); cur += dir; if (cur === 0 || cur === r - 1) dir *= -1; }
      const counts = Array(r).fill(0); pattern.forEach(p => counts[p]++);
      const rails = []; let idx = 0;
      for (let k = 0; k < r; k++) { rails.push(i.text.slice(idx, idx + counts[k]).split('')); idx += counts[k]; }
      return { output: pattern.map(p => rails[p].shift()).join('') };
    }
  },
  {
    id: 'c-columnar', name: 'Columnar Transposition Encrypt', category: 'crypto', description: 'Encrypt text using columnar transposition with a keyword.',
    inputs: [{ id: 'text', label: 'Plaintext', type: 'text', required: true }, { id: 'key', label: 'Keyword', type: 'text', placeholder: 'KEY', required: true }],
    run(i) {
      const k = i.key.trim(), cols = k.length; if (!cols) return { error: 'Enter keyword.' };
      const order = [...k].map((c, idx) => ({ c, idx })).sort((a,b) => a.c.localeCompare(b.c)).map(x => x.idx);
      const clean = i.text.replace(/\s+/g, '');
      return { output: order.map(col => { let s = ''; for (let idx = col; idx < clean.length; idx += cols) s += clean[idx]; return s; }).join('') };
    }
  },
  {
    id: 'c-playfair', name: 'Playfair Cipher Encrypt', category: 'crypto', description: 'Encrypt alphabetic text using classic 5x5 Playfair grid.',
    inputs: [{ id: 'text', label: 'Plaintext', type: 'text', required: true }, { id: 'key', label: 'Key', type: 'text', placeholder: 'MONARCHY', required: true }],
    run(i) {
      const abc = 'ABCDEFGHIKLMNOPQRSTUVWXYZ';
      const seen = new Set(), grid = [];
      for (const ch of (i.key.toUpperCase().replace(/J/g,'I') + abc)) { if (/[A-Z]/.test(ch) && !seen.has(ch)) { seen.add(ch); grid.push(ch); } }
      let clean = i.text.toUpperCase().replace(/[^A-Z]/g,'').replace(/J/g,'I'), pairs = [];
      for (let k = 0; k < clean.length; k++) {
        const a = clean[k], b = clean[k+1];
        if (!b || a === b) pairs.push([a, 'X']); else { pairs.push([a, b]); k++; }
      }
      const pos = c => { const idx = grid.indexOf(c); return [Math.floor(idx/5), idx%5]; };
      return { output: pairs.map(([a,b]) => {
        const [r1,c1]=pos(a), [r2,c2]=pos(b);
        if (r1===r2) return grid[r1*5+(c1+1)%5] + grid[r2*5+(c2+1)%5];
        if (c1===c2) return grid[((r1+1)%5)*5+c1] + grid[((r2+1)%5)*5+c2];
        return grid[r1*5+c2] + grid[r2*5+c1];
      }).join('') };
    }
  },
  {
    id: 'c-rand-bytes', name: 'Cryptographic Random Bytes', category: 'crypto', description: 'Generate N cryptographically random bytes in hex.',
    inputs: [{ id: 'n', label: 'Bytes (1-256)', type: 'number', placeholder: '32' }],
    run(i) {
      const n = Math.min(256, Math.max(1, parseInt(i.n, 10) || 32));
      return { output: Array.from(crypto.getRandomValues(new Uint8Array(n)), b => b.toString(16).padStart(2,'0')).join('') };
    }
  },
  { id: 'c-uuid', name: 'Secure UUID v4 Generator', category: 'crypto', description: 'Generate cryptographic UUID v4.', inputs: [{ id: 'n', label: 'Count', type: 'number', placeholder: '5' }], run(i) { return { output: Array.from({ length: Math.min(50, Number(i.n)||5) }, () => crypto.randomUUID()).join('\n') }; } },
  {
    id: 'c-pw-gen', name: 'Cryptographic Password Generator', category: 'crypto', description: 'Generate high-entropy password using crypto.getRandomValues.',
    inputs: [{ id: 'len', label: 'Length', type: 'number', placeholder: '20' }],
    run(i) {
      const len = Math.min(128, Math.max(8, Number(i.len)||20));
      const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-_=+';
      return { output: Array.from(crypto.getRandomValues(new Uint32Array(len)), x => abc[x % abc.length]).join('') };
    }
  },
  {
    id: 'c-pw-analyze', name: 'Password Entropy Analyzer', category: 'crypto', description: 'Analyze password bits of entropy and crack time estimate.',
    inputs: [{ id: 'pw', label: 'Password', type: 'text', required: true }],
    run(i) {
      const p = i.pw; let pool = 0;
      if (/[a-z]/.test(p)) pool += 26; if (/[A-Z]/.test(p)) pool += 26; if (/[0-9]/.test(p)) pool += 10; if (/[^a-zA-Z0-9]/.test(p)) pool += 32;
      const ent = p.length * Math.log2(pool || 1);
      return { output: `Pool Size: ${pool}\nEntropy: ${ent.toFixed(2)} bits\nRating: ${ent < 40 ? 'Weak' : ent < 65 ? 'Fair' : ent < 90 ? 'Strong' : 'Excellent'}` };
    }
  },
  {
    id: 'c-shannon', name: 'Shannon Entropy Calculator', category: 'crypto', description: 'Calculate exact Shannon entropy (bits per character) of a string.',
    inputs: [{ id: 'text', label: 'String', type: 'textarea', required: true }],
    run(i) {
      const s = i.text; if (!s.length) return { error: 'Empty string.' };
      const freq = {}; for (const c of s) freq[c] = (freq[c] || 0) + 1;
      const H = Object.values(freq).reduce((acc, f) => { const p = f / s.length; return acc - p * Math.log2(p); }, 0);
      return { output: `Shannon Entropy: ${H.toFixed(4)} bits/char\nTotal Entropy: ${(H * s.length).toFixed(2)} bits` };
    }
  },
  {
    id: 'c-crc32', name: 'CRC32 Checksum Calculator', category: 'crypto', description: 'Compute standard IEEE 802.3 CRC32 checksum.',
    inputs: [{ id: 'text', label: 'Input Text', type: 'textarea', required: true }],
    run(i) {
      let crc = 0xFFFFFFFF;
      for (const b of new TextEncoder().encode(i.text)) {
        crc ^= b;
        for (let j = 0; j < 8; j++) crc = (crc >>> 1) ^ (crc & 1 ? 0xEDB88320 : 0);
      }
      return { output: `CRC32 (Hex): ${((crc ^ 0xFFFFFFFF) >>> 0).toString(16).padStart(8, '0').toUpperCase()}` };
    }
  },
  {
    id: 'c-luhn', name: 'Luhn Algorithm Validator', category: 'crypto', description: 'Validate credit card / IMEI numbers using the Luhn mod-10 check.',
    inputs: [{ id: 'num', label: 'Number', type: 'text', placeholder: '4532015112830366', required: true }],
    run(i) {
      const d = i.num.replace(/\D/g, ''); if (d.length < 2) return { error: 'Enter digits.' };
      let sum = 0, alt = false;
      for (let k = d.length - 1; k >= 0; k--) {
        let n = +d[k]; if (alt) { n *= 2; if (n > 9) n -= 9; }
        sum += n; alt = !alt;
      }
      return { output: sum % 10 === 0 ? `✅ VALID Luhn checksum (${d})` : `❌ INVALID Luhn checksum (${d})` };
    }
  },
  {
    id: 'c-totp', name: 'TOTP 2FA Code Generator', category: 'crypto', description: 'Generate 6-digit RFC 6238 TOTP code from a Base32 secret.',
    inputs: [{ id: 'secret', label: 'Base32 Secret', type: 'text', placeholder: 'JBSWY3DPEHPK3PXP', required: true }],
    async run(i) {
      const keyBytes = _b32Dec(i.secret); if (!keyBytes.length) return { error: 'Invalid Base32 secret.' };
      const counter = Math.floor(Date.now() / 1000 / 30);
      const buf = new ArrayBuffer(8); new DataView(buf).setUint32(4, counter);
      const k = await crypto.subtle.importKey('raw', keyBytes, { name:'HMAC', hash:'SHA-1' }, false, ['sign']);
      const hmac = new Uint8Array(await crypto.subtle.sign('HMAC', k, buf));
      const off = hmac[hmac.length - 1] & 0x0f;
      const code = (((hmac[off] & 0x7f) << 24) | (hmac[off+1] << 16) | (hmac[off+2] << 8) | hmac[off+3]) % 1000000;
      return { output: `TOTP Code: ${String(code).padStart(6, '0')}\nValid for: ${30 - (Math.floor(Date.now()/1000) % 30)}s` };
    }
  },
  {
    id: 'c-hotp', name: 'HOTP 2FA Code Generator', category: 'crypto', description: 'Generate 6-digit RFC 4226 HOTP code from Base32 secret and counter.',
    inputs: [{ id: 'secret', label: 'Base32 Secret', type: 'text', placeholder: 'JBSWY3DPEHPK3PXP', required: true }, { id: 'cnt', label: 'Counter', type: 'number', placeholder: '0', required: true }],
    async run(i) {
      const keyBytes = _b32Dec(i.secret); if (!keyBytes.length) return { error: 'Invalid Base32 secret.' };
      const buf = new ArrayBuffer(8); new DataView(buf).setUint32(4, Number(i.cnt));
      const k = await crypto.subtle.importKey('raw', keyBytes, { name:'HMAC', hash:'SHA-1' }, false, ['sign']);
      const hmac = new Uint8Array(await crypto.subtle.sign('HMAC', k, buf));
      const off = hmac[hmac.length - 1] & 0x0f;
      const code = (((hmac[off] & 0x7f) << 24) | (hmac[off+1] << 16) | (hmac[off+2] << 8) | hmac[off+3]) % 1000000;
      return { output: `HOTP (counter ${i.cnt}): ${String(code).padStart(6, '0')}` };
    }
  },
  { id: 'c-b32-enc', name: 'Base32 Encoder', category: 'crypto', description: 'Encode UTF-8 text to Base32.', inputs: [{ id: 't', label: 'Text', type: 'text', required: true }], run(i) { return { output: _b32Enc(new TextEncoder().encode(i.t)) }; } },
  { id: 'c-b32-dec', name: 'Base32 Decoder', category: 'crypto', description: 'Decode Base32 back to text.', inputs: [{ id: 't', label: 'Base32', type: 'text', required: true }], run(i) { return { output: new TextDecoder().decode(_b32Dec(i.t)) }; } },
  { id: 'c-b64url-enc', name: 'URL-Safe Base64 Encoder', category: 'crypto', description: 'Encode text to RFC 4648 URL-safe Base64.', inputs: [{ id: 't', label: 'Text', type: 'textarea', required: true }], run(i) { return { output: btoa(unescape(encodeURIComponent(i.t))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'') }; } },
  { id: 'c-b64url-dec', name: 'URL-Safe Base64 Decoder', category: 'crypto', description: 'Decode URL-safe Base64.', inputs: [{ id: 't', label: 'Base64URL', type: 'textarea', required: true }], run(i) { try { return { output: decodeURIComponent(escape(atob(i.t.trim().replace(/-/g,'+').replace(/_/g,'/')))) }; } catch { return { error: 'Invalid Base64URL.' }; } } },
  {
    id: 'c-jwt-dec', name: 'JWT Inspector', category: 'crypto', description: 'Decode JWT header, payload, and expiration timestamp.',
    inputs: [{ id: 'jwt', label: 'JWT', type: 'textarea', required: true }],
    run(i) {
      try {
        const [h, p] = i.jwt.trim().split('.');
        const dec = s => JSON.parse(atob(s.replace(/-/g,'+').replace(/_/g,'/')));
        const pay = dec(p);
        const exp = pay.exp ? `\nExpires: ${new Date(pay.exp*1000).toUTCString()}` : '';
        return { output: `Header: ${JSON.stringify(dec(h),null,2)}\nPayload: ${JSON.stringify(pay,null,2)}${exp}` };
      } catch { return { error: 'Invalid JWT.' }; }
    }
  },
  {
    id: 'c-jwt-valid', name: 'JWT Structure Validator', category: 'crypto', description: 'Verify whether a string has valid 3-part JWT Base64URL structure.',
    inputs: [{ id: 'jwt', label: 'JWT', type: 'text', required: true }],
    run(i) {
      const ok = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/.test(i.jwt.trim());
      return { output: ok ? '✅ Valid 3-part JWT structure.' : '❌ Invalid JWT structure.' };
    }
  },
  {
    id: 'c-pem-to-der', name: 'PEM to DER Hex Converter', category: 'crypto', description: 'Strip PEM headers and convert Base64 body to DER hex.',
    inputs: [{ id: 'pem', label: 'PEM Input', type: 'textarea', required: true }],
    run(i) {
      try {
        const b64 = i.pem.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
        return { output: Array.from(atob(b64), c => c.charCodeAt(0).toString(16).padStart(2,'0')).join('') };
      } catch { return { error: 'Invalid PEM.' }; }
    }
  },
  {
    id: 'c-der-to-pem', name: 'DER Hex to PEM Converter', category: 'crypto', description: 'Convert DER hex bytes to formatted PEM block.',
    inputs: [{ id: 'hex', label: 'DER Hex', type: 'textarea', required: true }, { id: 'label', label: 'Label', type: 'text', placeholder: 'PUBLIC KEY' }],
    run(i) {
      const h = i.hex.replace(/\s+/g, ''); if (h.length % 2 || !/^[0-9a-fA-F]+$/.test(h)) return { error: 'Invalid hex.' };
      const b64 = btoa(h.match(/.{2}/g).map(b => String.fromCharCode(parseInt(b,16))).join('')).match(/.{1,64}/g).join('\n');
      const lbl = (i.label || 'PUBLIC KEY').toUpperCase();
      return { output: `-----BEGIN ${lbl}-----\n${b64}\n-----END ${lbl}-----` };
    }
  },
  {
    id: 'c-cert-info', name: 'ASN.1 / Certificate Byte Size Inspector', category: 'crypto', description: 'Inspect byte length and ASN.1 tag of a Base64/PEM certificate.',
    inputs: [{ id: 'pem', label: 'PEM/Base64 Certificate', type: 'textarea', required: true }],
    run(i) {
      try {
        const b64 = i.pem.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
        const raw = atob(b64);
        return { output: `Decoded Size: ${raw.length} bytes\nLeading ASN.1 Tag: 0x${raw.charCodeAt(0).toString(16).toUpperCase()} (${raw.charCodeAt(0) === 0x30 ? 'SEQUENCE - Valid X.509/ASN.1' : 'Other'})` };
      } catch { return { error: 'Invalid Base64/PEM.' }; }
    }
  },
  {
    id: 'c-otp-secret', name: '2FA TOTP Secret Generator', category: 'crypto', description: 'Generate a random Base32 secret and otpauth:// URI.',
    inputs: [{ id: 'issuer', label: 'Issuer / App Name', type: 'text', placeholder: 'UtilityPro' }, { id: 'acc', label: 'Account', type: 'text', placeholder: 'user@example.com' }],
    run(i) {
      const secret = _b32Enc(crypto.getRandomValues(new Uint8Array(20)));
      const uri = `otpauth://totp/${encodeURIComponent(i.issuer||'App')}:${encodeURIComponent(i.acc||'user')}?secret=${secret}&issuer=${encodeURIComponent(i.issuer||'App')}`;
      return { output: `Secret (Base32): ${secret}\nOTPAuth URI: ${uri}` };
    }
  },
  {
    id: 'c-dh-calc', name: 'Diffie-Hellman Key Exchange Calculator', category: 'crypto', description: 'Compute public keys and shared secret for given p, g, a, b.',
    inputs: [
      { id: 'p', label: 'Prime (p)', type: 'number', placeholder: '23', required: true },
      { id: 'g', label: 'Generator (g)', type: 'number', placeholder: '5', required: true },
      { id: 'a', label: 'Alice Private (a)', type: 'number', placeholder: '6', required: true },
      { id: 'b', label: 'Bob Private (b)', type: 'number', placeholder: '15', required: true }
    ],
    run(i) {
      const A = _modPow(i.g, i.a, i.p), B = _modPow(i.g, i.b, i.p), s = _modPow(B, i.a, i.p);
      return { output: `Alice Public A = g^a mod p = ${A}\nBob Public B = g^b mod p = ${B}\nShared Secret s = ${s}` };
    }
  },
  {
    id: 'c-rsa-demo', name: 'Small RSA Math Calculator', category: 'crypto', description: 'Compute n, phi(n), and d from two small primes p, q and exponent e.',
    inputs: [
      { id: 'p', label: 'Prime p', type: 'number', placeholder: '61', required: true },
      { id: 'q', label: 'Prime q', type: 'number', placeholder: '53', required: true },
      { id: 'e', label: 'Public Exponent e', type: 'number', placeholder: '17', required: true }
    ],
    run(i) {
      const p = BigInt(i.p), q = BigInt(i.q), e = BigInt(i.e), n = p*q, phi = (p-1n)*(q-1n);
      let [a, b, x0, x1] = [e, phi, 1n, 0n];
      while (b > 0n) { const q0 = a / b; [a, b] = [b, a % b]; [x0, x1] = [x1, x0 - q0 * x1]; }
      if (a !== 1n) return { error: 'e must be coprime to phi(n).' };
      const d = (x0 % phi + phi) % phi;
      return { output: `n = ${n}\nphi(n) = ${phi}\nPrivate Exponent d = ${d}` };
    }
  },
  {
    id: 'c-ext-gcd', name: 'Extended Euclidean Algorithm', category: 'crypto', description: 'Find gcd(a,b) and Bezout coefficients x, y such that ax + by = gcd.',
    inputs: [{ id: 'a', label: 'a', type: 'number', required: true }, { id: 'b', label: 'b', type: 'number', required: true }],
    run(i) {
      let old_r = BigInt(i.a), r = BigInt(i.b), old_s = 1n, s = 0n, old_t = 0n, t = 1n;
      while (r !== 0n) { const q = old_r / r; [old_r, r] = [r, old_r - q*r]; [old_s, s] = [s, old_s - q*s]; [old_t, t] = [t, old_t - q*t]; }
      return { output: `gcd = ${old_r}\nx = ${old_s}, y = ${old_t}` };
    }
  },
  {
    id: 'c-mod-inv', name: 'Modular Multiplicative Inverse', category: 'crypto', description: 'Compute a^(-1) mod m.',
    inputs: [{ id: 'a', label: 'a', type: 'number', required: true }, { id: 'm', label: 'Modulus m', type: 'number', required: true }],
    run(i) {
      let a = BigInt(i.a), m = BigInt(i.m), m0 = m, x0 = 0n, x1 = 1n;
      while (a > 1n) { if (m === 0n) return { error: 'Inverse does not exist.' }; const q = a / m; [a, m] = [m, a % m]; [x0, x1] = [x1 - q*x0, x0]; }
      if (a !== 1n) return { error: 'Inverse does not exist (not coprime).' };
      return { output: `Inverse = ${x1 < 0n ? x1 + m0 : x1}` };
    }
  },
  {
    id: 'c-mod-pow', name: 'Modular Exponentiation (a^b mod n)', category: 'crypto', description: 'Fast BigInt modular exponentiation.',
    inputs: [{ id: 'a', label: 'Base (a)', type: 'number', required: true }, { id: 'b', label: 'Exponent (b)', type: 'number', required: true }, { id: 'n', label: 'Modulus (n)', type: 'number', required: true }],
    run(i) { return { output: `${i.a}^${i.b} mod ${i.n} = ${_modPow(i.a, i.b, i.n)}` }; }
  },
  {
    id: 'c-ascii85', name: 'ASCII85 (Base85) Encoder', category: 'crypto', description: 'Encode text using ASCII85.',
    inputs: [{ id: 'text', label: 'Text', type: 'textarea', required: true }],
    run(i) {
      const bytes = new TextEncoder().encode(i.text); let out = '<~';
      for (let idx = 0; idx < bytes.length; idx += 4) {
        const chunk = bytes.slice(idx, idx + 4), pad = 4 - chunk.length;
        let val = 0; for (let j = 0; j < 4; j++) val = (val * 256) + (chunk[j] || 0);
        if (val === 0 && pad === 0) { out += 'z'; continue; }
        const chars = []; for (let j = 0; j < 5; j++) { chars.unshift(String.fromCharCode((val % 85) + 33)); val = Math.floor(val / 85); }
        out += chars.slice(0, 5 - pad).join('');
      }
      return { output: out + '~>' };
    }
  }
];

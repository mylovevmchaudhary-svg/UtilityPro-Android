const TOOLS_TEXT = [
  // 1. Word Counter
  {
    id: 'word-counter',
    name: 'Word Counter',
    category: 'text',
    description: 'Count words, characters, sentences, and paragraphs in your text.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter your text here...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      if (!text.trim()) return { output: 'Words: 0\nCharacters: 0\nSentences: 0\nParagraphs: 0' };
      const words = text.trim().split(/\s+/).filter(w => w.length > 0).length;
      const chars = text.length;
      const sentences = (text.match(/[^.!?]*[.!?]+/g) || []).length;
      const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 0).length;
      return {
        output: `Words: ${words}\nCharacters: ${chars}\nSentences: ${sentences}\nParagraphs: ${paragraphs}`
      };
    }
  },

  // 2. Character Counter
  {
    id: 'character-counter',
    name: 'Character Counter',
    category: 'text',
    description: 'Count characters with and without spaces.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter your text here...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const withSpaces = text.length;
      const withoutSpaces = text.replace(/\s/g, '').length;
      const letters = (text.match(/[a-zA-Z]/g) || []).length;
      const digits = (text.match(/[0-9]/g) || []).length;
      return {
        output: `Characters (with spaces): ${withSpaces}\nCharacters (without spaces): ${withoutSpaces}\nLetters: ${letters}\nDigits: ${digits}`
      };
    }
  },

  // 3. Line Counter
  {
    id: 'line-counter',
    name: 'Line Counter',
    category: 'text',
    description: 'Count the number of lines in the text.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter your text here...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      if (!text) return { output: 'Total lines: 0\nNon-empty lines: 0\nEmpty lines: 0' };
      const lines = text.split('\n');
      const total = lines.length;
      const nonEmpty = lines.filter(l => l.trim().length > 0).length;
      const empty = total - nonEmpty;
      return {
        output: `Total lines: ${total}\nNon-empty lines: ${nonEmpty}\nEmpty lines: ${empty}`
      };
    }
  },

  // 4. Reverse Text
  {
    id: 'reverse-text',
    name: 'Reverse Text',
    category: 'text',
    description: 'Reverse the characters in a string.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text to reverse...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      return { output: text.split('').reverse().join('') };
    }
  },

  // 5. Uppercase Converter
  {
    id: 'uppercase-converter',
    name: 'Uppercase Converter',
    category: 'text',
    description: 'Convert all text to UPPERCASE.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text to convert...', required: true }
    ],
    run(inputs) {
      return { output: (inputs.text || '').toUpperCase() };
    }
  },

  // 6. Lowercase Converter
  {
    id: 'lowercase-converter',
    name: 'Lowercase Converter',
    category: 'text',
    description: 'Convert all text to lowercase.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text to convert...', required: true }
    ],
    run(inputs) {
      return { output: (inputs.text || '').toLowerCase() };
    }
  },

  // 7. Title Case Converter
  {
    id: 'title-case-converter',
    name: 'Title Case Converter',
    category: 'text',
    description: 'Convert text to Title Case (first letter of each word capitalised).',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text to convert...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const result = text.replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
      return { output: result };
    }
  },

  // 8. Sentence Case Converter
  {
    id: 'sentence-case-converter',
    name: 'Sentence Case Converter',
    category: 'text',
    description: 'Capitalise the first letter of each sentence.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text to convert...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const result = text
        .toLowerCase()
        .replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase());
      return { output: result };
    }
  },

  // 9. Camel Case Converter
  {
    id: 'camel-case-converter',
    name: 'Camel Case Converter',
    category: 'text',
    description: 'Convert text to camelCase.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text to convert...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const result = text
        .trim()
        .toLowerCase()
        .replace(/[\s\-_]+(.)/g, (_, c) => c.toUpperCase())
        .replace(/^[A-Z]/, c => c.toLowerCase());
      return { output: result };
    }
  },

  // 10. Snake Case Converter
  {
    id: 'snake-case-converter',
    name: 'Snake Case Converter',
    category: 'text',
    description: 'Convert text to snake_case.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text to convert...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const result = text
        .trim()
        .replace(/([a-z])([A-Z])/g, '$1_$2')
        .replace(/[\s\-]+/g, '_')
        .toLowerCase()
        .replace(/_+/g, '_');
      return { output: result };
    }
  },

  // 11. Kebab Case Converter
  {
    id: 'kebab-case-converter',
    name: 'Kebab Case Converter',
    category: 'text',
    description: 'Convert text to kebab-case.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text to convert...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const result = text
        .trim()
        .replace(/([a-z])([A-Z])/g, '$1-$2')
        .replace(/[\s_]+/g, '-')
        .toLowerCase()
        .replace(/-+/g, '-');
      return { output: result };
    }
  },

  // 12. Pascal Case Converter
  {
    id: 'pascal-case-converter',
    name: 'Pascal Case Converter',
    category: 'text',
    description: 'Convert text to PascalCase.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text to convert...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const result = text
        .trim()
        .toLowerCase()
        .replace(/[\s\-_]+(.)/g, (_, c) => c.toUpperCase())
        .replace(/^(.)/, c => c.toUpperCase());
      return { output: result };
    }
  },

  // 13. Remove Duplicate Lines
  {
    id: 'remove-duplicate-lines',
    name: 'Remove Duplicate Lines',
    category: 'text',
    description: 'Remove duplicate lines, keeping the first occurrence.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text with duplicate lines...', required: true },
      {
        id: 'caseSensitive', label: 'Case Sensitive', type: 'select',
        options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }],
        required: false
      }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const caseSensitive = inputs.caseSensitive !== 'no';
      const lines = text.split('\n');
      const seen = new Set();
      const result = lines.filter(line => {
        const key = caseSensitive ? line : line.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
      const removed = lines.length - result.length;
      return { output: result.join('\n') + `\n\n[Removed ${removed} duplicate line(s)]` };
    }
  },

  // 14. Sort Lines (A-Z)
  {
    id: 'sort-lines-az',
    name: 'Sort Lines (A–Z)',
    category: 'text',
    description: 'Sort lines alphabetically from A to Z.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter lines to sort...', required: true },
      {
        id: 'caseSensitive', label: 'Case Sensitive', type: 'select',
        options: [{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }],
        required: false
      }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const caseSensitive = inputs.caseSensitive === 'yes';
      const lines = text.split('\n');
      const sorted = [...lines].sort((a, b) => {
        const x = caseSensitive ? a : a.toLowerCase();
        const y = caseSensitive ? b : b.toLowerCase();
        return x.localeCompare(y);
      });
      return { output: sorted.join('\n') };
    }
  },

  // 15. Sort Lines (Z-A)
  {
    id: 'sort-lines-za',
    name: 'Sort Lines (Z–A)',
    category: 'text',
    description: 'Sort lines alphabetically from Z to A.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter lines to sort...', required: true },
      {
        id: 'caseSensitive', label: 'Case Sensitive', type: 'select',
        options: [{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }],
        required: false
      }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const caseSensitive = inputs.caseSensitive === 'yes';
      const lines = text.split('\n');
      const sorted = [...lines].sort((a, b) => {
        const x = caseSensitive ? a : a.toLowerCase();
        const y = caseSensitive ? b : b.toLowerCase();
        return y.localeCompare(x);
      });
      return { output: sorted.join('\n') };
    }
  },

  // 16. Shuffle Lines
  {
    id: 'shuffle-lines',
    name: 'Shuffle Lines',
    category: 'text',
    description: 'Randomly shuffle the lines of text.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter lines to shuffle...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const lines = text.split('\n');
      for (let i = lines.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [lines[i], lines[j]] = [lines[j], lines[i]];
      }
      return { output: lines.join('\n') };
    }
  },

  // 17. Remove Empty Lines
  {
    id: 'remove-empty-lines',
    name: 'Remove Empty Lines',
    category: 'text',
    description: 'Remove all blank or whitespace-only lines.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const lines = text.split('\n');
      const result = lines.filter(l => l.trim().length > 0);
      const removed = lines.length - result.length;
      return { output: result.join('\n') + `\n\n[Removed ${removed} empty line(s)]` };
    }
  },

  // 18. Add Line Numbers
  {
    id: 'add-line-numbers',
    name: 'Add Line Numbers',
    category: 'text',
    description: 'Prefix each line with its line number.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text...', required: true },
      { id: 'separator', label: 'Separator', type: 'text', placeholder: '. (default)', required: false },
      { id: 'startAt', label: 'Start Numbering At', type: 'number', placeholder: '1', required: false }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const sep = inputs.separator !== undefined && inputs.separator !== '' ? inputs.separator : '. ';
      const start = parseInt(inputs.startAt, 10) || 1;
      const lines = text.split('\n');
      const padLen = String(lines.length + start - 1).length;
      const result = lines.map((line, i) => {
        const num = String(i + start).padStart(padLen, ' ');
        return `${num}${sep}${line}`;
      });
      return { output: result.join('\n') };
    }
  },

  // 19. Remove Line Numbers
  {
    id: 'remove-line-numbers',
    name: 'Remove Line Numbers',
    category: 'text',
    description: 'Strip leading line numbers from each line.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter numbered text...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const result = text.split('\n').map(line => line.replace(/^\s*\d+[\.\)\-\:\s]+/, ''));
      return { output: result.join('\n') };
    }
  },

  // 20. Trim Whitespace
  {
    id: 'trim-whitespace',
    name: 'Trim Whitespace',
    category: 'text',
    description: 'Trim leading and trailing whitespace from each line.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text...', required: true },
      {
        id: 'mode', label: 'Trim Mode', type: 'select',
        options: [
          { value: 'both', label: 'Both ends' },
          { value: 'left', label: 'Left only' },
          { value: 'right', label: 'Right only' }
        ],
        required: false
      }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const mode = inputs.mode || 'both';
      const result = text.split('\n').map(line => {
        if (mode === 'left') return line.trimStart();
        if (mode === 'right') return line.trimEnd();
        return line.trim();
      });
      return { output: result.join('\n') };
    }
  },

  // 21. Remove Extra Spaces
  {
    id: 'remove-extra-spaces',
    name: 'Remove Extra Spaces',
    category: 'text',
    description: 'Collapse multiple consecutive spaces into a single space.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const result = text.replace(/[ \t]+/g, ' ').replace(/^ /gm, '').replace(/ $/gm, '');
      return { output: result };
    }
  },

  // 22. Find and Replace
  {
    id: 'find-and-replace',
    name: 'Find and Replace',
    category: 'text',
    description: 'Find a substring (or regex) and replace it with another.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text...', required: true },
      { id: 'find', label: 'Find', type: 'text', placeholder: 'Text to find...', required: true },
      { id: 'replace', label: 'Replace With', type: 'text', placeholder: 'Replacement text...', required: false },
      {
        id: 'useRegex', label: 'Use Regex', type: 'select',
        options: [{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }],
        required: false
      },
      {
        id: 'caseSensitive', label: 'Case Sensitive', type: 'select',
        options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }],
        required: false
      }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const find = inputs.find || '';
      const replace = inputs.replace || '';
      if (!find) return { error: 'Please enter text to find.' };
      const useRegex = inputs.useRegex === 'yes';
      const caseSensitive = inputs.caseSensitive !== 'no';
      const flags = caseSensitive ? 'g' : 'gi';
      let count = 0;
      let result;
      try {
        const pattern = useRegex ? new RegExp(find, flags) : new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), flags);
        result = text.replace(pattern, match => { count++; return replace; });
      } catch (e) {
        return { error: `Regex error: ${e.message}` };
      }
      return { output: result + `\n\n[${count} replacement(s) made]` };
    }
  },

  // 23. Text to Slug
  {
    id: 'text-to-slug',
    name: 'Text to Slug',
    category: 'text',
    description: 'Convert text to a URL-friendly slug.',
    inputs: [
      { id: 'text', label: 'Text', type: 'text', placeholder: 'Enter text to slugify...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const slug = text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9\s\-]/g, '')
        .trim()
        .replace(/[\s]+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-+|-+$/g, '');
      return { output: slug };
    }
  },

  // 24. Slug to Text
  {
    id: 'slug-to-text',
    name: 'Slug to Text',
    category: 'text',
    description: 'Convert a URL slug back to readable text.',
    inputs: [
      { id: 'slug', label: 'Slug', type: 'text', placeholder: 'Enter slug (e.g. my-slug-here)...', required: true }
    ],
    run(inputs) {
      const slug = inputs.slug || '';
      const result = slug
        .replace(/[-_]+/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase());
      return { output: result };
    }
  },

  // 25. Count Occurrences
  {
    id: 'count-occurrences',
    name: 'Count Occurrences',
    category: 'text',
    description: 'Count how many times a word or phrase appears in text.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text...', required: true },
      { id: 'word', label: 'Word / Phrase', type: 'text', placeholder: 'Enter word or phrase to count...', required: true },
      {
        id: 'caseSensitive', label: 'Case Sensitive', type: 'select',
        options: [{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }],
        required: false
      }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const word = inputs.word || '';
      if (!word) return { error: 'Please enter a word or phrase to count.' };
      const caseSensitive = inputs.caseSensitive === 'yes';
      const flags = caseSensitive ? 'g' : 'gi';
      const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const matches = text.match(new RegExp(escaped, flags)) || [];
      return { output: `Occurrences of "${word}": ${matches.length}` };
    }
  },

  // 26. Extract Emails
  {
    id: 'extract-emails',
    name: 'Extract Emails',
    category: 'text',
    description: 'Extract all email addresses from the text.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text containing emails...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const emails = text.match(/[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/g) || [];
      const unique = [...new Set(emails)];
      if (unique.length === 0) return { output: 'No email addresses found.' };
      return { output: `Found ${unique.length} email(s):\n\n${unique.join('\n')}` };
    }
  },

  // 27. Extract URLs
  {
    id: 'extract-urls',
    name: 'Extract URLs',
    category: 'text',
    description: 'Extract all URLs from the text.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text containing URLs...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const urls = text.match(/https?:\/\/[^\s<>"'\)\]\}]+/g) || [];
      const unique = [...new Set(urls)];
      if (unique.length === 0) return { output: 'No URLs found.' };
      return { output: `Found ${unique.length} URL(s):\n\n${unique.join('\n')}` };
    }
  },

  // 28. Extract Phone Numbers
  {
    id: 'extract-phone-numbers',
    name: 'Extract Phone Numbers',
    category: 'text',
    description: 'Extract phone numbers in various formats from the text.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text containing phone numbers...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const phoneRegex = /(\+?\d{1,3}[\s\-.]?)?\(?\d{2,4}\)?[\s\-.]?\d{3,4}[\s\-.]?\d{3,4}(\s?(x|ext\.?)\s?\d{1,5})?/g;
      const matches = text.match(phoneRegex) || [];
      const filtered = matches
        .map(m => m.trim())
        .filter(m => m.replace(/\D/g, '').length >= 7);
      const unique = [...new Set(filtered)];
      if (unique.length === 0) return { output: 'No phone numbers found.' };
      return { output: `Found ${unique.length} phone number(s):\n\n${unique.join('\n')}` };
    }
  },

  // 29. Extract Numbers
  {
    id: 'extract-numbers',
    name: 'Extract Numbers',
    category: 'text',
    description: 'Extract all numbers (integers and decimals) from text.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text containing numbers...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const numbers = text.match(/-?\d+(\.\d+)?/g) || [];
      if (numbers.length === 0) return { output: 'No numbers found.' };
      const sum = numbers.reduce((a, b) => a + parseFloat(b), 0);
      return {
        output: `Found ${numbers.length} number(s):\n\n${numbers.join('\n')}\n\nSum: ${sum}\nMin: ${Math.min(...numbers.map(Number))}\nMax: ${Math.max(...numbers.map(Number))}`
      };
    }
  },

  // 30. Remove HTML Tags
  {
    id: 'remove-html-tags',
    name: 'Remove HTML Tags',
    category: 'text',
    description: 'Strip all HTML tags from text.',
    inputs: [
      { id: 'text', label: 'HTML Text', type: 'textarea', placeholder: 'Enter HTML text...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const result = text
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<style[\s\S]*?<\/style>/gi, '')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/gi, ' ')
        .replace(/\s{2,}/g, ' ')
        .trim();
      return { output: result };
    }
  },

  // 31. HTML Encode
  {
    id: 'html-encode',
    name: 'HTML Encode',
    category: 'text',
    description: 'Encode special characters to HTML entities.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text to encode...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const result = text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
      return { output: result };
    }
  },

  // 32. HTML Decode
  {
    id: 'html-decode',
    name: 'HTML Decode',
    category: 'text',
    description: 'Decode HTML entities back to plain text.',
    inputs: [
      { id: 'text', label: 'HTML Text', type: 'textarea', placeholder: 'Enter HTML encoded text...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const result = text
        .replace(/&amp;/gi, '&')
        .replace(/&lt;/gi, '<')
        .replace(/&gt;/gi, '>')
        .replace(/&quot;/gi, '"')
        .replace(/&#039;/gi, "'")
        .replace(/&apos;/gi, "'")
        .replace(/&#(\d+);/gi, (_, code) => String.fromCharCode(parseInt(code, 10)))
        .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
      return { output: result };
    }
  },

  // 33. URL Encode
  {
    id: 'url-encode',
    name: 'URL Encode',
    category: 'text',
    description: 'URL-encode a string (percent encoding).',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text to URL encode...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      try {
        return { output: encodeURIComponent(text) };
      } catch (e) {
        return { error: `Encoding failed: ${e.message}` };
      }
    }
  },

  // 34. URL Decode
  {
    id: 'url-decode',
    name: 'URL Decode',
    category: 'text',
    description: 'Decode a URL-encoded (percent-encoded) string.',
    inputs: [
      { id: 'text', label: 'URL Encoded Text', type: 'textarea', placeholder: 'Enter URL encoded text...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      try {
        return { output: decodeURIComponent(text) };
      } catch (e) {
        return { error: `Decoding failed: ${e.message}` };
      }
    }
  },

  // 35. Base64 Encode Text
  {
    id: 'base64-encode-text',
    name: 'Base64 Encode Text',
    category: 'text',
    description: 'Encode text to Base64.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text to encode...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      try {
        const encoded = typeof Buffer !== 'undefined'
          ? Buffer.from(text, 'utf8').toString('base64')
          : btoa(unescape(encodeURIComponent(text)));
        return { output: encoded };
      } catch (e) {
        return { error: `Encoding failed: ${e.message}` };
      }
    }
  },

  // 36. Base64 Decode Text
  {
    id: 'base64-decode-text',
    name: 'Base64 Decode Text',
    category: 'text',
    description: 'Decode a Base64 string back to text.',
    inputs: [
      { id: 'text', label: 'Base64 Text', type: 'textarea', placeholder: 'Enter Base64 encoded text...', required: true }
    ],
    run(inputs) {
      const text = (inputs.text || '').trim();
      try {
        const decoded = typeof Buffer !== 'undefined'
          ? Buffer.from(text, 'base64').toString('utf8')
          : decodeURIComponent(escape(atob(text)));
        return { output: decoded };
      } catch (e) {
        return { error: `Decoding failed: invalid Base64 input.` };
      }
    }
  },

  // 37. ROT13 Cipher
  {
    id: 'rot13-cipher',
    name: 'ROT13 Cipher',
    category: 'text',
    description: 'Apply the ROT13 substitution cipher to text.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const result = text.replace(/[a-zA-Z]/g, c => {
        const base = c <= 'Z' ? 65 : 97;
        return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
      });
      return { output: result };
    }
  },

  // 38. Caesar Cipher
  {
    id: 'caesar-cipher',
    name: 'Caesar Cipher',
    category: 'text',
    description: 'Shift letters by N positions (Caesar cipher).',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text...', required: true },
      { id: 'shift', label: 'Shift Amount', type: 'number', placeholder: '3', required: true },
      {
        id: 'direction', label: 'Direction', type: 'select',
        options: [{ value: 'encode', label: 'Encode (shift right)' }, { value: 'decode', label: 'Decode (shift left)' }],
        required: false
      }
    ],
    run(inputs) {
      const text = inputs.text || '';
      let shift = parseInt(inputs.shift, 10);
      if (isNaN(shift)) return { error: 'Please enter a valid shift amount.' };
      if (inputs.direction === 'decode') shift = -shift;
      shift = ((shift % 26) + 26) % 26;
      const result = text.replace(/[a-zA-Z]/g, c => {
        const base = c <= 'Z' ? 65 : 97;
        return String.fromCharCode(((c.charCodeAt(0) - base + shift) % 26) + base);
      });
      return { output: result };
    }
  },

  // 39. Reverse Words
  {
    id: 'reverse-words',
    name: 'Reverse Words',
    category: 'text',
    description: 'Reverse the order of words in the text.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text...', required: true },
      {
        id: 'scope', label: 'Scope', type: 'select',
        options: [{ value: 'all', label: 'Entire text' }, { value: 'eachLine', label: 'Each line separately' }],
        required: false
      }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const scope = inputs.scope || 'all';
      if (scope === 'eachLine') {
        const result = text.split('\n').map(line => line.split(/\s+/).reverse().join(' '));
        return { output: result.join('\n') };
      }
      return { output: text.trim().split(/\s+/).reverse().join(' ') };
    }
  },

  // 40. Palindrome Checker
  {
    id: 'palindrome-checker',
    name: 'Palindrome Checker',
    category: 'text',
    description: 'Check if the given text is a palindrome.',
    inputs: [
      { id: 'text', label: 'Text', type: 'text', placeholder: 'Enter word or phrase...', required: true },
      {
        id: 'ignoreSpaces', label: 'Ignore Spaces & Punctuation', type: 'select',
        options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }],
        required: false
      }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const ignore = inputs.ignoreSpaces !== 'no';
      let cleaned = text.toLowerCase();
      if (ignore) cleaned = cleaned.replace(/[^a-z0-9]/g, '');
      const reversed = cleaned.split('').reverse().join('');
      const isPalindrome = cleaned === reversed;
      return {
        output: isPalindrome
          ? `✅ "${text}" IS a palindrome.`
          : `❌ "${text}" is NOT a palindrome.\n\nForward:  ${cleaned}\nReversed: ${reversed}`
      };
    }
  },

  // 41. Anagram Checker
  {
    id: 'anagram-checker',
    name: 'Anagram Checker',
    category: 'text',
    description: 'Check if two words or phrases are anagrams of each other.',
    inputs: [
      { id: 'word1', label: 'First Word / Phrase', type: 'text', placeholder: 'Enter first word...', required: true },
      { id: 'word2', label: 'Second Word / Phrase', type: 'text', placeholder: 'Enter second word...', required: true }
    ],
    run(inputs) {
      const normalize = s => s.toLowerCase().replace(/\s/g, '').split('').sort().join('');
      const a = inputs.word1 || '';
      const b = inputs.word2 || '';
      if (!a || !b) return { error: 'Please enter both words.' };
      const isAnagram = normalize(a) === normalize(b);
      return {
        output: isAnagram
          ? `✅ "${a}" and "${b}" ARE anagrams.`
          : `❌ "${a}" and "${b}" are NOT anagrams.\n\nSorted "${a}": ${normalize(a)}\nSorted "${b}": ${normalize(b)}`
      };
    }
  },

  // 42. Text Differ
  {
    id: 'text-differ',
    name: 'Text Differ',
    category: 'text',
    description: 'Find differences between two texts line by line.',
    inputs: [
      { id: 'text1', label: 'Original Text', type: 'textarea', placeholder: 'Enter original text...', required: true },
      { id: 'text2', label: 'Modified Text', type: 'textarea', placeholder: 'Enter modified text...', required: true }
    ],
    run(inputs) {
      const lines1 = (inputs.text1 || '').split('\n');
      const lines2 = (inputs.text2 || '').split('\n');
      const maxLen = Math.max(lines1.length, lines2.length);
      const diffs = [];
      let changes = 0;
      for (let i = 0; i < maxLen; i++) {
        const l1 = lines1[i];
        const l2 = lines2[i];
        if (l1 === undefined) {
          diffs.push(`+ [${i + 1}] ${l2}`);
          changes++;
        } else if (l2 === undefined) {
          diffs.push(`- [${i + 1}] ${l1}`);
          changes++;
        } else if (l1 !== l2) {
          diffs.push(`- [${i + 1}] ${l1}`);
          diffs.push(`+ [${i + 1}] ${l2}`);
          changes++;
        } else {
          diffs.push(`  [${i + 1}] ${l1}`);
        }
      }
      return { output: `Lines changed: ${changes}\n\n${diffs.join('\n')}` };
    }
  },

  // 43. Duplicate Word Remover
  {
    id: 'duplicate-word-remover',
    name: 'Duplicate Word Remover',
    category: 'text',
    description: 'Remove duplicate words from text, keeping first occurrences.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text...', required: true },
      {
        id: 'caseSensitive', label: 'Case Sensitive', type: 'select',
        options: [{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }],
        required: false
      }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const caseSensitive = inputs.caseSensitive === 'yes';
      const words = text.split(/\b/);
      const seen = new Set();
      let removed = 0;
      const result = words.map(token => {
        if (!/\w/.test(token)) return token;
        const key = caseSensitive ? token : token.toLowerCase();
        if (seen.has(key)) { removed++; return ''; }
        seen.add(key);
        return token;
      }).join('');
      return { output: result.replace(/\s{2,}/g, ' ').trim() + `\n\n[Removed ${removed} duplicate word(s)]` };
    }
  },

  // 44. Text Repeater
  {
    id: 'text-repeater',
    name: 'Text Repeater',
    category: 'text',
    description: 'Repeat text a specified number of times.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text to repeat...', required: true },
      { id: 'times', label: 'Repeat Times', type: 'number', placeholder: '3', required: true },
      { id: 'separator', label: 'Separator', type: 'text', placeholder: 'Leave empty for none, or use \\n for newline', required: false }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const times = parseInt(inputs.times, 10);
      if (isNaN(times) || times < 1) return { error: 'Please enter a valid repeat count (minimum 1).' };
      if (times > 1000) return { error: 'Maximum repeat count is 1000.' };
      const sep = (inputs.separator || '').replace(/\\n/g, '\n');
      return { output: Array(times).fill(text).join(sep) };
    }
  },

  // 45. Add Prefix to Lines
  {
    id: 'add-prefix-to-lines',
    name: 'Add Prefix to Lines',
    category: 'text',
    description: 'Add a custom prefix to the beginning of each line.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text...', required: true },
      { id: 'prefix', label: 'Prefix', type: 'text', placeholder: 'Enter prefix...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const prefix = inputs.prefix || '';
      const result = text.split('\n').map(line => prefix + line).join('\n');
      return { output: result };
    }
  },

  // 46. Add Suffix to Lines
  {
    id: 'add-suffix-to-lines',
    name: 'Add Suffix to Lines',
    category: 'text',
    description: 'Add a custom suffix to the end of each line.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text...', required: true },
      { id: 'suffix', label: 'Suffix', type: 'text', placeholder: 'Enter suffix...', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const suffix = inputs.suffix || '';
      const result = text.split('\n').map(line => line + suffix).join('\n');
      return { output: result };
    }
  },

  // 47. Remove First N Characters
  {
    id: 'remove-first-n-chars',
    name: 'Remove First N Characters',
    category: 'text',
    description: 'Remove the first N characters from each line.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text...', required: true },
      { id: 'n', label: 'Number of Characters (N)', type: 'number', placeholder: '1', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const n = parseInt(inputs.n, 10);
      if (isNaN(n) || n < 0) return { error: 'Please enter a valid non-negative number.' };
      const result = text.split('\n').map(line => line.slice(n)).join('\n');
      return { output: result };
    }
  },

  // 48. Remove Last N Characters
  {
    id: 'remove-last-n-chars',
    name: 'Remove Last N Characters',
    category: 'text',
    description: 'Remove the last N characters from each line.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text...', required: true },
      { id: 'n', label: 'Number of Characters (N)', type: 'number', placeholder: '1', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const n = parseInt(inputs.n, 10);
      if (isNaN(n) || n < 0) return { error: 'Please enter a valid non-negative number.' };
      const result = text.split('\n').map(line => n === 0 ? line : line.slice(0, -n)).join('\n');
      return { output: result };
    }
  },

  // 49. Extract Nth Line
  {
    id: 'extract-nth-line',
    name: 'Extract Nth Line',
    category: 'text',
    description: 'Extract every Nth line from the text.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text...', required: true },
      { id: 'n', label: 'Every Nth Line', type: 'number', placeholder: '2', required: true },
      { id: 'offset', label: 'Starting Line (1-based)', type: 'number', placeholder: '1', required: false }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const n = parseInt(inputs.n, 10);
      if (isNaN(n) || n < 1) return { error: 'Please enter a valid N (minimum 1).' };
      const offset = Math.max(1, parseInt(inputs.offset, 10) || 1);
      const lines = text.split('\n');
      const result = lines.filter((_, i) => {
        const lineNum = i + 1;
        return lineNum >= offset && (lineNum - offset) % n === 0;
      });
      return { output: `Extracted ${result.length} line(s):\n\n${result.join('\n')}` };
    }
  },

  // 50. Join Lines
  {
    id: 'join-lines',
    name: 'Join Lines',
    category: 'text',
    description: 'Join all lines into a single line with a custom separator.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text with multiple lines...', required: true },
      { id: 'separator', label: 'Separator', type: 'text', placeholder: ', (default)', required: false }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const sep = inputs.separator !== undefined && inputs.separator !== '' ? inputs.separator : ', ';
      const lines = text.split('\n').filter(l => l.trim().length > 0);
      return { output: lines.join(sep) };
    }
  },

  // 51. Split by Delimiter
  {
    id: 'split-by-delimiter',
    name: 'Split by Delimiter',
    category: 'text',
    description: 'Split text by a delimiter and show each part on its own line.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text...', required: true },
      { id: 'delimiter', label: 'Delimiter', type: 'text', placeholder: ', (comma by default)', required: true }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const delimiter = inputs.delimiter;
      if (!delimiter) return { error: 'Please enter a delimiter.' };
      const parts = text.split(delimiter).map(p => p.trim());
      return { output: `Split into ${parts.length} part(s):\n\n${parts.join('\n')}` };
    }
  },

  // 52. Morse Code Encoder
  {
    id: 'morse-code-encoder',
    name: 'Morse Code Encoder',
    category: 'text',
    description: 'Convert text to Morse code.',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text to encode...', required: true }
    ],
    run(inputs) {
      const MORSE_MAP = {
        'A': '.-',    'B': '-...', 'C': '-.-.', 'D': '-..',  'E': '.',
        'F': '..-.', 'G': '--.',  'H': '....', 'I': '..',   'J': '.---',
        'K': '-.-',  'L': '.-..', 'M': '--',   'N': '-.',   'O': '---',
        'P': '.--.', 'Q': '--.-', 'R': '.-.',  'S': '...',  'T': '-',
        'U': '..-',  'V': '...-', 'W': '.--',  'X': '-..-', 'Y': '-.--',
        'Z': '--..',
        '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-',
        '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
        '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.',
        '!': '-.-.--', '/': '-..-.',  '(': '-.--.',  ')': '-.--.-',
        '&': '.-...', ':': '---...', ';': '-.-.-.', '=': '-...-',
        '+': '.-.-.', '-': '-....-', '_': '..--.-', '"': '.-..-.',
        '$': '...-..-', '@': '.--.-.', ' ': '/'
      };
      const text = (inputs.text || '').toUpperCase();
      const unknowns = [];
      const result = text.split('').map(char => {
        if (MORSE_MAP[char]) return MORSE_MAP[char];
        if (char === '\n') return '\n';
        unknowns.push(char);
        return '?';
      }).join(' ').replace(/ ?\n ?/g, '\n').replace(/ \/ /g, ' / ');
      return {
        output: result + (unknowns.length ? `\n\n[Unknown characters: ${[...new Set(unknowns)].join(', ')}]` : '')
      };
    }
  },

  // 53. Morse Code Decoder
  {
    id: 'morse-code-decoder',
    name: 'Morse Code Decoder',
    category: 'text',
    description: 'Decode Morse code back to text.',
    inputs: [
      { id: 'text', label: 'Morse Code', type: 'textarea', placeholder: 'Enter Morse code (letters separated by spaces, words by /)...', required: true }
    ],
    run(inputs) {
      const MORSE_TO_CHAR = {
        '.-': 'A',   '-...': 'B', '-.-.': 'C', '-..': 'D',  '.': 'E',
        '..-.': 'F', '--.': 'G',  '....': 'H', '..': 'I',   '.---': 'J',
        '-.-': 'K',  '.-..': 'L', '--': 'M',   '-.': 'N',   '---': 'O',
        '.--.': 'P', '--.-': 'Q', '.-.': 'R',  '...': 'S',  '-': 'T',
        '..-': 'U',  '...-': 'V', '.--': 'W',  '-..-': 'X', '-.--': 'Y',
        '--..': 'Z',
        '-----': '0', '.----': '1', '..---': '2', '...--': '3', '....-': '4',
        '.....': '5', '-....': '6', '--...': '7', '---..': '8', '----.': '9',
        '.-.-.-': '.', '--..--': ',', '..--..': '?', '.----.': "'",
        '-.-.--': '!', '-..-.': '/',  '-.--.': '(',  '-.--.-': ')',
        '.-...': '&',  '---...': ':', '-.-.-.': ';', '-...-': '=',
        '.-.-.': '+',  '-....-': '-', '..--.-': '_', '.-..-.': '"',
        '...-..-': '$', '.--.-.': '@'
      };
      const morse = (inputs.text || '').trim();
      const words = morse.split(/\s*\/\s*/);
      const result = words.map(word => {
        return word.trim().split(/\s+/).map(code => {
          if (!code) return '';
          return MORSE_TO_CHAR[code] || `[?${code}]`;
        }).join('');
      }).join(' ');
      return { output: result };
    }
  },

  // 54. Binary Text Encoder
  {
    id: 'binary-text-encoder',
    name: 'Binary Text Encoder',
    category: 'text',
    description: 'Convert text to binary (8-bit ASCII representation).',
    inputs: [
      { id: 'text', label: 'Text', type: 'textarea', placeholder: 'Enter text to convert to binary...', required: true },
      {
        id: 'separator', label: 'Byte Separator', type: 'select',
        options: [
          { value: 'space', label: 'Space' },
          { value: 'none', label: 'None' },
          { value: 'newline', label: 'Newline' }
        ],
        required: false
      }
    ],
    run(inputs) {
      const text = inputs.text || '';
      const sep = inputs.separator === 'none' ? '' : inputs.separator === 'newline' ? '\n' : ' ';
      const result = text.split('').map(c => c.charCodeAt(0).toString(2).padStart(8, '0')).join(sep);
      return { output: result };
    }
  },

  // 55. Binary Text Decoder
  {
    id: 'binary-text-decoder',
    name: 'Binary Text Decoder',
    category: 'text',
    description: 'Convert binary (8-bit groups) back to text.',
    inputs: [
      { id: 'text', label: 'Binary Text', type: 'textarea', placeholder: 'Enter binary e.g. 01001000 01101001...', required: true }
    ],
    run(inputs) {
      const text = (inputs.text || '').trim().replace(/\s+/g, ' ');
      const bytes = text.split(' ').filter(b => b.length > 0);
      const invalid = bytes.filter(b => !/^[01]{8}$/.test(b));
      if (invalid.length > 0) {
        return { error: `Invalid binary bytes: ${invalid.slice(0, 5).join(', ')}${invalid.length > 5 ? '...' : ''}. Each byte must be exactly 8 bits (0s and 1s).` };
      }
      try {
        const result = bytes.map(b => String.fromCharCode(parseInt(b, 2))).join('');
        return { output: result };
      } catch (e) {
        return { error: `Decoding failed: ${e.message}` };
      }
    }
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TOOLS_TEXT };
}

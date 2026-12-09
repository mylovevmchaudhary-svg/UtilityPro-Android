// ==========================================
// UtilityPro - App Core (app.js)
// ==========================================

const _safeStore = {
  get(k, fallback = null) {
    try { return localStorage.getItem(k) ?? fallback; } catch { return fallback; }
  },
  set(k, v) {
    try { localStorage.setItem(k, v); } catch {}
  }
};

const APP = {
  currentView: 'home',
  currentCategory: null,
  currentTool: null,
  searchQuery: '',
  favorites: (() => { try { return JSON.parse(_safeStore.get('utilpro_favs', '[]')); } catch { return []; } })(),
  history: (() => { try { return JSON.parse(_safeStore.get('utilpro_history', '[]')); } catch { return []; } })(),
  allTools: [],
  categories: [],

  // ---- Category Metadata ----
  categoryMeta: {
    trending:     { name: 'Trending & AI 2026',      icon: '🔥', color: 'cat-trending', desc: '55+ unique AI, Creator & Dev tools' },
    text:         { name: 'Text Tools',              icon: '📝', color: 'cat-text',     desc: '55 text manipulation tools' },
    numbers:      { name: 'Number Tools',            icon: '🔢', color: 'cat-numbers',  desc: '55 number & math utilities' },
    date:         { name: 'Date & Time Tools',       icon: '📅', color: 'cat-date',     desc: '55 date/time calculators' },
    color:        { name: 'Color Tools',             icon: '🎨', color: 'cat-color',    desc: '55 color conversion tools' },
    math:         { name: 'Math Tools',              icon: '📐', color: 'cat-math',     desc: '55 mathematical tools' },
    unit:         { name: 'Unit Converters',         icon: '⚖️', color: 'cat-unit',     desc: '55 unit conversion tools' },
    web:          { name: 'Web & Dev Tools',         icon: '🌐', color: 'cat-web',      desc: '55 web developer tools' },
    image:        { name: 'Image & Media Tools',     icon: '🖼️', color: 'cat-image',    desc: '55 image utility tools' },
    crypto:       { name: 'Crypto & Security',       icon: '🔐', color: 'cat-crypto',   desc: '55 encryption & security tools' },
    finance:      { name: 'Finance & Business',      icon: '💰', color: 'cat-finance',  desc: '55 financial calculators' },
    health:       { name: 'Health & Fitness',        icon: '🏃', color: 'cat-health',   desc: '55 health calculators' },
    network:      { name: 'Network & IP Tools',      icon: '🌍', color: 'cat-network',  desc: '55 network utilities' },
    code:         { name: 'Code & Programming',      icon: '💻', color: 'cat-code',     desc: '55 programming tools' },
    seo:          { name: 'SEO & Marketing',         icon: '📊', color: 'cat-seo',      desc: '55 SEO & marketing tools' },
    social:       { name: 'Social Media Tools',      icon: '📱', color: 'cat-social',   desc: '55 social media utilities' },
    science:      { name: 'Science & Physics',       icon: '🔬', color: 'cat-science',  desc: '55 science calculators' },
    language:     { name: 'Language & Writing',      icon: '✍️', color: 'cat-language', desc: '55 writing & language tools' },
    misc:         { name: 'Random & Misc Tools',     icon: '🎲', color: 'cat-misc',     desc: '55 fun & random tools' },
    productivity: { name: 'Productivity & Planning', icon: '📋', color: 'cat-productivity', desc: '55 productivity tools' },
    geography:    { name: 'Geography & Travel',      icon: '🗺️', color: 'cat-geography', desc: '55 geography & travel tools' },
  },

  init() {
    // Collect all tools from all loaded tool arrays
    const toolArrays = [
      typeof TOOLS_TEXT !== 'undefined' ? TOOLS_TEXT : [],
      typeof TOOLS_NUMBERS !== 'undefined' ? TOOLS_NUMBERS : [],
      typeof TOOLS_DATE !== 'undefined' ? TOOLS_DATE : [],
      typeof TOOLS_COLOR !== 'undefined' ? TOOLS_COLOR : [],
      typeof TOOLS_MATH !== 'undefined' ? TOOLS_MATH : [],
      typeof TOOLS_UNIT !== 'undefined' ? TOOLS_UNIT : [],
      typeof TOOLS_WEB !== 'undefined' ? TOOLS_WEB : [],
      typeof TOOLS_IMAGE !== 'undefined' ? TOOLS_IMAGE : [],
      typeof TOOLS_CRYPTO !== 'undefined' ? TOOLS_CRYPTO : [],
      typeof TOOLS_FINANCE !== 'undefined' ? TOOLS_FINANCE : [],
      typeof TOOLS_HEALTH !== 'undefined' ? TOOLS_HEALTH : [],
      typeof TOOLS_NETWORK !== 'undefined' ? TOOLS_NETWORK : [],
      typeof TOOLS_CODE !== 'undefined' ? TOOLS_CODE : [],
      typeof TOOLS_SEO !== 'undefined' ? TOOLS_SEO : [],
      typeof TOOLS_SOCIAL !== 'undefined' ? TOOLS_SOCIAL : [],
      typeof TOOLS_SCIENCE !== 'undefined' ? TOOLS_SCIENCE : [],
      typeof TOOLS_LANGUAGE !== 'undefined' ? TOOLS_LANGUAGE : [],
      typeof TOOLS_MISC !== 'undefined' ? TOOLS_MISC : [],
      typeof TOOLS_PRODUCTIVITY !== 'undefined' ? TOOLS_PRODUCTIVITY : [],
      typeof TOOLS_GEOGRAPHY !== 'undefined' ? TOOLS_GEOGRAPHY : [],
      typeof TOOLS_TRENDING !== 'undefined' ? TOOLS_TRENDING : [],
    ];

    this.allTools = toolArrays.flat();
    this.applySavedTheme();

    // Update tool count in header
    document.getElementById('totalToolCount').textContent = this.allTools.length.toLocaleString() + '+ Tools';

    // Build sidebar and home
    this.buildSidebar();
    this.showHome();
    this.setupSearch();
  },

  buildSidebar() {
    const sidebar = document.getElementById('sidebarCategories');
    const homeBtn = `
      <button class="category-btn active" onclick="APP.showHome()" id="btn-home">
        <span class="category-icon">🏠</span>
        <span class="category-name">Home</span>
      </button>
      <button class="category-btn" onclick="APP.showFavorites()" id="btn-favs">
        <span class="category-icon">⭐</span>
        <span class="category-name">Favorites</span>
        <span class="category-count" id="favCount">${this.favorites.length}</span>
      </button>
    `;
    
    const catBtns = Object.entries(this.categoryMeta).map(([key, meta]) => {
      const count = this.allTools.filter(t => t.category === key).length;
      return `
        <button class="category-btn" onclick="APP.showCategory('${key}')" id="btn-${key}">
          <span class="category-icon">${meta.icon}</span>
          <span class="category-name">${meta.name}</span>
          <span class="category-count">${count}</span>
        </button>
      `;
    }).join('');

    sidebar.innerHTML = homeBtn + catBtns;
  },

  setActiveSidebarBtn(id) {
    document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
    const btn = document.getElementById('btn-' + id);
    if (btn) btn.classList.add('active');
  },

  setupSearch() {
    const input = document.getElementById('searchInput');
    input.addEventListener('input', (e) => {
      const q = e.target.value.trim();
      if (q.length >= 2) {
        this.showSearchResults(q);
      } else if (q.length === 0) {
        this.showHome();
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        input.value = '';
        this.showHome();
      }
    });
  },

  // ==========================================
  // VIEW FUNCTIONS
  // ==========================================

  showHome() {
    this.currentView = 'home';
    this.setActiveSidebarBtn('home');

    const totalTools = this.allTools.length;
    const totalCategories = Object.keys(this.categoryMeta).length;

    const catCards = Object.entries(this.categoryMeta).map(([key, meta]) => {
      const count = this.allTools.filter(t => t.category === key).length;
      return `
        <div class="category-card" onclick="APP.showCategory('${key}')">
          <div class="category-card-icon ${meta.color}">${meta.icon}</div>
          <div class="category-card-info">
            <div class="category-card-name">${meta.name}</div>
            <div class="category-card-desc">${meta.desc}</div>
          </div>
          <div class="category-card-count">${count}</div>
        </div>
      `;
    }).join('');

    // Recent tools
    const recent = this.history.slice(0, 8);
    const recentHtml = recent.length ? `
      <div class="section-title">🕐 Recently Used</div>
      <div class="tools-grid mb-16">
        ${recent.map(id => {
          const tool = this.allTools.find(t => t.id === id);
          if (!tool) return '';
          return this.renderToolCard(tool);
        }).join('')}
      </div>
    ` : '';

    document.getElementById('mainContent').innerHTML = `
      <div class="home-view">
        <div class="hero-section">
          <div class="hero-title">⚡ UtilityPro</div>
          <div class="hero-subtitle">The Ultimate All-in-One Toolkit — Every Tool You'll Ever Need</div>
          <div class="hero-stats">
            <div class="hero-stat">
              <div class="hero-stat-num">${totalTools.toLocaleString()}+</div>
              <div class="hero-stat-label">Working Tools</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-num">${totalCategories}</div>
              <div class="hero-stat-label">Categories</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-num">100%</div>
              <div class="hero-stat-label">Client-Side</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-num">0</div>
              <div class="hero-stat-label">External APIs</div>
            </div>
          </div>
        </div>

        ${recentHtml}

        <div class="section-title">🔥 Trending & Unique 2026 Tools</div>
        <div class="tools-grid mb-16">
          ${this.allTools.filter(t => t.category === 'trending').slice(0, 8).map(t => this.renderToolCard(t)).join('')}
        </div>

        <div class="section-title">📦 All Categories</div>
        <div class="categories-grid">
          ${catCards}
        </div>
      </div>
    `;
  },

  showCategory(catKey) {
    const meta = this.categoryMeta[catKey];
    if (!meta) return;
    this.currentView = 'category';
    this.currentCategory = catKey;
    this.setActiveSidebarBtn(catKey);
    document.querySelector('.app-sidebar')?.classList.remove('mobile-open');

    const tools = this.allTools.filter(t => t.category === catKey);

    document.getElementById('mainContent').innerHTML = `
      <div class="tools-view">
        <div class="view-header">
          <button class="btn-back" onclick="APP.showHome()">← Back</button>
          <div class="view-title">${meta.icon} ${meta.name}</div>
          <span class="badge badge-primary">${tools.length} tools</span>
        </div>
        <div class="tools-grid">
          ${tools.map(tool => this.renderToolCard(tool)).join('')}
        </div>
      </div>
    `;
  },

  showTool(toolId) {
    const tool = this.allTools.find(t => t.id === toolId);
    if (!tool) { this.showToast('Tool not found', 'error'); return; }

    this.currentView = 'tool';
    this.currentTool = tool;

    // Add to history
    this.addToHistory(toolId);

    const catMeta = this.categoryMeta[tool.category] || { name: tool.category, icon: '🔧' };

    document.getElementById('mainContent').innerHTML = `
      <div class="tool-view">
        <div class="tool-header">
          <div class="tool-breadcrumb">
            <span class="breadcrumb-link" onclick="APP.showHome()">🏠 Home</span>
            <span>›</span>
            <span class="breadcrumb-link" onclick="APP.showCategory('${tool.category}')">${catMeta.icon} ${catMeta.name}</span>
            <span>›</span>
            <span>${tool.name}</span>
          </div>
          <div class="flex gap-8" style="align-items:flex-start">
            <div style="flex:1">
              <div class="tool-title">${tool.name}</div>
              <div class="tool-desc">${tool.description}</div>
            </div>
            <button class="fav-btn ${this.favorites.includes(toolId) ? 'active' : ''}" 
                    onclick="APP.toggleFavorite('${toolId}')" 
                    id="favBtn-${toolId}" 
                    title="Add to favorites">
              ${this.favorites.includes(toolId) ? '★' : '☆'}
            </button>
          </div>
        </div>

        <div class="tool-panel">
          <div class="tool-panel-header">
            <span>⚙️ Input</span>
          </div>
          <div class="tool-panel-body">
            <form id="toolForm" onsubmit="APP.runTool(event)">
              ${tool.inputs.map(inp => this.renderInput(inp)).join('')}
              <button type="submit" class="btn-run" id="runBtn">
                ▶ Run Tool
              </button>
            </form>
          </div>
        </div>

        <div class="output-panel" id="outputPanel">
          <div class="output-header">
            <div class="output-header-left">
              <div class="output-status" id="outputStatus"></div>
              <span id="outputLabel">Output</span>
            </div>
            <div class="output-actions">
              <button class="btn-copy" onclick="APP.copyOutput()">📋 Copy</button>
              <button class="btn-download" onclick="APP.downloadOutput()">⬇ Download</button>
            </div>
          </div>
          <div class="output-body">
            <pre class="output-text" id="outputText"></pre>
            <div id="outputExtras"></div>
          </div>
        </div>
      </div>
    `;
  },

  showFavorites() {
    this.setActiveSidebarBtn('favs');
    const favTools = this.allTools.filter(t => this.favorites.includes(t.id));

    document.getElementById('mainContent').innerHTML = `
      <div class="tools-view">
        <div class="view-header">
          <button class="btn-back" onclick="APP.showHome()">← Back</button>
          <div class="view-title">⭐ Favorites</div>
          <span class="badge badge-primary">${favTools.length} tools</span>
        </div>
        ${favTools.length ? `
          <div class="tools-grid">
            ${favTools.map(tool => this.renderToolCard(tool)).join('')}
          </div>
        ` : `
          <div class="empty-state">
            <div class="empty-state-icon">⭐</div>
            <div class="empty-state-title">No favorites yet</div>
            <div class="empty-state-desc">Click ☆ on any tool to add it to favorites</div>
          </div>
        `}
      </div>
    `;
  },

  showSearchResults(query) {
    this.currentView = 'search';
    const q = query.toLowerCase();
    const results = this.allTools.filter(t =>
      t.name.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    );

    document.getElementById('mainContent').innerHTML = `
      <div class="search-view">
        <div class="view-header">
          <div class="view-title">🔍 Search Results</div>
        </div>
        <div class="search-results-count">
          Found <strong>${results.length}</strong> tools for "<em>${query}</em>"
        </div>
        ${results.length ? `
          <div class="search-results-grid">
            ${results.map(tool => this.renderToolCard(tool)).join('')}
          </div>
        ` : `
          <div class="empty-state">
            <div class="empty-state-icon">🔍</div>
            <div class="empty-state-title">No tools found</div>
            <div class="empty-state-desc">Try different keywords</div>
          </div>
        `}
      </div>
    `;
  },

  // ==========================================
  // RENDER HELPERS
  // ==========================================

  renderToolCard(tool) {
    const catMeta = this.categoryMeta[tool.category] || { icon: '🔧' };
    return `
      <div class="tool-card" onclick="APP.showTool('${tool.id}')">
        <div class="flex gap-8" style="align-items:center">
          <span style="font-size:1.1rem">${catMeta.icon}</span>
          <div class="tool-card-name">${tool.name}</div>
        </div>
        <div class="tool-card-desc">${tool.description}</div>
        <div class="tool-card-arrow">Open tool →</div>
      </div>
    `;
  },

  renderInput(inp) {
    const req = inp.required ? 'required' : '';
    
    if (inp.type === 'textarea') {
      return `
        <div class="form-group">
          <label class="form-label" for="inp-${inp.id}">${inp.label}${inp.required ? ' *' : ''}</label>
          <textarea class="form-control" id="inp-${inp.id}" name="${inp.id}" 
                    placeholder="${inp.placeholder || ''}" ${req}></textarea>
        </div>
      `;
    }
    
    if (inp.type === 'select') {
      const opts = (inp.options || []).map(o => {
        const val = typeof o === 'object' ? o.value : o;
        const lbl = typeof o === 'object' ? o.label : o;
        return `<option value="${val}">${lbl}</option>`;
      }).join('');
      return `
        <div class="form-group">
          <label class="form-label" for="inp-${inp.id}">${inp.label}${inp.required ? ' *' : ''}</label>
          <select class="form-control" id="inp-${inp.id}" name="${inp.id}" ${req}>
            ${opts}
          </select>
        </div>
      `;
    }
    
    if (inp.type === 'checkbox') {
      return `
        <div class="form-group">
          <label class="checkbox-group">
            <input type="checkbox" class="form-checkbox" id="inp-${inp.id}" name="${inp.id}">
            <span>${inp.label}</span>
          </label>
        </div>
      `;
    }
    
    return `
      <div class="form-group">
        <label class="form-label" for="inp-${inp.id}">${inp.label}${inp.required ? ' *' : ''}</label>
        <input type="${inp.type || 'text'}" class="form-control" id="inp-${inp.id}" 
               name="${inp.id}" placeholder="${inp.placeholder || ''}" 
               ${inp.min !== undefined ? `min="${inp.min}"` : ''} 
               ${inp.max !== undefined ? `max="${inp.max}"` : ''} 
               ${inp.step !== undefined ? `step="${inp.step}"` : ''} 
               ${req}>
      </div>
    `;
  },

  // ==========================================
  // TOOL EXECUTION
  // ==========================================

  async runTool(e) {
    e.preventDefault();
    const tool = this.currentTool;
    if (!tool) return;

    // Collect inputs
    const inputs = {};
    tool.inputs.forEach(inp => {
      const el = document.getElementById('inp-' + inp.id);
      if (!el) return;
      if (inp.type === 'checkbox') inputs[inp.id] = el.checked;
      else if (inp.type === 'number') inputs[inp.id] = el.value !== '' ? parseFloat(el.value) : '';
      else inputs[inp.id] = el.value;
    });

    const runBtn = document.getElementById('runBtn');
    const outputPanel = document.getElementById('outputPanel');
    const outputText = document.getElementById('outputText');
    const outputStatus = document.getElementById('outputStatus');
    const outputExtras = document.getElementById('outputExtras');

    // Show loading
    runBtn.innerHTML = '<div class="spinner"></div> Running...';
    runBtn.classList.add('loading');
    runBtn.disabled = true;

    try {
      let result = tool.run(inputs);
      // Handle async tools (Promises)
      if (result && typeof result.then === 'function') {
        result = await result;
      }

      outputPanel.classList.add('visible');

      if (result.error) {
        outputStatus.className = 'output-status error';
        outputText.className = 'output-text error-text';
        outputText.textContent = '❌ Error: ' + result.error;
        outputExtras.innerHTML = '';
      } else {
        outputStatus.className = 'output-status';
        outputText.className = 'output-text';
        outputText.textContent = result.output || '(empty result)';

        // Handle color swatches
        if (result.colors && result.colors.length) {
          outputExtras.innerHTML = `
            <div class="color-preview">
              ${result.colors.map(c => `
                <div style="position:relative; margin-bottom: 24px;">
                  <div class="color-swatch" style="background:${c}" onclick="navigator.clipboard.writeText('${c}').then(()=>APP.showToast('${c} copied!','success'))" title="${c}"></div>
                  <div class="color-swatch-label">${c}</div>
                </div>
              `).join('')}
            </div>
          `;
        } else {
          outputExtras.innerHTML = '';
        }
      }
    } catch (err) {
      outputPanel.classList.add('visible');
      outputStatus.className = 'output-status error';
      outputText.className = 'output-text error-text';
      outputText.textContent = '❌ Unexpected error: ' + err.message;
      outputExtras.innerHTML = '';
    } finally {
      runBtn.innerHTML = '▶ Run Tool';
      runBtn.classList.remove('loading');
      runBtn.disabled = false;
    }
  },

  // ==========================================
  // UTILITIES
  // ==========================================

  copyOutput() {
    const text = document.getElementById('outputText')?.textContent;
    if (text) {
      navigator.clipboard.writeText(text).then(() => {
        this.showToast('Copied to clipboard!', 'success');
      });
    }
  },

  downloadOutput() {
    const text = document.getElementById('outputText')?.textContent;
    if (!text) return;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = (this.currentTool?.name || 'output').replace(/\s+/g, '-').toLowerCase() + '.txt';
    a.click();
    URL.revokeObjectURL(url);
    this.showToast('Downloaded!', 'success');
  },

  toggleFavorite(toolId) {
    const idx = this.favorites.indexOf(toolId);
    if (idx > -1) {
      this.favorites.splice(idx, 1);
      this.showToast('Removed from favorites', '');
    } else {
      this.favorites.unshift(toolId);
      this.showToast('Added to favorites ⭐', 'success');
    }
    _safeStore.set('utilpro_favs', JSON.stringify(this.favorites));

    // Update button
    const btn = document.getElementById('favBtn-' + toolId);
    if (btn) {
      btn.className = 'fav-btn' + (this.favorites.includes(toolId) ? ' active' : '');
      btn.textContent = this.favorites.includes(toolId) ? '★' : '☆';
    }

    // Update sidebar count
    const favCount = document.getElementById('favCount');
    if (favCount) favCount.textContent = this.favorites.length;
  },

  addToHistory(toolId) {
    this.history = [toolId, ...this.history.filter(id => id !== toolId)].slice(0, 20);
    _safeStore.set('utilpro_history', JSON.stringify(this.history));
  },

  showToast(message, type = '') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast' + (type ? ' ' + type : '');
    const icons = { success: '✅', error: '❌', '': 'ℹ️' };
    toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  },

  toggleMobileSidebar() {
    document.querySelector('.app-sidebar').classList.toggle('mobile-open');
  },

  toggleTheme() {
    const isLight = document.body.classList.toggle('light-theme');
    _safeStore.set('utilpro_theme', isLight ? 'light' : 'dark');
    const btn = document.getElementById('themeBtn');
    if (btn) btn.textContent = isLight ? '🌙' : '☀️';
  },

  applySavedTheme() {
    if (_safeStore.get('utilpro_theme') === 'light') {
      document.body.classList.add('light-theme');
      const btn = document.getElementById('themeBtn');
      if (btn) btn.textContent = '🌙';
    }
  }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => APP.init());

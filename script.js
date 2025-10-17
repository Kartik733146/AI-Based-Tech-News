// js/script.js
(function () {
  'use strict';

  // ---------- Data (articles + image/video links you provided) ----------
  const ARTICLES = [
    {
      id: 'gpt5',
      title: 'OpenAI launches GPT-5 — official announcement',
      description: "Introducing GPT-5: OpenAI's newest flagship model with improved reasoning, safety, and long-context capabilities.",
      url: 'https://openai.com/gpt-5/',
      source: { name: 'OpenAI' },
      publishedAt: new Date('2025-08-07T00:00:00Z').toISOString(),
      urlToImage:
        'https://cdn.gradual.com/images/https://d2xo500swnpgl1.cloudfront.net/uploads/oaiacademy/Work-Users-Cover-Images-41--b5653cb4-4f51-4b93-b78d-2ec4fde18050-1754575154441.jpeg?fit=scale-down&width=800',
      tags: ['AI', 'Models'],
      heroVideoId: '0Uu_VJeVVfo' // hero video (YouTube id)
    },

    {
      id: 'iphone',
      title: 'Apple unveils iPhone — official product page',
      description: "See the latest iPhone features, specs and pricing on Apple's official product page.",
      url: 'https://www.apple.com/iphone/',
      source: { name: 'Apple' },
      publishedAt: new Date().toISOString(),
      urlToImage:
        'https://www.apple.com/newsroom/images/2024/09/apple-debuts-iphone-16-pro-and-iphone-16-pro-max/article/Apple-iPhone-16-Pro-finish-lineup-240909_big.jpg.medium.jpg',
      videoId: 'GDlkCkcIqTs',
      tags: ['Gadgets', 'Phones']
    },

    {
      id: 'ios26',
      title: 'iOS 26 — official overview & features',
      // fixed to a direct Apple newsroom page
      url: 'https://www.apple.com/newsroom/2025/06/apple-elevates-the-iphone-experience-with-ios-26/',
      source: { name: 'Apple' },
      publishedAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
      urlToImage:
        'https://www.apple.com/newsroom/images/2025/06/apple-elevates-the-iphone-experience-with-ios-26/article/Apple-WWDC25-iOS-26-hero-250609_big.jpg.medium.jpg',
      videoId: 'xwcZ43G86YU',
      tags: ['Software', 'Gadgets']
    },

    {
      id: 'macbook',
      title: 'MacBook Pro — official product page',
      description: "Apple's MacBook Pro product page: specs and configurations.",
      url: 'https://www.apple.com/macbook-pro/',
      source: { name: 'Apple' },
      publishedAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
      urlToImage:
        'https://www.apple.com/v/macbook-pro/ar/images/overview/themes/display/nano_texture__bstz9mj69cmu_medium.jpg',
      videoId: 'IHTT_7AjoU8',
      tags: ['Laptops', 'Gadgets']
    },

    {
      id: 'samsung',
      title: 'Samsung Galaxy — official product hub',
      description: "Find the latest Galaxy phones and official resources on Samsung's product site.",
      url: 'https://www.samsung.com/global/galaxy/',
      source: { name: 'Samsung' },
      publishedAt: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString(),
      urlToImage:
        'https://image-us.samsung.com/SamsungUS/home/mobile/smartphone/z-fold7/Q7_Jayden-KV_PC_800x600.jpg?$product-details-jpg$',
      videoId: '0cMS8qECR0A',
      tags: ['Phones', 'Gadgets']
    },

    {
      id: 'sony-alpha',
      title: 'Sony Alpha — official camera lineup',
      description: "Official Sony Alpha cameras hub (mirrorless & lenses).",
      url: 'https://electronics.sony.com/imaging/interchangeable-lens-cameras/c/all-interchangeable-lens-cameras',
      source: { name: 'Sony Electronics' },
      publishedAt: new Date(Date.now() - 10 * 24 * 3600 * 1000).toISOString(),
      urlToImage: 'https://sony.scene7.com/is/image/sonyglobalsolutions/05_Feature3_1_Mobile?$toutMobile$',
      videoId: 'UHOzhI7-3fE',
      tags: ['Cameras', 'Gadgets']
    },

    {
      id: 'ai-chip',
      title: 'Hybrid AI chip — how China’s latest innovation could reshape computing',
      description: 'Coverage and analysis of the hybrid AI chip and its implications.',
      url:
        'https://www.angelone.in/news/market-updates/hybrid-ai-chip-how-china-s-latest-innovation-could-reshape-global-computing',
      source: { name: 'AngelOne' },
      publishedAt: new Date().toISOString(),
      urlToImage:
        'https://www.computerworld.com/wp-content/uploads/2025/08/3631596-0-02315700-1754826405-shutterstock_2500501661.jpg?quality=50&strip=all',
      tags: ['AI', 'Hardware']
    },

    {
      id: 'open-source',
      title: 'Autonomous robotic manipulation — research project',
      description: 'Max Planck Institute: autonomous robotic manipulation project and research overview.',
      url: 'https://is.mpg.de/am/research_projects/autonomous-robotic-manipulation',
      source: { name: 'MPI' },
      publishedAt: new Date(Date.now() - 7200 * 1000).toISOString(),
      urlToImage: 'https://is.mpg.de/uploads/project/image/99945/unmounting_wheel.jpg',
      tags: ['Robotics', 'Open Source']
    },

    {
      id: 'github-copilot',
      title: 'GPT-5 in GitHub Copilot (public preview)',
      description:
        'GitHub announces GPT-5 is available in public preview for Copilot; developers can test it in code completion and chat flows.',
      url:
        'https://github.blog/changelog/2025-08-07-openai-gpt-5-is-now-in-public-preview-for-github-copilot/',
      source: { name: 'GitHub' },
      publishedAt: new Date('2025-08-07T08:00:00Z').toISOString(),
      urlToImage: 'https://github.blog/wp-content/uploads/2025/08/GitHubModels_GPT5_changelogSocial.jpg',
      tags: ['AI', 'Tools']
    },

    {
      id: 'microsoft-gpt5',
      title: 'Microsoft incorporates GPT-5 into product offerings',
      description: 'Microsoft details how GPT-5 will be integrated across consumer and enterprise products.',
      url: 'https://news.microsoft.com/source/features/ai/openai-gpt-5/',
      source: { name: 'Microsoft' },
      publishedAt: new Date('2025-08-08T07:00:00Z').toISOString(),
      urlToImage: 'https://i0.wp.com/itseller.us/wp-content/uploads/2025/08/Microsoft-365.png?fit=1000%2C600&ssl=1',
      tags: ['AI', 'Enterprise']
    },

    {
      id: 'google-gemini',
      title: 'Google / DeepMind Gemini — official overview',
      description: 'DeepMind / Google’s official page for the Gemini family (DeepMind link).',
      url: 'https://deepmind.google/models/gemini/',
      source: { name: 'DeepMind' },
      publishedAt: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString(),
      urlToImage: 'https://www.androidauthority.com/wp-content/uploads/2023/12/Gemini-Google-Logo-840w-472h.jpg.webp',
      videoId: 'sV1Q3zQXDy0',
      tags: ['AI', 'Models']
    },

    {
      id: 'grok',
      title: 'Grok by xAI — official info',
      description: "xAI's Grok model and developer resources (official).",
      url: 'https://x.ai/grok',
      source: { name: 'xAI' },
      publishedAt: new Date(Date.now() - 4 * 24 * 3600 * 1000).toISOString(),
      urlToImage:
        'https://images.unsplash.com/photo-1717143587138-2532a35ce9b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTc3M3wwfDF8c2VhcmNofDF8fGdyb2t8ZW58MHx8fHwxNzM2OTc3OTc2fDA&ixlib=rb-4.0.3&q=80&w=2000',
      videoId: '3JZ_D3ELwOQ',
      tags: ['AI', 'Models']
    }
  ];

  // ---------- simple helpers ----------
  function el(id) {
    return document.getElementById(id);
  }

  function isValidHttpUrl(s) {
    try {
      const u = new URL(s);
      return u.protocol === 'http:' || u.protocol === 'https:';
    } catch (_) {
      return false;
    }
  }

  function timeAgo(iso) {
    const d = new Date(iso || Date.now());
    const s = Math.floor((Date.now() - d.getTime()) / 1000);
    if (s < 60) return s + 's ago';
    if (s < 3600) return Math.floor(s / 60) + 'm ago';
    if (s < 86400) return Math.floor(s / 3600) + 'h ago';
    return d.toLocaleDateString();
  }

  function placeholderDataURI(text = 'Image unavailable', w = 1400, h = 700) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#0f1720"/><text x="50%" y="50%" fill="#9aa4af" font-family="Inter,Arial,Helvetica,sans-serif" font-size="28" dominant-baseline="middle" text-anchor="middle">${text}</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function clearChildren(node) {
    while (node && node.firstChild) node.removeChild(node.firstChild);
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>\"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] || c));
  }

  // ---------- DOM builders ----------
  function createTopVideoBanner(videoId) {
    const wrap = document.createElement('div');
    wrap.className = 'top-video-wrap';
    const inner = document.createElement('div');
    inner.className = 'top-video-inner';
    const iframe = document.createElement('iframe');

    // YouTube loop requires playlist param same as video id
    const params = new URLSearchParams({
      autoplay: '1',
      mute: '1',
      loop: '1',
      controls: '0',
      modestbranding: '1',
      rel: '0',
      playlist: videoId
    }).toString();

    iframe.src = `https://www.youtube.com/embed/${videoId}?${params}`;
    iframe.title = 'Featured video';
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    iframe.setAttribute('allowfullscreen', '');
    iframe.loading = 'lazy';
    iframe.style.width = '100%';
    // height controlled by CSS
    inner.appendChild(iframe);
    wrap.appendChild(inner);
    return wrap;
  }

  function createVideoCard(article) {
    const wrap = document.createElement('div');
    wrap.className = 'video-card';

    const frameWrap = document.createElement('div');
    frameWrap.style.cssText = 'overflow:hidden;border-radius:8px;background:#000;position:relative';

    const iframe = document.createElement('iframe');
    iframe.loading = 'lazy';
    iframe.src = `https://www.youtube.com/embed/${article.videoId}?rel=0&modestbranding=1`;
    iframe.title = article.title || 'Video';
    iframe.setAttribute('frameborder', '0');
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    iframe.setAttribute('allowfullscreen', '');
    iframe.style.width = '100%';
    frameWrap.appendChild(iframe);
    wrap.appendChild(frameWrap);

    const titleDiv = document.createElement('div');
    titleDiv.style.cssText = 'margin-top:12px;font-weight:700';
    titleDiv.textContent = article.title || 'Video';
    wrap.appendChild(titleDiv);

    const meta = document.createElement('div');
    meta.style.cssText = 'color:var(--muted);font-size:13px';
    meta.textContent = 'Official video';
    wrap.appendChild(meta);

    const linkDiv = document.createElement('div');
    linkDiv.style.marginTop = '8px';
    const a = document.createElement('a');
    a.className = 'nav-link';
    a.href = `https://www.youtube.com/watch?v=${article.videoId}`;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = 'Open on YouTube';
    linkDiv.appendChild(a);
    wrap.appendChild(linkDiv);

    return wrap;
  }

  function createArticleCard(a) {
    const anchor = document.createElement('a');
    anchor.className = 'card card-link';
    anchor.href = isValidHttpUrl(a.url) ? a.url : '#';
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.style.textDecoration = 'none';

    const thumb = document.createElement('div');
    thumb.className = 'thumb';
    const img = document.createElement('img');
    img.loading = 'lazy';
    img.alt = a.title;
    img.style.cssText = 'width:100%;height:260px;object-fit:cover;display:block';
    img.src = a.urlToImage || placeholderDataURI();
    img.onerror = function () {
      this.onerror = null;
      this.src = placeholderDataURI();
    };
    thumb.appendChild(img);
    anchor.appendChild(thumb);

    const meta = document.createElement('div');
    meta.className = 'meta';
    const h4 = document.createElement('h4');
    h4.style.margin = '0';
    h4.textContent = a.title;
    meta.appendChild(h4);

    const p = document.createElement('p');
    p.style.cssText = 'color:var(--muted);margin:8px 0';
    p.textContent = a.description || '';
    meta.appendChild(p);

    const row = document.createElement('div');
    row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-top:12px';

    const left = document.createElement('div');
    left.style.cssText = 'color:var(--muted);font-size:13px';
    left.textContent = `${a.source.name} • ${timeAgo(a.publishedAt)}`;
    row.appendChild(left);

    const right = document.createElement('div');
    right.style.display = 'flex';
    right.style.gap = '10px';

    const previewBtn = document.createElement('button');
    previewBtn.className = 'btn';
    previewBtn.type = 'button';
    previewBtn.textContent = 'Preview';
    previewBtn.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      openArticleModal(a);
    });
    right.appendChild(previewBtn);

    const saveBtn = document.createElement('button');
    saveBtn.className = 'nav-link';
    saveBtn.type = 'button';
    saveBtn.textContent = 'Save';
    saveBtn.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      saveArticle(a);
      alert('Saved (local).');
    });
    right.appendChild(saveBtn);

    row.appendChild(right);
    meta.appendChild(row);
    anchor.appendChild(meta);
    return anchor;
  }

  // ---------- renderers ----------
  const appRoot = el('app');

  function renderHome() {
    if (!appRoot) return;
    clearChildren(appRoot);

    const section = document.createElement('section');
    section.className = 'page';

    // Featured hero (GPT-5)
    const featured = ARTICLES.find(a => a.id === 'gpt5') || ARTICLES[0];
    if (featured && featured.heroVideoId) {
      section.appendChild(createTopVideoBanner(featured.heroVideoId));
    } else {
      const topImgWrap = document.createElement('div');
      topImgWrap.style.marginBottom = '12px';
      const img = document.createElement('img');
      img.src = featured.urlToImage || placeholderDataURI();
      img.alt = 'Featured';
      img.style.cssText = 'width:100%;max-height:460px;object-fit:cover;border-radius:12px;display:block';
      img.onerror = function () {
        this.onerror = null;
        this.style.display = 'none';
      };
      topImgWrap.appendChild(img);
      section.appendChild(topImgWrap);
    }

    // hero grid
    const hero = document.createElement('div');
    hero.className = 'hero';

    const left = document.createElement('div');

    const kicker = document.createElement('span');
    kicker.className = 'kicker';
    kicker.textContent = 'Featured';
    left.appendChild(kicker);

    const h2 = document.createElement('h2');
    h2.id = 'heroTitle';
    h2.style.margin = '8px 0';
    h2.textContent = featured.title;
    left.appendChild(h2);

    const p = document.createElement('p');
    p.style.color = 'var(--muted)';
    p.textContent = featured.description;
    left.appendChild(p);

    const actions = document.createElement('div');
    actions.style.cssText = 'margin-top:10px;display:flex;gap:10px';

    const openBtn = document.createElement('a');
    openBtn.className = 'btn';
    openBtn.href = featured.url;
    openBtn.target = '_blank';
    openBtn.rel = 'noopener noreferrer';
    openBtn.textContent = 'Open official page';
    actions.appendChild(openBtn);

    const previewBtn = document.createElement('button');
    previewBtn.className = 'btn';
    previewBtn.id = 'openTop';
    previewBtn.textContent = 'Preview';
    previewBtn.addEventListener('click', function () {
      openArticleModal(featured);
    });
    actions.appendChild(previewBtn);

    left.appendChild(actions);

    // videos grid (pick matching videos: Apple, MacBook, iOS, Samsung, Sony, Xiaomi)
    const videosGrid = document.createElement('div');
    videosGrid.className = 'videos-grid';
    const picks = [
      ARTICLES.find(a => a.videoId && a.source.name === 'Apple'),
      ARTICLES.find(a => a.videoId && /macbook/i.test(a.title)),
      ARTICLES.find(a => a.videoId && /ios/i.test(a.title)),
      ARTICLES.find(a => a.videoId && a.source.name === 'Samsung'),
      ARTICLES.find(a => a.videoId && a.source.name === 'Sony Electronics'),
      ARTICLES.find(a => a.videoId && a.source.name === 'Xiaomi')
    ];
    picks.forEach(v => {
      if (v) videosGrid.appendChild(createVideoCard(v));
    });
    left.appendChild(videosGrid);

    hero.appendChild(left);

    const aside = document.createElement('aside');
    aside.style.background = 'transparent';
    const box = document.createElement('div');
    box.style.cssText = 'padding:12px;border-radius:12px;border:1px solid rgba(255,255,255,0.03);background:rgba(255,255,255,0.02)';
    const h4 = document.createElement('h4');
    h4.style.margin = '0';
    h4.textContent = 'Official Product Links';
    box.appendChild(h4);
    const desc = document.createElement('p');
    desc.style.cssText = 'margin:6px 0 0;color:var(--muted)';
    desc.textContent = "Each story links to the manufacturer's official page.";
    box.appendChild(desc);
    aside.appendChild(box);
    hero.appendChild(aside);

    section.appendChild(hero);

    // Filters
    const filtersDiv = document.createElement('div');
    filtersDiv.className = 'filters';
    filtersDiv.style.marginTop = '18px';
    const topics = ['all', 'AI', 'Phones', 'Laptops', 'TVs', 'Cameras', 'Software', 'Hardware', 'Robotics'];
    topics.forEach((t, i) => {
      const btn = document.createElement('button');
      btn.className = 'chip' + (i === 0 ? ' active' : '');
      btn.dataset.topic = t;
      btn.textContent = t.charAt(0).toUpperCase() + t.slice(1);
      btn.addEventListener('click', function () {
        document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        renderArticlesPage();
      });
      filtersDiv.appendChild(btn);
    });
    section.appendChild(filtersDiv);

    // grid placeholder
    const grid = document.createElement('div');
    grid.className = 'grid';
    grid.id = 'articlesGrid';
    section.appendChild(grid);

    appRoot.appendChild(section);

    // fill grid
    renderArticlesPage();
  }

  function renderArticlesPage() {
    const grid = el('articlesGrid');
    if (!grid) return;
    clearChildren(grid);

    const active = document.querySelector('.chip.active')?.dataset.topic || 'all';
    let items = ARTICLES.slice();
    if (active !== 'all') {
      items = items.filter(a => (a.tags || []).map(t => t.toLowerCase()).includes(active.toLowerCase()));
    }

    items.forEach(a => {
      grid.appendChild(createArticleCard(a));
    });
  }

  // ---------- modal ----------
  const modalEl = el('articleModal');
  const modalContentEl = el('modalContent');
  const closeModalBtn = el('closeModal');

  function openArticleModal(article) {
    if (!modalEl || !modalContentEl) return;
    clearChildren(modalContentEl);

    const h2 = document.createElement('h2');
    h2.style.marginTop = '0';
    h2.textContent = article.title;
    modalContentEl.appendChild(h2);

    const meta = document.createElement('p');
    meta.style.color = 'var(--muted)';
    meta.textContent = `${article.source.name} • ${new Date(article.publishedAt).toLocaleString()}`;
    modalContentEl.appendChild(meta);

    if (article.urlToImage) {
      const img = document.createElement('img');
      img.src = article.urlToImage;
      img.alt = article.title;
      img.loading = 'lazy';
      img.style.cssText = 'width:100%;height:420px;object-fit:cover;border-radius:8px;margin:14px 0';
      img.onerror = function () {
        this.onerror = null;
        this.src = placeholderDataURI();
      };
      modalContentEl.appendChild(img);
    }

    const desc = document.createElement('p');
    desc.style.lineHeight = '1.65';
    desc.style.color = '#d6e7f5';
    desc.textContent = article.description || '';
    modalContentEl.appendChild(desc);

    const row = document.createElement('div');
    row.style.cssText = 'margin-top:12px;display:flex;gap:10px;align-items:center';
    if (isValidHttpUrl(article.url)) {
      const aBtn = document.createElement('a');
      aBtn.href = article.url;
      aBtn.target = '_blank';
      aBtn.rel = 'noopener noreferrer';
      aBtn.className = 'btn';
      aBtn.textContent = 'Open official site';
      row.appendChild(aBtn);
    } else {
      const span = document.createElement('span');
      span.style.color = 'var(--muted)';
      span.textContent = 'No external link available';
      row.appendChild(span);
    }

    const saveBtn = document.createElement('button');
    saveBtn.className = 'nav-link';
    saveBtn.textContent = 'Save article';
    saveBtn.addEventListener('click', function () {
      saveArticle(article);
      alert('Saved (local).');
    });
    row.appendChild(saveBtn);

    modalContentEl.appendChild(row);

    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
    if (closeModalBtn) closeModalBtn.focus();
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
  }

  if (modalEl) {
    modalEl.addEventListener('click', function (e) {
      if (e.target === modalEl) closeModal();
    });
  }
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  // ---------- saving (local) ----------
  function saveArticle(article) {
    if (!article) return;
    const saved = JSON.parse(localStorage.getItem('pulse_saved') || '[]');
    if (!saved.some(s => s.url === article.url)) {
      saved.push({ title: article.title, url: article.url, sourceName: article.source.name, savedAt: new Date().toISOString() });
      localStorage.setItem('pulse_saved', JSON.stringify(saved));
    }
  }

  // ---------- theme ----------
  const themeBtn = el('themeToggle');
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('pulse_theme', t);
    document.documentElement.setAttribute('data-theme-transition', '1');
    setTimeout(() => document.documentElement.removeAttribute('data-theme-transition'), 300);
    if (themeBtn) themeBtn.textContent = t === 'light' ? '🌞' : '🌙';
    if (themeBtn) themeBtn.setAttribute('aria-pressed', t === 'light');
  }
  (function initTheme() {
    const saved = localStorage.getItem('pulse_theme');
    if (saved) setTheme(saved);
    else setTheme(window.matchMedia && window.matchMedia('(prefers-color-scheme:light)').matches ? 'light' : 'dark');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        const cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        setTheme(cur);
      });
    }
  })();

  // ---------- pages / router ----------
  function renderAbout() {
    if (!appRoot) return;
    clearChildren(appRoot);
    const sec = document.createElement('section');
    sec.className = 'page';
    const h2 = document.createElement('h2');
    h2.textContent = 'About Pulse';
    sec.appendChild(h2);
    const div = document.createElement('div');
    div.style.marginTop = '12px';
    const p = document.createElement('p');
    p.style.color = 'var(--muted)';
    p.textContent =
      'Pulse is a lightweight, design-forward digest that links directly to official product pages from manufacturers. Use this demo as a starting point for a production feed (RSS, API or editor-driven CMS).';
    div.appendChild(p);
    sec.appendChild(div);
    appRoot.appendChild(sec);
  }

  function renderLogin() {
    if (!appRoot) return;
    clearChildren(appRoot);
    const sec = document.createElement('section');
    sec.className = 'page';
    const h2 = document.createElement('h2');
    h2.textContent = 'Login to Pulse';
    sec.appendChild(h2);

    const wrap = document.createElement('div');
    wrap.className = 'auth-wrap';
    wrap.style.marginTop = '12px';

    const label = document.createElement('label');
    label.textContent = 'Username or email';
    wrap.appendChild(label);

    const inp = document.createElement('input');
    inp.id = 'inpUser';
    inp.type = 'text';
    inp.placeholder = 'you@example.com';
    inp.style.width = '100%';
    inp.style.padding = '8px';
    inp.style.marginTop = '6px';
    wrap.appendChild(inp);

    const actions = document.createElement('div');
    actions.style.cssText = 'display:flex;gap:8px;margin-top:12px';

    const sign = document.createElement('button');
    sign.className = 'btn';
    sign.id = 'btnLogin';
    sign.textContent = 'Sign in';
    actions.appendChild(sign);

    const clearBtn = document.createElement('button');
    clearBtn.className = 'nav-link';
    clearBtn.id = 'btnLogout';
    clearBtn.textContent = 'Clear';
    actions.appendChild(clearBtn);

    wrap.appendChild(actions);

    const note = document.createElement('p');
    note.style.color = 'var(--muted)';
    note.style.marginTop = '12px';
    note.textContent = 'This demo uses a mock login (client-side only). Any non-empty credentials will sign you in locally.';
    wrap.appendChild(note);

    sec.appendChild(wrap);
    appRoot.appendChild(sec);

    sign.addEventListener('click', function () {
      const username = (document.getElementById('inpUser') || {}).value || '';
      if (!username.trim()) {
        alert('Enter username');
        return;
      }
      localStorage.setItem('pulse_user', JSON.stringify({ username, displayName: username.split('@')[0] }));
      alert('Signed in as ' + username.split('@')[0]);
      location.hash = '/';
      route();
    });

    clearBtn.addEventListener('click', function () {
      (document.getElementById('inpUser') || {}).value = '';
    });
  }

  function renderProfile() {
    const user = JSON.parse(localStorage.getItem('pulse_user') || 'null');
    if (!user) {
      location.hash = '/login';
      return;
    }
    if (!appRoot) return;
    clearChildren(appRoot);

    const sec = document.createElement('section');
    sec.className = 'page';

    const hdr = document.createElement('div');
    hdr.style.cssText = 'display:flex;justify-content:space-between;align-items:center';
    const h2 = document.createElement('h2');
    h2.textContent = `Welcome, ${user.displayName}`;
    hdr.appendChild(h2);

    const logoutBtn = document.createElement('button');
    logoutBtn.className = 'nav-link';
    logoutBtn.textContent = 'Logout';
    logoutBtn.addEventListener('click', function () {
      localStorage.removeItem('pulse_user');
      location.hash = '/';
      route();
    });
    hdr.appendChild(logoutBtn);
    sec.appendChild(hdr);

    const h3 = document.createElement('h3');
    h3.style.marginTop = '18px';
    h3.textContent = 'Saved Articles';
    sec.appendChild(h3);

    const savedList = document.createElement('div');
    savedList.style.marginTop = '12px';
    const saved = JSON.parse(localStorage.getItem('pulse_saved') || '[]');
    if (!saved.length) {
      savedList.innerHTML = '<p style="color:var(--muted)">No saved articles yet.</p>';
    } else {
      saved.forEach(s => {
        const el = document.createElement('div');
        el.style.cssText = 'padding:12px;border:1px solid rgba(255,255,255,0.03);border-radius:8px;margin-bottom:8px';
        el.innerHTML = `<strong>${escapeHtml(s.title)}</strong><div style="color:var(--muted);font-size:13px">${escapeHtml(s.sourceName)}</div><div style="margin-top:8px"><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="nav-link">Open official page</a></div>`;
        savedList.appendChild(el);
      });
    }
    sec.appendChild(savedList);
    appRoot.appendChild(sec);
  }

  // ---------- router ----------
  function route() {
    const hash = location.hash.replace('#', '') || '/';
    if (hash === '/about') renderAbout();
    else if (hash === '/login') renderLogin();
    else if (hash === '/profile') renderProfile();
    else renderHome();

    const isLogged = !!localStorage.getItem('pulse_user');
    const navLogin = el('navLogin');
    const navProfile = el('navProfile');
    if (navLogin) navLogin.style.display = isLogged ? 'none' : 'inline-block';
    if (navProfile) navProfile.style.display = isLogged ? 'inline-block' : 'none';
  }

  window.addEventListener('hashchange', route);

  // ---------- init ----------
  function init() {
    // make year visible
    const y = el('year');
    if (y) y.textContent = new Date().getFullYear();

    // modal ids exist in HTML: closeModal, articleModal, modalContent
    // attach any additional handlers that need to exist early
    // ensure theme button works (already set up in initTheme above)
    route();
  }

  // wait for DOM ready
  document.addEventListener('DOMContentLoaded', function () {
    init();
  });

  // expose for debug if needed
  window.PulseApp = {
    ARTICLES,
    renderHome,
    renderArticlesPage,
    renderAbout,
    renderLogin,
    renderProfile,
    openArticleModal,
    closeModal
  };

  document.addEventListener('DOMContentLoaded', function () {
    // Try to find the GPT-5 video in the page
    const gpt5Video = document.querySelector('video[src*="gpt5"], video source[src*="gpt5"]')?.parentElement 
                   || document.querySelector('video[src*="gpt5"], video source[src*="gpt5"]');

    if (gpt5Video) {
        gpt5Video.addEventListener('click', function () {
            // Unmute and play on click
            this.muted = false;
            this.play().catch(err => console.warn("Video play failed:", err));
        });
    }
});

})();
// ───────────────────────────── Shared: theme, nav, footer year

(function () {
    const root = document.documentElement;
    const themeButton = document.querySelector('.theme-toggle');

    function applyTheme(theme) {
        if (theme === 'dark') root.dataset.theme = 'dark';
        else delete root.dataset.theme;
        if (themeButton) themeButton.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
        document.dispatchEvent(new CustomEvent('themechange'));
    }

    applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');

    if (themeButton) {
        themeButton.addEventListener('click', () => {
            const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
            try { localStorage.setItem('theme', theme); } catch (e) { }
            applyTheme(theme);
        });
    }

    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.getElementById('nav-links');
    if (navToggle && navLinks) {
        const setOpen = (open) => {
            navLinks.classList.toggle('is-open', open);
            navToggle.setAttribute('aria-expanded', String(open));
            navToggle.textContent = open ? 'Close' : 'Menu';
        };
        navToggle.addEventListener('click', () => setOpen(!navLinks.classList.contains('is-open')));
        document.addEventListener('click', e => {
            if (!navToggle.contains(e.target)) setOpen(false);
        });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    }

    const chapters = Array.from(document.querySelectorAll('.chapters a'));
    if (chapters.length) {
        const sections = chapters.map(link => document.querySelector(link.hash));
        function markChapter() {
            const threshold = document.querySelector('.site-nav').offsetHeight + 48;
            const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
            const active = atEnd ? sections.length - 1 : Math.max(0, sections.filter(section => section.getBoundingClientRect().top <= threshold).length - 1);
            chapters.forEach((link, i) => {
                if (i === active) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            });
        }
        markChapter();
        window.addEventListener('scroll', markChapter, {passive: true});
    }

    document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();

// ───────────────────────────── Projects: gallery, index, filters, detail sheet

(function () {
    if (typeof PROJECTS === 'undefined') return;

    const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

    const typeLabel = (p) => (CATEGORIES[p.category] || { label: p.category }).label;

    const orgLine = (p) => [p.org, p.year].filter(Boolean).join(', ');

    function specsList(specs) {
        if (!specs || !specs.length) return '';
        return `<dl class="specs">${specs.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;
    }

    // Keep the underlying view intact while a project is open.
    let returnHash = '';
    function route() {
        const hash = location.hash;
        if (hash.startsWith('#project/')) return;
        const view = ['#about', '#experience', '#stack', '#contact'].includes(hash)
            ? 'about' : hash === '#index' ? 'index' : 'work';
        document.body.dataset.view = view;
        document.querySelectorAll('.nav-links a').forEach(link => {
            if (link.hash === '#' + view) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
        });
        if (hash !== returnHash) {
            if (view === 'about' && hash !== '#about') document.getElementById(hash.slice(1)).scrollIntoView();
            else window.scrollTo({top: 0, behavior: 'instant'});
        }
        returnHash = hash;
    }
    route();
    window.addEventListener('hashchange', route);

    const stage = document.getElementById('work');
    const stories = PROJECTS.filter(p => p.feature).sort((a, b) => a.feature.order - b.feature.order);
    const pad = n => String(n).padStart(2, '0');
    const art = stage.querySelector('.landscapes');
    const frames = stage.querySelector('.frames');
    let current = 0;

    stories.forEach(({title, feature, cover}, i) => {
        const image = new Image();
        image.alt = '';
        image.src = feature.art;
        art.append(image);
        const frame = document.createElement('button');
        frame.type = 'button';
        frame.setAttribute('aria-label', title);
        if (cover) {
            const thumbnail = new Image();
            thumbnail.src = cover.src;
            thumbnail.alt = '';
            frame.append(thumbnail);
        } else {
            frame.textContent = pad(i + 1);
        }
        frame.addEventListener('click', () => show(i));
        frames.append(frame);
    });
    stage.querySelector('.total').textContent = pad(stories.length);

    function show(index) {
        current = (index + stories.length) % stories.length;
        const {id, feature, links} = stories[current];
        const watch = stage.querySelector('.watch');
        watch.hidden = !feature.showDemo;
        if (feature.showDemo) watch.href = links[0].href;
        stage.dataset.project = id;
        stage.querySelector('.medium').textContent = feature.medium;
        stage.querySelector('h1').textContent = feature.title;
        stage.querySelector('.intro').textContent = feature.intro;
        stage.querySelector('.open-story').dataset.open = id;
        stage.querySelector('.number').textContent = pad(current + 1);
        stories.forEach((_, i) => {
            art.children[i].classList.toggle('active', i === current);
            frames.children[i].setAttribute('aria-pressed', String(i === current));
        });
    }
    show(0);
    const [prev, next] = stage.querySelectorAll('.steppers button');
    prev.addEventListener('click', () => show(current - 1));
    next.addEventListener('click', () => show(current + 1));
    document.addEventListener('keydown', event => {
        if (document.body.dataset.view !== 'work' || document.querySelector('dialog[open]') ||
            event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === 'ArrowLeft') show(current - 1);
        if (event.key === 'ArrowRight') show(current + 1);
    });
    let start;
    stage.addEventListener('touchstart', e => { start = e.touches[0]; }, {passive: true});
    stage.addEventListener('touchend', e => {
        if (!start || e.touches.length) return;
        const dx = e.changedTouches[0].clientX - start.clientX;
        const dy = e.changedTouches[0].clientY - start.clientY;
        if (Math.abs(dx) > Math.max(50, Math.abs(dy))) show(current + (dx < 0 ? 1 : -1));
    });

    // Index
    // Pin award winners without changing the gallery or project navigation order.
    const archive = [...PROJECTS].sort((a, b) => Number(!!b.archiveAward) - Number(!!a.archiveAward));
    const grid = document.getElementById('project-grid');
    const filters = document.getElementById('filters');
    if (grid) {
        const layout = document.querySelector('.layout');
        layout.addEventListener('click', () => {
            const compact = grid.classList.toggle('compact');
            layout.setAttribute('aria-pressed', String(compact));
        });
        grid.innerHTML = archive.map((p) => {
            const thumb = p.cover
                ? `<img src="${esc(p.cover.src)}" alt="" loading="lazy"${p.cover.fit === 'contain' ? ' data-fit="contain"' : ''}>`
                : `<span class="monogram" aria-hidden="true">${esc(p.title[0])}</span>`;
            if (p.archiveAward) {
                const {category, event} = p.archiveAward;
                return `<li class="winner" data-category="${esc(p.category)}">
                    <button class="index-row" type="button" data-open="${esc(p.id)}">
                        <span class="index-thumb">${thumb}</span>
                        <span class="award-copy">
                            <span class="award-label">
                                <svg aria-hidden="true" width="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 3h12v5a6 6 0 0 1-12 0zM6 5H2c0 5 2 7 6 7M18 5h4c0 5-2 7-6 7M12 14v6m-5 1h10"/></svg>
                                Winner · ${esc(category)}
                            </span>
                            <span class="index-title">${esc(p.title)}</span>
                            <span class="award-event">${esc(event)}</span>
                            <span class="award-link">View project ↗</span>
                        </span>
                    </button>
                </li>`;
            }
            return `<li data-category="${esc(p.category)}">
                <button class="index-row" type="button" data-open="${esc(p.id)}">
                    <span class="index-thumb">${thumb}</span>
                    <span>
                        <span class="index-title">${esc(p.title)}</span>
                    </span>
                    <span class="index-type">${esc(typeLabel(p))}</span>
                </button>
            </li>`;
        }).join('');
    }

    if (filters && grid) {
        const counts = {};
        PROJECTS.forEach((p) => { counts[p.category] = (counts[p.category] || 0) + 1; });
        const keys = Object.keys(CATEGORIES).filter((k) => counts[k]);
        filters.innerHTML =
            `<button class="filter" type="button" data-filter="all" aria-pressed="true">All<span class="count">${PROJECTS.length}</span></button>` +
            keys.map((k) => `<button class="filter" type="button" data-filter="${k}" aria-pressed="false">${esc(CATEGORIES[k].label)}<span class="count">${counts[k]}</span></button>`).join('');

        const search = document.getElementById('project-search');
        const status = document.getElementById('search-status');
        const rows = Array.from(grid.children);
        const entries = archive.map(p => [p.title, p.org, p.year, p.summary, typeLabel(p), ...(p.tools || [])].join(' ').toLowerCase());

        function updateResults() {
            const category = filters.querySelector('[aria-pressed="true"]').dataset.filter;
            const query = search.value.toLowerCase().trim();
            let count = 0;
            rows.forEach((row, i) => {
                row.hidden = (category !== 'all' && row.dataset.category !== category) || !entries[i].includes(query);
                if (!row.hidden) count++;
            });
            status.textContent = !count ? 'No matches. Try another search or category.'
                : query ? count + (count === 1 ? ' project' : ' projects') : '';
        }

        search.addEventListener('input', updateResults);
        filters.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-filter]');
            if (!btn) return;
            filters.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
            updateResults();
        });
    }

    const askEl = document.getElementById('ask-about');
    if (askEl && typeof ASK_ABOUT !== 'undefined' && ASK_ABOUT.length) {
        const list = ASK_ABOUT.length > 1
            ? `${ASK_ABOUT.slice(0, -1).join(', ')}, and ${ASK_ABOUT[ASK_ABOUT.length - 1]}`
            : ASK_ABOUT[0];
        askEl.textContent = `Not written up yet, but happy to walk you through: ${list}.`;
    }

    // Detail sheet, addressable at #project/<id>
    const sheet = document.getElementById('project-sheet');
    const inner = document.getElementById('sheet-inner');
    if (!sheet || !inner) return;

    let opener = null;

    function renderBlock(b, autoplay = false) {
        switch (b.type) {
            case 'text':
                return String(b.text).split(/\n\n+/).map((t) => `<p>${esc(t)}</p>`).join('');
            case 'heading':
                return `<h3>${esc(b.text)}</h3>`;
            case 'list':
                return `<ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
            case 'image':
                return `<figure><img src="${esc(b.src)}" alt="${esc(b.alt || '')}" loading="lazy">${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
            case 'gallery':
                return `<div class="gallery">${b.images.map((img) => {
                    const src = typeof img === 'string' ? img : img.src;
                    const alt = typeof img === 'string' ? '' : img.alt || '';
                    return `<a href="${esc(src)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></a>`;
                }).join('')}</div>`;
            case 'video':
                if (b.youtube) {
                    return `<div class="frame is-video"><iframe src="https://www.youtube-nocookie.com/embed/${esc(b.youtube)}${autoplay ? '?autoplay=1' : ''}" title="${esc(b.title || 'Video')}" loading="lazy" allow="autoplay; accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
                }
                return `<div class="frame"><video src="${esc(b.src)}"${b.poster ? ` poster="${esc(b.poster)}"` : ''} controls playsinline preload="metadata"></video></div>`;
            case 'embed':
                return `<div class="frame"><iframe src="${esc(b.url)}" title="${esc(b.title || 'Embedded site')}" height="${Number(b.height) || 600}" loading="lazy"></iframe></div>`;
            default:
                return '';
        }
    }

    function render(p) {
        const i = PROJECTS.indexOf(p);
        const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
        const next = PROJECTS[(i + 1) % PROJECTS.length];
        const primaryVideo = (p.body || []).find((b) => b.type === 'video');
        const preview = primaryVideo?.youtube && p.cover && p.cover.fit !== 'contain';
        const bodyBlocks = (p.body || []).filter((b) => b !== primaryVideo);
        const links = [...(p.links || [])];
        if (primaryVideo && primaryVideo.youtube && !links.some((l) => l.href.includes(primaryVideo.youtube))) {
            links.push({ label: 'Watch on YouTube', href: `https://youtu.be/${primaryVideo.youtube}` });
        }
        const hasImageBlock = (p.body || []).some((b) => b.type === 'image' && p.cover && b.src === p.cover.src);
        const showCover = !primaryVideo && p.cover && p.cover.fit !== 'contain' && !hasImageBlock && !(p.body || []).some((b) => b.type === 'gallery');

        inner.innerHTML = `
            <div class="sheet-bar">
                <span>${esc(typeLabel(p))}</span>
                <button class="sheet-close" type="button" data-close>Close</button>
            </div>
            <article class="sheet-content">
                <h2 id="sheet-title">${esc(p.title)}</h2>
                ${orgLine(p) ? `<p class="sheet-org">${esc(orgLine(p))}</p>` : ''}
                <p class="sheet-summary">${esc(p.summary)}</p>
                ${links.length ? `<div class="sheet-links">${links.map((l) => `<a class="button" href="${esc(l.href)}"${/^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : ''}>${esc(l.label)}</a>`).join('')}</div>` : ''}
                ${primaryVideo ? `<div class="sheet-media">${preview
                    ? `<button type="button" class="video-preview" aria-label="Play ${esc(p.title)} video"><img src="${esc(p.cover.src)}" alt=""></button>`
                    : renderBlock(primaryVideo)}</div>` : ''}
                ${showCover ? `<figure class="sheet-cover"><img src="${esc(p.cover.src)}" alt="${esc(p.cover.alt || '')}">${p.cover.caption ? `<figcaption>${esc(p.cover.caption)}</figcaption>` : ''}</figure>` : ''}
                ${specsList([...(p.specs || []), ...(p.tools && p.tools.length ? [['Tools', p.tools.join(', ')]] : [])])}
                ${bodyBlocks.length ? `<div class="blocks">${bodyBlocks.map(b => renderBlock(b)).join('')}</div>` : ''}
                <nav class="sheet-nav" aria-label="More projects">
                    <button type="button" data-open="${esc(prev.id)}"><small>Previous</small>${esc(prev.title)}</button>
                    <button type="button" data-open="${esc(next.id)}"><small>Next</small>${esc(next.title)}</button>
                </nav>
            </article>`;
        if (preview) {
            inner.querySelector('.video-preview').addEventListener('click', () => {
                const media = inner.querySelector('.sheet-media');
                media.innerHTML = renderBlock(primaryVideo, true);
                media.tabIndex = -1;
                media.focus({preventScroll: true});
            });
        }
        sheet.scrollTop = 0;
        document.title = `${p.title}, Matthew Neuffer`;
    }

    const baseTitle = document.title;

    function openFromHash() {
        const m = location.hash.match(/^#project\/([\w-]+)$/);
        const p = m && byId[m[1]];
        if (p) {
            render(p);
            if (!sheet.open) {
                sheet.showModal();
                document.body.classList.add('has-sheet');
            }
            sheet.querySelector('[data-close]').focus({ preventScroll: true });
        } else if (sheet.open) {
            sheet.close();
        }
    }

    sheet.addEventListener('close', () => {
        document.body.classList.remove('has-sheet');
        document.title = baseTitle;
        inner.innerHTML = '';
        if (location.hash.startsWith('#project/')) {
            history.replaceState(null, '', location.pathname + location.search + returnHash);
        }
        if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
        opener = null;
    });

    sheet.addEventListener('click', (e) => {
        if (e.target === sheet || e.target.closest('[data-close]')) sheet.close();
    });

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-open]');
        if (!btn) return;
        if (!sheet.open) opener = btn;
        const hash = `#project/${btn.dataset.open}`;
        if (sheet.open) {
            history.replaceState(null, '', hash);
            openFromHash();
        } else {
            location.hash = hash;
        }
    });

    window.addEventListener('hashchange', openFromHash);
    openFromHash();
})();

// Portrait: reveal the second photo in a wave from the pointer.

(function () {
    const el = document.querySelector('[data-portrait]');
    const canvas = el && el.querySelector('canvas');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const alt = new Image();
    alt.src = el.dataset.altSrc;
    const mask = document.createElement('canvas');
    const mctx = mask.getContext('2d');

    const DOT = '#9fb0ff';
    let W = 0, H = 0, dpr = 1;
    let origin = { x: 0.5, y: 0.5 };
    let radius = 0;
    let tween = null;
    let on = false;
    let rafId = 0;

    function size() {
        const rect = el.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = canvas.width = mask.width = Math.round(rect.width * dpr);
        H = canvas.height = mask.height = Math.round(rect.height * dpr);
        draw();
    }

    // Distance from the origin to the farthest corner: the radius that fully reveals the photo
    function fullRadius() {
        const ox = origin.x * W, oy = origin.y * H;
        return Math.max(Math.hypot(ox, oy), Math.hypot(W - ox, oy), Math.hypot(ox, H - oy), Math.hypot(W - ox, H - oy)) + 30 * dpr;
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);
        if (radius <= 0 || !alt.complete) return;
        const ox = origin.x * W, oy = origin.y * H;
        const feather = 26 * dpr;

        // Second photo inside the wave, with a soft edge
        mctx.globalCompositeOperation = 'source-over';
        mctx.clearRect(0, 0, W, H);
        mctx.drawImage(alt, 0, 0, W, H);
        mctx.globalCompositeOperation = 'destination-in';
        const g = mctx.createRadialGradient(ox, oy, 0, ox, oy, radius);
        g.addColorStop(0, 'rgba(0,0,0,1)');
        g.addColorStop(Math.max(0, (radius - feather) / radius), 'rgba(0,0,0,1)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        mctx.fillStyle = g;
        mctx.fillRect(0, 0, W, H);
        ctx.drawImage(mask, 0, 0);

        // Scan dots riding the wavefront
        if (radius < fullRadius() - 10 * dpr) {
            const step = 9 * dpr, band = 16 * dpr, dot = 1.6 * dpr;
            ctx.fillStyle = DOT;
            for (let y = step / 2; y < H; y += step) {
                for (let x = step / 2; x < W; x += step) {
                    const d = Math.hypot(x - ox, y - oy) - (radius - feather / 2);
                    const a = Math.exp(-(d * d) / (band * band));
                    if (a < 0.05) continue;
                    ctx.globalAlpha = a;
                    ctx.fillRect(x - dot / 2, y - dot / 2, dot, dot);
                }
            }
            ctx.globalAlpha = 1;
        }
    }

    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    function go(show, e) {
        on = show;
        if (show && radius <= 0 && e) {
            const rect = el.getBoundingClientRect();
            origin = { x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height };
        }
        const to = show ? fullRadius() : 0;
        if (reduceMotion.matches) {
            radius = to;
            tween = null;
            draw();
            return;
        }
        tween = { from: radius, to, start: performance.now(), ms: show ? 1800 : 1300 };
        if (!rafId) rafId = requestAnimationFrame(step);
    }

    function step(now) {
        rafId = 0;
        if (!tween) return;
        const t = Math.min(1, (now - tween.start) / tween.ms);
        radius = tween.from + (tween.to - tween.from) * easeOut(t);
        draw();
        if (t < 1) rafId = requestAnimationFrame(step);
        else tween = null;
    }

    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') go(true, e); });
    el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') go(false, e); });
    el.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') go(!on, e); });

    new ResizeObserver(size).observe(el);
})();

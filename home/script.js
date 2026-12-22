/* Behaviour and animation of the home page.
   Project texts and pictures are NOT here: edit projects/<name>/info.js. */

const PROJECTS = window.PORTFOLIO || [];

(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (a, b, v) => Math.min(b, Math.max(a, v));
  const file = (p, name) => `projects/${p.folder}/images/${name}`;
  const pageOf = (p) => `projects/${p.folder}/index.html`;
  const isUrl = (u) => /^https?:\/\//.test(u);

  const libs = window.gsap && window.ScrollTrigger && window.Draggable && window.InertiaPlugin;
  if (!libs) root.classList.remove('anim', 'booting'); // static fallback
  else gsap.registerPlugin(ScrollTrigger, Draggable, InertiaPlugin);
  const anim = root.classList.contains('anim');

  let lenis = null;

  /* ---------- video helpers ---------- */

  // Loops a video only while it is on screen.
  function playInView(video) {
    video.loop = true;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) video.play().catch(() => {}); else video.pause();
    });
    io.observe(video);
  }

  /* ---------- text helpers ---------- */

  $$('[data-words]').forEach((h) => {
    h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
    $$('.block', h).forEach((b) => {
      const words = b.textContent.trim().split(/\s+/);
      b.setAttribute('aria-hidden', 'true');
      b.replaceChildren(...words.flatMap((w, i) => {
        const s = document.createElement('span');
        s.className = 'word';
        s.textContent = w;
        return i ? [' ', s] : [s];
      }));
    });
  });
  const lines = (el) => $$('.line > span', el);

  /* ---------- project cards (markup) ---------- */

  const body = $('#cards');
  const cards = PROJECTS.map((p, i) => {
    const el = document.createElement('div');
    el.className = 'card';
    el.tabIndex = 0;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', p.title);
    const img = new Image();
    img.src = file(p, p.thumb[0]); img.alt = ''; img.draggable = false;
    // Same area for every card, whatever its proportions.
    el.style.setProperty('--ratio', p.thumb[1] / p.thumb[2]);
    el.style.setProperty('--w', Math.sqrt(p.thumb[1] / p.thumb[2]).toFixed(3));
    el.append(img);
    body.append(el);
    // Jittered grid: random, but never all in one pile.
    const cols = 3, rows = Math.ceil(PROJECTS.length / cols);
    const jitter = () => (Math.random() - 0.5) * 0.7;
    return {
      el, project: p, rot: Math.random() * 16 - 8,
      fx: clamp(0, 1, ((i % cols) + 0.5 + jitter()) / cols),
      fy: clamp(0, 1, (Math.floor(i / cols) + 0.5 + jitter()) / rows)
    };
  });

  // Allowed travel for a card, leaving room for its rotated corners.
  function boundsOf(c) {
    const w = c.el.offsetWidth, h = c.el.offsetHeight;
    const r = Math.abs(c.rot) * Math.PI / 180;
    const ex = (w * Math.cos(r) + h * Math.sin(r) - w) / 2;
    const ey = (h * Math.cos(r) + w * Math.sin(r) - h) / 2;
    return {
      minX: ex, maxX: Math.max(ex, body.clientWidth - w - ex),
      minY: ey, maxY: Math.max(ey, body.clientHeight - h - ey)
    };
  }
  const home = (c) => {
    const b = boundsOf(c);
    return { x: lerp(b.minX, b.maxX, c.fx), y: lerp(b.minY, b.maxY, c.fy) };
  };

  /* ================= experience lists + carousel ======================= */

  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };

  // Whole image on a blurred copy of itself, so nothing is cropped. Opens the popup.
  function shot(p) {
    const el = make('button', 'shot' + (p.logo ? ' shot--logo' : ''));
    el.type = 'button';
    el.setAttribute('aria-label', `Open ${p.title}`);
    if (p.logo) el.style.background = p.logo;
    ['shot__blur', 'shot__img'].forEach((cls) => {
      const img = new Image();
      img.className = cls; img.alt = ''; img.src = file(p, p.thumb[0]); img.draggable = false;
      el.append(img);
    });
    return el;
  }
  const open = (el, p) => openModal({ el, project: p, rot: 0, contain: true });

  const caseLink = (p, cls) => {
    const a = make('a', cls, 'View case study →');
    a.href = pageOf(p);
    return a;
  };

  function setupLists() {
    $$('[data-job]').forEach((list) => {
      PROJECTS.filter((p) => p.job === list.dataset.job).forEach((p) => {
        const li = make('li', 'project');
        const pic = shot(p), text = make('div', 'project__text');
        const more = p.page ? caseLink(p, 'link') : make('button', 'link', 'See the project →');
        pic.addEventListener('click', () => open(pic, p));
        if (!p.page) { more.type = 'button'; more.addEventListener('click', () => open(pic, p)); }
        text.append(make('h4', '', p.title), make('p', 'mono', p.tagline), make('p', '', p.summary || p.text[0]), more);
        li.append(pic, text);
        list.append(li);
      });
    });
  }

  function setupCarousel() {
    const track = $('.carousel__track'), now = $('.carousel__now');
    let active = 0;
    const slides = PROJECTS.map((p, i) => {
      const li = make('li', 'slide');
      const pic = shot(p), bar = make('div', 'slide__bar'), text = make('div'), links = make('div', 'slide__links');
      pic.addEventListener('click', () => (i === active ? open(pic, p) : go(i)));
      text.append(make('h3', '', p.title), make('p', '', p.tagline));
      if (p.page) links.append(caseLink(p, 'btn btn--small'));
      else if (isUrl(p.url)) {
        const a = make('a', 'btn btn--small', p.cta || 'Visit website ↗');
        a.href = p.url; a.target = '_blank'; a.rel = 'noopener';
        links.append(a);
      }
      const details = make('button', 'btn btn--small btn--ghost', 'Details');
      details.type = 'button';
      details.addEventListener('click', () => open(pic, p));
      links.append(details);
      bar.append(text, links);
      li.append(pic, bar);
      track.append(li);
      return li;
    });
    $('.carousel__total').textContent = slides.length;

    const centre = (s) => s.offsetLeft + s.offsetWidth / 2 - track.clientWidth / 2;
    const mark = (i) => {
      active = i;
      now.textContent = i + 1;
      slides.forEach((s, n) => s.classList.toggle('is-active', n === i));
    };
    function go(i) {
      const n = (i + slides.length) % slides.length; // wraps round at both ends
      track.scrollTo({ left: centre(slides[n]), behavior: anim ? 'smooth' : 'auto' });
    }
    track.addEventListener('scroll', () => {
      const d = slides.map((s) => Math.abs(centre(s) - track.scrollLeft));
      const i = d.indexOf(Math.min(...d));
      if (i !== active) mark(i);
    }, { passive: true });
    $$('.carousel [data-step]').forEach((b) => b.addEventListener('click', () => go(active + Number(b.dataset.step))));
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(active + (e.key === 'ArrowRight' ? 1 : -1)); }
    });
    mark(0);
  }

  /* =================== 4. draggable, throwable cards =================== */

  function setupCards() {
    let top = cards.length;
    cards.forEach((c, i) => {
      gsap.set(c.el, { ...home(c), rotation: c.rot, zIndex: i + 1 });
      InertiaPlugin.track(c.el, 'x,y');

      const remember = () => {
        const b = boundsOf(c);
        c.fx = (gsap.getProperty(c.el, 'x') - b.minX) / (b.maxX - b.minX || 1);
        c.fy = (gsap.getProperty(c.el, 'y') - b.minY) / (b.maxY - b.minY || 1);
      };

      Draggable.create(c.el, {
        type: 'x,y',
        bounds: boundsOf(c),
        edgeResistance: 0.75,
        minimumMovement: 6,
        zIndexBoost: false,
        onPress() {
          c.glide?.kill();
          gsap.killTweensOf(c.el);
          gsap.set(c.el, { zIndex: ++top, autoAlpha: 1 });
          this.applyBounds(boundsOf(c));
          this.update();
        },
        onDragStart() {
          c.el.classList.add('is-dragging');
          gsap.to(c.el, { scale: 1.05, rotation: c.rot, duration: 0.4, ease: 'power3.out' });
        },
        onDragEnd() {
          c.el.classList.remove('is-dragging');
          gsap.to(c.el, { scale: 1, duration: 0.6, ease: 'power3.out' });
          const cap = gsap.utils.clamp(-4000, 4000);
          throwCard(c, cap(InertiaPlugin.getVelocity(c.el, 'x')), cap(InertiaPlugin.getVelocity(c.el, 'y')), remember);
        },
        onClick() { openModal(c); }
      });

      c.el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(c); }
      });
    });

    new ResizeObserver(() => {
      cards.forEach((c) => {
        if (c.waiting || c.el.classList.contains('is-dragging')) return;
        c.glide?.kill();
        gsap.set(c.el, home(c));
      });
    }).observe(body);
  }

  // Runs once, outside gsap.matchMedia, so a breakpoint change cannot undo card positions.
  function flyCardsIn() {
    cards.forEach((c) => { c.waiting = true; gsap.set(c.el, { autoAlpha: 0 }); });
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      cards.forEach((c, i) => {
        c.waiting = false;
        const p = home(c);
        gsap.fromTo(c.el, { autoAlpha: 1, x: p.x, y: body.clientHeight + 80, rotation: gsap.utils.random(-40, 40) },
          { x: p.x, y: p.y, rotation: c.rot, duration: 1.2, delay: i * 0.1, ease: 'expo.out' });
      });
    }, { threshold: 0.3 });
    io.observe(body);
  }

  // The glide runs on an unbounded proxy; folding its path back inside the window
  // turns every edge crossing into a rebound.
  function throwCard(c, vx, vy, done) {
    const b = boundsOf(c);
    const fold = (v, min, max) => {
      const size = max - min;
      if (size <= 0) return min;
      const m = (((v - min) % (2 * size)) + 2 * size) % (2 * size);
      return min + (m > size ? 2 * size - m : m);
    };
    const proxy = {
      x: clamp(b.minX, b.maxX, gsap.getProperty(c.el, 'x')),
      y: clamp(b.minY, b.maxY, gsap.getProperty(c.el, 'y'))
    };
    if (!anim || Math.hypot(vx, vy) < 40) {
      gsap.to(c.el, { ...proxy, duration: anim ? 0.4 : 0, ease: 'power3.out', onComplete: done });
      return;
    }
    c.glide = gsap.to(proxy, {
      inertia: { x: { velocity: vx }, y: { velocity: vy }, resistance: 900, duration: { min: 0.5, max: 2.6 } },
      onUpdate() { gsap.set(c.el, { x: fold(proxy.x, b.minX, b.maxX), y: fold(proxy.y, b.minY, b.maxY) }); },
      onComplete: done
    });
  }

  /* =============== 5a. blocks used inside the project popup =============== */

  function picture(p, src, alt) {
    const img = new Image();
    img.loading = 'lazy'; img.src = file(p, src); img.alt = alt || '';
    return img;
  }
  // "Label: sentence" shows the label in bold.
  function points(list) {
    const ul = make('ul', 'points');
    list.forEach((t) => {
      const [, label, rest] = t.match(/^([^:]{2,40}): (.+)$/) || [null, '', t];
      const li = make('li');
      if (label) li.append(make('b', '', label));
      li.append(make('span', '', rest));
      ul.append(li);
    });
    return ul;
  }
  function external(url, cls, text) {
    const a = make('a', cls, text);
    a.href = url; a.target = '_blank'; a.rel = 'noopener';
    return a;
  }
  function linkRow(links) {
    const row = make('div', 'links');
    links.forEach(([text, url]) => row.append(external(url, 'btn btn--small btn--ghost', `${text} ↗`)));
    return row;
  }
  function block(b, cls) {
    const el = make('section', `block ${cls}`);
    if (b.title) el.append(make('h3', '', b.title));
    if (b.note) el.append(make('p', 'block__note', b.note));
    return el;
  }

  const BLOCKS = {
    // Equal cards side by side. The whole card is a link when it has a url.
    cards(p, b) {
      const el = block(b, 'block--cards'), grid = make('div', 'tiles');
      grid.style.setProperty('--cols', b.columns || 3);
      if (b.ratio) grid.style.setProperty('--ratio', b.ratio);
      b.items.forEach((it) => {
        const card = it.url ? external(it.url, 'tile') : make('div', 'tile');
        card.append(picture(p, it.image, it.title || it.alt));
        if (it.title || it.text || it.url) {
          const body = make('div', 'tile__body');
          if (it.title) body.append(make('h4', '', it.title));
          if (it.text) body.append(make('p', '', it.text));
          if (it.url) body.append(make('span', 'link', it.cta || 'View post ↗'));
          card.append(body);
        }
        grid.append(card);
      });
      el.append(grid);
      return el;
    },
    // One slide at a time, with arrows and a strip of small slides below.
    slides(p, b) {
      const el = block(b, 'block--slides');
      const stage = make('div', 'deck'), track = make('ul', 'deck__track'), bar = make('div', 'deck__bar');
      const strip = make('div', 'deck__strip'), count = make('p', 'mono'), prev = make('button', 'round', '←'), next = make('button', 'round', '→');
      if (b.ratio) el.style.setProperty('--ratio', b.ratio);
      track.tabIndex = 0;
      track.setAttribute('aria-label', b.title);
      count.setAttribute('aria-live', 'polite');
      const dots = b.items.map(([src, alt], i) => {
        const li = make('li'), dot = make('button', 'deck__dot');
        li.append(picture(p, src, alt)); track.append(li);
        dot.type = 'button';
        dot.setAttribute('aria-label', `${b.unit || 'Slide'} ${i + 1}`);
        dot.append(picture(p, src, ''));
        dot.addEventListener('click', () => go(i));
        strip.append(dot);
        return dot;
      });
      let now = 0;
      const mark = (i) => {
        now = i;
        count.textContent = `${b.unit || 'Slide'} ${i + 1} / ${dots.length}`;
        dots.forEach((d, n) => d.classList.toggle('is-active', n === i));
        const d = dots[i];
        strip.scrollTo({ left: d.offsetLeft - strip.clientWidth / 2 + d.offsetWidth / 2, behavior: anim ? 'smooth' : 'auto' });
      };
      const go = (i) => {
        const n = (i + dots.length) % dots.length;
        track.scrollTo({ left: n * track.clientWidth, behavior: anim ? 'smooth' : 'auto' });
      };
      track.addEventListener('scroll', () => {
        const i = Math.round(track.scrollLeft / track.clientWidth);
        if (i !== now && dots[i]) mark(i);
      }, { passive: true });
      track.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(now + (e.key === 'ArrowRight' ? 1 : -1)); }
      });
      [prev, next].forEach((n) => { n.type = 'button'; });
      prev.setAttribute('aria-label', 'Previous'); next.setAttribute('aria-label', 'Next');
      prev.addEventListener('click', () => go(now - 1)); next.addEventListener('click', () => go(now + 1));
      bar.append(prev, count, next);
      stage.append(track);
      el.append(stage, bar, strip);
      mark(0);
      return el;
    },
    // Situation on top, the email reply below.
    emails(p, b) {
      const el = block(b, 'block--emails'), grid = make('div', 'mails');
      b.items.forEach((it, i) => {
        const card = make('article', 'mail'), letter = make('div', 'mail__letter');
        card.append(make('p', 'mono', `Case ${i + 1}`), make('h4', '', it.title), make('p', 'mail__case', it.situation));
        letter.append(make('p', 'mono', 'My reply'));
        it.reply.forEach((t) => letter.append(make('p', '', t)));
        card.append(letter);
        grid.append(card);
      });
      el.append(grid);
      return el;
    },
    // Picture on one side, title, text and link on the other.
    feature(p, b) {
      const el = make('section', 'block block--feature'), body = make('div');
      body.append(make('h3', '', b.title), make('p', 'block__note', b.text));
      if (b.url) body.append(external(b.url, 'btn btn--small', b.cta || 'Read more ↗'));
      el.append(picture(p, b.image, b.title), body);
      return el;
    }
  };

  /* ======================== 5. project modal =========================== */

  let openModal = () => {};

  function setupModal() {
    const dialog = $('.modal');
    const panel = $('.modal__panel'), clip = $('.modal__clip'), inner = $('.modal__inner');
    const cover = $('.modal__cover'), closeBtn = $('.modal__close'), backdrop = $('.modal__backdrop');
    const frame = $('.modal__frame'), visit = $('.modal__visit');
    let current = null, tl = null, closing = false;

    const target = () => {
      const w = Math.min(1120, innerWidth * 0.92), h = innerHeight * 0.88;
      return { x: (innerWidth - w) / 2, y: (innerHeight - h) / 2, width: w, height: h };
    };
    // The card's true (unrotated) box on screen; rotation is applied separately.
    const cardBox = () => {
      const r = current.el.getBoundingClientRect();
      const w = current.el.offsetWidth, h = current.el.offsetHeight;
      return { x: r.left + r.width / 2 - w / 2, y: r.top + r.height / 2 - h / 2, width: w, height: h, rotation: current.rot };
    };
    const sizeInner = (t) => { inner.style.width = t.width + 'px'; inner.style.height = t.height + 'px'; };

    function fill(p) {
      $('#modal-title').textContent = p.title;
      $('.modal__tagline').textContent = p.tagline;
      cover.src = file(p, p.thumb[0]);
      cover.style.objectFit = current.contain ? 'contain' : 'cover';
      cover.style.background = p.logo || 'var(--surface)';
      visit.hidden = !p.page && !isUrl(p.url);
      if (!visit.hidden) {
        visit.href = p.page ? pageOf(p) : p.url;
        visit.textContent = p.page ? 'Case study →' : p.cta || 'View live ↗';
        if (p.page) visit.removeAttribute('target'); else visit.target = '_blank';
      }

      const gallery = () => {
        const box = make('div', 'gallery');
        (p.text || []).forEach((t) => box.append(make('p', 'gallery__text', t)));
        if (p.points) box.append(points(p.points));
        (p.links || []).length && box.append(linkRow(p.links));
        (p.blocks || []).forEach((b) => box.append(BLOCKS[b.type](p, b)));
        (p.images || []).forEach(([src, alt]) => box.append(picture(p, src, alt)));
        frame.replaceChildren(box);
      };
      if (p.preview === 'iframe' && isUrl(p.url)) {
        const f = document.createElement('iframe');
        f.loading = 'lazy';
        f.title = p.title;
        f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups');
        f.style.height = (p.previewHeight || 3000) + 'px';
        f.src = p.url;
        frame.replaceChildren(f);
        // Never finished loading: fall back to text + images.
        const timer = setTimeout(() => { if (f.isConnected) gallery(); }, 10000);
        f.addEventListener('load', () => clearTimeout(timer));
      } else gallery();
      frame.scrollTop = 0;
    }

    openModal = (c) => {
      if (dialog.open) return;
      current = c; closing = false;
      c.glide?.kill();
      fill(c.project);
      lenis?.stop();
      root.classList.add('is-locked');
      dialog.showModal();
      closeBtn.focus({ preventScroll: true });

      const t = target();
      sizeInner(t);
      tl?.kill();
      if (!anim) {
        Object.assign(panel.style, { transform: `translate(${t.x}px, ${t.y}px)`, width: t.width + 'px', height: t.height + 'px' });
        cover.style.display = 'none';
        return;
      }
      const from = cardBox();
      gsap.set(c.el, { autoAlpha: 0 });
      tl = gsap.timeline()
        .fromTo(panel, from, { ...t, rotation: 0, duration: 0.7, ease: 'expo.out' }, 0)
        .fromTo(clip, { borderRadius: 16 }, { borderRadius: 24, duration: 0.7, ease: 'expo.out' }, 0)
        .fromTo(backdrop, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, ease: 'power3.out' }, 0)
        .fromTo(cover, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.45, ease: 'power3.out' }, 0.12)
        .fromTo(closeBtn, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out' }, 0.35);
    };

    function close() {
      if (!dialog.open || closing) return;
      closing = true;
      tl?.kill();
      if (!anim) { finish(); return; }
      tl = gsap.timeline({ onComplete: finish })
        .to(closeBtn, { opacity: 0, scale: 0.6, duration: 0.2, ease: 'power3.out' }, 0)
        .to(cover, { autoAlpha: 1, duration: 0.3, ease: 'power3.out' }, 0)
        .to(panel, { ...cardBox(), duration: 0.7, ease: 'expo.out' }, 0)
        .to(clip, { borderRadius: 16, duration: 0.7, ease: 'expo.out' }, 0)
        .to(backdrop, { autoAlpha: 0, duration: 0.5, ease: 'power3.out' }, 0.1);
    }

    dialog.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    // Runs directly, not from the dialog's "close" event, which browsers may deliver late.
    function finish() {
      if (!current) return;
      const c = current;
      current = null;
      if (dialog.open) dialog.close();
      tl?.kill();
      if (libs) gsap.set(c.el, { autoAlpha: 1 });
      frame.replaceChildren();
      root.classList.remove('is-locked');
      lenis?.start();
      c.el.focus({ preventScroll: true });
      closing = false;
    }
    dialog.addEventListener('close', () => { if (!dialog.open) finish(); }); // browser-forced close
    closeBtn.addEventListener('click', close);
    backdrop.addEventListener('click', close);
    addEventListener('resize', () => {
      if (!dialog.open || closing) return;
      const t = target();
      sizeInner(t);
      if (anim) { tl?.progress(1); gsap.set(panel, t); }
      else Object.assign(panel.style, { transform: `translate(${t.x}px, ${t.y}px)`, width: t.width + 'px', height: t.height + 'px' });
    });

    if (!libs) cards.forEach((c, i) => { // no GSAP: plain grid that still opens the popup
      const p = home(c);
      c.el.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${c.rot}deg)`;
      c.el.style.zIndex = i + 1;
      c.el.addEventListener('click', () => openModal(c));
      c.el.addEventListener('keydown', (e) => { if (e.key === 'Enter') openModal(c); });
    });
  }

  /* ============================== motion =============================== */

  function setupMotion() {
    ScrollTrigger.config({ ignoreMobileResize: true });

    if (window.Lenis) {
      lenis = new Lenis({ duration: 1.2 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
      const el = document.getElementById(a.getAttribute('href').slice(1));
      if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(el, { duration: 1.6 }); else el.scrollIntoView({ behavior: 'smooth' });
    }));

    $$('video[data-loop]').forEach(playInView);
    hero(); experience(); services(); story(); revealLines($('.work .headline')); awards(); laptop(); contact();

    gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

    root.classList.remove('booting');
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    addEventListener('load', () => ScrollTrigger.refresh());
  }

  const revealLines = (el) => {
    gsap.set(el, { autoAlpha: 1 });
    gsap.fromTo(lines(el), { yPercent: 130 }, {
      yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.08,
      scrollTrigger: { trigger: el, start: 'top 82%' }
    });
  };

  const rise = (el, trigger = el, delay = 0) => gsap.fromTo(el, { autoAlpha: 0, y: 60 }, {
    autoAlpha: 1, y: 0, duration: 1.1, delay, ease: 'power3.out', scrollTrigger: { trigger, start: 'top 85%' }
  });

  // 1. Plays by itself as soon as the page is ready.
  function hero() {
    const content = $('.hero__content');
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
      .fromTo('.hero__overlay', { opacity: 0 }, { opacity: 0.66, duration: 1.2 }, 0.2)
      .fromTo('.hero__photo', { autoAlpha: 0, y: 50, scale: 1.05 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1.6 }, 0.2)
      .set(content, { autoAlpha: 1 }, 0.4)
      .fromTo('.hero .eyebrow', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.5)
      .fromTo(lines(content), { yPercent: 130 }, { yPercent: 0, duration: 1.2, stagger: 0.12, ease: 'power4.out' }, 0.5)
      .fromTo('.hero .subtitle', { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.9 }, 1)
      .fromTo('.hero .btn', { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, 1.2);
    gsap.set(content, { autoAlpha: 0 });
    const play = () => tl.play();
    Promise.race([document.fonts ? document.fonts.ready : null, new Promise((r) => setTimeout(r, 1500))]).then(play);

    gsap.fromTo('.scroll-cue', { autoAlpha: 1 }, {
      autoAlpha: 0, duration: 0.4, ease: 'power3.out',
      scrollTrigger: { trigger: '.hero', start: 'top+=8 top', toggleActions: 'play none none reverse', end: 'bottom top' }
    });
  }

  // 2. Each project enters from the side while its picture settles from a slight zoom.
  function experience() {
    revealLines($('.experience .headline'));
    $$('.chapter__head').forEach((el) => rise(el));
    $$('.project').forEach((el) => {
      gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 84%' } })
        .fromTo(el, { autoAlpha: 0, x: 70 }, { autoAlpha: 1, x: 0, duration: 1.1, ease: 'power3.out' }, 0)
        .fromTo($('.shot__img', el), { scale: 1.12 }, { scale: 1, duration: 1.5, ease: 'expo.out' }, 0);
    });
  }

  // 2.
  function services() {
    revealLines($('.services .headline'));
    gsap.set('.tags li', { autoAlpha: 0, y: 16 });
    gsap.fromTo('.glass-wrap', { y: 120, scale: 0.94, opacity: 0 }, {
      y: 0, scale: 1, opacity: 1, ease: 'none',
      scrollTrigger: { trigger: '.services .container', start: () => `top+=${$('.glass-wrap').offsetTop} 100%`, end: '+=55%', scrub: 0.5 }
    });
    gsap.to('.tags li', {
      autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out',
      scrollTrigger: { trigger: '.services .container', start: () => `top+=${$('.glass-wrap').offsetTop} 45%` }
    });

    if (!matchMedia('(hover: hover)').matches) return null;
    const wrap = $('.glass-wrap'), glass = $('.glass');
    const opt = { duration: 0.6, ease: 'power3.out' };
    const rx = gsap.quickTo(glass, 'rotationX', opt), ry = gsap.quickTo(glass, 'rotationY', opt);
    const move = (e) => {
      const r = wrap.getBoundingClientRect();
      const px = clamp(0, 1, (e.clientX - r.left) / r.width), py = clamp(0, 1, (e.clientY - r.top) / r.height);
      rx((0.5 - py) * 8); ry((px - 0.5) * 8); // half of 8 = 4deg max
      glass.style.setProperty('--x', px * 100 + '%');
      glass.style.setProperty('--y', py * 100 + '%');
    };
    const leave = () => { rx(0); ry(0); };
    wrap.addEventListener('pointermove', move);
    wrap.addEventListener('pointerleave', leave);
    return () => { wrap.removeEventListener('pointermove', move); wrap.removeEventListener('pointerleave', leave); };
  }

  // 4. The words hop in one after another on their own, again each time you scroll back down to them.
  function story() {
    gsap.fromTo('.story video', { scale: 1.2 }, {
      scale: 1, ease: 'none', scrollTrigger: { trigger: '.story', start: 'top bottom', end: 'bottom top', scrub: true }
    });
    gsap.set('.story__headline', { autoAlpha: 1 });
    gsap.timeline({ scrollTrigger: { trigger: '.story', start: 'top 55%', end: 'bottom top', toggleActions: 'restart none none reset' } })
      .fromTo('.story .word', { opacity: 0, filter: 'blur(10px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.35, stagger: 0.13, ease: 'power3.out' }, 0)
      .fromTo('.story .word', { y: 70 }, {
        keyframes: [{ y: -26, duration: 0.34, ease: 'power3.out' }, { y: 0, duration: 0.3, ease: 'power2.in' }], stagger: 0.13
      }, 0);
  }

  // 6.
  function awards() {
    revealLines($('.awards .headline'));
    $$('.award').forEach((el) => { rise($('.award__frame', el), el); rise($('.award__text', el), el, 0.15); });
  }

  // 7. The lid starts folded onto the keyboard, then opens by itself.
  function laptop() {
    gsap.timeline({ scrollTrigger: { trigger: '.laptop', start: 'top 45%', toggleActions: 'play none none reverse' } })
      .fromTo('.laptop__rig', { yPercent: -34 }, { yPercent: 0, duration: 1.7, ease: 'power3.inOut' }, 0)
      .fromTo('.laptop__lid', { rotationX: -104 }, { rotationX: 0, duration: 1.7, ease: 'power3.inOut' }, 0)
      .fromTo('.laptop__screen', { '--power': 0 }, { '--power': 1, duration: 0.6, ease: 'power3.out' }, 1.25)
      .fromTo('.laptop__content > *', { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, 1.45);
  }

  // 8.
  function contact() {
    revealLines($('.contact .headline'));
    $$('.contact__list li').forEach((el, i) => rise(el, $('.contact__list'), i * 0.1));
  }

  /* ============================== start ================================ */

  if (libs) setupCards();
  setupModal();
  setupLists();
  setupCarousel();
  if (anim) { flyCardsIn(); setupMotion(); }
})();

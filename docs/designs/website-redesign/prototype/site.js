/* No libraries. One eased scroll position drives every scene, so nothing jumps
   between wheel steps. The page itself scrolls natively. */
{
  const root = document.documentElement;
  const $ = (q) => document.querySelector(q);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const span = (p, a, b) => clamp((p - a) / (b - a));
  const soft = (t) => t * t * (3 - 2 * t);

  // Header
  const top = $('#top');
  const burger = $('#burger');
  const menu = (open) => {
    top.classList.toggle('menu', open);
    burger.setAttribute('aria-expanded', open);
  };
  burger.addEventListener('click', () => menu(!top.classList.contains('menu')));
  $('#menu').addEventListener('click', () => menu(false));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && top.classList.contains('menu')) {
      menu(false);
      burger.focus();
    }
  });

  // Word-by-word statements
  const words = [...document.querySelectorAll('[data-words]')].map((el) => {
    const list = el.textContent.trim().split(/\s+/);
    el.replaceChildren(
      ...list.flatMap((w) => {
        const s = document.createElement('span');
        s.textContent = w;
        return [s, ' '];
      }),
    );
    return { el, list: [...el.children] };
  });
  const light = (g, t) =>
    g.list.forEach((s, i) => {
      s.style.opacity = 0.16 + (0.84 * clamp(t * (g.list.length + 4) - i, 0, 4)) / 4;
    });

  // The horizon: strokes at the angle of the logo's slash. Scrolling stands them upright.
  const wave = (x) =>
    0.5 + 0.23 * Math.sin(x * 2.1 + 0.6) + 0.15 * Math.sin(x * 4.7 + 2) + 0.08 * Math.sin(x * 11.3);
  const fields = [...document.querySelectorAll('.field')].map((c) => ({
    c,
    on: false,
    grow: still ? 1 : 0,
  }));
  let lean = 1;
  let push = 0;
  const paint = (f) => {
    const { c } = f;
    const hero = c.closest('.sky');
    const w = c.clientWidth;
    const h = c.clientHeight;
    const d = Math.min(devicePixelRatio || 1, 2);
    if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) {
      c.width = Math.round(w * d);
      c.height = Math.round(h * d);
    }
    const g = c.getContext('2d');
    const css = getComputedStyle(root);
    g.setTransform(d, 0, 0, d, 0, 0);
    g.clearRect(0, 0, w, h);
    const gap = w < 700 ? 11 : 15;
    for (let k = 0; k < 3; k++) {
      g.beginPath();
      for (let x = -h, i = 0; x < w + 40; x += gap, i++) {
        const u = x / Math.max(w, 700);
        const r = clamp(f.grow * 2.2 - (x / w) * 0.9 - k * 0.15);
        const low = hero ? 0.42 + 0.58 * soft(clamp((x / w - 0.2) / 0.5)) : 1;
        const tall = h * (0.94 - k * 0.2) * wave(u * 2 + k * 1.9) * low * soft(r) + 4;
        const tilt = (0.68 * lean + push * 0.5) * tall;
        const bx = x + k * 5;
        g.moveTo(bx, h);
        g.lineTo(bx + tilt, h - tall);
      }
      g.lineWidth = 2.5 + k * 1.1;
      g.strokeStyle = css.getPropertyValue('--f' + (k + 1));
      g.stroke();
    }
    // The bar from the logo: the one stroke that never leans.
    const bx = Math.round(w * 0.7);
    g.fillStyle = css.getPropertyValue('--accent');
    const t = h * 0.86 * soft(clamp(f.grow * 1.6 - 0.6));
    g.fillRect(bx, h - t, w < 700 ? 6 : 9, t);
    if (hero) {
      g.globalCompositeOperation = 'destination-out';
      const m = g.createLinearGradient(0, h * 0.5, 0, h);
      m.addColorStop(0, 'rgba(0,0,0,0)');
      m.addColorStop(1, '#000');
      g.fillStyle = m;
      g.fillRect(0, 0, w, h);
      g.globalCompositeOperation = 'source-over';
    }
  };

  // Scenes
  const open = $('#open');
  const scene = $('#scene');
  const app = $('#app');
  const screen = $('#screen');
  const views = [...document.querySelectorAll('.views>.v')];
  const steps = [...document.querySelectorAll('.steps li')];
  const cards = [...document.querySelectorAll('.card')];
  const idx = $('#idx');
  const line = $('#line');
  const table = line.querySelector('table');
  const rod = $('#rod');
  let box = {};
  const abs = (el) => {
    const r = el.getBoundingClientRect();
    return { y: r.top + scrollY, h: r.height };
  };
  const measure = () => {
    app.style.transform = `scale(${screen.clientWidth / app.offsetWidth}, ${screen.clientHeight / app.offsetHeight})`;
    rod.style.top = table.offsetTop + 'px';
    rod.style.height = table.offsetHeight + 'px';
    box = {
      about: abs(words[0].el),
      scene: abs(scene),
      rail: abs($('.cards')),
      table: abs(table),
      cards: cards.map(abs),
      open: abs(open),
      foot: abs($('.big')),
    };
  };
  let shown = -1;
  const show = (n) => {
    if (n === shown) return;
    shown = n;
    views.forEach((v, i) => v.classList.toggle('on', i === n));
    steps.forEach((s, i) => s.classList.toggle('on', i <= n));
  };

  const draw = (y) => {
    const vh = innerHeight;
    top.classList.toggle('fold', scrollY > 40);
    if (still) {
      show(3);
      return;
    }
    light(words[0], span(y, box.about.y - vh * 0.8, box.about.y - vh * 0.28));
    lean = 1 - soft(span(y, 0, box.open.h - vh));
    const p = (y - box.scene.y) / (box.scene.h - vh);
    light(words[1], span(p, -0.16, 0.1));
    const g = soft(span(p, 0.08, 0.36));
    scene.style.setProperty('--g', g);
    scene.style.setProperty('--ho', 1 - span(p, 0.14, 0.26));
    const q = span(p, 0.34, 0.96) * 4;
    show(Math.min(3, Math.floor(q)));
    steps.forEach((s, i) => s.style.setProperty('--s', clamp(q - i)));
    const n = 72 * soft(clamp(q / 0.55));
    $('#num').textContent = Math.round(n);
    screen.style.setProperty('--sc', n);
    idx.style.setProperty('--r', span(y + vh * 0.5, box.rail.y, box.rail.y + box.rail.h));
    let at = 0;
    box.cards.forEach((c, i) => {
      if (y + vh * 0.55 > c.y) at = i;
      cards[i].style.setProperty('--in', soft(span(y + vh, c.y, c.y + vh * 0.55)));
    });
    [...idx.children].forEach((li, i) => li.classList.toggle('on', i === at));
    rod.style.setProperty('--k', span(y + vh * 0.72, box.table.y, box.table.y + box.table.h));
    if (y + vh > box.foot.y) lean = 1 - soft(span(y + vh, box.foot.y, box.foot.y + box.foot.h));
  };

  let y = scrollY;
  let last = 0;
  let live = false;
  const tick = (t) => {
    const dt = Math.min(50, t - last || 16);
    last = t;
    const gap = scrollY - y;
    y = still || Math.abs(gap) > innerHeight * 3 ? scrollY : y + gap * (1 - Math.exp(-dt / 95));
    if (Math.abs(scrollY - y) < 0.3) y = scrollY;
    push += (clamp(gap / 900, -0.35, 0.35) - push) * (1 - Math.exp(-dt / 160));
    draw(y);
    let more = y !== scrollY || Math.abs(push) > 0.002;
    fields.forEach((f) => {
      if (!f.on) return;
      if (f.grow < 1) {
        f.grow = Math.min(1, f.grow + dt / 1700);
        more = true;
      }
      paint(f);
    });
    live = more;
    if (more) requestAnimationFrame(tick);
  };
  const wake = () => {
    if (live) return;
    live = true;
    last = 0;
    requestAnimationFrame(tick);
  };
  const eye = new IntersectionObserver((es) => {
    es.forEach((e) => (fields.find((f) => f.c === e.target).on = e.isIntersecting));
    wake();
  });
  fields.forEach((f) => eye.observe(f.c));
  addEventListener('scroll', wake, { passive: true });
  const fit = new ResizeObserver(() => {
    measure();
    wake();
  });
  fit.observe(document.body);
  fit.observe(screen);

  $('#theme').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  });
  new MutationObserver(wake).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  // The pasted job types itself once, then rests.
  if (!still) {
    const el = $('#typed');
    const full = el.textContent;
    const paste = $('.paste');
    paste.classList.add('wait');
    el.textContent = '';
    let i = 0;
    const type = () => {
      i += 2;
      el.textContent = full.slice(0, i);
      if (i < full.length) setTimeout(type, 45);
      else setTimeout(() => paste.classList.remove('wait'), 260);
    };
    setTimeout(type, 700);
  }
  measure();
  draw(y);
}

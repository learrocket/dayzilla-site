// oh, today website: the phone that swipes through days, and the small toys around it.
// Days get their look the way the app does it (DayTheme.of): palette and type style picked from the
// number of days since 1 January 2026, so the phone shows the look each day really has in the app.
(() => {
  'use strict';

  // The app's App Store page, without a name or country so it survives a rename and opens the visitor's own store.
  // Every "Coming soon" button becomes a download link; leave it empty to turn them back.
  const APP_STORE_URL = 'https://apps.apple.com/app/id6842810748';

  // Shared/Palette.swift, in the app's order. pop: the palette's brightest color, for text on black.
  const PALETTES = [
    ['Lime', ['#D6FF3D', '#8FE03A', '#F3FF9E', '#2FB65A'], '#0D1A04', true, '#D6FF3D'],
    ['Ultraviolet', ['#3A14C9', '#8A2BFF', '#E63ACB', '#16095E'], '#FFFFFF', false, '#E63ACB'],
    ['Tangerine', ['#E8420C', '#FF7A1A', '#FF2D6B', '#B31E2E'], '#FFFFFF', false, '#FF7A1A', true],
    ['Sand', ['#F4EADB', '#E9D3B6', '#FFF8EE', '#E2AE83'], '#2A1A0D', true, '#E9D3B6'],
    ['Ocean', ['#0047D6', '#00A8F0', '#4F46E5', '#001F6B'], '#FFFFFF', false, '#00A8F0'],
    ['Bubblegum', ['#FFB8D6', '#FF77AE', '#FFE3EF', '#FF9C7A'], '#3B0A1F', true, '#FF77AE'],
    ['Midnight', ['#07091F', '#2A2D9C', '#6E4DFF', '#000000'], '#FFFFFF', false, '#8B73FF'],
    ['Mint', ['#A8FFE4', '#3BE0AE', '#E4FFF6', '#10B5D6'], '#002A20', true, '#3BE0AE'],
    ['Ember', ['#1C0700', '#C92A00', '#FF8A00', '#5C0E00'], '#FFFFFF', false, '#FF8A00'],
    ['Lemon', ['#FFE94D', '#FFC21A', '#FFF6B0', '#FF8F3D'], '#2B1C00', true, '#FFE94D'],
    ['Grape', ['#3A0758', '#8E24C9', '#FF2E8B', '#1A0533'], '#FFFFFF', false, '#FF2E8B'],
    ['Forest', ['#0B3A2B', '#16915A', '#9BD93A', '#04221A'], '#FFFFFF', false, '#9BD93A'],
    ['Lilac', ['#DCD3FF', '#B9A6FF', '#F3EFFF', '#9FC2FF'], '#1C0F4A', true, '#B9A6FF'],
    ['Onyx', ['#0A0A0B', '#1F2421', '#3B4A12', '#000000'], '#E4FF5C', false, '#E4FF5C'],
  ].map(([name, hues, ink, light, pop, boldTimes]) => ({ name, hues, ink, light, pop, boldTimes: !!boldTimes }));

  // Shared/DayTheme.swift: TypeStyle. short: the weekday is abbreviated in this style.
  const TYPES = [
    { id: 'editorial', name: 'Editorial', short: false, note: 'New York italic', look: 3 },
    { id: 'grotesk', name: 'Grotesk', short: true, note: 'SF Pro, expanded black', look: 0 },
    { id: 'couture', name: 'Couture', short: false, note: 'Didot italic', look: 1 },
    { id: 'rounded', name: 'Rounded', short: true, note: 'SF Rounded heavy', look: 5 },
    { id: 'poster', name: 'Poster', short: false, note: 'Futura condensed', look: 2 },
    { id: 'classic', name: 'Classic', short: false, note: 'Bodoni italic', look: 6 },
  ];

  const FREE_LINES = ['All yours.', 'Wide open.', 'Nothing booked.', 'Clear skies.', 'Roam free.', 'Free as a dino.'];

  // Made-up days for the demo phone. The first is today.
  const PLANS = [
    {
      now: 1, // the next event; the ones before it are over
      events: [
        { t: '9:00 AM', ti: 'Standup', mt: '15 min · Teams', dot: '#30d158', video: true },
        { t: '10:30 AM', ti: 'Design review', mt: '45 min · Zoom', dot: '#0a84ff', video: true, bell: true, cap: 'In 12 min', join: true },
        { t: '12:30 PM', ti: 'Lunch with Maya', mt: '1 hr · Corner Café', dot: '#ff9f0a' },
        { t: '4:45 PM', ti: 'Pick up the kids', mt: '15 min · School', dot: '#ff375f', alarm: true },
      ],
      reminders: ['Feed the dino'],
    },
    {
      allDay: ['Farmers market'],
      events: [
        { t: '11:00 AM', ti: 'Brunch with the crew', mt: '1 hr 30 min · Sunny Side', dot: '#ff9f0a', bell: true },
        { t: '3:00 PM', ti: 'Climbing', mt: '2 hr · The bouldering gym', dot: '#30d158' },
        { t: '8:00 PM', ti: 'Movie night', mt: '2 hr', dot: '#bf5af2' },
      ],
    },
    {
      allDay: ["Mom's birthday 🎂"],
      events: [
        { t: '8:15 AM', ti: 'Dentist', mt: '45 min · Dr. Patel', dot: '#ff375f', alarm: true },
        { t: '1:00 PM', ti: 'Quarterly planning', mt: '2 hr · Teams', dot: '#0a84ff', video: true },
        { t: '6:00 PM', ti: 'Call Mom', mt: '30 min · FaceTime', dot: '#30d158', video: true },
      ],
    },
    { events: [] },
    {
      events: [
        { t: '7:00 AM', ti: 'Gym', mt: '1 hr', dot: '#30d158' },
        { t: '10:00 AM', ti: '1:1 with Sam', mt: '30 min · Google Meet', dot: '#0a84ff', video: true },
        { t: '2:30 PM', ti: 'Pitch practice', mt: '1 hr · Room 4', dot: '#ff9f0a' },
        { t: '6:30 PM', ti: 'Yoga', mt: '1 hr', dot: '#bf5af2' },
      ],
    },
    {
      events: [
        { t: '8:40 AM', ti: 'Flight to Denver', mt: '2 hr 35 min · Terminal 2', dot: '#ff9f0a', alarm: true },
        { t: '3:00 PM', ti: 'Hotel check-in', mt: 'Downtown', dot: '#64d2ff' },
      ],
    },
    {
      events: [
        { t: '9:30 AM', ti: 'Piano lesson', mt: '45 min', dot: '#bf5af2' },
        { t: '11:00 AM', ti: 'Team offsite', mt: '4 hr · Webex', dot: '#0a84ff', video: true },
        { t: '7:30 PM', ti: "Dinner at Luca's", mt: '2 hr', dot: '#ff375f', bell: true },
      ],
    },
  ];

  const WEATHER = [['sun', 54, 41], ['partly', 51, 39], ['rain', 48, 42], ['cloud', 50, 40], ['sun', 57, 43], ['partly', 55, 44], ['sun', 58, 45]];

  // ---------- Helpers ----------

  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const mod = (a, n) => ((a % n) + n) % n;
  const REF = new Date(2026, 0, 1);
  const startOf = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const dayNumber = d => Math.round((startOf(d) - REF) / 864e5);
  const themeOf = d => { const n = dayNumber(d); return { p: PALETTES[mod(n, PALETTES.length)], t: TYPES[mod(n, TYPES.length)], n }; };
  const fmt = (d, o) => d.toLocaleDateString('en-US', o);
  const weekdayOf = (d, short) => fmt(d, { weekday: short ? 'short' : 'long' });
  const weekOfYear = d => {
    const jan1 = new Date(d.getFullYear(), 0, 1);
    return Math.floor((Math.round((startOf(d) - jan1) / 864e5) + jan1.getDay()) / 7) + 1;
  };
  const meshLayers = p =>
    `radial-gradient(75% 65% at 100% 0%, ${p.hues[1]}, transparent 70%),` +
    `radial-gradient(60% 55% at 85% 78%, ${p.hues[2]}, transparent 70%),` +
    `radial-gradient(80% 60% at 0% 100%, ${p.hues[3]}, transparent 72%)`;
  const paint = (el, p) => { el.style.backgroundImage = meshLayers(p); el.style.backgroundColor = p.hues[0]; el.style.color = p.ink; };
  const icon = (id, w = 12) => `<svg width="${w}" height="${w}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const today = startOf(new Date());

  /** Shrinks one line of text until it fits its box, like SwiftUI's minimumScaleFactor. */
  function fit(el, box = el.parentElement) {
    el.style.fontSize = '';
    const room = box.clientWidth;
    const width = el.getBoundingClientRect().width;
    if (room && width > room) {
      const size = parseFloat(getComputedStyle(el).fontSize);
      el.style.fontSize = `${Math.max(size * 0.4, (size * room) / width) * 0.98}px`;
    }
  }

  // ---------- The phone ----------

  const screen = $('#screen');
  const daysEl = $('#days');
  const phone = $('#phone');
  const blobs = screen ? [...screen.querySelectorAll('.mesh i')] : [];
  const morph = $('#morph');
  const caption = $('#stage-caption');
  const glows = $$('.hero .glow span');
  let offset = 0;

  function dayView(off) {
    const d = addDays(today, off);
    const { p, t, n } = themeOf(d);
    const plan = PLANS[mod(off, PLANS.length)];
    const next = off < 0 ? plan.events.length : off === 0 ? plan.now : 0;
    const eyebrow = off === 0 ? `Today · Week ${weekOfYear(d)}`
      : off === 1 ? 'Tomorrow' : off === -1 ? 'Yesterday'
      : off > 1 ? `In ${off} days` : `${-off} days ago`;
    const wx = off >= 0 && off < 10 ? WEATHER[mod(off, WEATHER.length)] : null;

    const events = plan.events.map((e, i) => {
      const kind = i < next ? 'past' : i === next ? 'hero' : '';
      const live = i === next && off === 0;
      const icons = [e.video && 'video', e.bell && 'bell', e.alarm && 'alarm'].filter(Boolean).map(x => icon(x)).join('');
      return `<div class="ev ${kind}">
        <div class="row"><span class="cal" style="background:${e.dot}"></span><span class="tm">${e.t}</span>${live && e.cap ? `<span class="cap lb">${e.cap}</span>` : ''}<span class="icons">${icons}</span></div>
        <div class="ti">${esc(e.ti)}</div>
        <div class="mt">${esc(e.mt)}</div>
        ${live && e.join ? `<span class="join">${icon('video', 13)}Join</span>` : ''}
      </div>`;
    }).join('');

    const html = `
      <div class="eyebrow lb">${eyebrow}</div>
      <div class="wd-box"><span class="wd">${esc(weekdayOf(d, t.short))}</span></div>
      <div class="dline"><span class="dt">${fmt(d, { month: 'long', day: 'numeric' })}</span>${wx ? `<span class="wx">${icon(wx[0], 17)}<span>${wx[1]}°</span><span class="lo">${wx[2]}°</span></span>` : ''}</div>
      ${plan.allDay ? `<div class="chips">${plan.allDay.map(c => `<span class="chip">${esc(c)}</span>`).join('')}</div>` : ''}
      ${plan.events.length ? `<div class="events">${events}</div>` : `<div class="free ti">${FREE_LINES[mod(n, FREE_LINES.length)]}</div><div class="free-sub">Nothing on the calendar.</div>`}
      ${plan.reminders && off === 0 ? `<div class="rem-head lb">Reminders</div>${plan.reminders.map(r => `<div class="rem"><i></i>${esc(r)}</div>`).join('')}` : ''}`;
    return { d, p, t, html };
  }

  function show(next, dir) {
    if (!daysEl) return;
    const { d, p, t, html } = dayView(next);
    const el = document.createElement('div');
    el.className = `day t-${t.id}${p.boldTimes ? ' bold-times' : ''}`;
    el.style.setProperty('--ink-day', p.ink);
    el.style.setProperty('--h0', p.hues[0]);
    el.innerHTML = html;

    const old = [...daysEl.children].filter(c => !c.classList.contains('out-next') && !c.classList.contains('out-prev'));
    daysEl.appendChild(el);
    fit(el.querySelector('.wd'));
    old.forEach(o => {
      if (dir && !reduce) {
        o.classList.add(dir > 0 ? 'out-next' : 'out-prev');
        setTimeout(() => o.remove(), 700);
      } else {
        o.remove();
      }
    });
    if (dir && !reduce) el.classList.add(dir > 0 ? 'in-next' : 'in-prev');

    // The phone, the glow behind it and the headline all take on the day's look.
    screen.style.setProperty('--h0', p.hues[0]);
    screen.style.setProperty('--ink-day', p.ink);
    screen.toggleAttribute('data-light', p.light);
    blobs.forEach((b, i) => { b.style.backgroundColor = p.hues[i + 1]; });
    phone.style.setProperty('--glow', `color-mix(in srgb, ${p.pop} 60%, transparent)`);
    [p.pop, p.hues[1], p.hues[2]].forEach((c, i) => { if (glows[i]) glows[i].style.backgroundColor = c; });
    document.documentElement.style.setProperty('--pop', p.pop);

    if (morph) {
      morph.className = `morph t-${t.id}`;
      if (dir && !reduce) { void morph.offsetWidth; morph.classList.add('swap'); }
    }
    if (caption) {
      const when = next === 0 ? 'Today' : fmt(d, { weekday: 'long', month: 'long', day: 'numeric' });
      caption.innerHTML = `${when} is <b>${p.name}</b>, set in <b>${t.name}</b>`;
    }
    offset = next;
  }

  // Swipes through the next week on its own, and back to today, until someone takes over.
  let timer = 0;
  let holdUntil = 0;
  let inView = true;

  function schedule() {
    clearTimeout(timer);
    if (reduce || !inView || document.hidden) return;
    const wait = Math.max(offset === 0 ? 4200 : 2900, holdUntil - Date.now());
    timer = setTimeout(() => {
      if (offset >= 6 || offset < 0) show(0, offset < 0 ? 1 : -1);
      else show(offset + 1, 1);
      schedule();
    }, wait);
  }

  function step(to) {
    if (to < -30 || to > 60 || to === offset) return;
    holdUntil = Date.now() + 12000;
    show(to, to > offset ? 1 : -1);
    schedule();
  }

  if (phone) {
    show(0, 0);
    // Settle today's colors with fades off, then turn fades back on.
    void getComputedStyle(phone).boxShadow;
    void document.body.offsetHeight;
    document.documentElement.classList.remove('booting');
    phone.addEventListener('click', e => {
      const go = e.target.closest('[data-go]')?.dataset.go;
      if (go === 'next') step(offset + 1);
      if (go === 'prev') step(offset - 1);
      if (go === 'today') step(0);
    });

    let startX = null;
    phone.addEventListener('pointerdown', e => { startX = e.clientX; });
    phone.addEventListener('pointerup', e => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) step(offset + (dx < 0 ? 1 : -1));
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; schedule(); }, { threshold: 0.3 }).observe(phone);
    }
    document.addEventListener('visibilitychange', schedule);
    schedule();
  }

  // ---------- Today’s look ----------

  const chip = $('#today-chip');
  if (chip) {
    const { p, t } = themeOf(today);
    paint(chip.querySelector('.dot'), p);
    chip.lastElementChild.innerHTML = `Today’s look is <b>${p.name}</b>, set in <b>${t.name}</b>`;
  }

  // ---------- Palettes and type styles ----------

  const swatches = $('#swatches');
  if (swatches) {
    const todays = themeOf(today).p;
    PALETTES.forEach((p, i) => {
      const el = document.createElement('div');
      el.className = `swatch${p === todays ? ' is-today' : ''}`;
      paint(el, p);
      el.innerHTML = `<span class="k">${p === todays ? 'TODAY' : String(i + 1).padStart(2, '0')}</span><span class="n">${p.name}</span>`;
      swatches.appendChild(el);
    });
  }

  const types = $('#types');
  if (types) {
    TYPES.forEach(t => {
      const el = document.createElement('div');
      el.className = `type-card t-${t.id}`;
      paint(el, PALETTES[t.look]);
      el.innerHTML = `<div class="specimen-box"><span class="specimen">${esc(weekdayOf(today, t.short))}</span></div><div class="meta"><b>${t.name}</b><span>${t.note}</span></div>`;
      types.appendChild(el);
    });
    const refit = () => $$('.type-card .specimen').forEach(s => fit(s));
    refit();
    addEventListener('resize', refit);
  }

  // Weekday names and each day's color in the cards.
  $$('[data-weekday]').forEach(el => { el.textContent = weekdayOf(today, el.dataset.weekday === 'short'); });
  $$('#forecast > div').forEach((el, i) => {
    const d = addDays(today, i);
    el.querySelector('.d').textContent = i === 0 ? 'Today' : weekdayOf(d, true);
    el.querySelector('svg').style.color = themeOf(d).p.pop;
  });

  // ---------- Toys ----------

  // The Dynamic Island's countdown.
  const count = $('#count');
  const ring = $('#ring');
  if (count) {
    let left = 12 * 60;
    setInterval(() => {
      left = left <= 0 ? 12 * 60 : left - 1;
      count.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
      ring.style.setProperty('--p', `${(left / 1800) * 100}%`);
    }, 1000);
  }

  // Reminders to tick off.
  $$('.todo button').forEach(b => b.addEventListener('click', () => {
    b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
  }));

  // The dino roars when you poke it, and once on its own when it first shows up.
  const dino = $('#dino');
  const stage = $('#roar-stage');
  const RAWRS = ['RAWR!', 'ROAR!', 'GRAAAH!', 'RAWRRR!', 'CONQUER!'];
  let roars = 0;
  function roar() {
    if (reduce) return;
    dino.classList.remove('roaring');
    void dino.offsetWidth;
    dino.classList.add('roaring');
    const word = document.createElement('span');
    word.className = 'rawr';
    word.setAttribute('aria-hidden', 'true');
    word.textContent = RAWRS[roars++ % RAWRS.length];
    const r = dino.getBoundingClientRect();
    const s = stage.getBoundingClientRect();
    word.style.left = `${r.left - s.left + r.width * 0.9}px`;
    word.style.top = `${r.top - s.top + r.height * 0.05}px`;
    word.style.setProperty('--r', `${Math.round(Math.random() * 16 - 8)}deg`);
    stage.appendChild(word);
    setTimeout(() => word.remove(), 1200);
  }
  if (dino) {
    dino.addEventListener('click', roar);
    if ('IntersectionObserver' in window) {
      const once = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) { once.disconnect(); setTimeout(roar, 500); }
      }, { threshold: 0.6 });
      once.observe(dino);
    }
  }

  // ---------- Page ----------

  if (!phone) document.documentElement.classList.remove('booting');

  if (APP_STORE_URL) {
    $$('[data-store]').forEach(a => {
      a.href = APP_STORE_URL;
      a.removeAttribute('aria-disabled');
      a.querySelector('span').textContent = a.closest('.nav') ? 'Download' : 'Download on the App Store';
    });
  }

  const nav = $('#nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', scrollY > 8);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('shown'); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('shown'));
  }
})();

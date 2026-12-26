const UI = {
  ar: { dir:'rtl', credit:'✦ تعديل وتصميم حيدر كحيط ✦', other:'English', search:'ابحث عن لعبة أو تطبيق...', all:'الكل', games:'الألعاب', apps:'التطبيقات', game:'لعبة', app:'تطبيق', download:'⬇ تحميل', play:'▶ العب الآن', soon:'قريباً', version:'الإصدار', empty:'ماكو نتائج', footer:'◆ صُنع بواسطتي ◆', error:'صار خطأ بقراءة apps.json، تأكد من الفواصل والأقواس.' },
  en: { dir:'ltr', credit:'✦ Edited & designed by Haider Kahit ✦', other:'العربية', search:'Search games and apps...', all:'All', games:'Games', apps:'Apps', game:'Game', app:'App', download:'⬇ Download', play:'▶ Play now', soon:'Coming soon', version:'Version', empty:'No results', footer:'◆ Made by me ◆', error:'Could not read apps.json. Check the commas and brackets.' }
};
const $ = id => document.getElementById(id);
let data = null, type = 'all', lang = 'ar';
try { if (localStorage.getItem('lang') === 'en') lang = 'en'; } catch (e) {}

const tr = v => typeof v === 'string' ? v : (v && (v[lang] || v.ar || v.en)) || '';

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

function icon(item) {
  const letter = () => el('div', 'icon', tr(item.name).charAt(0));
  if (!item.icon) return letter();
  const img = el('img', 'icon');
  img.src = item.icon;
  img.alt = tr(item.name);
  img.onerror = () => img.replaceWith(letter());
  return img;
}

function render() {
  if (!data) return;
  const t = UI[lang];
  const q = $('search').value.trim().toLowerCase();
  const all = v => typeof v === 'string' ? v : Object.values(v || {}).join(' ');
  const shown = data.items.filter(i =>
    (type === 'all' || i.type === type) &&
    (all(i.name) + ' ' + all(i.description)).toLowerCase().includes(q));
  $('list').replaceChildren(...shown.map((i, n) => {
    const card = el('article');
    card.style.animationDelay = n * 0.1 + 's';
    const meta = [i.platform, i.version && t.version + ' ' + i.version, i.size].filter(Boolean).join(' • ');
    const btn = el('a', 'download', i.url ? (i.play ? t.play : t.download) : t.soon);
    if (i.url) { btn.href = i.url; if (i.play) { btn.target = '_blank'; btn.rel = 'noopener'; } } else btn.classList.add('off');
    card.append(icon(i), el('span', 'tag', t[i.type]), el('h2', 'shine', tr(i.name)),
      el('p', 'meta', meta), el('p', '', tr(i.description)), btn);
    return card;
  }));
  $('empty').hidden = shown.length > 0;
}

function applyLang() {
  const t = UI[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;
  document.querySelectorAll('[data-i]').forEach(e => e.textContent = t[e.dataset.i]);
  $('lang').textContent = t.other;
  $('search').placeholder = t.search;
  $('search').setAttribute('aria-label', t.search);
  if (data) {
    document.title = lang === 'ar' ? 'ألعاب وتطبيقات' : 'Games and Apps';
    $('site-intro').textContent = tr(data.intro);
  }
  render();
}

$('lang').onclick = () => {
  lang = lang === 'ar' ? 'en' : 'ar';
  try { localStorage.setItem('lang', lang); } catch (e) {}
  applyLang();
};
$('search').oninput = render;
document.querySelectorAll('nav button').forEach(b => b.onclick = () => {
  document.querySelector('nav .active').classList.remove('active');
  b.classList.add('active');
  type = b.dataset.type;
  render();
});

applyLang();
fetch('apps.json').then(r => r.json()).then(d => { data = d; applyLang(); })
  .catch(() => { $('list').textContent = UI[lang].error; });

// floating gold dust
const c = $('dust'), x = c.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const dots = Array.from({length: 60}, () => ({x:Math.random(), y:Math.random(), r:Math.random()*1.8+.4, s:Math.random()*.0007+.0002}));
function draw() {
  if (c.width !== innerWidth || c.height !== innerHeight) { c.width = innerWidth; c.height = innerHeight; }
  x.clearRect(0, 0, c.width, c.height);
  x.fillStyle = '#d4af3799';
  for (const d of dots) {
    d.y -= d.s; if (d.y < 0) d.y = 1;
    x.beginPath(); x.arc(d.x*c.width, d.y*c.height, d.r, 0, 7); x.fill();
  }
  if (!calm) requestAnimationFrame(draw);
}
draw();

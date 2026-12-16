{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let lang = 'fr';
try { lang = localStorage.getItem('ad-lang') || 'fr'; } catch (e) {}
if (!UI[lang]) lang = 'fr';
const T = () => UI[lang];
const L = o => esc(o[lang] ?? o.fr);
const pub = () => ARTICLES.filter(a => a.status === 'publie');
const dos = id => DOSSIERS.find(d => d.id === id);
const fmtDate = d => new Date(d + 'T12:00:00').toLocaleDateString(lang === 'ar' ? 'ar-MA' : lang, { day: 'numeric', month: 'long', year: 'numeric' });
const pages = ['home', 'articles', 'dossiers', 'outils', 'aliments', 'a-propos', 'contact'];

const hero = `<img class="hlogo" src="logo-white.png" alt="ARIB DIETS">`;

const artCard = a => { const d = dos(a.dossier); return `<a class="card" href="#article-${esc(a.id)}">
  <div class="band" style="background:${d.color}">${L(d.title)}</div>
  <div class="in"><h3>${L(a.title)}</h3><p>${L(a.summary)}</p><span class="meta">${fmtDate(a.date)} · ${a.minutes} ${esc(T().minutes)}</span></div></a>`; };
const dosCard = d => `<a class="card dcard" href="#dossier-${esc(d.id)}"><div class="band" style="background:${d.color}">${L(d.title)}</div><div class="in"><p>${L(d.text)}</p><span class="meta">${pub().filter(a => a.dossier === d.id).length} ${esc(T().nav.articles.toLowerCase())}</span></div></a>`;
const tools = () => `<div class="grid">${TOOLS.map(t => `<a class="tool" href="#outil-${esc(t.id)}"><span><b>${L(t.title)}</b>${t.desc ? `<small>${L(t.desc)}</small>` : ''}</span><span class="go" aria-hidden="true">${lang === 'ar' ? '←' : '→'}</span></a>`).join('')}</div>`;
const note = () => `<p class="note">${esc(T().sample)}</p>`;

const views = {
  home: () => { const t = T(); return `
  <div class="hero"><div class="wrap"><div><h1>${esc(t.heroTitle)}</h1><p>${esc(t.heroText)}</p>
    <div class="btns"><a class="btn a" href="#articles">${esc(t.heroCta)}</a><a class="btn b" href="#contact">${esc(t.heroCta2)}</a></div></div>${hero}</div></div>
  <div class="pillars"><div class="wrap">${t.pillars.map(p => `<div><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></div>`).join('')}</div></div>
  <section class="wrap"><div class="shead"><h2>${esc(t.latest)}</h2><a class="btn n" href="#articles">${esc(t.allArticles)}</a></div>
    <div class="grid">${pub().slice(0, 3).map(artCard).join('')}</div>${note()}</section>
  <section class="alt"><div class="wrap"><div class="shead"><div><h2>${esc(t.dossiersTitle)}</h2><p>${esc(t.dossiersIntro)}</p></div></div>
    <div class="grid">${DOSSIERS.slice(0, 6).map(dosCard).join('')}</div></div></section>
  <section class="wrap"><div class="shead"><div><h2>${esc(t.toolsTitle)}</h2><p>${esc(t.toolsIntro)}</p></div></div>${tools()}</section>
  <section class="alt"><div class="wrap shead"><div><h2>${esc(t.foodsTitle)}</h2><p>${esc(t.foodsIntro)}</p></div><a class="btn a" href="#aliments">${esc(t.foodsCta)}</a></div></section>`; },
  articles: () => `<section class="wrap"><h1>${esc(T().nav.articles)}</h1><div class="grid">${pub().map(artCard).join('')}</div>${note()}</section>`,
  dossiers: () => `<section class="wrap"><h1>${esc(T().dossiersTitle)}</h1><p class="meta">${esc(T().dossiersIntro)}</p><div class="grid">${DOSSIERS.map(dosCard).join('')}</div></section>`,
  outils: () => `<section class="wrap"><h1>${esc(T().toolsTitle)}</h1><p>${esc(T().toolsIntro)}</p>${tools()}</section>`,
  'a-propos': () => { const t = T(); return `<section class="wrap two"><div><img src="logo.png" alt="" style="height:120px"><h1>${esc(t.aboutTitle)}</h1><p>${esc(t.aboutText)}</p>
    <p><b>${esc(t.specialties)}</b></p>
    ${t.cv.map(([h, items], k) => `<h3 class="cvh">${esc(h)}</h3><ul class="cv">${items.map((x, i) => `<li>${esc(x)}${k === 3 ? ` <a href="${CERT_LINKS[i]}" target="_blank" rel="noopener">${esc(t.verify)}</a>` : ''}</li>`).join('')}</ul>`).join('')}
    <div class="kv">${t.aboutFields.map(f => `<div><b>${esc(f[0])}</b><span>${esc(f[1])}</span></div>`).join('')}</div></div>
    <div class="box"><h2>${esc(t.aboutMethod)}</h2><ul>${t.aboutMethodList.map(x => `<li><p>${esc(x)}</p></li>`).join('')}</ul></div></section>`; },
  contact: () => { const t = T(), f = t.f; return `<section class="wrap two"><div><h1>${esc(t.contactTitle)}</h1><p>${esc(t.contactIntro)}</p>
    <form id="rdv"><label>${esc(f.name)}<input id="f-name" required autocomplete="name"></label>
    <label>${esc(f.phone)}<input id="f-phone" type="tel" required autocomplete="tel"></label>
    <label>${esc(f.email)}<input id="f-email" type="email" autocomplete="email"></label>
    <label>${esc(f.reason)}<select id="f-reason">${f.reasons.map(r => `<option>${esc(r)}</option>`).join('')}</select></label>
    <label>${esc(f.msg)}<textarea id="f-msg" rows="4"></textarea></label>
    <button class="btn a" type="submit">${esc(f.send)}</button><div id="sent"></div></form></div>
    <div><div class="box"><h2>${esc(t.coords)}</h2><p><a href="tel:+212665202455">${esc(t.phone)}</a></p><p><a href="tel:+212535971500">${esc(t.phone2)}</a></p><p>${esc(t.address)}</p><p>${esc(t.hours)}</p></div></div></section>`; },
  relecture: () => { const t = T(); return `<section class="wrap"><h1>${esc(t.review)}</h1><p>${esc(t.reviewIntro)}</p>
    <table class="stack"><thead><tr><th>${esc(t.nav.articles)}</th><th>${esc(t.nav.dossiers)}</th><th>Statut</th></tr></thead><tbody>
    ${ARTICLES.map(a => `<tr><td><a href="#article-${esc(a.id)}">${L(a.title)}</a></td><td>${L(dos(a.dossier).title)}</td><td><span class="tag ${a.status === 'publie' ? '' : a.status === 'a-valider' ? 'v' : 's'}">${esc(t.status[a.status])}</span></td></tr>`).join('')}
    </tbody></table></section>`; }
};

const article = id => { const a = ARTICLES.find(x => x.id === id); if (!a) return views.articles(); const t = T(), d = dos(a.dossier);
  return `<section class="wrap"><article class="art"><a class="back" href="#articles">${lang === 'ar' ? '→' : '←'} ${esc(t.back)}</a>
  ${a.status !== 'publie' ? `<p><span class="tag v">${esc(t.status[a.status])}</span></p>` : ''}
  <p><a class="tag" style="background:${d.color};text-decoration:none" href="#dossier-${esc(d.id)}">${L(d.title)}</a></p>
  <h1>${L(a.title)}</h1><p class="meta">${fmtDate(a.date)} · ${a.minutes} ${esc(t.minutes)}</p><p class="lead">${L(a.summary)}</p>
  ${(a.body[lang] || a.body.fr).map(p => `<p>${esc(p)}</p>`).join('')}
  ${(a.points[lang] || []).length ? `<div class="sum"><b>${esc(t.keyPoints)}</b><ul>${a.points[lang].map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>` : ''}
  ${a.refs.length ? `<div class="refs"><h3>${esc(t.refs)}</h3><ol>${a.refs.map(r => `<li>${esc(r)}</li>`).join('')}</ol></div>` : ''}
  ${note()}</article></section>`; };
const dossier = id => { const d = dos(id); if (!d) return views.dossiers(); const list = pub().filter(a => a.dossier === id);
  return `<div class="hero" style="background:${d.color}"><div class="wrap" style="display:block"><h1>${L(d.title)}</h1><p>${L(d.text)}</p></div></div>
  <section class="wrap"><h2>${esc(T().inDossier)}</h2>${list.length ? `<div class="grid">${list.map(artCard).join('')}</div>` : `<p>${esc(T().noArticle)}</p>`}</section>`; };

function chrome() {
  const t = T();
  document.documentElement.lang = lang; document.documentElement.dir = t.dir;
  const links = pages.map(p => `<a href="#${p}" data-p="${p}">${esc(t.nav[p])}</a>`).join('');
  $('#nav').innerHTML = links; $('#fnav').innerHTML = links;
  $('#langs').innerHTML = ['ar', 'fr', 'en'].map(l => `<button data-l="${l}" class="${l === lang ? 'on' : ''}" aria-pressed="${l === lang}">${l === 'ar' ? 'ع' : l.toUpperCase()}</button>`).join('');
  $('#ftxt').textContent = t.footer;
  $('#fcopy').textContent = `© ${new Date().getFullYear()} ARIB DIETS · ${t.preview}`;
}
function render() {
  const h = location.hash.slice(1) || 'home';
  let html;
  if (h.startsWith('article-')) html = article(h.slice(8));
  else if (h.startsWith('dossier-')) html = dossier(h.slice(8));
  else if (window.ALIMENTS && ALIMENTS.match(h)) html = ALIMENTS.view(h, lang);
  else if (h.startsWith('outil-')) html = (window.TOOLKIT && TOOLKIT.view(h.slice(6), lang, TOOLS.find(t => t.id === h.slice(6)))) || views.outils();
  else html = (views[h] || views.home)();
  $('#app').innerHTML = html;
  const cur = h.startsWith('alim') ? 'aliments' : h.startsWith('article-') ? 'articles' : h.startsWith('dossier-') ? 'dossiers' : h.startsWith('outil-') ? 'outils' : h;
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.p === cur));
  $('#nav').classList.remove('open');
  if (window.TOOLKIT) TOOLKIT.bind(lang);
  if (window.ALIMENTS) ALIMENTS.bind(lang);
  if (!h.startsWith('aliment-')) document.title = 'ARIB DIETS';
  const form = $('#rdv');
  if (form) form.addEventListener('submit', e => { e.preventDefault(); const s = $('#sent'); s.className = 'ok'; s.textContent = T().sent; });
}
$('#langs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; lang = b.dataset.l; try { localStorage.setItem('ad-lang', lang); } catch (x) {} chrome(); render(); });
$('#burger').addEventListener('click', () => { const n = $('#nav'); n.classList.toggle('open'); $('#burger').setAttribute('aria-expanded', n.classList.contains('open')); });
addEventListener('hashchange', () => { render(); scrollTo(0, 0); });
chrome(); render();
}

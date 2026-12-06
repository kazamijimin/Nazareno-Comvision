import './styles.css';
import { course, labs } from './labs.js';
import { completedWork } from './completed-work.js';

const BASE = import.meta.env.BASE_URL;
const asset = (path) => `${BASE}${path.replace(/^\.\//, '')}`;
const esc = (value = '') => String(value)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&#039;');
const list = (items = []) => items.map((item) => `<li>${esc(item)}</li>`).join('');
document.documentElement.dataset.theme = localStorage.getItem('nazareno-comvision-theme') === 'dark' ? 'dark' : 'light';

function nav(active = 'overview') {
  return `<header class="site-head"><a class="brand" href="#/overview"><span class="brand-symbol">N<span>·</span></span><span><b>Nazareno</b><small>COMVISION / CSST106</small></span></a><nav class="head-nav" aria-label="Main navigation"><a class="${active === 'overview' ? 'active' : ''}" href="#/overview">Notebook</a><a class="${active === 'activities' ? 'active' : ''}" href="#/activities">Activities <span>${labs.length}</span></a><a class="${active === 'notes' ? 'active' : ''}" href="#/notes">Source notes</a></nav><button class="theme-toggle" type="button" data-theme-toggle><span aria-hidden="true">◐</span><span data-theme-text>Dark mode</span></button></header>`;
}
function footer() {
  return `<footer class="footer"><span>${esc(course.code)} / ${esc(course.title)}</span><span>${esc(course.section)} · AY ${esc(course.academicYear)}</span><a href="#/overview">Back to top ↑</a></footer>`;
}
function specimen() {
  return `<svg class="hero-specimen" viewBox="0 0 560 420" role="img" aria-label="Computer vision contour illustration"><defs><linearGradient id="field" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b9d5c7"/><stop offset="1" stop-color="#547d77"/></linearGradient><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#eff4e9" stroke-opacity=".28"/></pattern></defs><rect x="22" y="20" width="516" height="370" fill="#d9e1d7"/><rect x="38" y="36" width="484" height="338" fill="url(#field)"/><path d="M38 280 143 161l82 82 102-133 81 101 114-69v232H38Z" fill="#426861"/><path d="M38 315c85-41 154-34 229-11 87 27 154-41 255-7v77H38Z" fill="#284943"/><path d="M294 374c5-103-2-175-17-224m12 124c36-51 68-79 119-96m-126 93c-37-33-70-49-112-54" fill="none" stroke="#e7c45d" stroke-width="5" stroke-linecap="round"/><path d="M282 155c-16-47-50-67-90-63 12-36 45-53 79-37 26-42 80-39 101 3 39-12 72 13 70 48 31 14 39 45 21 73-49 13-137 6-181-24Z" fill="#3c6c55"/><rect x="38" y="36" width="484" height="338" fill="url(#grid)"/><circle cx="298" cy="227" r="52" fill="none" stroke="#f0c557"/><path d="M298 160v134M231 227h134" stroke="#f0c557"/><path d="M18 46V20h27M513 20h27v27M18 363v27h27m468 0h27v-27" fill="none" stroke="#315fe9" stroke-width="3"/></svg>`;
}
function indexPage(active = 'overview') {
  const rows = labs.map((lab, i) => `<a class="lab-row" href="#/lab/${lab.id}" data-lab-row data-search="${esc([lab.title, lab.theme, lab.description, lab.weeks].join(' ').toLowerCase())}"><span class="row-number">${String(i + 1).padStart(2, '0')}</span><span class="row-main"><strong>${esc(lab.title)}</strong><small>${esc(lab.description)}</small></span><span class="row-theme">${esc(lab.theme)}</span><span class="row-week">${esc(lab.weeks)}</span><span class="row-open" aria-label="Open ${esc(lab.title)}">↗</span></a>`).join('');
  return `${nav(active)}<main><section class="hero" id="overview"><div class="hero-copy"><p class="overline"><span class="overline-square"></span> ${esc(course.code)} / FIELD NOTEBOOK</p><h1>Look closer.<br><em>Read the image.</em></h1><p class="hero-intro">Seven completed lab reports, brought together in one notebook. Read each activity’s reported results, answers, conclusions, and any limits the report records.</p><div class="hero-byline"><span class="byline-avatar">RCBN</span><span><b>${esc(course.student)}</b><small>${esc(course.section)} · ${esc(course.term)}, AY ${esc(course.academicYear)}</small></span></div><a class="hero-link" href="#/activities">Browse the seven activities <span>↓</span></a></div><div class="hero-visual">${specimen()}<span class="visual-label label-top">SPECIMEN 01 / CONTOUR FIELD</span><span class="visual-label label-bottom">RGB → GRADIENT → SHAPE</span><span class="visual-coordinate">X 298 / Y 227</span></div><div class="hero-footnote">SEVEN REPORTS.<br>ONE FIELD NOTEBOOK.</div></section><section class="method-strip"><div><b>07</b><span>ANSWERED<br>ACTIVITIES</span></div><i></i><div><b>07</b><span>REPORTS<br>IN THE INDEX</span></div><i></i><div><b>07</b><span>SUPPLIED<br>DOCX FILES</span></div><div class="method-note">Only the seven activities supplied<br>for this portfolio are listed.</div></section><section class="activity-section" id="activities"><div class="section-head"><div><p class="overline">01 / ACTIVITY INDEX</p><h2>Seven completed studies.</h2></div><label class="search-field"><span>⌕</span><input type="search" id="activity-search" placeholder="Search the studies" aria-label="Search activities"><kbd>/</kbd></label></div><div class="list-head"><span>NO.</span><span>STUDY / REPORTED WORK</span><span>METHOD</span><span>SEQUENCE</span><span></span></div><div class="lab-list">${rows}</div><div class="empty-message" hidden>No activity matches that search.</div></section><section class="source-note" id="notes"><div><p class="overline">02 / SOURCE NOTES</p><h2>Answers included.<br><em>Limits preserved.</em></h2></div><div class="note-copy"><p>This notebook contains the seven activities from the supplied reports. Each page presents the reported answers and conclusions.</p><p>Where a report says a dataset or model run was not completed, or a result applies only to a synthetic example, that limitation remains visible.</p><a href="https://github.com/kazamijimin/comvision" target="_blank" rel="noreferrer">Original source repository ↗</a></div></section></main>${footer()}`;
}
function detailPage(lab) {
  const i = labs.findIndex((item) => item.id === lab.id);
  const previous = labs[i - 1];
  const next = labs[i + 1];
  const work = completedWork[lab.id];
  const source = Boolean(lab.sourcePath && lab.sourcePdfPath);
  return `${nav('activities')}<main class="detail-page"><div class="detail-breadcrumb"><a href="#/activities">← All seven activities</a><span>ACTIVITY ${String(i + 1).padStart(2, '0')} / 07</span></div><header class="detail-hero"><p class="overline">${esc(lab.theme)} / ${esc(lab.weeks)} / ANSWERED REPORT</p><h1>${esc(lab.title)}<span>.</span></h1><p>${esc(lab.description)}</p><div class="detail-meta"><span>${esc(course.code)}</span><span>${esc(course.section)}</span><span>COMPLETED ACTIVITY</span></div></header><div class="detail-grid"><div class="detail-content"><section class="content-block"><p class="block-label">01 / STUDY</p><h2>What the activity covered.</h2><p>${esc(lab.objective)}</p><p>${esc(lab.background)}</p></section><section class="content-block"><p class="block-label">02 / REPORTED RESULTS</p><h2>What the report records.</h2><p class="reported-result">${esc(work.result)}</p>${work.caveats.length ? `<div class="report-caveats"><p class="block-label">LIMITS NOTED</p><ul>${list(work.caveats)}</ul></div>` : ''}</section><section class="content-block answer-section"><p class="block-label">03 / ANSWERED QUESTIONS</p><h2>Responses from the report.</h2><div class="answer-list">${work.questions.map((qa, n) => `<article class="answer-pair"><span class="answer-number">${String(n + 1).padStart(2, '0')}</span><div><h3>${esc(qa.question)}</h3><p>${esc(qa.answer)}</p></div></article>`).join('')}</div></section><section class="conclusion-block"><p class="block-label">04 / CONCLUSION</p><h2>What the activity showed.</h2><p>${esc(work.conclusion)}</p></section></div><aside class="detail-aside"><section class="source-card"><p class="block-label">ANSWERED ACTIVITY FILE</p><h2>Read the supplied report.</h2><p>The DOCX contains the activity work and responses used for this page.</p>${source ? `<a class="source-button" href="${esc(asset(lab.sourcePdfPath))}" target="_blank" rel="noreferrer">View reference PDF <span>↗</span></a><a class="source-button secondary" href="${esc(asset(lab.sourcePath))}" download>Download supplied DOCX <span>↓</span></a>` : ''}<p class="source-note">${esc(lab.sourceNote)}</p></section></aside></div><nav class="detail-pagination" aria-label="Activity navigation">${previous ? `<a href="#/lab/${previous.id}"><small>← PREVIOUS ACTIVITY</small><b>${esc(previous.title)}</b></a>` : '<span></span>'}<span>${String(i + 1).padStart(2, '0')} / 07</span>${next ? `<a class="next" href="#/lab/${next.id}"><small>NEXT ACTIVITY →</small><b>${esc(next.title)}</b></a>` : '<span></span>'}</nav></main>${footer()}`;
}
function bind() {
  document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('nazareno-comvision-theme', theme);
    document.querySelector('[data-theme-text]').textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  });
  const search = document.querySelector('#activity-search');
  search?.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll('[data-lab-row]').forEach((row) => {
      row.hidden = !row.dataset.search.includes(query);
      if (!row.hidden) shown += 1;
    });
    document.querySelector('.empty-message').hidden = shown !== 0;
  });
}
function route() {
  const path = location.hash.replace(/^#\/?/, '');
  const match = path.match(/^lab\/(\d+)$/);
  const lab = match && labs.find((item) => item.id === match[1]);
  if (lab) {
    document.body.innerHTML = detailPage(lab);
    bind();
    window.scrollTo(0, 0);
    return;
  }
  const anchor = ['activities', 'notes'].includes(path) ? path : 'overview';
  document.body.innerHTML = indexPage(anchor);
  bind();
  if (anchor === 'overview') window.scrollTo(0, 0);
  else requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
}
window.addEventListener('hashchange', route);
route();

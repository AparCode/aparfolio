/* Content lives in data.js, videos.js and collections.js. The featured write-ups are in index.html.
   Both modes are rendered once; CSS shows the active one through [data-mode] and [data-for]. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const all = selector => [...document.querySelectorAll(selector)];
  function h(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    children.flat(Infinity).forEach(child => { if (child != null && child !== false) node.append(child); });
    return node;
  }
  // `context` keeps repeated link text ("Source") distinct for screen readers.
  const external = (label, href, context = '') => h('a', {href, target:'_blank', rel:'noopener noreferrer'}, label,
    h('span', {class:'sr-only'}, ` (${context ? context + ', ' : ''}opens in a new tab)`));
  const youtube = id => 'https://www.youtube.com/watch?v=' + id;
  const mediaUrl = m => m.type === 'youtube' ? youtube(m.id) : m.type === 'vimeo' ? 'https://vimeo.com/' + m.id : m.src;
  const projectById = id => PROJECTS.find(p => p.id === id);
  const trackById = id => MUSIC_TRACKS.find(t => t.id === id);
  const categoryLabel = id => ({all:'All', gfx:'Graphics'})[id] || CATEGORIES.find(c => c.id === id)?.label || id;

  /* Snowflakes: index.html holds the artwork as <symbol>s. */
  function svg(tag, attrs) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  }
  function flake(className) {
    const node = svg('svg', {class:className, 'aria-hidden':'true'});
    node.append(svg('use', {href:'#flake'}));
    return node;
  }
  // The section marker gains one arm per section.
  all('.marker').forEach(marker => {
    marker.setAttribute('viewBox', '-200 -200 400 400');
    for (let i = 0; i < 6; i++) marker.append(svg('use', {href:'#arm', x:-200, y:-200, width:400, height:400, transform:`rotate(${i * 60})`, class:i < Number(marker.dataset.arms) ? '' : 'faint'}));
  });
  all('.tally [data-hits]').forEach(row => {
    const hits = Number(row.dataset.hits);
    row.append(h('span', {class:'tally-flakes'}, Array.from({length:20}, (_, i) => flake(i < hits ? 'hit' : 'miss'))), h('span', {}, `${hits} of 20`));
  });

  /* Dates */
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const monthPattern = months.join('|');
  const dated = p => p.date || p.context;
  // Sort by the last year and month in the supplied range: the completion date.
  const projectYear = p => Number(dated(p).match(/20\d{2}/g)?.at(-1) || 0);
  const projectMonth = p => months.indexOf(dated(p).match(new RegExp(monthPattern, 'g'))?.at(-1)) + 1;
  const orderedProjects = [...PROJECTS].sort((a, b) => projectYear(b) - projectYear(a) || projectMonth(b) - projectMonth(a));
  function projectDate(p) {
    const m = dated(p).match(new RegExp(`(?:(${monthPattern})(?: (20\\d{2}))?\\s?–\\s?)?(${monthPattern}) (20\\d{2})`));
    if (!m) return '';
    const [, from, fromYear, to, toYear] = m;
    return `${from ? from + (fromYear && fromYear !== toYear ? ` ${fromYear} – ` : '–') : ''}${to} ${toYear}`;
  }
  const projectContext = p => p.date && !p.context.includes(p.date) ? `${p.context} · ${p.date}` : p.context;
  const trackDate = track => { const [year, month] = track.published.split('-'); return `${months[month - 1]} ${year}`; };
  all('[data-project-date]').forEach(node => { node.textContent = projectDate(projectById(node.dataset.projectDate)); });

  /* Project cards. Each has a small copy of its logo in images/winter/logos; the original is the fallback. */
  function logo(p, className = '') {
    const image = h('img', {src:p.thumb.replace('images/logo/', 'images/winter/logos/').replace(/\.png$/, '.webp'), alt:'', width:76, height:82, loading:'lazy', decoding:'async', class:className});
    image.addEventListener('error', () => { image.src = p.thumb; }, {once:true});
    return image;
  }
  const projectButton = (p, withSummary) => h('button', {type:'button', class:'project', 'data-project':p.id, 'aria-haspopup':'dialog'},
    logo(p), h('span', {class:'project-name'}, p.title), h('span', {class:'date'}, projectDate(p)), withSummary && h('span', {class:'project-summary'}, p.summary));

  $('alsoFeatured').append(...FEATURED_IDS.slice(3).map(id => h('li', {}, projectButton(projectById(id), false))));

  // One layer per year; the oldest years share the deepest one.
  const oldYears = [...new Set(orderedProjects.map(projectYear))].slice(3);
  const layers = new Map();
  orderedProjects.forEach(p => {
    const year = projectYear(p), key = oldYears.includes(year) ? `${oldYears.at(-1)} to ${oldYears[0]}` : String(year);
    layers.set(key, [...(layers.get(key) || []), p]);
  });
  $('projectLayers').append(...[...layers].map(([label, projects]) => h('div', {class:'wrap layer'}, h('h3', {class:'layer-year'}, label),
    h('ul', {}, projects.map(p => h('li', {'data-categories':p.cats.join(' ')}, projectButton(p, true)))))));
  function filterProjects(category) {
    let shown = 0;
    all('.layer').forEach(layer => {
      const items = [...layer.querySelectorAll('li')];
      items.forEach(item => { item.hidden = category !== 'all' && !item.dataset.categories.split(' ').includes(category); });
      const visible = items.filter(item => !item.hidden).length;
      layer.hidden = !visible;
      shown += visible;
    });
    all('#projectFilters button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
    $('projectCount').textContent = `${shown} projects shown`;
  }
  $('projectFilters').append(...CATEGORIES.map(({id}) => {
    const count = PROJECTS.filter(p => id === 'all' || p.cats.includes(id)).length;
    const button = h('button', {type:'button', 'data-category':id, 'aria-pressed':String(id === 'all'), 'aria-controls':'projectLayers'}, categoryLabel(id) + ' ', h('span', {}, String(count)));
    button.addEventListener('click', () => filterProjects(id));
    return button;
  }));

  /* Project details */
  function videoPreview(id, fallbackTitle) {
    const video = VIDEOS[id];
    if (!video) return null;
    return h('a', {class:'video', href:youtube(id), target:'_blank', rel:'noopener noreferrer'},
      h('img', {src:video.thumbnail, alt:'', width:480, height:360, loading:'lazy', decoding:'async'}),
      h('span', {}, `Watch ${video.title || fallbackTitle} ↗`, h('span', {class:'sr-only'}, ' (YouTube, opens in a new tab)')));
  }
  const figure = media => /\.gif$/i.test(media.src) ? null : h('figure', {}, h('img', {src:media.src, alt:media.alt || '', loading:'lazy'}), media.alt && h('figcaption', {'aria-hidden':'true'}, media.alt));
  const detailList = (title, items) => items?.length ? h('section', {}, h('h3', {}, title), h('ul', {}, items.map(text => h('li', {}, text)))) : null;
  function openProject(p) {
    const media = p.media || [], videos = media.filter(m => m.type === 'youtube');
    const links = [p.repo && external('Source ↗', p.repo, p.title), p.demo && external('Project website ↗', p.demo, p.title),
      ...media.filter(m => m.type !== 'youtube' && m.type !== 'image').map(m => external((m.label || 'Watch the demo') + ' ↗', mediaUrl(m))),
      ...media.filter(m => m.type === 'image' && /\.gif$/i.test(m.src)).map(m => external('Open the animated demo ↗', m.src))].filter(Boolean);
    $('projectDetailBody').replaceChildren(...[
      h('div', {class:'detail-bar'}, h('p', {}, projectContext(p)), h('button', {class:'close', type:'button', 'data-close':''}, 'Close')),
      h('div', {class:'detail-intro'}, h('img', {src:p.thumb, alt:p.thumbAlt || `${p.title} project logo`, width:200, height:217}),
        h('div', {}, h('h2', {id:'projectDetailTitle'}, p.title), h('p', {}, p.description), links.length ? h('p', {class:'links'}, links) : null)),
      h('div', {class:'detail-columns'}, detailList('My contribution', p.contributions), detailList('Outcome', p.outcomes), detailList('Evaluation', p.metrics),
        p.verificationNote && h('section', {}, h('h3', {}, 'What it doesn’t show'), h('p', {}, p.verificationNote)),
        h('section', {}, h('h3', {}, p.skillsLabel || 'Tools'), h('p', {}, p.skills.join(', ')))),
      ...media.filter(m => m.type === 'image').map(figure),
      videos.length ? h('section', {class:'detail-videos'}, h('h3', {}, 'Watch the project'), videos.map(v => videoPreview(v.id, v.label))) : null].filter(Boolean));
    $('projectDetail').showModal();
    $('projectDetail').scrollTop = 0;
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-project]');
    if (button) openProject(projectById(button.dataset.project));
  });

  /* Experience. Music entries stay in Music mode, so that group is titled by what is actually shown. */
  const experience = (entry, level) => h('article', {class:'job'}, h('div', {}, h(level, {}, entry.org), h('p', {}, entry.role), h('p', {class:'date'}, entry.when)),
    h('ul', {}, entry.bullets.map(text => h('li', {}, text))));
  const techEntries = EXPERIENCE.filter(e => e.kind !== 'music');
  const work = techEntries.filter(e => e.kind === 'work'), other = techEntries.filter(e => e.kind !== 'work');
  $('experienceContent').append(h('p', {class:'education'}, 'Rochester Institute of Technology, B.S. and M.S. in Computer Science, graduated May 2026'), ...work.map(e => experience(e, 'h3')), h('h3', {class:'group-title'}, 'Research and leadership'), h('div', {class:'job-grid'}, other.map(e => experience(e, 'h4'))));
  $('performanceContent').append(...[...EXPERIENCE.filter(e => e.kind === 'music'), {org:'XRLive: Under the Sea', when:'RIT, Frameless Symposium', role:'Composition and interactive visuals (team project)',
    bullets:['Composed the music and six categories of sound effects in Ableton for our underwater-themed interactive projection.', 'Created TouchDesigner fabric and brush simulations; the wider projection, shadow, and ripple systems were team work.']}].map(e => experience(e, 'h3')));

  /* Skills */
  const musicSkills = [
    {group:'Production', items:['Ableton','Remixing','Mashups']},
    {group:'Composition', items:['Original music','Sound effects','Music for XR experiences']},
    {group:'Performance', items:['Piano','Orchestral ensemble','Video-game music']}
  ];
  const skillList = groups => groups.map(s => h('div', {}, h('dt', {}, s.group), h('dd', {}, s.items.join(', '))));
  $('skillsContent').append(...skillList(SKILLS));
  $('musicSkills').append(...skillList(musicSkills));

  /* Music */
  const featured = trackById(FEATURED_TRACK_ID);
  $('oceanStory').textContent = featured.note;
  $('oceanDate').textContent = trackDate(featured);
  all('[data-track-count]').forEach(node => { node.textContent = MUSIC_TRACKS.length; });
  const topTracks = TOP_TRACK_IDS.map(trackById);
  $('topTracks').append(...topTracks.map(track => {
    const link = external(h('span', {class:'window-title'}, track.title), youtube(track.id));
    link.prepend(h('img', {src:VIDEOS[track.id].thumbnail, alt:'', width:480, height:270, loading:'lazy', decoding:'async'}));
    return h('li', {}, link, h('p', {class:'date'}, trackDate(track)));
  }));
  $('trackList').append(...MUSIC_TRACKS.map(track => h('li', {}, h('h3', {}, external(track.title, youtube(track.id))), h('p', {class:'date'}, trackDate(track)), h('p', {}, track.note))));

  /* Links and archive */
  const profileLinks = () => [external('GitHub ↗', PROFILE.github), external('LinkedIn ↗', PROFILE.linkedin), external('YouTube ↗', PROFILE.youtube), external('Linktree ↗', PROFILE.linktree), h('a', {href:PROFILE.resume}, 'Resume ↗')];
  $('contactLinks').append(...profileLinks());
  $('menuLinks').append(...profileLinks());
  $('archiveGrid').append(...PORTFOLIO_ARCHIVE.map(entry => {
    const preview = h('img', {src:entry.image, alt:`${entry.name} portfolio screenshot`, loading:'lazy', decoding:'async', width:1265, height:712});
    preview.addEventListener('error', () => preview.replaceWith(h('p', {}, 'Screenshot unavailable')), {once:true});
    return h('li', {}, preview, external(`${entry.name} ↗`, entry.url, 'earlier Aparfolio'));
  }));

  /* Dialogs: native <dialog> supplies Escape, focus containment and focus return. */
  $('menuButton').addEventListener('click', () => $('menu').showModal());
  [$('menu'), $('projectDetail')].forEach(dialog => dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.closest('[data-close], nav a')) dialog.close();
  }));

  /* Mode. Every fresh visit starts in Tech; the choice is not stored. */
  const switcher = $('modeSwitch');
  switcher.addEventListener('click', () => {
    const music = document.documentElement.dataset.mode !== 'music';
    document.documentElement.dataset.mode = music ? 'music' : 'tech';
    switcher.setAttribute('aria-checked', String(music));
    document.querySelector('meta[name=theme-color]').content = music ? '#1b0a2b' : '#a9d3f3';
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    scrollTo({top:0, behavior:'instant'});
    $('modeStatus').textContent = `${music ? 'Music' : 'Tech'} mode selected. Portfolio content updated.`;
    document.dispatchEvent(new Event('modechange'));
  });

  /* Header: transparent over the scene, solid once the page scrolls. The nav marks the section in view. */
  const navLinks = all('.main-nav a[href^="#"]'), sections = all('main section[id]');
  const navTarget = {projects:'featured', archive:'skills', tracks:'mystical-ocean'};
  function onScroll() {
    $('siteHeader').classList.toggle('solid', scrollY > 24);
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const current = sections.filter(s => s.offsetParent && (atEnd || s.getBoundingClientRect().top < innerHeight * .35)).at(-1)?.id;
    navLinks.forEach(a => a.hash === '#' + (navTarget[current] || current) ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
  }
  addEventListener('scroll', onScroll, {passive:true});
  addEventListener('resize', onScroll);
  document.addEventListener('modechange', onScroll);
  onScroll();
})();

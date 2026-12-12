/* Content is kept in data.js; these renderers are shared by both modes. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  function h(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    children.flat().forEach(child => { if (child != null) node.append(child); });
    return node;
  }
  const link = (label, href, className = '') => h('a', {href, class: className}, label);
  const external = (label, href) => h('a', {href, target: '_blank', rel: 'noopener noreferrer'}, label);
  let activeCategory = 'all';
  const categoryLabel = id => id === 'gfx' ? 'Graphics' : id === 'music' ? 'Music Tech' : id === 'apps' ? 'Apps & Data' : CATEGORIES.find(c => c.id === id)?.label || id;
  function videoPreview(id, fallbackTitle) {
    const video = VIDEOS[id];
    if (!video) return null;
    const preview = external('', 'https://www.youtube.com/watch?v=' + id);
    preview.className = 'video-preview';
    preview.setAttribute('aria-label', `Watch ${video.title || fallbackTitle} on YouTube (opens in a new tab)`);
    preview.append(h('img', {src:video.thumbnail, alt:`Video thumbnail: ${video.title || fallbackTitle}`, width:480, height:360, loading:'lazy', decoding:'async'}),
      h('span', {class:'video-play','aria-hidden':'true'}, '▶'));
    return preview;
  }
  function videoCard(p, video) {
    return h('article', {class:'video-card'}, videoPreview(video.id, video.label),
      h('h4', {}, external(VIDEOS[video.id]?.title || video.label, 'https://www.youtube.com/watch?v=' + video.id)),
      h('p', {}, p.summary));
  }
  function openProject(p) {
    $('projectDetailTitle').textContent = p.title;
    const videos = (p.media || []).filter(media => media.type === 'youtube');
    $('projectDetailBody').replaceChildren(
      h('div', {class:'detail-identity'},
        p.thumb ? h('img', {src:p.thumb, alt:p.thumbAlt || `${p.title} project logo`, class:'detail-logo', width:96, height:96}) : null,
        h('p', {class:'context'}, projectContext(p))),
      h('p', {}, p.description),
      ...(p.contributions?.length ? [h('h3', {}, 'My contribution'), h('ul', {}, p.contributions.map(text => h('li', {}, text)))] : []),
      h('h3', {}, p.skillsLabel || 'Tools'), h('p', {}, p.skills.join(' · ')),
      ...(p.outcomes?.length ? [h('h3', {}, 'Outcome'), h('ul', {}, p.outcomes.map(text => h('li', {}, text)))] : []),
      ...(p.metrics?.length ? [h('h3', {}, 'Evaluation'), h('ul', {}, p.metrics.map(metric => h('li', {}, metric)))] : []),
      ...(p.verificationNote ? [h('p', {class:'verification-note'}, p.verificationNote)] : []),
      gallery(p),
      ...(videos.length ? [h('h3', {class:'detail-video-heading'}, 'Watch the project'), ...videos.map(video => videoCard(p, video))] : []),
      h('div', {class:'project-links'}, p.repo ? external('GitHub ↗', p.repo) : null, p.demo ? external('Project Website ↗', p.demo) : null,
        ...p.media.filter(m=>m.type!=='image').map(m=>external(m.label || 'Watch Demo ↗', mediaUrl(m)))));
    $('projectDetail').showModal();
    $('projectDetail').scrollTop = 0;
  }
  // No aria-label: the card's visible text is its accessible name, so speech-input users
  // can say what they see and screen readers hear the same summary.
  function project(p) {
    const card = h('button', {class:'project-card', type:'button', 'aria-haspopup':'dialog'},
      h('img', {src:p.thumb, alt:p.thumbAlt || `${p.title} project logo`, class:p.preserveThumb ? 'preserve-artwork' : '', width:60, height:60, loading:'lazy'}),
      h('span', {class:'project-card-copy'},
        h('span', {class:'project-type'}, projectContext(p) + (projectYear(p) ? '' : ' · Date not supplied')),
        h('span', {class:'project-name'}, p.title),
        h('span', {class:'project-summary'}, p.summary)),
      h('span', {class:'project-tags'}, p.cats.map(c => h('span', {class:'project-tag'}, categoryLabel(c)))));
    card.addEventListener('click', () => openProject(p));
    return card;
  }
  function renderProjectGrid() {
    const visible = orderedProjects.filter(p => activeCategory === 'all' || p.cats.includes(activeCategory));
    $('techProjectGrid').replaceChildren(...visible.map(project));
    document.querySelectorAll('.project-filter').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === activeCategory)));
    $('projectCount').textContent = `${visible.length} projects shown`;
  }
  function renderTechProjects() {
    const filters = h('div', {class:'project-filters', role:'group', 'aria-label':'Filter projects'});
    CATEGORIES.forEach(category => {
      const count = PROJECTS.filter(p => category.id === 'all' || p.cats.includes(category.id)).length;
      const button = h('button', {class:'project-filter', type:'button', 'data-category':category.id, 'aria-pressed':String(category.id === activeCategory), 'aria-controls':'techProjectGrid'},
        category.id === 'all' ? 'All Projects' : categoryLabel(category.id), h('span', {class:'category-count'}, String(count)));
      button.addEventListener('click', () => {activeCategory = category.id; renderProjectGrid();});
      filters.append(button);
    });
    $('projectContent').replaceChildren(filters, h('p', {id:'projectCount',class:'sr-only',role:'status'}), h('div', {id:'techProjectGrid',class:'tech-project-grid'}));
    renderProjectGrid();
  }

  function experience(entry, level = 'h3') {
    return h('article', {class:'experience'}, h('div', {}, h(level, {class:'experience-org'}, entry.org), h('p', {class:'when'}, entry.when)),
      h('div', {}, h('p', {class:'experience-role'}, entry.role), h('ul', {}, entry.bullets.map(text => h('li', {}, text)))));
  }
  // Tech mode groups entries under EXPERIENCE_GROUPS headings; music entries stay in Music mode,
  // so the mixed group is titled by what is actually shown.
  function experienceGroups(entries) {
    return EXPERIENCE_GROUPS.map(group => {
      const items = entries.filter(e => group.kinds.includes(e.kind));
      if (!items.length) return null;
      const title = items.every(e => e.kind === 'lead') ? 'Leadership' : group.title;
      return h('div', {class:'experience-group'}, h('h3', {class:'experience-group-title'}, title), ...items.map(e => experience(e, 'h4')));
    }).filter(Boolean);
  }
  const musicSkills = [
    {group:'Production',items:['Ableton','Remixing','Mashups']},
    {group:'Composition',items:['Original music','Sound effects','Music for XR experiences']},
    {group:'Performance',items:['Piano','Orchestral ensemble','Video-game music']}
  ];
  function render(mode, announce = false) {
    const music = mode === 'music';
    document.documentElement.dataset.mode = mode;
    $('modeSwitch').setAttribute('aria-checked', String(music));
    document.querySelector('meta[name=theme-color]').content = music ? '#f8c4d8' : '#a9d4f5';
    $('heroRole').textContent = music ? 'I’m a music producer aka Illumidove.' : 'I’m a software engineer and an AI generalist.';
    $('heroIntro').textContent = music
      ? 'I make music as Illumidove — original pieces, remixes, and mashups. I also play piano, and I enjoy bringing sound and interactive visuals together.'
      : 'I graduated from RIT in May 2026 with a B.S. and M.S. in Computer Science. I build software and explore applied AI—from LLMs, agents, and retrieval to computer vision, recommendation systems, and multimodal AI. Audio and music are a particular interest of mine.';
    $('heroActions').replaceChildren(music ? link('Listen on YouTube ↗', PROFILE.youtube, 'button primary') : link('View resume ↗', PROFILE.resume, 'button primary'),link(music ? 'View Music ↓' : 'View Projects ↓', music ? '#projects' : '#featured', 'text-link'), ...(music ? [link('Resume ↗', PROFILE.resume, 'text-link')] : []));
    $('featured').hidden = music;
    $('heroNote').textContent = music ? 'My engineering work is one switch away.' : 'Curious about my creative side? Try the Music switch.';
    $('projectsEyebrow').textContent = music ? 'Music / Projects' : 'Tech / Projects';
    $('projectsTitle').textContent = music ? 'Compositions, remixes & experiments' : 'All Projects';
    $('projectsIntro').textContent = music ? 'From my Illumidove channel. Choose a track to listen on YouTube.' : 'My full collection, newest dated work first. Projects without supplied dates follow.';
    if (music) {
      $('projectContent').replaceChildren(...MUSIC_TRACKS.map((track, i) => h('article', {class:'track'},
        h('span', {class:'track-number','aria-hidden':'true'},String(i+1).padStart(2,'0')),
        videoPreview(track.id, track.title),
        h('div', {class:'track-copy'}, h('h3', {}, track.title), h('p', {}, track.note)),
        h('a', {class:'track-listen', href:'https://www.youtube.com/watch?v='+track.id, target:'_blank', rel:'noopener noreferrer', 'aria-label':`Listen to ${track.title} on YouTube (opens in a new tab)`}, 'Listen ↗'))));
    } else {
      renderTechProjects();
    }
    $('skillsTitle').textContent = music ? 'How I make music' : 'What I work with';
    $('skillsContent').replaceChildren(...(music ? musicSkills : SKILLS).map(s => h('div', {class:'skill-group'},h('h3', {}, s.group),h('p', {}, s.items.join(' · ')))));
    $('experienceTitle').textContent = music ? 'Performance & creative work' : 'Where I’ve contributed';
    const entries = EXPERIENCE.filter(e => music ? e.kind === 'music' : e.kind !== 'music');
    $('experienceContent').replaceChildren(...(music ? entries.map(e => experience(e)) : [h('p', {class:'education'},'Rochester Institute of Technology · B.S. & M.S. in Computer Science · Graduated May 2026'), ...experienceGroups(entries)]));
    if (music) $('experienceContent').append(experience({org:'XRLive: Under the Sea',when:'RIT · Frameless Symposium',role:'Composition & interactive visuals (team project)',bullets:['Composed the music and six categories of sound effects in Ableton for our underwater-themed interactive projection.','Created TouchDesigner fabric and brush simulations; the wider projection, shadow, and ripple systems were team work.']}));
    $('contactIntro').textContent = music ? 'Want to talk about music or creative projects? I’d love to hear from you.' : 'I’m interested in early-career opportunities in AI and software engineering.';
    $('contactLinks').replaceChildren(...(music ? [external('Illumidove on YouTube ↗', PROFILE.youtube)] : [external('GitHub ↗', PROFILE.github),external('LinkedIn ↗', PROFILE.linkedin),link('Resume (PDF) ↗', PROFILE.resume)]));
    if (announce) $('modeStatus').textContent = `${music ? 'Music' : 'Tech'} mode selected. Portfolio content updated.`;
  }

  const mediaUrl = m => m.type === 'youtube' ? 'https://www.youtube.com/watch?v='+m.id : m.type === 'vimeo' ? 'https://vimeo.com/'+m.id : m.src;
  // Display confirmed dates without duplicating dates already present in context.
  function projectContext(p) { return p.date && !p.context.includes(p.date) ? `${p.context} · ${p.date}` : p.context; }
  // Use the last year/month in the supplied range: its completion date.
  // Unknown dates map to zero; stable sort keeps their original relative order.
  function projectYear(p) { return Number((p.date || p.context).match(/20\d{2}/g)?.at(-1) || (p.context.match(/[’'](\d{2})/) ? '20'+p.context.match(/[’'](\d{2})/)[1] : 0)); }
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const projectMonth = p => {
    const namedMonths = (p.date || p.context).match(new RegExp(months.join('|'),'g'));
    return namedMonths ? months.indexOf(namedMonths.at(-1))+1 : 0;
  };
  const orderedProjects = [...PROJECTS].sort((a,b)=>projectYear(b)-projectYear(a)||projectMonth(b)-projectMonth(a));
  function gallery(p) {
    const media = p.media.filter(m=>m.type==='image');
    if (!media.length) return h('p',{class:'media-empty'},p.media.length ? 'Video demonstrations are linked below.' : 'No screenshots or demonstrations shared yet.');
    let current=0;
    const frame=h('figure',{}), status=h('p',{'aria-live':'polite',class:'gallery-status'});
    const previous=h('button',{type:'button','aria-label':'Previous screenshot'},'← Previous');
    const next=h('button',{type:'button','aria-label':'Next screenshot'},'Next →');
    const box=h('section',{class:'media-gallery','aria-label':p.title+' screenshots',tabindex:'0'},frame,h('div',{class:'gallery-controls'},previous,status,next));
    function show(){const m=media[current]; const animated=/\.gif$/i.test(m.src);frame.replaceChildren(animated ? external('Open animated demonstration ↗',m.src) : h('img',{src:m.src,alt:m.alt || p.title+' screenshot',loading:'lazy'}),h('figcaption',{},m.alt || p.title));status.textContent=`${current+1} / ${media.length}`;previous.disabled=next.disabled=media.length<2;}
    function move(delta){current=(current+delta+media.length)%media.length;show();}
    previous.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
    box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}});show();return box;
  }
  $('featuredGrid').replaceChildren(...FEATURED_IDS.map(id=>{const p=PROJECTS.find(p=>p.id===id);const card=project(p);card.append(h('span',{class:'featured-tools'},p.skills.slice(0,4).join(' · ')));return card;}));
  $('profileLinks').replaceChildren(external('LinkedIn ↗',PROFILE.linkedin),external('Linktree ↗',PROFILE.linktree),external('YouTube ↗',PROFILE.youtube),external('GitHub ↗',PROFILE.github),link('Resume ↗',PROFILE.resume));
  $('archiveGrid').replaceChildren(...PORTFOLIO_ARCHIVE.map((entry,i)=>{
    const preview=h('img',{src:entry.image,alt:entry.name+' portfolio screenshot',loading:'lazy',width:1440,height:1000});
    preview.addEventListener('error',()=>preview.replaceWith(h('p',{class:'archive-placeholder'},'Screenshot unavailable')),{once:true});
    // Visible text starts the accessible name; the version and new-tab note follow for screen readers.
    const visit=external('Visit Portfolio ↗',entry.url);visit.className='button';visit.append(h('span',{class:'sr-only'},`: ${entry.name} version (opens in a new tab)`));
    return h('article',{class:'archive-card'},preview,h('p',{class:'eyebrow'},String(i+1).padStart(2,'0')),h('h3',{},'Aparfolio: '+entry.name),visit);
  }));

  // Every fresh visit starts in Tech. Do not persist the selected mode.
  $('projectDetailClose').addEventListener('click', () => $('projectDetail').close());
  render('tech');
  $('modeSwitch').addEventListener('click', () => render(document.documentElement.dataset.mode === 'tech' ? 'music' : 'tech', true));
  const navLinks = [...document.querySelectorAll('nav a')];
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(e => e.isIntersecting).sort((a,b) => a.boundingClientRect.top-b.boundingClientRect.top)[0];
    if (!visible) return;
    navLinks.forEach(a => { if (a.hash === '#' + visible.target.id) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current'); });
  }, {rootMargin:'-150px 0px -45% 0px'});
  document.querySelectorAll('main>section').forEach(section => observer.observe(section));
})();

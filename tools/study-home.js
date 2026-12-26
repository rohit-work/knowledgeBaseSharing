(() => {
  const K = window.KBStudy, data = JSON.parse(document.getElementById('kb-search-index').textContent);
  const $ = id => document.getElementById(id);
  const input = $('kb-search'), guide = $('kb-search-guide'), level = $('kb-search-level'),
    results = $('kb-results'), status = $('kb-search-status'), more = $('kb-search-more');
  let hits = [], visible = 15, timer;
  const levelName = {'1':'Recall','2':'Reconstruct','3':'Master'};
  data.guides.forEach(g => {
    const o = K.element('option', '', g.title); o.value = g.path; guide.append(o);
  });
  function norm(s) { return String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim(); }
  const records = data.sections.map(s => ({...s, titleN:norm(s.title), sectionN:norm(s.headings.join(' ')), cueN:norm(s.cue), guideN:norm(s.guide)}));
  function link(s, subtitle) {
    const a = K.element('a','kb-search-result');
    a.href = s.path + '#' + s.id;
    a.append(K.element('strong','',s.title),K.element('span','kb-search-meta',subtitle));
    if (s.cue) a.append(K.element('span','kb-result-cue',s.cue));
    return a;
  }
  function display() {
    results.replaceChildren();
    hits.slice(0,visible).forEach(s => results.append(link(s,s.guide + ' · Level ' + s.level + ' · ' + levelName[s.level])));
    more.hidden = hits.length <= visible;
    if (hits.length) status.textContent = 'Showing ' + Math.min(visible,hits.length) + ' of ' + hits.length + ' results';
    else status.textContent = 'No matching topics. Try a different term or level.';
  }
  function search() {
    const q = norm(input.value), words = q.split(/\s+/).filter(Boolean);
    if (!words.length) { hits=[];results.replaceChildren();status.textContent='';more.hidden=true;return; }
    hits = records.map(s => {
      const hay = s.titleN+' '+s.sectionN+' '+s.cueN+' '+s.guideN;
      if ((guide.value && guide.value !== s.path) || (level.value && level.value !== String(s.level)) || !words.every(w=>hay.includes(w))) return null;
      let score = s.titleN===q ? 120 : s.titleN.startsWith(q) ? 72 : s.titleN.includes(q) ? 45 : 0;
      words.forEach(w=>{score+=s.titleN.includes(w)?18:s.sectionN.includes(w)?8:s.cueN.includes(w)?5:1;});
      if(s.cue) score+=2;
      return { ...s, score };
    }).filter(Boolean).sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title));
    visible=15;display();
  }
  input.addEventListener('input', () => {clearTimeout(timer);timer=setTimeout(search,100);});
  guide.addEventListener('change',search);level.addEventListener('change',search);
  more.addEventListener('click', () => {visible+=15;display();});
  $('kb-search-form').addEventListener('submit', e => {e.preventDefault();clearTimeout(timer);search();if(hits[0]) location.href=hits[0].path+'#'+hits[0].id;});
  const disclosure = $('kb-global-search');
  function openSearch(focus = true) {
    disclosure.open = true;
    if (focus) input.focus();
  }
  document.addEventListener('keydown', e => { if(e.key==='/' && !e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)&&!e.target.isContentEditable) {e.preventDefault();openSearch();} });
  const query = new URLSearchParams(location.search).get('q');
  if(query){openSearch(false);input.value=query;search();}
  function openFromLink(){if(location.hash==='#kb-global-search')openSearch();}
  openFromLink();
  window.addEventListener('hashchange',openFromLink);
  function updateProgress() {
    const state = K.read(), all = data.topics, reviewed = all.filter(t => state.reviewed[t.path+'#'+t.id]).length;
    $('kb-overall-meter').max=all.length; $('kb-overall-meter').value=reviewed;
    $('kb-overall-count').textContent=reviewed+' / '+all.length+' topics reviewed';
    $('kb-storage-status').textContent=K.available()?'Progress and saved topics stay in this browser.':'Browser storage unavailable; progress is kept only on this page.';
    document.querySelectorAll('.doc-card').forEach(card => {
      const path=card.querySelector('.doc-actions .quick').getAttribute('href').split('#')[0];
      const topics=all.filter(t=>t.path===path), n=topics.filter(t=>state.reviewed[t.path+'#'+t.id]).length;
      let block=card.querySelector('.kb-card-progress');
      if(!block){block=K.element('div','kb-card-progress');block.append(K.element('span'),K.element('progress','kb-study-meter'));card.querySelector('.doc-actions').before(block);}
      block.firstElementChild.textContent=n+' / '+topics.length+' reviewed';
      block.lastElementChild.max=topics.length;block.lastElementChild.value=n;
      block.lastElementChild.setAttribute('aria-label',card.querySelector('.doc-title').textContent+' progress');
    });
    const saved=all.filter(t=>state.saved[t.path+'#'+t.id]);
    $('kb-saved-summary').textContent='Saved topics ('+saved.length+')';
    const list=$('kb-saved-list');list.replaceChildren();
    if(!saved.length)list.append(K.element('p','kb-search-meta','Save a topic in any quick revision section to revisit it here.'));
    else saved.forEach(t => {
      const row=K.element('div','kb-saved-row');
      const a=K.element('a','kb-saved-link',t.title+' · '+t.guide);a.href=t.path+'#'+t.id;
      const b=K.element('button','kb-study-button','Remove');b.type='button';b.setAttribute('aria-label','Remove '+t.title+' from saved topics');
      b.addEventListener('click',()=>{K.set('saved',t.path+'#'+t.id,false);updateProgress();});
      row.append(a,b);list.append(row);
    });
  }
  window.addEventListener('storage',e=>{if(e.key===K.key||e.key===null)updateProgress();});
  window.addEventListener('pageshow',updateProgress);
  updateProgress();
})();

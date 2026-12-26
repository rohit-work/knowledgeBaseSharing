(() => {
  const K = window.KBStudy, root = document.getElementById('L1-quick-revision');
  if (!root || !K) return;
  const meta = JSON.parse(document.getElementById('kb-guide-meta').textContent);
  let recall = false;
  const toolbar = K.element('div', 'kb-study-toolbar');
  const recallButton = K.element('button', 'kb-study-button kb-study-primary', 'Start active recall');
  recallButton.type = 'button'; recallButton.setAttribute('aria-pressed', 'false');
  const hide = K.element('button', 'kb-study-button', 'Hide answers'); hide.type = 'button'; hide.hidden = true;
  const filterLabel = K.element('label', 'kb-study-filter'), filter = K.element('input');
  filter.type = 'checkbox'; filterLabel.append(filter, ' Unreviewed only');
  const progress = K.element('div', 'kb-guide-progress');
  const count = K.element('span', 'kb-study-count'); count.setAttribute('aria-live','polite');
  const meter = K.element('progress', 'kb-study-meter'); meter.setAttribute('aria-label','Guide revision progress');
  progress.append(count, meter); toolbar.append(recallButton, hide, filterLabel, progress);
  root.querySelector('.kb-intro').after(toolbar);
  const warning = K.element('p', 'kb-study-warning', 'Browser storage is unavailable. Changes are kept only while this page is open.');
  warning.hidden = true; toolbar.after(warning);
  const zero = K.element('p', 'kb-study-empty', 'All topics in this guide are reviewed. Clear the filter to see them again.');
  zero.hidden = true; root.querySelector('.kb-connections').before(zero);
  const rows = [];
  root.querySelectorAll('.kb-recall-list > li').forEach((li, i) => {
    const a = li.querySelector('a'), cue = li.querySelector('span');
    if (!a || !cue) return;
    const id = a.getAttribute('href').slice(1);
    const topic = meta.path + '#' + id;
    const holder = K.element('div','kb-cue');
    cue.classList.add('kb-cue-text'); cue.id = 'kb-answer-' + i;
    cue.before(holder); holder.append(cue);
    const reveal = K.element('button','kb-study-button kb-reveal','Reveal answer');
    reveal.type = 'button'; reveal.setAttribute('aria-controls', cue.id); reveal.setAttribute('aria-expanded','false'); reveal.hidden = true;
    holder.append(reveal);
    const controls = K.element('div','kb-topic-actions');
    const checkLabel = K.element('label','kb-topic-reviewed'), check = K.element('input');
    check.type = 'checkbox'; check.setAttribute('aria-label','Mark ' + a.textContent.trim() + ' reviewed');
    checkLabel.append(check, ' Reviewed');
    const save = K.element('button','kb-study-button kb-save','Save');
    save.type = 'button'; save.setAttribute('aria-pressed','false');
    save.setAttribute('aria-label','Save ' + a.textContent.trim() + ' for later');
    controls.append(checkLabel, save); li.append(controls);
    let revealed = false;
    function showAnswer(value) {
      revealed = value; cue.hidden = recall && !revealed;
      reveal.hidden = !recall; reveal.textContent = revealed ? 'Hide answer' : 'Reveal answer';
      reveal.setAttribute('aria-expanded', String(recall && revealed));
    }
    reveal.addEventListener('click', () => showAnswer(!revealed));
    check.addEventListener('change', () => { K.set('reviewed', topic, check.checked); refresh(); });
    save.addEventListener('click', () => { const old = K.read().saved[topic]; K.set('saved',topic,!old); refresh(); });
    rows.push({li, topic, check, save, showAnswer});
  });
  meter.max = rows.length;
  function refresh() {
    const state = K.read();
    let n = 0, visible = 0;
    rows.forEach(r => {
      const reviewed = !!state.reviewed[r.topic], saved = !!state.saved[r.topic];
      r.check.checked = reviewed; r.save.textContent = saved ? 'Saved' : 'Save';
      r.save.setAttribute('aria-pressed',String(saved));
      r.li.hidden = filter.checked && reviewed;
      if (reviewed) n++;
      if (!r.li.hidden) visible++;
    });
    root.querySelectorAll('.kb-recall-list').forEach(list => {
      const any = Array.from(list.children).some(li => !li.hidden);
      list.hidden = !any;
      const heading = list.previousElementSibling;
      if (heading && heading.classList.contains('kb-group-title')) heading.hidden = !any;
    });
    meter.value = n; count.textContent = n + ' / ' + rows.length + ' reviewed';
    zero.hidden = visible !== 0; warning.hidden = K.available();
  }
  recallButton.addEventListener('click', () => {
    recall = !recall; recallButton.textContent = recall ? 'Exit active recall' : 'Start active recall';
    recallButton.setAttribute('aria-pressed',String(recall)); hide.hidden = !recall;
    rows.forEach(r => r.showAnswer(false));
  });
  hide.addEventListener('click', () => rows.forEach(r => r.showAnswer(false)));
  filter.addEventListener('change', refresh);
  window.addEventListener('storage', e => { if (e.key === K.key || e.key === null) refresh(); });
  window.addEventListener('pageshow', refresh);
  refresh();
})();

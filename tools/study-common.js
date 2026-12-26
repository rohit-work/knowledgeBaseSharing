/* Shared by the generated, self-contained HTML pages. */
(() => {
  const key = 'rohit-knowledge-base.study.v1';
  let memory = { reviewed: {}, saved: {} }, available = true;
  function read() {
    if (!available) return memory;
    try {
      const raw = JSON.parse(localStorage.getItem(key) || '{}') || {};
      const clean = obj => Object.fromEntries(Object.entries(obj && typeof obj === 'object' ? obj : {}).filter(([, v]) => v === true));
      memory = { reviewed: clean(raw.reviewed), saved: clean(raw.saved) };
    } catch (e) { available = false; }
    return memory;
  }
  function set(kind, topic, checked) {
    const state = read();
    if (checked) state[kind][topic] = true; else delete state[kind][topic];
    if (available) {
      try { localStorage.setItem(key, JSON.stringify(state)); } catch (e) { available = false; }
    }
    return state;
  }
  function element(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  window.KBStudy = { read, set, available: () => available, key, element };
})();

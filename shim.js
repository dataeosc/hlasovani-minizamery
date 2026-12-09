// Minimální běhové prostředí pro samostatnou verzi dashboardu (GitHub Pages).
// Nahrazuje funkce dash.* z prostředí Claude: načte data.json, počítá souhrny a překresluje grafy.
(function () {
  const sources = {};
  const calcs = {};
  const draws = {};
  const dataFns = [];
  const defaults = {ps: '', typ: '', org: ''};
  let params = Object.assign({}, defaults);
  let cache = {};
  let scheduled = false;

  function get(id) {
    if (calcs[id]) {
      if (!cache[id]) {
        const ins = calcs[id].inputs.map(get);
        const bad = ins.find((x) => x.status !== 'ok');
        cache[id] = bad ? {status: bad.status, data: null}
          : {status: 'ok', data: calcs[id].fn(...ins.map((x) => x.data))};
      }
      return cache[id];
    }
    return sources[id] || {status: 'loading', data: []};
  }

  function runDraw(name) {
    const d = draws[name];
    if (!d) return;
    document.querySelectorAll('[data-draw="' + name + '"]').forEach((el) => {
      if (el.closest('[hidden]')) return;
      try { d(el); } catch (e) { console.error('Kreslení „' + name + '“ selhalo:', e); }
    });
  }

  function render() {
    scheduled = false;
    cache = {};
    dataFns.forEach((f) => { try { f(); } catch (e) { console.error(e); } });
    Object.keys(draws).forEach(runDraw);
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(render);
  }

  window.dash = {
    calc(id, def) { calcs[id] = def; },
    loader() {},
    data(id) {
      const r = get(id);
      const rows = Array.isArray(r.data) ? r.data : [];
      return {status: r.status, data: r.data, columns: rows[0] ? Object.keys(rows[0]) : [],
        message: '', refreshing: false, truncated: false, meta: null};
    },
    draw(name, fn) {
      if (fn === undefined) { cache = {}; runDraw(name); return; }
      draws[name] = fn;
    },
    onData(fn) { dataFns.push(fn); },
    params() { return Object.assign({}, params); },
    setParams(p) {
      Object.keys(p).forEach((k) => { params[k] = p[k] == null ? '' : p[k]; });
      schedule();
    },
    resetParams() { params = Object.assign({}, defaults); schedule(); },
    setLink(name) { try { history.replaceState(null, '', '#' + name); } catch (e) { /* nic */ } },
    refresh() {},
    colors: ['var(--ev-ano)', 'var(--ev-zdrz)', 'var(--ev-ne)'],
  };

  window.addEventListener('DOMContentLoaded', () => {
    const root = document.getElementById('dash-root');
    new MutationObserver(schedule).observe(root, {attributes: true, attributeFilter: ['hidden'], subtree: true});
    let w = root.clientWidth;
    window.addEventListener('resize', () => { if (root.clientWidth !== w) { w = root.clientWidth; schedule(); } });
    render();
    fetch('data.json').then((r) => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then((j) => {
      sources.vystupy = {status: 'ok', data: j.rows};
      render();
    }).catch((e) => {
      console.error(e);
      sources.vystupy = {status: 'error', data: []};
      render();
    });
  });
})();

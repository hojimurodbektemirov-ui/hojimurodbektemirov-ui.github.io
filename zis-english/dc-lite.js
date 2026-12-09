/* ZIS English — kichik shablon dvigateli (dizayn sahifalarini oddiy brauzerda ishlatish uchun) */
(function () {
  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(p) {
      Object.assign(this.state, typeof p === 'function' ? p(this.state) : p);
      if (this.__r) this.__r();
    }
    forceUpdate() { if (this.__r) this.__r(); }
  }
  const whole = /^\s*\{\{([^}]+)\}\}\s*$/;
  function lookup(scope, path) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return +path;
    return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), scope);
  }
  function interp(str, scope) {
    return str.replace(/\{\{([^}]+)\}\}/g, (_, p) => {
      const v = lookup(scope, p);
      return v == null ? '' : v;
    });
  }
  function render(node, scope, out) {
    if (node.nodeType === 3) { out.appendChild(document.createTextNode(interp(node.nodeValue, scope))); return; }
    if (node.nodeType !== 1) return;
    const tag = node.localName;
    if (tag === 'sc-for') {
      const m = whole.exec(node.getAttribute('list') || '');
      const list = m ? lookup(scope, m[1]) : [];
      const as = node.getAttribute('as') || 'item';
      (list || []).forEach((it, i) => {
        const s = Object.create(scope);
        s[as] = it; s.$index = i;
        node.childNodes.forEach((c) => render(c, s, out));
      });
      return;
    }
    if (tag === 'sc-if') {
      const m = whole.exec(node.getAttribute('value') || '');
      if (m && lookup(scope, m[1])) node.childNodes.forEach((c) => render(c, scope, out));
      return;
    }
    const el = document.createElementNS(node.namespaceURI, node.localName);
    for (const a of Array.from(node.attributes)) {
      if (a.name.indexOf('hint-') === 0) continue;
      const m = whole.exec(a.value);
      if (a.name.indexOf('on') === 0) {
        if (m) { const fn = lookup(scope, m[1]); if (typeof fn === 'function') el.addEventListener(a.name.slice(2), fn); }
        continue;
      }
      if (m) { const v = lookup(scope, m[1]); el.setAttribute(a.name, v == null ? '' : String(v)); }
      else el.setAttribute(a.name, interp(a.value, scope));
    }
    node.childNodes.forEach((c) => render(c, scope, el));
    out.appendChild(el);
  }
  function mount(Component) {
    const tpl = document.getElementById('dc-tpl');
    const root = document.getElementById('dc-root');
    const c = new Component({});
    c.__r = () => {
      const vals = c.renderVals() || {};
      const frag = document.createDocumentFragment();
      tpl.content.childNodes.forEach((n) => render(n, vals, frag));
      root.replaceChildren(frag);
    };
    c.__r();
  }
  window.DCLogic = DCLogic;
  window.__dcMount = mount;
})();

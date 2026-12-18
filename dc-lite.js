/* Farmacias Suiza · prototipo. Motor ligero que da vida a las plantillas de las pantallas. */
(function () {
  'use strict';
  var SVG = 'http://www.w3.org/2000/svg';
  var WHOLE = /^\s*\{\{([^}]+)\}\}\s*$/;
  var HOLE = /\{\{([^}]+)\}\}/g;

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (p) {
    var next = typeof p === 'function' ? p(this.state, this.props) : p;
    this.state = Object.assign({}, this.state, next);
    if (this.__mounted) this.__render();
  };
  DCLogic.prototype.forceUpdate = function () { if (this.__mounted) this.__render(); };
  DCLogic.prototype.renderVals = function () { return {}; };

  var registry = {};
  function register(name, tpl, Cls, defaults) { registry[name] = { tpl: tpl, Cls: Cls, defaults: defaults || {} }; }

  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    if (/^(['"]).*\1$/.test(path)) return path.slice(1, -1);
    var parts = path.split('.'), v, found = false;
    for (var i = 0; i < scope.length; i++) {
      var s = scope[i];
      if (s != null && typeof s === 'object' && parts[0] in s) { v = s[parts[0]]; found = true; break; }
    }
    if (!found) return undefined;
    for (var k = 1; k < parts.length; k++) { if (v == null) return undefined; v = v[parts[k]]; }
    return v;
  }
  function interp(str, scope) {
    return str.replace(HOLE, function (_, p) { var v = lookup(p, scope); return v == null ? '' : String(v); });
  }
  function camel(s) { return s.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); }

  function renderNodes(nodes, scope, parent, ctx) {
    for (var i = 0; i < nodes.length; i++) renderNode(nodes[i], scope, parent, ctx);
  }

  function renderNode(node, scope, parent, ctx) {
    if (node.nodeType === 3) {
      var t = node.nodeValue;
      parent.appendChild(document.createTextNode(t.indexOf('{{') >= 0 ? interp(t, scope) : t));
      return;
    }
    if (node.nodeType !== 1) return;
    var tag = node.localName;
    if (tag === 'helmet') return;
    if (tag === 'sc-for') {
      var list = lookup((node.getAttribute('list').match(WHOLE) || [, ''])[1], scope) || [];
      var as = node.getAttribute('as') || 'item';
      for (var j = 0; j < list.length; j++) {
        var sc = {}; sc[as] = list[j]; sc.$index = j;
        renderNodes(node.childNodes, [sc].concat(scope), parent, ctx);
      }
      return;
    }
    if (tag === 'sc-if') {
      var cond = lookup((node.getAttribute('value').match(WHOLE) || [, ''])[1], scope);
      if (cond) renderNodes(node.childNodes, scope, parent, ctx);
      return;
    }
    if (node.hasAttribute && node.hasAttribute('data-for')) {
      var l2 = lookup((node.getAttribute('data-for').match(WHOLE) || [, ''])[1], scope) || [];
      var as2 = node.getAttribute('data-as') || 'item';
      for (var j2 = 0; j2 < l2.length; j2++) {
        var sc2 = {}; sc2[as2] = l2[j2]; sc2.$index = j2;
        renderElement(node, [sc2].concat(scope), parent, ctx, true);
      }
      return;
    }
    if (tag === 'dc-import') {
      var name = node.getAttribute('name');
      var reg = registry[name];
      if (!reg) return;
      var props = Object.assign({}, reg.defaults);
      for (var a = 0; a < node.attributes.length; a++) {
        var at = node.attributes[a];
        if (at.name === 'name' || at.name.indexOf('hint-') === 0) continue;
        var m = at.value.match(WHOLE);
        props[camel(at.name)] = m ? lookup(m[1], scope) : (at.value.indexOf('{{') >= 0 ? interp(at.value, scope) : at.value);
      }
      ctx.count[name] = (ctx.count[name] || 0) + 1;
      var key = name + '#' + ctx.count[name];
      var holder = document.createElement('div');
      holder.style.display = 'contents';
      parent.appendChild(holder);
      var inst = ctx.prev[key];
      if (inst) { inst.props = props; inst.__el = holder; ctx.pending.push(function () { inst.__render(); }); }
      else { inst = create(name, props); ctx.pending.push(function () { inst.__mount(holder); }); }
      ctx.next[key] = inst;
      return;
    }
    renderElement(node, scope, parent, ctx, false);
  }

  function renderElement(node, scope, parent, ctx, skipFor) {
    var ns = node.namespaceURI === SVG;
    var el = ns ? document.createElementNS(SVG, node.localName) : document.createElement(node.localName);
    for (var a = 0; a < node.attributes.length; a++) {
      var at = node.attributes[a], n = at.name, val = at.value;
      if (n.indexOf('hint-') === 0) continue;
      if (skipFor && (n === 'data-for' || n === 'data-as')) continue;
      var m = val.match(WHOLE);
      if (m) {
        var v = lookup(m[1], scope);
        if (/^on[A-Z]/.test(n) || /^on[a-z]+$/.test(n)) {
          if (typeof v === 'function') {
            var type = n.slice(2).toLowerCase();
            el.addEventListener(type, (function (fn, ty) {
              return function (e) { if (restoring && (ty === 'focus' || ty === 'blur')) return; return fn(e); };
            })(v, type));
          }
          continue;
        }
        if (v === false || v == null) continue;
        el.setAttribute(n, v === true ? '' : String(v));
      } else if (val.indexOf('{{') >= 0) {
        el.setAttribute(n, interp(val, scope));
      } else {
        el.setAttribute(n, val);
      }
    }
    var kids = node.localName === 'template' ? node.content.childNodes : node.childNodes;
    renderNodes(kids, scope, el, ctx);
    parent.appendChild(el);
  }

  // Al volver a dibujar una pantalla se conserva lo que la persona escribió y dónde estaba el cursor.
  var depth = 0, restoring = false;
  function fieldKey(f) { return f.id || f.name || f.getAttribute('aria-label') || f.placeholder || f.type || f.localName; }
  function fields() {
    var app = document.getElementById('app'), seen = {}, out = [];
    if (!app) return out;
    app.querySelectorAll('input, textarea, select').forEach(function (f) {
      var k = fieldKey(f); seen[k] = (seen[k] || 0) + 1; out.push({ key: k + '#' + seen[k], el: f });
    });
    return out;
  }
  function snapshot() {
    var act = document.activeElement, snap = { vals: {}, focus: null };
    fields().forEach(function (x) {
      if (x.el.__dirty) snap.vals[x.key] = { v: x.el.value, c: x.el.checked };
      if (x.el === act) snap.focus = { key: x.key, s: x.el.selectionStart, e: x.el.selectionEnd };
    });
    return snap;
  }
  function restore(snap) {
    fields().forEach(function (x) {
      var o = snap.vals[x.key];
      if (o) {
        if (x.el.type === 'checkbox' || x.el.type === 'radio') { if (!x.el.hasAttribute('checked')) x.el.checked = o.c; }
        else if (x.el.type !== 'file') x.el.value = o.v;
        x.el.__dirty = true;
      }
      if (snap.focus && snap.focus.key === x.key) {
        try { x.el.focus({ preventScroll: true }); if (snap.focus.s != null) x.el.setSelectionRange(snap.focus.s, snap.focus.e); } catch (e) {}
      }
    });
  }
  document.addEventListener('input', function (e) { if (e.target) e.target.__dirty = true; }, true);
  document.addEventListener('change', function (e) { if (e.target) e.target.__dirty = true; }, true);

  function create(name, props) {
    var reg = registry[name];
    var inst = new reg.Cls(props);
    if (!inst.state) inst.state = {};
    inst.__name = name;
    inst.__children = {};
    inst.__render = function () {
      var top = depth === 0, snap = top ? snapshot() : null;
      depth++; restoring = true;
      try { draw(); } finally { depth--; }
      if (top) { restore(snap); restoring = false; }
    };
    function draw() {
      var vals = inst.renderVals() || {};
      var ctx = { prev: inst.__children, next: {}, count: {}, pending: [] };
      var frag = document.createDocumentFragment();
      renderNodes(reg.tpl.content.childNodes, [vals], frag, ctx);
      inst.__el.replaceChildren(frag);
      inst.__children = ctx.next;
      ctx.pending.forEach(function (f) { f(); });
    }
    inst.__mount = function (el) {
      inst.__el = el;
      inst.__render();
      inst.__mounted = true;
      if (typeof inst.componentDidMount === 'function') inst.componentDidMount();
    };
    return inst;
  }

  function start(name) {
    var root = document.getElementById('app');
    var inst = create(name, Object.assign({}, registry[name].defaults));
    inst.__mount(root);
  }

  // Comportamiento de prototipo: formularios y enlaces vacíos no recargan la página.
  document.addEventListener('submit', function (e) { e.preventDefault(); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#"]');
    if (a) e.preventDefault();
  });

  window.DC = { DCLogic: DCLogic, register: register, start: start };
})();

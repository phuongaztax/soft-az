/*
 * Mini runtime cho trang AZ App Studio.
 * Đọc khuôn mẫu trong <template id="tpl"> với cú pháp:
 *   {{ten.bien}}                  chèn giá trị
 *   <sc-for list="{{ds}}" as="x"> lặp danh sách
 *   <sc-if value="{{dk}}">        hiện khi điều kiện đúng
 *   onClick="{{hamXuLy}}"         gắn sự kiện
 * Dữ liệu và xử lý nằm trong js/app.js (class Component).
 */
(function () {
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var WHOLE = /^\{\{\s*([^}]+?)\s*\}\}$/;

  function lookup(scope, path) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    var parts = path.split('.');
    var cur = scope;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }
  function interp(str, scope) {
    return str.replace(HOLE, function (_, p) {
      var v = lookup(scope, p);
      return v == null ? '' : String(v);
    });
  }

  function build(node, scope, out) {
    if (node.nodeType === 3) { out.push(document.createTextNode(interp(node.nodeValue, scope))); return; }
    if (node.nodeType !== 1) return;
    var tag = node.tagName.toLowerCase();
    if (tag === 'sc-for') {
      var list = lookup(scope, (node.getAttribute('list') || '').replace(WHOLE, '$1')) || [];
      var as = node.getAttribute('as') || 'item';
      for (var i = 0; i < list.length; i++) {
        var s = Object.create(scope); s[as] = list[i]; s.$index = i;
        kids(node, s, out);
      }
      return;
    }
    if (tag === 'sc-if') {
      var raw = node.getAttribute('value') || '';
      var m = raw.match(WHOLE);
      if (m ? lookup(scope, m[1]) : raw) kids(node, scope, out);
      return;
    }
    var el = document.createElement(tag);
    el.__on = {};
    for (var a = 0; a < node.attributes.length; a++) {
      var at = node.attributes[a], name = at.name, val = at.value;
      if (name.indexOf('hint-') === 0) continue;
      var w = val.match(WHOLE);
      if (name.indexOf('on') === 0 && name.length > 2) {
        var fn = w ? lookup(scope, w[1]) : null;
        if (typeof fn === 'function') el.__on[name.slice(2)] = fn;
        continue;
      }
      if (w) {
        var v = lookup(scope, w[1]);
        if (v == null || v === false && name.indexOf('aria-') !== 0) continue;
        el.setAttribute(name, String(v));
      } else {
        el.setAttribute(name, interp(val, scope));
      }
    }
    var ch = [];
    kids(node, scope, ch);
    for (var c = 0; c < ch.length; c++) el.appendChild(ch[c]);
    out.push(el);
  }
  function kids(node, scope, out) {
    var src = node.content || node;
    for (var n = src.firstChild; n; n = n.nextSibling) build(n, scope, out);
  }

  function dispatch(e) {
    var h = this.__on && this.__on[e.type];
    if (h) h(e);
  }
  function syncEvents(live, fresh) {
    var on = fresh.__on || {};
    live.__bound = live.__bound || {};
    for (var t in on) if (!live.__bound[t]) { live.addEventListener(t, dispatch); live.__bound[t] = true; }
    live.__on = on;
  }
  function morph(live, fresh) {
    var la = live.attributes;
    for (var i = la.length - 1; i >= 0; i--) if (!fresh.hasAttribute(la[i].name)) live.removeAttribute(la[i].name);
    var fa = fresh.attributes;
    for (var j = 0; j < fa.length; j++) if (live.getAttribute(fa[j].name) !== fa[j].value) live.setAttribute(fa[j].name, fa[j].value);
    syncEvents(live, fresh);
    morphChildren(live, Array.prototype.slice.call(fresh.childNodes));
  }
  function morphChildren(parent, freshKids) {
    var liveKids = Array.prototype.slice.call(parent.childNodes);
    for (var i = 0; i < freshKids.length; i++) {
      var f = freshKids[i], l = liveKids[i];
      if (!l) { parent.appendChild(f); wire(f); continue; }
      if (l.nodeType !== f.nodeType || (l.nodeType === 1 && l.tagName !== f.tagName)) { parent.replaceChild(f, l); wire(f); continue; }
      if (l.nodeType === 3) { if (l.nodeValue !== f.nodeValue) l.nodeValue = f.nodeValue; continue; }
      morph(l, f);
    }
    for (var k = liveKids.length - 1; k >= freshKids.length; k--) parent.removeChild(liveKids[k]);
  }
  function wire(node) {
    if (node.nodeType !== 1) return;
    syncEvents(node, node);
    for (var c = node.firstChild; c; c = c.nextSibling) wire(c);
  }

  window.DCLogic = function (props) { this.props = props || {}; this.state = {}; };
  window.DCLogic.prototype.setState = function (patch) {
    var p = typeof patch === 'function' ? patch(this.state, this.props) : patch;
    for (var k in p) this.state[k] = p[k];
    this.__render();
  };
  window.DCLogic.prototype.forceUpdate = function () { this.__render(); };

  window.mountPage = function (Component, root, tpl) {
    var comp = new Component({});
    comp.__render = function () {
      var out = [];
      kids(tpl, comp.renderVals(), out);
      morphChildren(root, out);
    };
    comp.__render();
    if (comp.componentDidMount) comp.componentDidMount();
    return comp;
  };
})();

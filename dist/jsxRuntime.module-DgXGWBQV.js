//#region node_modules/preact/dist/preact.module.js
var e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h = {}, g = [], _ = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, v = Array.isArray;
function y(e, t) {
	for (var n in t) e[n] = t[n];
	return e;
}
function ee(e) {
	e && e.parentNode && e.parentNode.removeChild(e);
}
function b(t, n, r) {
	var i, a, o, s = {};
	for (o in n) o == "key" ? i = n[o] : o == "ref" ? a = n[o] : s[o] = n[o];
	if (arguments.length > 2 && (s.children = arguments.length > 3 ? e.call(arguments, 2) : r), typeof t == "function" && t.defaultProps != null) for (o in t.defaultProps) s[o] === void 0 && (s[o] = t.defaultProps[o]);
	return x(t, s, i, a, null);
}
function x(e, r, i, a, o) {
	var s = {
		type: e,
		props: r,
		key: i,
		ref: a,
		__k: null,
		__: null,
		__b: 0,
		__e: null,
		__c: null,
		constructor: void 0,
		__v: o ?? ++n,
		__i: -1,
		__u: 0
	};
	return o == null && t.vnode != null && t.vnode(s), s;
}
function S() {
	return { current: null };
}
function C(e) {
	return e.children;
}
function w(e, t) {
	this.props = e, this.context = t;
}
function T(e, t) {
	if (t == null) return e.__ ? T(e.__, e.__i + 1) : null;
	for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) != null && n.__e != null) return n.__e;
	return typeof e.type == "function" ? T(e) : null;
}
function te(e) {
	if (e.__P && e.__d) {
		var n = e.__v, r = n.__e, i = [], a = [], o = y({}, n);
		o.__v = n.__v + 1, t.vnode && t.vnode(o), de(e.__P, o, n, e.__n, e.__P.namespaceURI, 32 & n.__u ? [r] : null, i, r ?? T(n), !!(32 & n.__u), a), o.__v = n.__v, o.__.__k[o.__i] = o, pe(i, o, a), n.__e = n.__ = null, o.__e != r && E(o);
	}
}
function E(e) {
	if ((e = e.__) != null && e.__c != null) return e.__e = e.__c.base = null, e.__k.some(function(t) {
		if (t != null && t.__e != null) return e.__e = e.__c.base = t.__e;
	}), E(e);
}
function ne(e) {
	(!e.__d && (e.__d = !0) && r.push(e) && !re.__r++ || i != t.debounceRendering) && ((i = t.debounceRendering) || a)(re);
}
function re() {
	try {
		for (var e, t = 1; r.length;) r.length > t && r.sort(o), e = r.shift(), t = r.length, te(e);
	} finally {
		r.length = re.__r = 0;
	}
}
function ie(e, t, n, r, i, a, o, s, c, l, u) {
	var d, f, p, m, _, v, y, ee = r && r.__k || g, b = t.length;
	for (c = ae(n, t, ee, c, b), d = 0; d < b; d++) (p = n.__k[d]) != null && (f = p.__i != -1 && ee[p.__i] || h, p.__i = d, v = de(e, p, f, i, a, o, s, c, l, u), m = p.__e, p.ref && f.ref != p.ref && (f.ref && ge(f.ref, null, p), u.push(p.ref, p.__c || m, p)), _ == null && m != null && (_ = m), (y = !!(4 & p.__u)) || f.__k === p.__k ? (c = oe(p, c, e, y), y && f.__e && (f.__e = null)) : typeof p.type == "function" && v !== void 0 ? c = v : m && (c = m.nextSibling), p.__u &= -7);
	return n.__e = _, c;
}
function ae(e, t, n, r, i) {
	var a, o, s, c, l, u = n.length, d = u, f = 0;
	for (e.__k = Array(i), a = 0; a < i; a++) (o = t[a]) != null && typeof o != "boolean" && typeof o != "function" ? (typeof o == "string" || typeof o == "number" || typeof o == "bigint" || o.constructor == String ? o = e.__k[a] = x(null, o, null, null, null) : v(o) ? o = e.__k[a] = x(C, { children: o }, null, null, null) : o.constructor === void 0 && o.__b > 0 ? o = e.__k[a] = x(o.type, o.props, o.key, o.ref ? o.ref : null, o.__v) : e.__k[a] = o, c = a + f, o.__ = e, o.__b = e.__b + 1, s = null, (l = o.__i = se(o, n, c, d)) != -1 && (d--, (s = n[l]) && (s.__u |= 2)), s == null || s.__v == null ? (l == -1 && (i > u ? f-- : i < u && f++), typeof o.type != "function" && (o.__u |= 4)) : l != c && (l == c - 1 ? f-- : l == c + 1 ? f++ : (l > c ? f-- : f++, o.__u |= 4))) : e.__k[a] = null;
	if (d) for (a = 0; a < u; a++) (s = n[a]) != null && !(2 & s.__u) && (s.__e == r && (r = T(s)), _e(s, s));
	return r;
}
function oe(e, t, n, r) {
	var i, a;
	if (typeof e.type == "function") {
		for (i = e.__k, a = 0; i && a < i.length; a++) i[a] && (i[a].__ = e, t = oe(i[a], t, n, r));
		return t;
	}
	e.__e != t && (r && (t && e.type && !t.parentNode && (t = T(e)), n.insertBefore(e.__e, t || null)), t = e.__e);
	do
		t &&= t.nextSibling;
	while (t != null && t.nodeType == 8);
	return t;
}
function D(e, t) {
	return t ||= [], e == null || typeof e == "boolean" || (v(e) ? e.some(function(e) {
		D(e, t);
	}) : t.push(e)), t;
}
function se(e, t, n, r) {
	var i, a, o, s = e.key, c = e.type, l = t[n], u = l != null && (2 & l.__u) == 0;
	if (l === null && s == null || u && s == l.key && c == l.type) return n;
	if (r > +!!u) {
		for (i = n - 1, a = n + 1; i >= 0 || a < t.length;) if ((l = t[o = i >= 0 ? i-- : a++]) != null && !(2 & l.__u) && s == l.key && c == l.type) return o;
	}
	return -1;
}
function ce(e, t, n) {
	t[0] == "-" ? e.setProperty(t, n ?? "") : e[t] = n == null ? "" : typeof n != "number" || _.test(t) ? n : n + "px";
}
function le(e, t, n, r, i) {
	var a, o;
	n: if (t == "style") if (typeof n == "string") e.style.cssText = n;
	else {
		if (typeof r == "string" && (e.style.cssText = r = ""), r) for (t in r) n && t in n || ce(e.style, t, "");
		if (n) for (t in n) r && n[t] == r[t] || ce(e.style, t, n[t]);
	}
	else if (t[0] == "o" && t[1] == "n") a = t != (t = t.replace(u, "$1")), o = t.toLowerCase(), t = o in e || t == "onFocusOut" || t == "onFocusIn" ? o.slice(2) : t.slice(2), e.l ||= {}, e.l[t + a] = n, n ? r ? n[l] = r[l] : (n[l] = d, e.addEventListener(t, a ? p : f, a)) : e.removeEventListener(t, a ? p : f, a);
	else {
		if (i == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
		else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
			e[t] = n ?? "";
			break n;
		} catch {}
		typeof n == "function" || (n == null || !1 === n && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && n == 1 ? "" : n));
	}
}
function ue(e) {
	return function(n) {
		if (this.l) {
			var r = this.l[n.type + e];
			if (n[c] == null) n[c] = d++;
			else if (n[c] < r[l]) return;
			return r(t.event ? t.event(n) : n);
		}
	};
}
function de(e, n, r, i, a, o, s, c, l, u) {
	var d, f, p, m, h, _, b, x, S, T, te, E, ne, re, ae, oe, D = n.type;
	if (n.constructor !== void 0) return null;
	128 & r.__u && (l = !!(32 & r.__u), o = [c = n.__e = r.__e]), (d = t.__b) && d(n);
	n: if (typeof D == "function") {
		f = s.length;
		try {
			if (S = n.props, T = D.prototype && D.prototype.render, te = (d = D.contextType) && i[d.__c], E = d ? te ? te.props.value : d.__ : i, r.__c ? x = (p = n.__c = r.__c).__ = p.__E : (T ? n.__c = p = new D(S, E) : (n.__c = p = new w(S, E), p.constructor = D, p.render = ve), te && te.sub(p), p.state ||= {}, p.__n = i, m = p.__d = !0, p.__h = [], p._sb = []), T && p.__s == null && (p.__s = p.state), T && D.getDerivedStateFromProps != null && (p.__s == p.state && (p.__s = y({}, p.__s)), y(p.__s, D.getDerivedStateFromProps(S, p.__s))), h = p.props, _ = p.state, p.__v = n, m) T && D.getDerivedStateFromProps == null && p.componentWillMount != null && p.componentWillMount(), T && p.componentDidMount != null && p.__h.push(p.componentDidMount);
			else {
				if (T && D.getDerivedStateFromProps == null && S !== h && p.componentWillReceiveProps != null && p.componentWillReceiveProps(S, E), n.__v == r.__v || !p.__e && p.shouldComponentUpdate != null && !1 === p.shouldComponentUpdate(S, p.__s, E)) {
					n.__v != r.__v && (p.props = S, p.state = p.__s, p.__d = !1), n.__e = r.__e, n.__k = r.__k, n.__k.some(function(e) {
						e && (e.__ = n);
					}), g.push.apply(p.__h, p._sb), p._sb = [], p.__h.length && s.push(p);
					break n;
				}
				p.componentWillUpdate != null && p.componentWillUpdate(S, p.__s, E), T && p.componentDidUpdate != null && p.__h.push(function() {
					p.componentDidUpdate(h, _, b);
				});
			}
			if (p.context = E, p.props = S, p.__P = e, p.__e = !1, ne = t.__r, re = 0, T) p.state = p.__s, p.__d = !1, ne && ne(n), d = p.render(p.props, p.state, p.context), g.push.apply(p.__h, p._sb), p._sb = [];
			else do
				p.__d = !1, ne && ne(n), d = p.render(p.props, p.state, p.context), p.state = p.__s;
			while (p.__d && ++re < 25);
			p.state = p.__s, p.getChildContext != null && (i = y(y({}, i), p.getChildContext())), T && !m && p.getSnapshotBeforeUpdate != null && (b = p.getSnapshotBeforeUpdate(h, _)), ae = d != null && d.type === C && d.key == null ? me(d.props.children) : d, c = ie(e, v(ae) ? ae : [ae], n, r, i, a, o, s, c, l, u), p.base = n.__e, n.__u &= -161, p.__h.length && s.push(p), x && (p.__E = p.__ = null);
		} catch (e) {
			if (s.length = f, n.__v = null, l || o != null) {
				if (e.then) {
					for (n.__u |= l ? 160 : 128; c && c.nodeType == 8 && c.nextSibling;) c = c.nextSibling;
					o != null && (o[o.indexOf(c)] = null), n.__e = c;
				} else if (o != null) for (oe = o.length; oe--;) ee(o[oe]);
			} else n.__e = r.__e;
			n.__k ??= r.__k || [], e.then || fe(n), t.__e(e, n, r);
		}
	} else o == null && n.__v == r.__v ? (n.__k = r.__k, n.__e = r.__e) : c = n.__e = he(r.__e, n, r, i, a, o, s, l, u);
	return (d = t.diffed) && d(n), 128 & n.__u ? void 0 : c;
}
function fe(e) {
	e && (e.__c && (e.__c.__e = !0), e.__k && e.__k.some(fe));
}
function pe(e, n, r) {
	for (var i = 0; i < r.length; i++) ge(r[i], r[++i], r[++i]);
	t.__c && t.__c(n, e), e.some(function(n) {
		try {
			e = n.__h, n.__h = [], e.some(function(e) {
				e.call(n);
			});
		} catch (e) {
			t.__e(e, n.__v);
		}
	});
}
function me(e) {
	return typeof e != "object" || !e || e.__b > 0 ? e : v(e) ? e.map(me) : e.constructor === void 0 ? y({}, e) : null;
}
function he(n, r, i, a, o, s, c, l, u) {
	var d, f, p, m, g, _, y, b = i.props || h, x = r.props, S = r.type;
	if (S == "svg" ? o = "http://www.w3.org/2000/svg" : S == "math" ? o = "http://www.w3.org/1998/Math/MathML" : o ||= "http://www.w3.org/1999/xhtml", s != null) {
		for (d = 0; d < s.length; d++) if ((g = s[d]) && "setAttribute" in g == !!S && (S ? g.localName == S : g.nodeType == 3)) {
			n = g, s[d] = null;
			break;
		}
	}
	if (n == null) {
		if (S == null) return document.createTextNode(x);
		n = document.createElementNS(o, S, x.is && x), l &&= (t.__m && t.__m(r, s), !1), s = null;
	}
	if (S == null) b === x || l && n.data == x || (n.data = x);
	else {
		if (s = S == "textarea" && x.defaultValue != null ? null : s && e.call(n.childNodes), !l && s != null) for (b = {}, d = 0; d < n.attributes.length; d++) b[(g = n.attributes[d]).name] = g.value;
		for (d in b) g = b[d], d == "dangerouslySetInnerHTML" ? p = g : d == "children" || d in x || d == "value" && "defaultValue" in x || d == "checked" && "defaultChecked" in x || le(n, d, null, g, o);
		for (d in x) g = x[d], d == "children" ? m = g : d == "dangerouslySetInnerHTML" ? f = g : d == "value" ? _ = g : d == "checked" ? y = g : l && typeof g != "function" || b[d] === g || le(n, d, g, b[d], o);
		if (f) l || p && (f.__html == p.__html || f.__html == n.innerHTML) || (n.innerHTML = f.__html), r.__k = [];
		else if (p && (n.innerHTML = ""), ie(r.type == "template" ? n.content : n, v(m) ? m : [m], r, i, a, S == "foreignObject" ? "http://www.w3.org/1999/xhtml" : o, s, c, s ? s[0] : i.__k && T(i, 0), l, u), s != null) for (d = s.length; d--;) ee(s[d]);
		l && S != "textarea" || (d = "value", S == "progress" && _ == null ? n.removeAttribute("value") : _ != null && (_ !== n[d] || S == "progress" && !_ || S == "option" && _ != b[d]) && le(n, d, _, b[d], o), d = "checked", y != null && y != n[d] && le(n, d, y, b[d], o));
	}
	return n;
}
function ge(e, n, r) {
	try {
		if (typeof e == "function") {
			var i = typeof e.__u == "function";
			i && e.__u(), i && n == null || (e.__u = e(n));
		} else e.current = n;
	} catch (e) {
		t.__e(e, r);
	}
}
function _e(e, n, r) {
	var i, a;
	if (t.unmount && t.unmount(e), (i = e.ref) && (i.current && i.current != e.__e || ge(i, null, n)), (i = e.__c) != null) {
		if (i.componentWillUnmount) try {
			i.componentWillUnmount();
		} catch (e) {
			t.__e(e, n);
		}
		i.base = i.__P = i.__n = null;
	}
	if (i = e.__k) for (a = 0; a < i.length; a++) i[a] && _e(i[a], n, r || typeof e.type != "function");
	r || ee(e.__e), e.__c = e.__ = e.__e = void 0;
}
function ve(e, t, n) {
	return this.constructor(e, n);
}
function ye(n, r, i) {
	var a, o, s, c;
	r == document && (r = document.documentElement), t.__ && t.__(n, r), o = (a = typeof i == "function") ? null : i && i.__k || r.__k, s = [], c = [], de(r, n = (!a && i || r).__k = b(C, null, [n]), o || h, h, r.namespaceURI, !a && i ? [i] : o ? null : r.firstChild ? e.call(r.childNodes) : null, s, !a && i ? i : o ? o.__e : r.firstChild, a, c), pe(s, n, c), n.props.children = null;
}
function be(e, t) {
	ye(e, t, be);
}
function xe(t, n, r) {
	var i, a, o, s, c = y({}, t.props);
	for (o in t.type && t.type.defaultProps && (s = t.type.defaultProps), n) o == "key" ? i = n[o] : o == "ref" ? a = n[o] : c[o] = n[o] === void 0 && s != null ? s[o] : n[o];
	return arguments.length > 2 && (c.children = arguments.length > 3 ? e.call(arguments, 2) : r), x(t.type, c, i || t.key, a || t.ref, null);
}
function Se(e) {
	function t(e) {
		var n, r;
		return this.getChildContext || (n = /* @__PURE__ */ new Set(), (r = {})[t.__c] = this, this.getChildContext = function() {
			return r;
		}, this.componentWillUnmount = function() {
			n = null;
		}, this.shouldComponentUpdate = function(e) {
			this.props.value != e.value && n.forEach(function(e) {
				e.__e = !0, ne(e);
			});
		}, this.sub = function(e) {
			n.add(e);
			var t = e.componentWillUnmount;
			e.componentWillUnmount = function() {
				n && n.delete(e), t && t.call(e);
			};
		}), e.children;
	}
	return t.__c = "__cC" + m++, t.__ = e, t.Provider = t.__l = (t.Consumer = function(e, t) {
		return e.children(t);
	}).contextType = t, t;
}
e = g.slice, t = { __e: function(e, t, n, r) {
	for (var i, a, o; t = t.__;) if ((i = t.__c) && !i.__) try {
		if ((a = i.constructor) && a.getDerivedStateFromError != null && (i.setState(a.getDerivedStateFromError(e)), o = i.__d), i.componentDidCatch != null && (i.componentDidCatch(e, r || {}), o = i.__d), o) return i.__E = i;
	} catch (t) {
		e = t;
	}
	throw e;
} }, n = 0, w.prototype.setState = function(e, t) {
	var n = this.__s != null && this.__s != this.state ? this.__s : this.__s = y({}, this.state);
	typeof e == "function" && (e = e(y({}, n), this.props)), e && y(n, e), e != null && this.__v && (t && this._sb.push(t), ne(this));
}, w.prototype.forceUpdate = function(e) {
	this.__v && (this.__e = !0, e && this.__h.push(e), ne(this));
}, w.prototype.render = C, r = [], a = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, o = function(e, t) {
	return e.__v.__b - t.__v.__b;
}, re.__r = 0, s = Math.random().toString(8), c = "__d" + s, l = "__a" + s, u = /(PointerCapture)$|Capture$/i, d = 0, f = ue(!1), p = ue(!0), m = 0;
//#endregion
//#region node_modules/preact/hooks/dist/hooks.module.js
var Ce, O, we, Te, Ee = 0, De = [], k = t, Oe = k.__b, ke = k.__r, Ae = k.diffed, je = k.__c, Me = k.unmount, Ne = k.__;
function Pe(e, t) {
	k.__h && k.__h(O, e, Ee || t), Ee = 0;
	var n = O.__H ||= {
		__: [],
		__h: []
	};
	return e >= n.__.length && n.__.push({}), n.__[e];
}
function A(e) {
	return Ee = 1, Fe(Ke, e);
}
function Fe(e, t, n) {
	var r = Pe(Ce++, 2);
	if (r.t = e, !r.__c && (r.__ = [n ? n(t) : Ke(void 0, t), function(e) {
		var t = r.__N ? r.__N[0] : r.__[0], n = r.t(t, e);
		t !== n && (r.__N = [n, r.__[1]], r.__c.setState({}));
	}], r.__c = O, !O.__f)) {
		var i = function(e, t, n) {
			if (!r.__c.__H) return !0;
			var i = !1, o = r.__c.props !== e;
			if (r.__c.__H.__.some(function(e) {
				if (e.__N) {
					i = !0;
					var t = e.__[0];
					e.__ = e.__N, e.__N = void 0, t !== e.__[0] && (o = !0);
				}
			}), a) {
				var s = a.call(this, e, t, n);
				return i ? s || o : s;
			}
			return !i || o;
		};
		O.__f = !0;
		var a = O.shouldComponentUpdate, o = O.componentWillUpdate;
		O.componentWillUpdate = function(e, t, n) {
			if (this.__e) {
				var r = a;
				a = void 0, i(e, t, n), a = r;
			}
			o && o.call(this, e, t, n);
		}, O.shouldComponentUpdate = i;
	}
	return r.__N || r.__;
}
function j(e, t) {
	var n = Pe(Ce++, 3);
	!k.__s && Ge(n.__H, t) && (n.__ = e, n.u = t, O.__H.__h.push(n));
}
function Ie(e, t) {
	var n = Pe(Ce++, 4);
	!k.__s && Ge(n.__H, t) && (n.__ = e, n.u = t, O.__h.push(n));
}
function M(e) {
	return Ee = 5, N(function() {
		return { current: e };
	}, []);
}
function Le(e, t, n) {
	Ee = 6, Ie(function() {
		if (typeof e == "function") {
			var n = e(t());
			return function() {
				e(null), n && typeof n == "function" && n();
			};
		}
		if (e) return e.current = t(), function() {
			return e.current = null;
		};
	}, n == null ? n : n.concat(e));
}
function N(e, t) {
	var n = Pe(Ce++, 7);
	return Ge(n.__H, t) && (n.__ = e(), n.__H = t, n.__h = e), n.__;
}
function P(e, t) {
	return Ee = 8, N(function() {
		return e;
	}, t);
}
function F(e) {
	var t = O.context[e.__c], n = Pe(Ce++, 9);
	return n.c = e, t ? (n.__ ?? (n.__ = !0, t.sub(O)), t.props.value) : e.__;
}
function Re(e, t) {
	k.useDebugValue && k.useDebugValue(t ? t(e) : e);
}
function ze() {
	var e = Pe(Ce++, 11);
	if (!e.__) {
		for (var t = O.__v; t !== null && !t.__m && t.__ !== null;) t = t.__;
		var n = t.__m ||= [0, 0];
		e.__ = "P" + n[0] + "-" + n[1]++;
	}
	return e.__;
}
function Be() {
	for (var e; e = De.shift();) {
		var t = e.__H;
		if (e.__P && t) try {
			t.__h.some(Ue), t.__h.some(We), t.__h = [];
		} catch (n) {
			t.__h = [], k.__e(n, e.__v);
		}
	}
}
k.__b = function(e) {
	O = null, Oe && Oe(e);
}, k.__ = function(e, t) {
	e && t.__k && t.__k.__m && (e.__m = t.__k.__m), Ne && Ne(e, t);
}, k.__r = function(e) {
	ke && ke(e), Ce = 0;
	var t = (O = e.__c).__H;
	t && (we === O ? (t.__h = [], O.__h = [], t.__.some(function(e) {
		e.__N && (e.__ = e.__N), e.u = e.__N = void 0;
	})) : (t.__h.some(Ue), t.__h.some(We), t.__h = [], Ce = 0)), we = O;
}, k.diffed = function(e) {
	Ae && Ae(e);
	var t = e.__c;
	t && t.__H && (t.__H.__h.length && (De.push(t) !== 1 && Te === k.requestAnimationFrame || ((Te = k.requestAnimationFrame) || He)(Be)), t.__H.__.some(function(e) {
		e.u &&= (e.__H = e.u, void 0);
	})), we = O = null;
}, k.__c = function(e, t) {
	t.some(function(e) {
		try {
			e.__h.some(Ue), e.__h = e.__h.filter(function(e) {
				return !e.__ || We(e);
			});
		} catch (n) {
			t.some(function(e) {
				e.__h &&= [];
			}), t = [], k.__e(n, e.__v);
		}
	}), je && je(e, t);
}, k.unmount = function(e) {
	Me && Me(e);
	var t, n = e.__c;
	n && n.__H && (n.__H.__.some(function(e) {
		try {
			Ue(e);
		} catch (e) {
			t = e;
		}
	}), n.__H = void 0, t && k.__e(t, n.__v));
};
var Ve = typeof requestAnimationFrame == "function";
function He(e) {
	var t, n = function() {
		clearTimeout(r), Ve && cancelAnimationFrame(t), setTimeout(e);
	}, r = setTimeout(n, 35);
	Ve && (t = requestAnimationFrame(n));
}
function Ue(e) {
	var t = O, n = e.__c;
	typeof n == "function" && (e.__c = void 0, n()), O = t;
}
function We(e) {
	var t = O;
	e.__c = e.__(), O = t;
}
function Ge(e, t) {
	return !e || e.length !== t.length || t.some(function(t, n) {
		return t !== e[n];
	});
}
function Ke(e, t) {
	return typeof t == "function" ? t(e) : t;
}
//#endregion
//#region node_modules/preact/compat/dist/compat.module.js
function qe(e, t) {
	for (var n in t) e[n] = t[n];
	return e;
}
function Je(e, t) {
	for (var n in e) if (n !== "__source" && !(n in t)) return !0;
	for (var r in t) if (r !== "__source" && e[r] !== t[r]) return !0;
	return !1;
}
function Ye(e, t) {
	var n = t(), r = A({ t: {
		__: n,
		u: t
	} }), i = r[0].t, a = r[1];
	return Ie(function() {
		i.__ = n, i.u = t, Xe(i) && a({ t: i });
	}, [
		e,
		n,
		t
	]), j(function() {
		return Xe(i) && a({ t: i }), e(function() {
			Xe(i) && a({ t: i });
		});
	}, [e]), n;
}
function Xe(e) {
	try {
		return !((t = e.__) === (n = e.u()) && (t !== 0 || 1 / t == 1 / n) || t != t && n != n);
	} catch {
		return !0;
	}
	var t, n;
}
function Ze(e) {
	e();
}
function Qe(e) {
	return e;
}
function $e() {
	return [!1, Ze];
}
var et = Ie;
function tt(e, t) {
	this.props = e, this.context = t;
}
function nt(e, t) {
	function n(e) {
		var n = this.props.ref;
		return n != e.ref && n && (typeof n == "function" ? n(null) : n.current = null), t ? !t(this.props, e) || n != e.ref : Je(this.props, e);
	}
	function r(t) {
		return this.shouldComponentUpdate = n, b(e, t);
	}
	return r.displayName = "Memo(" + (e.displayName || e.name) + ")", r.__f = r.prototype.isReactComponent = !0, r.type = e, r;
}
(tt.prototype = new w()).isPureReactComponent = !0, tt.prototype.shouldComponentUpdate = function(e, t) {
	return Je(this.props, e) || Je(this.state, t);
};
var rt = t.__b;
t.__b = function(e) {
	e.type && e.type.__f && e.ref && (e.props.ref = e.ref, e.ref = null), rt && rt(e);
};
var it = typeof Symbol < "u" && Symbol.for && Symbol.for("react.forward_ref") || 3911;
function at(e) {
	function t(t) {
		var n = qe({}, t);
		return delete n.ref, e(n, t.ref || null);
	}
	return t.$$typeof = it, t.render = e, t.prototype.isReactComponent = t.__f = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
var ot = function(e, t) {
	return e == null ? null : D(D(e).map(t));
}, st = {
	map: ot,
	forEach: ot,
	count: function(e) {
		return e ? D(e).length : 0;
	},
	only: function(e) {
		var t = D(e);
		if (t.length !== 1) throw "Children.only";
		return t[0];
	},
	toArray: D
}, ct = t.__e;
t.__e = function(e, t, n, r) {
	if (e.then) {
		for (var i, a = t; a = a.__;) if ((i = a.__c) && i.__c) return t.__e ?? (t.__e = n.__e, t.__k = n.__k || []), i.__c(e, t);
	}
	ct(e, t, n, r);
};
var lt = t.unmount;
function ut(e, t, n) {
	return e && (e.__c && e.__c.__H && (e.__c.__H.__.forEach(function(e) {
		typeof e.__c == "function" && e.__c();
	}), e.__c.__H = null), (e = qe({}, e)).__c != null && (e.__c.__P === n && (e.__c.__P = t), e.__c.__e = !0, e.__c = null), e.__k = e.__k && e.__k.map(function(e) {
		return ut(e, t, n);
	})), e;
}
function dt(e, t, n) {
	return e && n && (e.__v = null, e.__k = e.__k && e.__k.map(function(e) {
		return dt(e, t, n);
	}), e.__c && e.__c.__P === t && (e.__e && n.appendChild(e.__e), e.__c.__e = !0, e.__c.__P = n)), e;
}
function ft() {
	this.__u = 0, this.o = null, this.__b = null;
}
function pt(e) {
	var t = e.__ && e.__.__c;
	return t && t.__a && t.__a(e);
}
function mt(e) {
	var t, n, r, i = null;
	function a(a) {
		if (t || (t = e()).then(function(e) {
			e && (i = e.default || e), r = !0;
		}, function(e) {
			n = e, r = !0;
		}), n) throw n;
		if (!r) throw t;
		return i ? b(i, a) : null;
	}
	return a.displayName = "Lazy", a.__f = !0, a;
}
function ht() {
	this.i = null, this.l = null;
}
t.unmount = function(e) {
	var t = e.__c;
	t && (t.__z = !0), t && t.__R && t.__R(), t && 32 & e.__u && (e.type = null), lt && lt(e);
}, (ft.prototype = new w()).__c = function(e, t) {
	var n = t.__c, r = this;
	r.o ??= [], r.o.push(n);
	var i = pt(r.__v), a = !1, o = function() {
		a || r.__z || (a = !0, n.__R = null, i ? i(c) : c());
	};
	n.__R = o;
	var s = n.__P;
	n.__P = null;
	var c = function() {
		if (!--r.__u) {
			if (r.state.__a) {
				var e = r.state.__a;
				r.__v.__k[0] = dt(e, e.__c.__P, e.__c.__O);
			}
			var t;
			for (r.setState({ __a: r.__b = null }); t = r.o.pop();) t.__P = s, t.forceUpdate();
		}
	};
	r.__u++ || 32 & t.__u || r.setState({ __a: r.__b = r.__v.__k[0] }), e.then(o, o);
}, ft.prototype.componentWillUnmount = function() {
	this.o = [];
}, ft.prototype.render = function(e, t) {
	if (this.__b) {
		if (this.__v.__k) {
			var n = document.createElement("div"), r = this.__v.__k[0].__c;
			this.__v.__k[0] = ut(this.__b, n, r.__O = r.__P);
		}
		this.__b = null;
	}
	var i = t.__a && b(C, null, e.fallback);
	return i && (i.__u &= -33), [b(C, null, t.__a ? null : e.children), i];
};
var gt = function(e, t, n) {
	if (++n[1] === n[0] && e.l.delete(t), e.props.revealOrder && (e.props.revealOrder[0] !== "t" || !e.l.size)) for (n = e.i; n;) {
		for (; n.length > 3;) n.pop()();
		if (n[1] < n[0]) break;
		e.i = n = n[2];
	}
};
function _t(e) {
	return this.getChildContext = function() {
		return e.context;
	}, e.children;
}
function vt(e) {
	var t = this, n = e.h;
	if (t.componentWillUnmount = function() {
		ye(null, t.v), t.v = null, t.h = null;
	}, t.h && t.h !== n && t.componentWillUnmount(), !t.v) {
		for (var r = t.__v; r !== null && !r.__m && r.__ !== null;) r = r.__;
		t.h = n, t.v = {
			nodeType: 1,
			parentNode: n,
			childNodes: [],
			__k: { __m: r.__m },
			contains: function() {
				return !0;
			},
			namespaceURI: n.namespaceURI,
			insertBefore: function(e, n) {
				this.childNodes.push(e), t.h.insertBefore(e, n);
			},
			removeChild: function(e) {
				this.childNodes.splice(this.childNodes.indexOf(e) >>> 1, 1), t.h.removeChild(e);
			}
		};
	}
	ye(b(_t, { context: t.context }, e.__v), t.v);
}
function yt(e, t) {
	var n = b(vt, {
		__v: e,
		h: t
	});
	return n.containerInfo = t, n;
}
(ht.prototype = new w()).__a = function(e) {
	var t = this, n = pt(t.__v), r = t.l.get(e);
	return r[0]++, function(i) {
		var a = function() {
			t.props.revealOrder ? (r.push(i), gt(t, e, r)) : i();
		};
		n ? n(a) : a();
	};
}, ht.prototype.render = function(e) {
	this.i = null, this.l = /* @__PURE__ */ new Map();
	var t = D(e.children);
	e.revealOrder && e.revealOrder[0] === "b" && t.reverse();
	for (var n = t.length; n--;) this.l.set(t[n], this.i = [
		1,
		0,
		this.i
	]);
	return e.children;
}, ht.prototype.componentDidUpdate = ht.prototype.componentDidMount = function() {
	var e = this;
	this.l.forEach(function(t, n) {
		gt(e, n, t);
	});
};
var bt = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, xt = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, St = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, Ct = /[A-Z0-9]/g, wt = typeof document < "u", Tt = function(e) {
	return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(e);
};
function Et(e, t, n) {
	return t.__k ?? (t.textContent = ""), ye(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
function Dt(e, t, n) {
	return be(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
w.prototype.isReactComponent = !0, [
	"componentWillMount",
	"componentWillReceiveProps",
	"componentWillUpdate"
].forEach(function(e) {
	Object.defineProperty(w.prototype, e, {
		configurable: !0,
		get: function() {
			return this["UNSAFE_" + e];
		},
		set: function(t) {
			Object.defineProperty(this, e, {
				configurable: !0,
				writable: !0,
				value: t
			});
		}
	});
});
var Ot = t.event;
t.event = function(e) {
	return Ot && (e = Ot(e)), e.persist = function() {}, e.isPropagationStopped = function() {
		return this.cancelBubble;
	}, e.isDefaultPrevented = function() {
		return this.defaultPrevented;
	}, e.nativeEvent = e;
};
var kt, At = {
	configurable: !0,
	get: function() {
		return this.class;
	}
}, jt = t.vnode;
t.vnode = function(e) {
	typeof e.type == "string" && function(e) {
		var t = e.props, n = e.type, r = {}, i = n.indexOf("-") == -1;
		for (var a in t) {
			var o = t[a];
			if (!(a === "value" && "defaultValue" in t && o == null || wt && a === "children" && n === "noscript" || a === "class" || a === "className")) {
				var s = a.toLowerCase();
				a === "defaultValue" && "value" in t && t.value == null ? a = "value" : a === "download" && !0 === o ? o = "" : s === "translate" && o === "no" ? o = !1 : s[0] === "o" && s[1] === "n" ? s === "ondoubleclick" ? a = "ondblclick" : s !== "onchange" || n !== "input" && n !== "textarea" || Tt(t.type) ? s === "onfocus" ? a = "onfocusin" : s === "onblur" ? a = "onfocusout" : St.test(a) && (a = s) : s = a = "oninput" : i && xt.test(a) ? a = a.replace(Ct, "-$&").toLowerCase() : o === null && (o = void 0), s === "oninput" && r[a = s] && (a = "oninputCapture"), r[a] = o;
			}
		}
		n == "select" && (r.multiple && Array.isArray(r.value) && (r.value = D(t.children).forEach(function(e) {
			e.props.selected = r.value.indexOf(e.props.value) != -1;
		})), r.defaultValue != null && (r.value = D(t.children).forEach(function(e) {
			e.props.selected = r.multiple ? r.defaultValue.indexOf(e.props.value) != -1 : r.defaultValue == e.props.value;
		}))), t.class && !t.className ? (r.class = t.class, Object.defineProperty(r, "className", At)) : t.className && (r.class = r.className = t.className), e.props = r;
	}(e), e.$$typeof = bt, jt && jt(e);
};
var Mt = t.__r;
t.__r = function(e) {
	Mt && Mt(e), kt = e.__c;
};
var Nt = t.diffed;
t.diffed = function(e) {
	Nt && Nt(e);
	var t = e.props, n = e.__e;
	n != null && e.type === "textarea" && "value" in t && t.value !== n.value && (n.value = t.value == null ? "" : t.value), kt = null;
};
var Pt = { ReactCurrentDispatcher: { current: {
	readContext: function(e) {
		return kt.__n[e.__c].props.value;
	},
	useCallback: P,
	useContext: F,
	useDebugValue: Re,
	useDeferredValue: Qe,
	useEffect: j,
	useId: ze,
	useImperativeHandle: Le,
	useInsertionEffect: et,
	useLayoutEffect: Ie,
	useMemo: N,
	useReducer: Fe,
	useRef: M,
	useState: A,
	useSyncExternalStore: Ye,
	useTransition: $e
} } };
function Ft(e) {
	return b.bind(null, e);
}
function It(e) {
	return !!e && e.$$typeof === bt;
}
function Lt(e) {
	return It(e) && e.type === C;
}
function Rt(e) {
	return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function zt(e) {
	return It(e) ? xe.apply(null, arguments) : e;
}
function Bt(e) {
	return !!e.__k && (ye(null, e), !0);
}
function Vt(e) {
	return e && (e.base || e.nodeType === 1 && e) || null;
}
var I = {
	useState: A,
	useId: ze,
	useReducer: Fe,
	useEffect: j,
	useLayoutEffect: Ie,
	useInsertionEffect: et,
	useTransition: $e,
	useDeferredValue: Qe,
	useSyncExternalStore: Ye,
	startTransition: Ze,
	useRef: M,
	useImperativeHandle: Le,
	useMemo: N,
	useCallback: P,
	useContext: F,
	useDebugValue: Re,
	version: "18.3.1",
	Children: st,
	render: Et,
	hydrate: Dt,
	unmountComponentAtNode: Bt,
	createPortal: yt,
	createElement: b,
	createContext: Se,
	createFactory: Ft,
	cloneElement: zt,
	createRef: S,
	Fragment: C,
	isValidElement: It,
	isElement: It,
	isFragment: Lt,
	isMemo: Rt,
	findDOMNode: Vt,
	Component: w,
	PureComponent: tt,
	memo: nt,
	forwardRef: at,
	flushSync: function(e, n) {
		var r = t.debounceRendering;
		t.debounceRendering = function(e) {
			return e();
		};
		var i = e(n);
		return t.debounceRendering = r, i;
	},
	unstable_batchedUpdates: function(e, t) {
		return e(t);
	},
	StrictMode: C,
	Suspense: ft,
	SuspenseList: ht,
	lazy: mt,
	__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: Pt
};
//#endregion
//#region node_modules/preact/compat/client.mjs
function Ht(e) {
	return {
		render: function(t) {
			Et(t, e);
		},
		unmount: function() {
			Bt(e);
		}
	};
}
function Ut(e, t) {
	return Dt(t, e), Ht(e);
}
var Wt = {
	createRoot: Ht,
	hydrateRoot: Ut
};
//#endregion
//#region node_modules/flairup/dist/esm/index.js
function Gt(e) {
	return [].concat(e);
}
function Kt(e) {
	return e.startsWith(":");
}
function qt(e) {
	return Qt(e) && (e === "*" || e.length > 1 && ":>~.+*".includes(e.slice(0, 1)) || $t(e));
}
function Jt(e, t) {
	return (Qt(t) || typeof t == "number") && !Zt(e) && !Kt(e) && !Yt(e);
}
function Yt(e) {
	return e.startsWith("@media");
}
function Xt(e) {
	return e === ".";
}
function Zt(e) {
	return e === "--";
}
function Qt(e) {
	return e + "" === e;
}
function $t(e) {
	return Qt(e) && (e.startsWith("&") || Kt(e));
}
function en(e, t = "") {
	return e.filter(Boolean).join(t);
}
function tn(e, t) {
	let n = 0;
	if (t.length === 0) return n.toString();
	for (let e = 0; e < t.length; e++) {
		let r = t.charCodeAt(e);
		n = (n << 5) - n + r, n &= n;
	}
	return `${e ?? "cl"}_${n.toString(36)}`;
}
function nn(e, t) {
	return e === "content" ? `"${t}"` : t;
}
function rn(e) {
	return e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}
function an(e, t) {
	return `${e}:${t}`;
}
function on(e) {
	return e ? `.${e}` : "";
}
function sn(e, t) {
	return e ? `${e}
${t}` : t;
}
var cn = class e {
	constructor(e, t, n, r) {
		this.sheet = e, this.property = t, this.value = n, this.selector = r, this.property = t, this.value = n, this.joined = an(t, n);
		let i = this.selector.preconditions.concat(this.selector.postconditions);
		this.hash = this.selector.hasConditions ? this.selector.scopeClassName : tn(this.sheet.name, this.joined), this.key = en([
			this.joined,
			i,
			this.hash
		]);
	}
	toString() {
		let t = ln(this.selector.preconditions, { right: this.hash });
		return t = ln(this.selector.postconditions, { left: t }), `${t} {${e.genRule(this.property, this.value)}}`;
	}
	static genRule(e, t) {
		return an(rn(e), nn(e, t)) + ";";
	}
};
function ln(e, { left: t = "", right: n = "" } = {}) {
	return en([e.reduce((e, t) => Kt(t) ? e + t : $t(t) ? e + t.slice(1) : en([e, t], " "), t), on(n)], " ");
}
var un = class e {
	constructor(e, t = null, { preconditions: n, postconditions: r } = {}) {
		this.sheet = e, this.preconditions = [], this.scopeClassName = null, this.scopeName = null, this.postconditions = [], this.preconditions = n ? Gt(n) : [], this.postconditions = r ? Gt(r) : [], this.setScope(t);
	}
	setScope(e) {
		return e && (this.scopeClassName ||= (this.scopeName = e, tn(this.sheet.name, e + this.sheet.count))), this;
	}
	get hasConditions() {
		return this.preconditions.length > 0 || this.postconditions.length > 0;
	}
	addScope(t) {
		return new e(this.sheet, t, {
			preconditions: this.preconditions,
			postconditions: this.postconditions
		});
	}
	addPrecondition(t) {
		return new e(this.sheet, this.scopeClassName, {
			postconditions: this.postconditions,
			preconditions: this.preconditions.concat(t)
		});
	}
	addPostcondition(t) {
		return new e(this.sheet, this.scopeClassName, {
			preconditions: this.preconditions,
			postconditions: this.postconditions.concat(t)
		});
	}
	createRule(e, t) {
		return new cn(this.sheet, e, t, this);
	}
}, dn = class {
	constructor(e, t) {
		this.name = e, this.rootNode = t, this.storedStyles = {}, this.storedClasses = {}, this.style = "", this.count = 0, this.id = `flairup-${e}`, this.styleTag = this.createStyleTag();
	}
	getStyle() {
		return this.style;
	}
	append(e) {
		this.style = sn(this.style, e);
	}
	apply() {
		this.count++, this.styleTag && (this.styleTag.innerHTML = this.style);
	}
	isApplied() {
		return !!this.styleTag;
	}
	createStyleTag() {
		if (typeof document > "u" || this.isApplied() || this.rootNode === null) return this.styleTag;
		let e = document.createElement("style");
		return e.type = "text/css", e.id = this.id, (this.rootNode ?? document.head).appendChild(e), e;
	}
	addRule(e) {
		let t = this.storedClasses[e.key];
		return Qt(t) ? t : (this.storedClasses[e.key] = e.hash, this.storedStyles[e.hash] = [e.property, e.value], this.append(e.toString()), e.hash);
	}
};
function fn(e, t) {
	for (let n in e) t(n.trim(), e[n]);
}
function L(...e) {
	return en(e.reduce((e, t) => (t instanceof Set ? e.push(...t) : typeof t == "string" ? e.push(t) : Array.isArray(t) ? e.push(L(...t)) : typeof t == "object" && Object.entries(t).forEach(([t, n]) => {
		n && e.push(t);
	}), e), []), " ").trim();
}
function pn(e, t) {
	let n = new dn(e, t);
	return {
		create: r,
		getStyle: n.getStyle.bind(n),
		isApplied: n.isApplied.bind(n)
	};
	function r(e) {
		let t = {};
		return mn(n, e, new un(n)).forEach(([e, t, i]) => {
			hn(n, t, i).forEach((t) => {
				r(e, t);
			});
		}), n.apply(), t;
		function r(e, n) {
			t[e] = t[e] ?? /* @__PURE__ */ new Set(), t[e].add(n);
		}
	}
}
function mn(e, t, n) {
	let r = [];
	return fn(t, (i, a) => {
		if (qt(i)) return mn(e, a, n.addPrecondition(i)).forEach((e) => r.push(e));
		r.push([
			i,
			t[i],
			n.addScope(i)
		]);
	}), r;
}
function hn(e, t, n) {
	let r = /* @__PURE__ */ new Set();
	return fn(t, (t, i) => {
		let a = [];
		if (qt(t)) a = hn(e, i, n.addPostcondition(t));
		else if (Xt(t)) a = Gt(i);
		else if (Yt(t)) a = vn(e, i, t, n);
		else if (Zt(t)) a = _n(e, i, n);
		else if (Jt(t, i)) {
			let a = n.createRule(t, i);
			e.addRule(a), r.add(a.hash);
		}
		return gn(a, r);
	}), r;
}
function gn(e, t) {
	return e.forEach((e) => t.add(e)), t;
}
function _n(e, t, n) {
	let r = /* @__PURE__ */ new Set(), i = [];
	if (fn(t, (t, a) => {
		if (Jt(t, a)) {
			i.push(cn.genRule(t, a));
			return;
		}
		gn(hn(e, a ?? {}, n), r);
	}), !n.scopeClassName) return r;
	if (i.length) {
		let t = i.join(" ");
		e.append(`${ln(n.preconditions, { right: n.scopeClassName })} {${t}}`);
	}
	return r.add(n.scopeClassName), r;
}
function vn(e, t, n, r) {
	e.append(n + " {");
	let i = hn(e, t, r);
	return e.append("}"), i;
}
//#endregion
//#region node_modules/emoji-picker-react/dist/emoji-picker-react.esm.js
function yn(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function bn(e, t) {
	var n = typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n) return (n = n.call(e)).next.bind(n);
	if (Array.isArray(e) || (n = wn(e)) || t && e && typeof e.length == "number") {
		n && (e = n);
		var r = 0;
		return function() {
			return r >= e.length ? { done: !0 } : {
				done: !1,
				value: e[r++]
			};
		};
	}
	throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function R() {
	return R = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, R.apply(null, arguments);
}
function xn(e, t) {
	e.prototype = Object.create(t.prototype), e.prototype.constructor = e, Cn(e, t);
}
function Sn(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function Cn(e, t) {
	return Cn = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
		return e.__proto__ = t, e;
	}, Cn(e, t);
}
function wn(e, t) {
	if (e) {
		if (typeof e == "string") return yn(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? yn(e, t) : void 0;
	}
}
var z;
(function(e) {
	e.hiddenOnSearch = "epr-hidden-on-search", e.searchActive = "epr-search-active", e.hidden = "epr-hidden", e.visible = "epr-visible", e.active = "epr-active", e.emoji = "epr-emoji", e.category = "epr-emoji-category", e.label = "epr-emoji-category-label", e.categoryContent = "epr-emoji-category-content", e.emojiHasVariations = "epr-emoji-has-variations", e.scrollBody = "epr-body", e.emojiList = "epr-emoji-list", e.external = "__EmojiPicker__", e.emojiPicker = "EmojiPickerReact", e.open = "epr-open", e.vertical = "epr-vertical", e.horizontal = "epr-horizontal", e.variationPicker = "epr-emoji-variation-picker", e.darkTheme = "epr-dark-theme", e.autoTheme = "epr-auto-theme";
})(z ||= {});
function B() {
	return [...arguments].map(function(e) {
		return "." + e;
	}).join("");
}
var V = /*#__PURE__*/ pn("epr", null), Tn = {
	display: "none",
	opacity: "0",
	pointerEvents: "none",
	visibility: "hidden",
	overflow: "hidden"
}, En = /*#__PURE__*/ V.create({ hidden: /*#__PURE__*/ R({ ".": z.hidden }, Tn) }), Dn = /*#__PURE__*/ nt(function(e) {
	var t = e.nonce;
	return b("style", {
		nonce: t,
		suppressHydrationWarning: !0,
		dangerouslySetInnerHTML: { __html: V.getStyle() }
	});
}), On = /*#__PURE__*/ V.create({
	".epr-main": {
		":has(input:not(:placeholder-shown))": {
			categoryBtn: { ":hover": {
				opacity: "1",
				backgroundPositionY: "var(--epr-category-navigation-button-size)"
			} },
			hiddenOnSearch: /*#__PURE__*/ R({ ".": z.hiddenOnSearch }, Tn)
		},
		":has(input:placeholder-shown)": { visibleOnSearchOnly: Tn }
	},
	hiddenOnReactions: { transition: "all 0.5s ease-in-out" },
	".epr-reactions": { hiddenOnReactions: {
		height: "0px",
		width: "0px",
		opacity: "0",
		pointerEvents: "none",
		overflow: "hidden"
	} },
	".EmojiPickerReact:not(.epr-search-active)": {
		categoryBtn: {
			":hover": {
				opacity: "1",
				backgroundPositionY: "var(--epr-category-navigation-button-size)"
			},
			"&.epr-active": {
				opacity: "1",
				backgroundPositionY: "var(--epr-category-navigation-button-size)"
			}
		},
		visibleOnSearchOnly: /*#__PURE__*/ R({ ".": "epr-visible-on-search-only" }, Tn)
	}
});
function kn(e, t) {
	var n, r;
	return {
		".epr-dark-theme": (n = {}, n[e] = t, n),
		".epr-auto-theme": (r = {}, r[e] = { "@media (prefers-color-scheme: dark)": t }, r)
	};
}
function An(e, t) {
	var n = e.customEmojis ?? [], r = t.customEmojis ?? [];
	return e.open === t.open && e.emojiVersion === t.emojiVersion && e.reactionsDefaultOpen === t.reactionsDefaultOpen && e.searchPlaceHolder === t.searchPlaceHolder && e.searchPlaceholder === t.searchPlaceholder && e.searchClearButtonLabel === t.searchClearButtonLabel && e.defaultSkinTone === t.defaultSkinTone && e.skinTonesDisabled === t.skinTonesDisabled && e.autoFocusSearch === t.autoFocusSearch && e.emojiStyle === t.emojiStyle && e.theme === t.theme && e.suggestedEmojisMode === t.suggestedEmojisMode && e.lazyLoadEmojis === t.lazyLoadEmojis && e.className === t.className && e.height === t.height && e.width === t.width && e.style === t.style && e.searchDisabled === t.searchDisabled && e.skinTonePickerLocation === t.skinTonePickerLocation && n.length === r.length && e.emojiData === t.emojiData;
}
var jn = [
	"1f44d",
	"2764-fe0f",
	"1f603",
	"1f622",
	"1f64f",
	"1f44e",
	"1f621"
], Mn;
(function(e) {
	e.RECENT = "recent", e.FREQUENT = "frequent";
})(Mn ||= {});
var H;
(function(e) {
	e.NATIVE = "native", e.APPLE = "apple", e.TWITTER = "twitter", e.GOOGLE = "google", e.FACEBOOK = "facebook";
})(H ||= {});
var Nn;
(function(e) {
	e.DARK = "dark", e.LIGHT = "light", e.AUTO = "auto";
})(Nn ||= {});
var U;
(function(e) {
	e.NEUTRAL = "neutral", e.LIGHT = "1f3fb", e.MEDIUM_LIGHT = "1f3fc", e.MEDIUM = "1f3fd", e.MEDIUM_DARK = "1f3fe", e.DARK = "1f3ff";
})(U ||= {});
var W;
(function(e) {
	e.SUGGESTED = "suggested", e.CUSTOM = "custom", e.SMILEYS_PEOPLE = "smileys_people", e.ANIMALS_NATURE = "animals_nature", e.FOOD_DRINK = "food_drink", e.TRAVEL_PLACES = "travel_places", e.ACTIVITIES = "activities", e.OBJECTS = "objects", e.SYMBOLS = "symbols", e.FLAGS = "flags";
})(W ||= {});
var Pn;
(function(e) {
	e.SEARCH = "SEARCH", e.PREVIEW = "PREVIEW";
})(Pn ||= {});
var Fn = "https://cdn.jsdelivr.net/npm/emoji-datasource-apple/img/apple/64/", In = "https://cdn.jsdelivr.net/npm/emoji-datasource-facebook/img/facebook/64/", Ln = "https://cdn.jsdelivr.net/npm/emoji-datasource-twitter/img/twitter/64/", Rn = "https://cdn.jsdelivr.net/npm/emoji-datasource-google/img/google/64/";
function zn(e) {
	switch (e) {
		case H.TWITTER: return Ln;
		case H.GOOGLE: return Rn;
		case H.FACEBOOK: return In;
		case H.APPLE:
		default: return Fn;
	}
}
var Bn = [
	U.NEUTRAL,
	U.LIGHT,
	U.MEDIUM_LIGHT,
	U.MEDIUM,
	U.MEDIUM_DARK,
	U.DARK
], Vn = /*#__PURE__*/ Object.entries(U).reduce(function(e, t) {
	var n = t[0], r = t[1];
	return e[r] = n, e;
}, {}), Hn = /*#__PURE__*/ Bn.reduce(function(e, t) {
	var n;
	return Object.assign(e, (n = {}, n[t] = t, n));
}, {}), G;
(function(e) {
	e.name = "n", e.unified = "u", e.variations = "v", e.added_in = "a", e.imgUrl = "imgUrl";
})(G ||= {});
function Un(e) {
	return e[G.name] ?? [];
}
function Wn(e) {
	return parseFloat(e[G.added_in] || "0");
}
function Gn(e) {
	if (!e) return "";
	var t = Un(e);
	return t[t.length - 1];
}
function Kn(e) {
	var t = e.split("-");
	return Hn[t.splice(1, 1)[0]] ? t.join("-") : e;
}
function qn(e, t) {
	var n = e[G.unified];
	return !t || !Xn(e) ? n : Zn(e, t) ?? n;
}
function Jn(e, t) {
	return "" + zn(t) + e + ".png";
}
function Yn(e) {
	return e[G.variations] ?? [];
}
function Xn(e) {
	return Yn(e).length > 0;
}
function Zn(e, t) {
	return t ? Yn(e).find(function(e) {
		return e.includes(t);
	}) : qn(e);
}
function Qn(e) {
	var t = e.split("-")[1];
	return Object.keys(Hn).includes(t) ? t : null;
}
var K, $n = [
	W.SUGGESTED,
	W.CUSTOM,
	W.SMILEYS_PEOPLE,
	W.ANIMALS_NATURE,
	W.FOOD_DRINK,
	W.TRAVEL_PLACES,
	W.ACTIVITIES,
	W.OBJECTS,
	W.SYMBOLS,
	W.FLAGS
], er = {
	name: "Recently Used",
	category: W.SUGGESTED
}, tr = (K = {}, K[W.SUGGESTED] = {
	category: W.SUGGESTED,
	name: "Frequently Used"
}, K[W.CUSTOM] = {
	category: W.CUSTOM,
	name: "Custom Emojis"
}, K[W.SMILEYS_PEOPLE] = {
	category: W.SMILEYS_PEOPLE,
	name: "Smileys & People"
}, K[W.ANIMALS_NATURE] = {
	category: W.ANIMALS_NATURE,
	name: "Animals & Nature"
}, K[W.FOOD_DRINK] = {
	category: W.FOOD_DRINK,
	name: "Food & Drink"
}, K[W.TRAVEL_PLACES] = {
	category: W.TRAVEL_PLACES,
	name: "Travel & Places"
}, K[W.ACTIVITIES] = {
	category: W.ACTIVITIES,
	name: "Activities"
}, K[W.OBJECTS] = {
	category: W.OBJECTS,
	name: "Objects"
}, K[W.SYMBOLS] = {
	category: W.SYMBOLS,
	name: "Symbols"
}, K[W.FLAGS] = {
	category: W.FLAGS,
	name: "Flags"
}, K);
function nr(e) {
	return $n.map(function(t) {
		return R({}, tr[t], e && e[t] && e[t]);
	});
}
function rr(e) {
	return e.category;
}
function ir(e) {
	return e.name;
}
function ar(e, t, n) {
	var r;
	e === void 0 && (e = []), t === void 0 && (t = {});
	var i = function() {
		var e = n != null && n.categories ? Object.fromEntries(Object.entries(n.categories).filter(function(e) {
			return !!e[1];
		})) : {};
		if (t.suggestionMode === Mn.RECENT) {
			var r = n?.categories?.suggested_recent;
			e[W.SUGGESTED] = r ? {
				category: W.SUGGESTED,
				name: r.name
			} : er;
		}
		return e;
	}(), a = nr(i);
	return (r = e) != null && r.length ? e.map(function(e) {
		return typeof e == "string" ? or(e, i[e]) : R({}, or(e.category, i[e.category]), e);
	}) : a;
}
function or(e, t) {
	return t === void 0 && (t = {}), Object.assign(tr[e], t);
}
var sr = [
	"2640-fe0f",
	"2642-fe0f",
	"2695-fe0f"
], cr = "Search", lr = "Clear", ur = "No results found", dr = " found. Use up and down arrow keys to navigate.", fr = "1 result" + dr, pr = "%n results" + dr;
function mr(e) {
	var t, n, r;
	e === void 0 && (e = {});
	var i = hr(), a = (t = e.emojiData) == null || (n = t.categories) == null ? void 0 : n.preview_mood?.name, o = R({}, i.previewConfig, a && !((r = e.previewConfig) != null && r.defaultCaption) ? { defaultCaption: a } : {}, e.previewConfig ?? {}), s = Object.assign(i, e), c = ar(e.categories, { suggestionMode: s.suggestedEmojisMode }, e.emojiData);
	s.hiddenEmojis.forEach(function(e) {
		s.unicodeToHide.add(e);
	});
	var l = s.searchDisabled ? Pn.PREVIEW : s.skinTonePickerLocation;
	return R({}, s, {
		categories: c,
		previewConfig: o,
		skinTonePickerLocation: l
	});
}
function hr() {
	return {
		autoFocusSearch: !0,
		categories: nr(),
		className: "",
		customEmojis: [],
		defaultSkinTone: U.NEUTRAL,
		emojiStyle: H.APPLE,
		emojiVersion: null,
		getEmojiUrl: Jn,
		height: 450,
		lazyLoadEmojis: !1,
		previewConfig: R({}, gr),
		searchDisabled: !1,
		searchPlaceHolder: cr,
		searchPlaceholder: cr,
		searchClearButtonLabel: lr,
		skinTonePickerLocation: Pn.SEARCH,
		skinTonesDisabled: !1,
		style: {},
		suggestedEmojisMode: Mn.FREQUENT,
		theme: Nn.LIGHT,
		unicodeToHide: new Set(sr),
		width: 350,
		reactionsDefaultOpen: !1,
		reactions: jn,
		open: !0,
		allowExpandReactions: !0,
		hiddenEmojis: [],
		emojiData: void 0,
		categoryIcons: {},
		nonce: void 0
	};
}
var gr = {
	defaultEmoji: "1f60a",
	defaultCaption: "What's your mood?",
	showPreview: !0
}, _r = ["children"], vr = /*#__PURE__*/ Se(/*#__PURE__*/ hr());
function yr(e) {
	var t = e.children, n = br(Sn(e, _r));
	return b(vr.Provider, { value: n }, t);
}
function br(e) {
	var t = A(function() {
		return mr(e);
	}), n = t[0], r = t[1];
	return j(function() {
		An(n, e) || r(mr(e));
	}, [
		e.customEmojis?.length,
		e.open,
		e.emojiVersion,
		e.reactionsDefaultOpen,
		e.searchPlaceHolder,
		e.searchPlaceholder,
		e.searchClearButtonLabel,
		e.defaultSkinTone,
		e.skinTonesDisabled,
		e.autoFocusSearch,
		e.emojiStyle,
		e.theme,
		e.suggestedEmojisMode,
		e.lazyLoadEmojis,
		e.className,
		e.height,
		e.width,
		e.searchDisabled,
		e.skinTonePickerLocation,
		e.allowExpandReactions,
		e.emojiData
	]), n;
}
function q() {
	return F(vr);
}
function xr(e, t) {
	t === void 0 && (t = 0);
	var n = A(e), r = n[0], i = n[1], a = M(null);
	function o(e) {
		return new Promise(function(n) {
			a.current && clearTimeout(a.current), a.current = window?.setTimeout(function() {
				i(e), n(e);
			}, t);
		});
	}
	return [r, o];
}
var Sr = {
	categories: {
		smileys_people: {
			category: "smileys_people",
			name: "people & body"
		},
		animals_nature: {
			category: "animals_nature",
			name: "animals & nature"
		},
		food_drink: {
			category: "food_drink",
			name: "food & drink"
		},
		travel_places: {
			category: "travel_places",
			name: "travel & places"
		},
		activities: {
			category: "activities",
			name: "activities"
		},
		objects: {
			category: "objects",
			name: "objects"
		},
		symbols: {
			category: "symbols",
			name: "symbols"
		},
		flags: {
			category: "flags",
			name: "flags"
		},
		suggested: {
			category: "suggested",
			name: "Frequently Used"
		},
		custom: {
			category: "custom",
			name: "Custom Emojis"
		},
		suggested_recent: {
			category: "suggested",
			name: "Recently Used"
		},
		preview_mood: {
			category: "preview_mood",
			name: "What's your mood?"
		}
	},
	emojis: {
		custom: [],
		smileys_people: [
			{
				n: [
					"face",
					"grin",
					"grinning face"
				],
				u: "1f600",
				a: "1"
			},
			{
				n: [
					"face",
					"open",
					"mouth",
					"smile",
					"grinning face with big eyes"
				],
				u: "1f603",
				a: "0.6"
			},
			{
				n: [
					"eye",
					"face",
					"open",
					"mouth",
					"smile",
					"grinning face with smiling eyes"
				],
				u: "1f604",
				a: "0.6"
			},
			{
				n: [
					"eye",
					"face",
					"grin",
					"smile",
					"beaming face with smiling eyes"
				],
				u: "1f601",
				a: "0.6"
			},
			{
				n: [
					"face",
					"laugh",
					"mouth",
					"smile",
					"satisfied",
					"grinning squinting face"
				],
				u: "1f606",
				a: "0.6"
			},
			{
				n: [
					"cold",
					"face",
					"open",
					"smile",
					"sweat",
					"grinning face with sweat"
				],
				u: "1f605",
				a: "0.6"
			},
			{
				n: [
					"face",
					"rofl",
					"floor",
					"laugh",
					"rotfl",
					"rolling",
					"rolling on the floor laughing"
				],
				u: "1f923",
				a: "3"
			},
			{
				n: [
					"joy",
					"face",
					"tear",
					"laugh",
					"face with tears of joy"
				],
				u: "1f602",
				a: "0.6"
			},
			{
				n: [
					"face",
					"smile",
					"slightly smiling face"
				],
				u: "1f642",
				a: "1"
			},
			{
				n: [
					"face",
					"upside down",
					"upside down face"
				],
				u: "1f643",
				a: "1"
			},
			{
				n: [
					"melt",
					"liquid",
					"dissolve",
					"disappear",
					"melting face"
				],
				u: "1fae0",
				a: "14"
			},
			{
				n: [
					"face",
					"wink",
					"winking face"
				],
				u: "1f609",
				a: "0.6"
			},
			{
				n: [
					"eye",
					"face",
					"blush",
					"smile",
					"smiling face with smiling eyes"
				],
				u: "1f60a",
				a: "0.6"
			},
			{
				n: [
					"face",
					"halo",
					"angel",
					"fantasy",
					"innocent",
					"smiling face with halo"
				],
				u: "1f607",
				a: "1"
			},
			{
				n: [
					"adore",
					"crush",
					"hearts",
					"in love",
					"smiling face with hearts"
				],
				u: "1f970",
				a: "11"
			},
			{
				n: [
					"eye",
					"face",
					"love",
					"smile",
					"smiling face with heart eyes"
				],
				u: "1f60d",
				a: "0.6"
			},
			{
				n: [
					"eyes",
					"face",
					"star",
					"grinning",
					"star struck"
				],
				u: "1f929",
				a: "5"
			},
			{
				n: [
					"face",
					"kiss",
					"face blowing a kiss"
				],
				u: "1f618",
				a: "0.6"
			},
			{
				n: [
					"face",
					"kiss",
					"kissing face"
				],
				u: "1f617",
				a: "1"
			},
			{
				n: [
					"face",
					"smile",
					"relaxed",
					"outlined",
					"smiling face"
				],
				u: "263a-fe0f",
				a: "0.6"
			},
			{
				n: [
					"eye",
					"face",
					"kiss",
					"closed",
					"kissing face with closed eyes"
				],
				u: "1f61a",
				a: "0.6"
			},
			{
				n: [
					"eye",
					"face",
					"kiss",
					"smile",
					"kissing face with smiling eyes"
				],
				u: "1f619",
				a: "1"
			},
			{
				n: [
					"tear",
					"proud",
					"smiling",
					"touched",
					"grateful",
					"relieved",
					"smiling face with tear"
				],
				u: "1f972",
				a: "13"
			},
			{
				n: [
					"yum",
					"face",
					"smile",
					"delicious",
					"savouring",
					"face savoring food"
				],
				u: "1f60b",
				a: "0.6"
			},
			{
				n: [
					"face",
					"tongue",
					"face with tongue"
				],
				u: "1f61b",
				a: "1"
			},
			{
				n: [
					"eye",
					"face",
					"joke",
					"wink",
					"tongue",
					"winking face with tongue"
				],
				u: "1f61c",
				a: "0.6"
			},
			{
				n: [
					"eye",
					"goofy",
					"large",
					"small",
					"zany face"
				],
				u: "1f92a",
				a: "5"
			},
			{
				n: [
					"eye",
					"face",
					"taste",
					"tongue",
					"horrible",
					"squinting face with tongue"
				],
				u: "1f61d",
				a: "0.6"
			},
			{
				n: [
					"face",
					"money",
					"mouth",
					"money mouth face"
				],
				u: "1f911",
				a: "1"
			},
			{
				n: [
					"hug",
					"face",
					"hugging",
					"open hands",
					"smiling face",
					"smiling face with open hands"
				],
				u: "1f917",
				a: "1"
			},
			{
				n: ["whoops", "face with hand over mouth"],
				u: "1f92d",
				a: "5"
			},
			{
				n: [
					"awe",
					"scared",
					"surprise",
					"amazement",
					"disbelief",
					"embarrass",
					"face with open eyes and hand over mouth"
				],
				u: "1fae2",
				a: "14"
			},
			{
				n: [
					"peep",
					"stare",
					"captivated",
					"face with peeking eye"
				],
				u: "1fae3",
				a: "14"
			},
			{
				n: [
					"quiet",
					"shush",
					"shushing face"
				],
				u: "1f92b",
				a: "5"
			},
			{
				n: [
					"face",
					"thinking",
					"thinking face"
				],
				u: "1f914",
				a: "1"
			},
			{
				n: [
					"ok",
					"yes",
					"sunny",
					"salute",
					"troops",
					"saluting face"
				],
				u: "1fae1",
				a: "14"
			},
			{
				n: [
					"zip",
					"face",
					"mouth",
					"zipper",
					"zipper mouth face"
				],
				u: "1f910",
				a: "1"
			},
			{
				n: [
					"skeptic",
					"distrust",
					"face with raised eyebrow"
				],
				u: "1f928",
				a: "5"
			},
			{
				n: [
					"meh",
					"face",
					"deadpan",
					"neutral",
					"neutral face"
				],
				u: "1f610",
				a: "0.7"
			},
			{
				n: [
					"meh",
					"face",
					"inexpressive",
					"unexpressive",
					"expressionless",
					"expressionless face"
				],
				u: "1f611",
				a: "1"
			},
			{
				n: [
					"face",
					"mouth",
					"quiet",
					"silent",
					"face without mouth"
				],
				u: "1f636",
				a: "1"
			},
			{
				n: [
					"hide",
					"depressed",
					"disappear",
					"introvert",
					"invisible",
					"dotted line face"
				],
				u: "1fae5",
				a: "14"
			},
			{
				n: [
					"absentminded",
					"face in clouds",
					"head in clouds",
					"face in the fog"
				],
				u: "1f636-200d-1f32b-fe0f",
				a: "13.1"
			},
			{
				n: [
					"face",
					"smirk",
					"smirking face"
				],
				u: "1f60f",
				a: "0.6"
			},
			{
				n: [
					"face",
					"unhappy",
					"unamused",
					"unamused face"
				],
				u: "1f612",
				a: "0.6"
			},
			{
				n: [
					"eyes",
					"face",
					"eyeroll",
					"rolling",
					"face with rolling eyes"
				],
				u: "1f644",
				a: "1"
			},
			{
				n: [
					"face",
					"grimace",
					"grimacing face"
				],
				u: "1f62c",
				a: "1"
			},
			{
				n: [
					"gasp",
					"groan",
					"exhale",
					"relief",
					"whisper",
					"whistle",
					"face exhaling"
				],
				u: "1f62e-200d-1f4a8",
				a: "13.1"
			},
			{
				n: [
					"lie",
					"face",
					"pinocchio",
					"lying face"
				],
				u: "1f925",
				a: "3"
			},
			{
				n: [
					"face",
					"shock",
					"shaking",
					"vibrate",
					"earthquake",
					"shaking face"
				],
				u: "1fae8",
				a: "15"
			},
			{
				n: [
					"no",
					"shake",
					"head shaking horizontally"
				],
				u: "1f642-200d-2194-fe0f",
				a: "15.1"
			},
			{
				n: [
					"nod",
					"yes",
					"head shaking vertically"
				],
				u: "1f642-200d-2195-fe0f",
				a: "15.1"
			},
			{
				n: [
					"face",
					"relieved",
					"relieved face"
				],
				u: "1f60c",
				a: "0.6"
			},
			{
				n: [
					"face",
					"pensive",
					"dejected",
					"pensive face"
				],
				u: "1f614",
				a: "0.6"
			},
			{
				n: [
					"face",
					"sleep",
					"good night",
					"sleepy face"
				],
				u: "1f62a",
				a: "0.6"
			},
			{
				n: [
					"face",
					"drooling",
					"drooling face"
				],
				u: "1f924",
				a: "3"
			},
			{
				n: [
					"zzz",
					"face",
					"sleep",
					"good night",
					"sleeping face"
				],
				u: "1f634",
				a: "1"
			},
			{
				n: [
					"cold",
					"face",
					"mask",
					"sick",
					"doctor",
					"face with medical mask"
				],
				u: "1f637",
				a: "0.6"
			},
			{
				n: [
					"ill",
					"face",
					"sick",
					"thermometer",
					"face with thermometer"
				],
				u: "1f912",
				a: "1"
			},
			{
				n: [
					"face",
					"hurt",
					"injury",
					"bandage",
					"face with head bandage"
				],
				u: "1f915",
				a: "1"
			},
			{
				n: [
					"face",
					"vomit",
					"nauseated",
					"nauseated face"
				],
				u: "1f922",
				a: "3"
			},
			{
				n: [
					"puke",
					"sick",
					"vomit",
					"face vomiting"
				],
				u: "1f92e",
				a: "5"
			},
			{
				n: [
					"face",
					"sneeze",
					"gesundheit",
					"sneezing face"
				],
				u: "1f927",
				a: "3"
			},
			{
				n: [
					"hot",
					"hot face",
					"feverish",
					"sweating",
					"red faced",
					"heat stroke"
				],
				u: "1f975",
				a: "11"
			},
			{
				n: [
					"cold",
					"icicles",
					"freezing",
					"cold face",
					"frostbite",
					"blue faced"
				],
				u: "1f976",
				a: "11"
			},
			{
				n: [
					"dizzy",
					"tipsy",
					"woozy face",
					"wavy mouth",
					"intoxicated",
					"uneven eyes"
				],
				u: "1f974",
				a: "11"
			},
			{
				n: [
					"dead",
					"face",
					"knocked out",
					"crossed out eyes",
					"face with crossed out eyes"
				],
				u: "1f635",
				a: "0.6"
			},
			{
				n: [
					"whoa",
					"dizzy",
					"spiral",
					"trouble",
					"hypnotized",
					"face with spiral eyes"
				],
				u: "1f635-200d-1f4ab",
				a: "13.1"
			},
			{
				n: [
					"shocked",
					"mind blown",
					"exploding head"
				],
				u: "1f92f",
				a: "5"
			},
			{
				n: [
					"hat",
					"face",
					"cowboy",
					"cowgirl",
					"cowboy hat face"
				],
				u: "1f920",
				a: "3"
			},
			{
				n: [
					"hat",
					"horn",
					"party",
					"celebration",
					"partying face"
				],
				u: "1f973",
				a: "11"
			},
			{
				n: [
					"face",
					"nose",
					"glasses",
					"disguise",
					"incognito",
					"disguised face"
				],
				u: "1f978",
				a: "13"
			},
			{
				n: [
					"sun",
					"cool",
					"face",
					"bright",
					"sunglasses",
					"smiling face with sunglasses"
				],
				u: "1f60e",
				a: "1"
			},
			{
				n: [
					"face",
					"geek",
					"nerd",
					"nerd face"
				],
				u: "1f913",
				a: "1"
			},
			{
				n: [
					"face",
					"stuffy",
					"monocle",
					"face with monocle"
				],
				u: "1f9d0",
				a: "5"
			},
			{
				n: [
					"meh",
					"face",
					"confused",
					"confused face"
				],
				u: "1f615",
				a: "1"
			},
			{
				n: [
					"meh",
					"unsure",
					"skeptical",
					"disappointed",
					"face with diagonal mouth"
				],
				u: "1fae4",
				a: "14"
			},
			{
				n: [
					"face",
					"worried",
					"worried face"
				],
				u: "1f61f",
				a: "1"
			},
			{
				n: [
					"face",
					"frown",
					"slightly frowning face"
				],
				u: "1f641",
				a: "1"
			},
			{
				n: [
					"face",
					"frown",
					"frowning face"
				],
				u: "2639-fe0f",
				a: "0.7"
			},
			{
				n: [
					"face",
					"open",
					"mouth",
					"sympathy",
					"face with open mouth"
				],
				u: "1f62e",
				a: "1"
			},
			{
				n: [
					"face",
					"hushed",
					"stunned",
					"surprised",
					"hushed face"
				],
				u: "1f62f",
				a: "1"
			},
			{
				n: [
					"face",
					"shocked",
					"totally",
					"astonished",
					"astonished face"
				],
				u: "1f632",
				a: "0.6"
			},
			{
				n: [
					"face",
					"dazed",
					"flushed",
					"flushed face"
				],
				u: "1f633",
				a: "0.6"
			},
			{
				n: [
					"mercy",
					"begging",
					"puppy eyes",
					"pleading face"
				],
				u: "1f97a",
				a: "11"
			},
			{
				n: [
					"cry",
					"sad",
					"angry",
					"proud",
					"resist",
					"face holding back tears"
				],
				u: "1f979",
				a: "14"
			},
			{
				n: [
					"face",
					"open",
					"frown",
					"mouth",
					"frowning face with open mouth"
				],
				u: "1f626",
				a: "1"
			},
			{
				n: [
					"face",
					"anguished",
					"anguished face"
				],
				u: "1f627",
				a: "1"
			},
			{
				n: [
					"face",
					"fear",
					"scared",
					"fearful",
					"fearful face"
				],
				u: "1f628",
				a: "0.6"
			},
			{
				n: [
					"blue",
					"cold",
					"face",
					"sweat",
					"rushed",
					"anxious face with sweat"
				],
				u: "1f630",
				a: "0.6"
			},
			{
				n: [
					"face",
					"whew",
					"relieved",
					"disappointed",
					"sad but relieved face"
				],
				u: "1f625",
				a: "0.6"
			},
			{
				n: [
					"cry",
					"sad",
					"face",
					"tear",
					"crying face"
				],
				u: "1f622",
				a: "0.6"
			},
			{
				n: [
					"cry",
					"sad",
					"sob",
					"face",
					"tear",
					"loudly crying face"
				],
				u: "1f62d",
				a: "0.6"
			},
			{
				n: [
					"face",
					"fear",
					"munch",
					"scared",
					"scream",
					"face screaming in fear"
				],
				u: "1f631",
				a: "0.6"
			},
			{
				n: [
					"face",
					"confounded",
					"confounded face"
				],
				u: "1f616",
				a: "0.6"
			},
			{
				n: [
					"face",
					"persevere",
					"persevering face"
				],
				u: "1f623",
				a: "0.6"
			},
			{
				n: [
					"face",
					"disappointed",
					"disappointed face"
				],
				u: "1f61e",
				a: "0.6"
			},
			{
				n: [
					"cold",
					"face",
					"sweat",
					"downcast face with sweat"
				],
				u: "1f613",
				a: "0.6"
			},
			{
				n: [
					"face",
					"tired",
					"weary",
					"weary face"
				],
				u: "1f629",
				a: "0.6"
			},
			{
				n: [
					"face",
					"tired",
					"tired face"
				],
				u: "1f62b",
				a: "0.6"
			},
			{
				n: [
					"yawn",
					"bored",
					"tired",
					"yawning face"
				],
				u: "1f971",
				a: "12"
			},
			{
				n: [
					"won",
					"face",
					"triumph",
					"face with steam from nose"
				],
				u: "1f624",
				a: "0.6"
			},
			{
				n: [
					"mad",
					"red",
					"face",
					"rage",
					"angry",
					"enraged",
					"pouting",
					"enraged face"
				],
				u: "1f621",
				a: "0.6"
			},
			{
				n: [
					"mad",
					"face",
					"anger",
					"angry",
					"angry face"
				],
				u: "1f620",
				a: "0.6"
			},
			{
				n: ["swearing", "face with symbols on mouth"],
				u: "1f92c",
				a: "5"
			},
			{
				n: [
					"face",
					"horns",
					"smile",
					"fantasy",
					"fairy tale",
					"smiling face with horns"
				],
				u: "1f608",
				a: "1"
			},
			{
				n: [
					"imp",
					"face",
					"demon",
					"devil",
					"fantasy",
					"angry face with horns"
				],
				u: "1f47f",
				a: "0.6"
			},
			{
				n: [
					"face",
					"skull",
					"death",
					"monster",
					"fairy tale"
				],
				u: "1f480",
				a: "0.6"
			},
			{
				n: [
					"face",
					"death",
					"skull",
					"monster",
					"crossbones",
					"skull and crossbones"
				],
				u: "2620-fe0f",
				a: "1"
			},
			{
				n: [
					"poo",
					"dung",
					"face",
					"poop",
					"monster",
					"pile of poo"
				],
				u: "1f4a9",
				a: "0.6"
			},
			{
				n: [
					"face",
					"clown",
					"clown face"
				],
				u: "1f921",
				a: "3"
			},
			{
				n: [
					"ogre",
					"face",
					"fantasy",
					"monster",
					"creature",
					"fairy tale"
				],
				u: "1f479",
				a: "0.6"
			},
			{
				n: [
					"face",
					"goblin",
					"fantasy",
					"monster",
					"creature",
					"fairy tale"
				],
				u: "1f47a",
				a: "0.6"
			},
			{
				n: [
					"face",
					"ghost",
					"fantasy",
					"monster",
					"creature",
					"fairy tale"
				],
				u: "1f47b",
				a: "0.6"
			},
			{
				n: [
					"ufo",
					"face",
					"alien",
					"fantasy",
					"creature",
					"extraterrestrial"
				],
				u: "1f47d",
				a: "0.6"
			},
			{
				n: [
					"ufo",
					"face",
					"alien",
					"monster",
					"creature",
					"alien monster",
					"extraterrestrial"
				],
				u: "1f47e",
				a: "0.6"
			},
			{
				n: [
					"face",
					"robot",
					"monster"
				],
				u: "1f916",
				a: "1"
			},
			{
				n: [
					"cat",
					"face",
					"open",
					"mouth",
					"smile",
					"grinning",
					"grinning cat"
				],
				u: "1f63a",
				a: "0.6"
			},
			{
				n: [
					"cat",
					"eye",
					"face",
					"grin",
					"smile",
					"grinning cat with smiling eyes"
				],
				u: "1f638",
				a: "0.6"
			},
			{
				n: [
					"cat",
					"joy",
					"face",
					"tear",
					"cat with tears of joy"
				],
				u: "1f639",
				a: "0.6"
			},
			{
				n: [
					"cat",
					"eye",
					"face",
					"love",
					"heart",
					"smile",
					"smiling cat with heart eyes"
				],
				u: "1f63b",
				a: "0.6"
			},
			{
				n: [
					"cat",
					"wry",
					"face",
					"smile",
					"ironic",
					"cat with wry smile"
				],
				u: "1f63c",
				a: "0.6"
			},
			{
				n: [
					"cat",
					"eye",
					"face",
					"kiss",
					"kissing cat"
				],
				u: "1f63d",
				a: "0.6"
			},
			{
				n: [
					"oh",
					"cat",
					"face",
					"weary",
					"weary cat",
					"surprised"
				],
				u: "1f640",
				a: "0.6"
			},
			{
				n: [
					"cat",
					"cry",
					"sad",
					"face",
					"tear",
					"crying cat"
				],
				u: "1f63f",
				a: "0.6"
			},
			{
				n: [
					"cat",
					"face",
					"pouting",
					"pouting cat"
				],
				u: "1f63e",
				a: "0.6"
			},
			{
				n: [
					"see",
					"evil",
					"face",
					"monkey",
					"forbidden",
					"see no evil monkey"
				],
				u: "1f648",
				a: "0.6"
			},
			{
				n: [
					"evil",
					"face",
					"hear",
					"monkey",
					"forbidden",
					"hear no evil monkey"
				],
				u: "1f649",
				a: "0.6"
			},
			{
				n: [
					"evil",
					"face",
					"speak",
					"monkey",
					"forbidden",
					"speak no evil monkey"
				],
				u: "1f64a",
				a: "0.6"
			},
			{
				n: [
					"love",
					"mail",
					"heart",
					"letter",
					"love letter"
				],
				u: "1f48c",
				a: "0.6"
			},
			{
				n: [
					"arrow",
					"cupid",
					"heart with arrow"
				],
				u: "1f498",
				a: "0.6"
			},
			{
				n: [
					"ribbon",
					"valentine",
					"heart with ribbon"
				],
				u: "1f49d",
				a: "0.6"
			},
			{
				n: [
					"excited",
					"sparkle",
					"sparkling heart"
				],
				u: "1f496",
				a: "0.6"
			},
			{
				n: [
					"pulse",
					"excited",
					"growing",
					"nervous",
					"growing heart"
				],
				u: "1f497",
				a: "0.6"
			},
			{
				n: [
					"beating",
					"heartbeat",
					"pulsating",
					"beating heart"
				],
				u: "1f493",
				a: "0.6"
			},
			{
				n: ["revolving", "revolving hearts"],
				u: "1f49e",
				a: "0.6"
			},
			{
				n: ["love", "two hearts"],
				u: "1f495",
				a: "0.6"
			},
			{
				n: ["heart", "heart decoration"],
				u: "1f49f",
				a: "0.6"
			},
			{
				n: [
					"mark",
					"exclamation",
					"punctuation",
					"heart exclamation"
				],
				u: "2763-fe0f",
				a: "1"
			},
			{
				n: [
					"break",
					"broken",
					"broken heart"
				],
				u: "1f494",
				a: "0.6"
			},
			{
				n: [
					"burn",
					"love",
					"lust",
					"heart",
					"sacred heart",
					"heart on fire"
				],
				u: "2764-fe0f-200d-1f525",
				a: "13.1"
			},
			{
				n: [
					"well",
					"mending",
					"healthier",
					"improving",
					"recovering",
					"recuperating",
					"mending heart"
				],
				u: "2764-fe0f-200d-1fa79",
				a: "13.1"
			},
			{
				n: ["heart", "red heart"],
				u: "2764-fe0f",
				a: "0.6"
			},
			{
				n: [
					"cute",
					"like",
					"love",
					"pink",
					"heart",
					"pink heart"
				],
				u: "1fa77",
				a: "15"
			},
			{
				n: ["orange", "orange heart"],
				u: "1f9e1",
				a: "5"
			},
			{
				n: ["yellow", "yellow heart"],
				u: "1f49b",
				a: "0.6"
			},
			{
				n: ["green", "green heart"],
				u: "1f49a",
				a: "0.6"
			},
			{
				n: ["blue", "blue heart"],
				u: "1f499",
				a: "0.6"
			},
			{
				n: [
					"cyan",
					"teal",
					"heart",
					"light blue",
					"light blue heart"
				],
				u: "1fa75",
				a: "15"
			},
			{
				n: ["purple", "purple heart"],
				u: "1f49c",
				a: "0.6"
			},
			{
				n: [
					"brown",
					"heart",
					"brown heart"
				],
				u: "1f90e",
				a: "12"
			},
			{
				n: [
					"evil",
					"black",
					"wicked",
					"black heart"
				],
				u: "1f5a4",
				a: "3"
			},
			{
				n: [
					"gray",
					"heart",
					"slate",
					"silver",
					"grey heart"
				],
				u: "1fa76",
				a: "15"
			},
			{
				n: [
					"heart",
					"white",
					"white heart"
				],
				u: "1f90d",
				a: "12"
			},
			{
				n: [
					"kiss",
					"lips",
					"kiss mark"
				],
				u: "1f48b",
				a: "0.6"
			},
			{
				n: [
					"100",
					"full",
					"score",
					"hundred",
					"hundred points"
				],
				u: "1f4af",
				a: "0.6"
			},
			{
				n: [
					"mad",
					"angry",
					"comic",
					"anger symbol"
				],
				u: "1f4a2",
				a: "0.6"
			},
			{
				n: [
					"boom",
					"comic",
					"collision"
				],
				u: "1f4a5",
				a: "0.6"
			},
			{
				n: [
					"star",
					"dizzy",
					"comic"
				],
				u: "1f4ab",
				a: "0.6"
			},
			{
				n: [
					"comic",
					"sweat",
					"splashing",
					"sweat droplets"
				],
				u: "1f4a6",
				a: "0.6"
			},
			{
				n: [
					"dash",
					"comic",
					"running",
					"dashing away"
				],
				u: "1f4a8",
				a: "0.6"
			},
			{
				n: ["hole"],
				u: "1f573-fe0f",
				a: "0.7"
			},
			{
				n: [
					"comic",
					"bubble",
					"dialog",
					"speech",
					"balloon",
					"speech balloon"
				],
				u: "1f4ac",
				a: "0.6"
			},
			{
				n: [
					"eye",
					"bubble",
					"speech",
					"balloon",
					"witness",
					"eye in speech bubble"
				],
				u: "1f441-fe0f-200d-1f5e8-fe0f",
				a: "2"
			},
			{
				n: [
					"bubble",
					"dialog",
					"speech",
					"balloon",
					"left speech bubble"
				],
				u: "1f5e8-fe0f",
				a: "2"
			},
			{
				n: [
					"mad",
					"angry",
					"bubble",
					"balloon",
					"right anger bubble"
				],
				u: "1f5ef-fe0f",
				a: "0.7"
			},
			{
				n: [
					"comic",
					"bubble",
					"balloon",
					"thought",
					"thought balloon"
				],
				u: "1f4ad",
				a: "1"
			},
			{
				n: [
					"ZZZ",
					"zzz",
					"comic",
					"sleep",
					"good night"
				],
				u: "1f4a4",
				a: "0.6"
			},
			{
				n: [
					"hand",
					"wave",
					"waving",
					"waving hand"
				],
				u: "1f44b",
				v: [
					"1f44b-1f3fb",
					"1f44b-1f3fc",
					"1f44b-1f3fd",
					"1f44b-1f3fe",
					"1f44b-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"raised",
					"backhand",
					"raised back of hand"
				],
				u: "1f91a",
				v: [
					"1f91a-1f3fb",
					"1f91a-1f3fc",
					"1f91a-1f3fd",
					"1f91a-1f3fe",
					"1f91a-1f3ff"
				],
				a: "3"
			},
			{
				n: [
					"hand",
					"finger",
					"splayed",
					"hand with fingers splayed"
				],
				u: "1f590-fe0f",
				v: [
					"1f590-1f3fb",
					"1f590-1f3fc",
					"1f590-1f3fd",
					"1f590-1f3fe",
					"1f590-1f3ff"
				],
				a: "0.7"
			},
			{
				n: [
					"hand",
					"high 5",
					"high five",
					"raised hand"
				],
				u: "270b",
				v: [
					"270b-1f3fb",
					"270b-1f3fc",
					"270b-1f3fd",
					"270b-1f3fe",
					"270b-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"hand",
					"spock",
					"finger",
					"vulcan",
					"vulcan salute"
				],
				u: "1f596",
				v: [
					"1f596-1f3fb",
					"1f596-1f3fc",
					"1f596-1f3fd",
					"1f596-1f3fe",
					"1f596-1f3ff"
				],
				a: "1"
			},
			{
				n: [
					"hand",
					"right",
					"rightward",
					"rightwards hand"
				],
				u: "1faf1",
				v: [
					"1faf1-1f3fb",
					"1faf1-1f3fc",
					"1faf1-1f3fd",
					"1faf1-1f3fe",
					"1faf1-1f3ff"
				],
				a: "14"
			},
			{
				n: [
					"hand",
					"left",
					"leftward",
					"leftwards hand"
				],
				u: "1faf2",
				v: [
					"1faf2-1f3fb",
					"1faf2-1f3fc",
					"1faf2-1f3fd",
					"1faf2-1f3fe",
					"1faf2-1f3ff"
				],
				a: "14"
			},
			{
				n: [
					"drop",
					"shoo",
					"dismiss",
					"palm down hand"
				],
				u: "1faf3",
				v: [
					"1faf3-1f3fb",
					"1faf3-1f3fc",
					"1faf3-1f3fd",
					"1faf3-1f3fe",
					"1faf3-1f3ff"
				],
				a: "14"
			},
			{
				n: [
					"come",
					"catch",
					"offer",
					"beckon",
					"palm up hand"
				],
				u: "1faf4",
				v: [
					"1faf4-1f3fb",
					"1faf4-1f3fc",
					"1faf4-1f3fd",
					"1faf4-1f3fe",
					"1faf4-1f3ff"
				],
				a: "14"
			},
			{
				n: [
					"push",
					"stop",
					"wait",
					"refuse",
					"leftward",
					"high five",
					"leftwards pushing hand"
				],
				u: "1faf7",
				v: [
					"1faf7-1f3fb",
					"1faf7-1f3fc",
					"1faf7-1f3fd",
					"1faf7-1f3fe",
					"1faf7-1f3ff"
				],
				a: "15"
			},
			{
				n: [
					"push",
					"stop",
					"wait",
					"refuse",
					"high five",
					"rightward",
					"rightwards pushing hand"
				],
				u: "1faf8",
				v: [
					"1faf8-1f3fb",
					"1faf8-1f3fc",
					"1faf8-1f3fd",
					"1faf8-1f3fe",
					"1faf8-1f3ff"
				],
				a: "15"
			},
			{
				n: [
					"ok",
					"hand",
					"OK hand"
				],
				u: "1f44c",
				v: [
					"1f44c-1f3fb",
					"1f44c-1f3fc",
					"1f44c-1f3fd",
					"1f44c-1f3fe",
					"1f44c-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"fingers",
					"pinched",
					"sarcastic",
					"hand gesture",
					"interrogation",
					"pinched fingers"
				],
				u: "1f90c",
				v: [
					"1f90c-1f3fb",
					"1f90c-1f3fc",
					"1f90c-1f3fd",
					"1f90c-1f3fe",
					"1f90c-1f3ff"
				],
				a: "13"
			},
			{
				n: ["small amount", "pinching hand"],
				u: "1f90f",
				v: [
					"1f90f-1f3fb",
					"1f90f-1f3fc",
					"1f90f-1f3fd",
					"1f90f-1f3fe",
					"1f90f-1f3ff"
				],
				a: "12"
			},
			{
				n: [
					"v",
					"hand",
					"victory",
					"victory hand"
				],
				u: "270c-fe0f",
				v: [
					"270c-1f3fb",
					"270c-1f3fc",
					"270c-1f3fd",
					"270c-1f3fe",
					"270c-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"hand",
					"luck",
					"cross",
					"finger",
					"crossed fingers"
				],
				u: "1f91e",
				v: [
					"1f91e-1f3fb",
					"1f91e-1f3fc",
					"1f91e-1f3fd",
					"1f91e-1f3fe",
					"1f91e-1f3ff"
				],
				a: "3"
			},
			{
				n: [
					"love",
					"snap",
					"heart",
					"money",
					"expensive",
					"hand with index finger and thumb crossed"
				],
				u: "1faf0",
				v: [
					"1faf0-1f3fb",
					"1faf0-1f3fc",
					"1faf0-1f3fd",
					"1faf0-1f3fe",
					"1faf0-1f3ff"
				],
				a: "14"
			},
			{
				n: [
					"ily",
					"hand",
					"love you gesture"
				],
				u: "1f91f",
				v: [
					"1f91f-1f3fb",
					"1f91f-1f3fc",
					"1f91f-1f3fd",
					"1f91f-1f3fe",
					"1f91f-1f3ff"
				],
				a: "5"
			},
			{
				n: [
					"hand",
					"horns",
					"finger",
					"rock on",
					"sign of the horns"
				],
				u: "1f918",
				v: [
					"1f918-1f3fb",
					"1f918-1f3fc",
					"1f918-1f3fd",
					"1f918-1f3fe",
					"1f918-1f3ff"
				],
				a: "1"
			},
			{
				n: [
					"call",
					"hand",
					"shaka",
					"hang loose",
					"call me hand"
				],
				u: "1f919",
				v: [
					"1f919-1f3fb",
					"1f919-1f3fc",
					"1f919-1f3fd",
					"1f919-1f3fe",
					"1f919-1f3ff"
				],
				a: "3"
			},
			{
				n: [
					"hand",
					"index",
					"point",
					"finger",
					"backhand",
					"backhand index pointing left"
				],
				u: "1f448",
				v: [
					"1f448-1f3fb",
					"1f448-1f3fc",
					"1f448-1f3fd",
					"1f448-1f3fe",
					"1f448-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"hand",
					"index",
					"point",
					"finger",
					"backhand",
					"backhand index pointing right"
				],
				u: "1f449",
				v: [
					"1f449-1f3fb",
					"1f449-1f3fc",
					"1f449-1f3fd",
					"1f449-1f3fe",
					"1f449-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"up",
					"hand",
					"point",
					"finger",
					"backhand",
					"backhand index pointing up"
				],
				u: "1f446",
				v: [
					"1f446-1f3fb",
					"1f446-1f3fc",
					"1f446-1f3fd",
					"1f446-1f3fe",
					"1f446-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"hand",
					"finger",
					"middle finger"
				],
				u: "1f595",
				v: [
					"1f595-1f3fb",
					"1f595-1f3fc",
					"1f595-1f3fd",
					"1f595-1f3fe",
					"1f595-1f3ff"
				],
				a: "1"
			},
			{
				n: [
					"down",
					"hand",
					"point",
					"finger",
					"backhand",
					"backhand index pointing down"
				],
				u: "1f447",
				v: [
					"1f447-1f3fb",
					"1f447-1f3fc",
					"1f447-1f3fd",
					"1f447-1f3fe",
					"1f447-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"up",
					"hand",
					"index",
					"point",
					"finger",
					"index pointing up"
				],
				u: "261d-fe0f",
				v: [
					"261d-1f3fb",
					"261d-1f3fc",
					"261d-1f3fd",
					"261d-1f3fe",
					"261d-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"you",
					"point",
					"index pointing at the viewer"
				],
				u: "1faf5",
				v: [
					"1faf5-1f3fb",
					"1faf5-1f3fc",
					"1faf5-1f3fd",
					"1faf5-1f3fe",
					"1faf5-1f3ff"
				],
				a: "14"
			},
			{
				n: [
					"+1",
					"up",
					"hand",
					"thumb",
					"thumbs up"
				],
				u: "1f44d",
				v: [
					"1f44d-1f3fb",
					"1f44d-1f3fc",
					"1f44d-1f3fd",
					"1f44d-1f3fe",
					"1f44d-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					" 1",
					"down",
					"hand",
					"thumb",
					"thumbs down"
				],
				u: "1f44e",
				v: [
					"1f44e-1f3fb",
					"1f44e-1f3fc",
					"1f44e-1f3fd",
					"1f44e-1f3fe",
					"1f44e-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"fist",
					"hand",
					"punch",
					"clenched",
					"raised fist"
				],
				u: "270a",
				v: [
					"270a-1f3fb",
					"270a-1f3fc",
					"270a-1f3fd",
					"270a-1f3fe",
					"270a-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"fist",
					"hand",
					"punch",
					"clenched",
					"oncoming fist"
				],
				u: "1f44a",
				v: [
					"1f44a-1f3fb",
					"1f44a-1f3fc",
					"1f44a-1f3fd",
					"1f44a-1f3fe",
					"1f44a-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"fist",
					"leftwards",
					"left facing fist"
				],
				u: "1f91b",
				v: [
					"1f91b-1f3fb",
					"1f91b-1f3fc",
					"1f91b-1f3fd",
					"1f91b-1f3fe",
					"1f91b-1f3ff"
				],
				a: "3"
			},
			{
				n: [
					"fist",
					"rightwards",
					"right facing fist"
				],
				u: "1f91c",
				v: [
					"1f91c-1f3fb",
					"1f91c-1f3fc",
					"1f91c-1f3fd",
					"1f91c-1f3fe",
					"1f91c-1f3ff"
				],
				a: "3"
			},
			{
				n: [
					"clap",
					"hand",
					"clapping hands"
				],
				u: "1f44f",
				v: [
					"1f44f-1f3fb",
					"1f44f-1f3fc",
					"1f44f-1f3fd",
					"1f44f-1f3fe",
					"1f44f-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"hand",
					"hooray",
					"raised",
					"gesture",
					"celebration",
					"raising hands"
				],
				u: "1f64c",
				v: [
					"1f64c-1f3fb",
					"1f64c-1f3fc",
					"1f64c-1f3fd",
					"1f64c-1f3fe",
					"1f64c-1f3ff"
				],
				a: "0.6"
			},
			{
				n: ["love", "heart hands"],
				u: "1faf6",
				v: [
					"1faf6-1f3fb",
					"1faf6-1f3fc",
					"1faf6-1f3fd",
					"1faf6-1f3fe",
					"1faf6-1f3ff"
				],
				a: "14"
			},
			{
				n: [
					"hand",
					"open",
					"open hands"
				],
				u: "1f450",
				v: [
					"1f450-1f3fb",
					"1f450-1f3fc",
					"1f450-1f3fd",
					"1f450-1f3fe",
					"1f450-1f3ff"
				],
				a: "0.6"
			},
			{
				n: ["prayer", "palms up together"],
				u: "1f932",
				v: [
					"1f932-1f3fb",
					"1f932-1f3fc",
					"1f932-1f3fd",
					"1f932-1f3fe",
					"1f932-1f3ff"
				],
				a: "5"
			},
			{
				n: [
					"hand",
					"shake",
					"meeting",
					"handshake",
					"agreement"
				],
				u: "1f91d",
				v: [
					"1f91d-1f3fb",
					"1f91d-1f3fc",
					"1f91d-1f3fd",
					"1f91d-1f3fe",
					"1f91d-1f3ff",
					"1faf1-1f3fb-200d-1faf2-1f3fc",
					"1faf1-1f3fb-200d-1faf2-1f3fd",
					"1faf1-1f3fb-200d-1faf2-1f3fe",
					"1faf1-1f3fb-200d-1faf2-1f3ff",
					"1faf1-1f3fc-200d-1faf2-1f3fb",
					"1faf1-1f3fc-200d-1faf2-1f3fd",
					"1faf1-1f3fc-200d-1faf2-1f3fe",
					"1faf1-1f3fc-200d-1faf2-1f3ff",
					"1faf1-1f3fd-200d-1faf2-1f3fb",
					"1faf1-1f3fd-200d-1faf2-1f3fc",
					"1faf1-1f3fd-200d-1faf2-1f3fe",
					"1faf1-1f3fd-200d-1faf2-1f3ff",
					"1faf1-1f3fe-200d-1faf2-1f3fb",
					"1faf1-1f3fe-200d-1faf2-1f3fc",
					"1faf1-1f3fe-200d-1faf2-1f3fd",
					"1faf1-1f3fe-200d-1faf2-1f3ff",
					"1faf1-1f3ff-200d-1faf2-1f3fb",
					"1faf1-1f3ff-200d-1faf2-1f3fc",
					"1faf1-1f3ff-200d-1faf2-1f3fd",
					"1faf1-1f3ff-200d-1faf2-1f3fe"
				],
				a: "3"
			},
			{
				n: [
					"ask",
					"hand",
					"pray",
					"high 5",
					"please",
					"thanks",
					"high five",
					"folded hands"
				],
				u: "1f64f",
				v: [
					"1f64f-1f3fb",
					"1f64f-1f3fc",
					"1f64f-1f3fd",
					"1f64f-1f3fe",
					"1f64f-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"hand",
					"write",
					"writing hand"
				],
				u: "270d-fe0f",
				v: [
					"270d-1f3fb",
					"270d-1f3fc",
					"270d-1f3fd",
					"270d-1f3fe",
					"270d-1f3ff"
				],
				a: "0.7"
			},
			{
				n: [
					"care",
					"nail",
					"polish",
					"manicure",
					"cosmetics",
					"nail polish"
				],
				u: "1f485",
				v: [
					"1f485-1f3fb",
					"1f485-1f3fc",
					"1f485-1f3fd",
					"1f485-1f3fe",
					"1f485-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"phone",
					"selfie",
					"camera"
				],
				u: "1f933",
				v: [
					"1f933-1f3fb",
					"1f933-1f3fc",
					"1f933-1f3fd",
					"1f933-1f3fe",
					"1f933-1f3ff"
				],
				a: "3"
			},
			{
				n: [
					"flex",
					"comic",
					"biceps",
					"muscle",
					"flexed biceps"
				],
				u: "1f4aa",
				v: [
					"1f4aa-1f3fb",
					"1f4aa-1f3fc",
					"1f4aa-1f3fd",
					"1f4aa-1f3fe",
					"1f4aa-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"prosthetic",
					"accessibility",
					"mechanical arm"
				],
				u: "1f9be",
				a: "12"
			},
			{
				n: [
					"prosthetic",
					"accessibility",
					"mechanical leg"
				],
				u: "1f9bf",
				a: "12"
			},
			{
				n: [
					"leg",
					"kick",
					"limb"
				],
				u: "1f9b5",
				v: [
					"1f9b5-1f3fb",
					"1f9b5-1f3fc",
					"1f9b5-1f3fd",
					"1f9b5-1f3fe",
					"1f9b5-1f3ff"
				],
				a: "11"
			},
			{
				n: [
					"foot",
					"kick",
					"stomp"
				],
				u: "1f9b6",
				v: [
					"1f9b6-1f3fb",
					"1f9b6-1f3fc",
					"1f9b6-1f3fd",
					"1f9b6-1f3fe",
					"1f9b6-1f3ff"
				],
				a: "11"
			},
			{
				n: ["ear", "body"],
				u: "1f442",
				v: [
					"1f442-1f3fb",
					"1f442-1f3fc",
					"1f442-1f3fd",
					"1f442-1f3fe",
					"1f442-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"accessibility",
					"hard of hearing",
					"ear with hearing aid"
				],
				u: "1f9bb",
				v: [
					"1f9bb-1f3fb",
					"1f9bb-1f3fc",
					"1f9bb-1f3fd",
					"1f9bb-1f3fe",
					"1f9bb-1f3ff"
				],
				a: "12"
			},
			{
				n: ["nose", "body"],
				u: "1f443",
				v: [
					"1f443-1f3fb",
					"1f443-1f3fc",
					"1f443-1f3fd",
					"1f443-1f3fe",
					"1f443-1f3ff"
				],
				a: "0.6"
			},
			{
				n: ["brain", "intelligent"],
				u: "1f9e0",
				a: "5"
			},
			{
				n: [
					"heart",
					"organ",
					"pulse",
					"anatomical",
					"cardiology",
					"anatomical heart"
				],
				u: "1fac0",
				a: "13"
			},
			{
				n: [
					"lungs",
					"organ",
					"breath",
					"exhalation",
					"inhalation",
					"respiration"
				],
				u: "1fac1",
				a: "13"
			},
			{
				n: ["tooth", "dentist"],
				u: "1f9b7",
				a: "11"
			},
			{
				n: ["bone", "skeleton"],
				u: "1f9b4",
				a: "11"
			},
			{
				n: [
					"eye",
					"eyes",
					"face"
				],
				u: "1f440",
				a: "0.6"
			},
			{
				n: ["eye", "body"],
				u: "1f441-fe0f",
				a: "0.7"
			},
			{
				n: ["body", "tongue"],
				u: "1f445",
				a: "0.6"
			},
			{
				n: ["lips", "mouth"],
				u: "1f444",
				a: "0.6"
			},
			{
				n: [
					"fear",
					"anxious",
					"nervous",
					"worried",
					"flirting",
					"biting lip",
					"uncomfortable"
				],
				u: "1fae6",
				a: "14"
			},
			{
				n: ["baby", "young"],
				u: "1f476",
				v: [
					"1f476-1f3fb",
					"1f476-1f3fc",
					"1f476-1f3fd",
					"1f476-1f3fe",
					"1f476-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"child",
					"young",
					"gender neutral",
					"unspecified gender"
				],
				u: "1f9d2",
				v: [
					"1f9d2-1f3fb",
					"1f9d2-1f3fc",
					"1f9d2-1f3fd",
					"1f9d2-1f3fe",
					"1f9d2-1f3ff"
				],
				a: "5"
			},
			{
				n: ["boy", "young"],
				u: "1f466",
				v: [
					"1f466-1f3fb",
					"1f466-1f3fc",
					"1f466-1f3fd",
					"1f466-1f3fe",
					"1f466-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"girl",
					"virgo",
					"young",
					"zodiac"
				],
				u: "1f467",
				v: [
					"1f467-1f3fb",
					"1f467-1f3fc",
					"1f467-1f3fd",
					"1f467-1f3fe",
					"1f467-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"adult",
					"person",
					"gender neutral",
					"unspecified gender"
				],
				u: "1f9d1",
				v: [
					"1f9d1-1f3fb",
					"1f9d1-1f3fc",
					"1f9d1-1f3fd",
					"1f9d1-1f3fe",
					"1f9d1-1f3ff"
				],
				a: "5"
			},
			{
				n: [
					"hair",
					"blond",
					"person: blond hair",
					"blond haired person"
				],
				u: "1f471",
				v: [
					"1f471-1f3fb",
					"1f471-1f3fc",
					"1f471-1f3fd",
					"1f471-1f3fe",
					"1f471-1f3ff"
				],
				a: "0.6"
			},
			{
				n: ["man", "adult"],
				u: "1f468",
				v: [
					"1f468-1f3fb",
					"1f468-1f3fc",
					"1f468-1f3fd",
					"1f468-1f3fe",
					"1f468-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"beard",
					"person",
					"person: beard"
				],
				u: "1f9d4",
				v: [
					"1f9d4-1f3fb",
					"1f9d4-1f3fc",
					"1f9d4-1f3fd",
					"1f9d4-1f3fe",
					"1f9d4-1f3ff"
				],
				a: "5"
			},
			{
				n: [
					"man",
					"beard",
					"man: beard"
				],
				u: "1f9d4-200d-2642-fe0f",
				v: [
					"1f9d4-1f3fb-200d-2642-fe0f",
					"1f9d4-1f3fc-200d-2642-fe0f",
					"1f9d4-1f3fd-200d-2642-fe0f",
					"1f9d4-1f3fe-200d-2642-fe0f",
					"1f9d4-1f3ff-200d-2642-fe0f"
				],
				a: "13.1"
			},
			{
				n: [
					"beard",
					"woman",
					"woman: beard"
				],
				u: "1f9d4-200d-2640-fe0f",
				v: [
					"1f9d4-1f3fb-200d-2640-fe0f",
					"1f9d4-1f3fc-200d-2640-fe0f",
					"1f9d4-1f3fd-200d-2640-fe0f",
					"1f9d4-1f3fe-200d-2640-fe0f",
					"1f9d4-1f3ff-200d-2640-fe0f"
				],
				a: "13.1"
			},
			{
				n: [
					"man",
					"adult",
					"red hair",
					"man: red hair"
				],
				u: "1f468-200d-1f9b0",
				v: [
					"1f468-1f3fb-200d-1f9b0",
					"1f468-1f3fc-200d-1f9b0",
					"1f468-1f3fd-200d-1f9b0",
					"1f468-1f3fe-200d-1f9b0",
					"1f468-1f3ff-200d-1f9b0"
				],
				a: "11"
			},
			{
				n: [
					"man",
					"adult",
					"curly hair",
					"man: curly hair"
				],
				u: "1f468-200d-1f9b1",
				v: [
					"1f468-1f3fb-200d-1f9b1",
					"1f468-1f3fc-200d-1f9b1",
					"1f468-1f3fd-200d-1f9b1",
					"1f468-1f3fe-200d-1f9b1",
					"1f468-1f3ff-200d-1f9b1"
				],
				a: "11"
			},
			{
				n: [
					"man",
					"adult",
					"white hair",
					"man: white hair"
				],
				u: "1f468-200d-1f9b3",
				v: [
					"1f468-1f3fb-200d-1f9b3",
					"1f468-1f3fc-200d-1f9b3",
					"1f468-1f3fd-200d-1f9b3",
					"1f468-1f3fe-200d-1f9b3",
					"1f468-1f3ff-200d-1f9b3"
				],
				a: "11"
			},
			{
				n: [
					"man",
					"bald",
					"adult",
					"man: bald"
				],
				u: "1f468-200d-1f9b2",
				v: [
					"1f468-1f3fb-200d-1f9b2",
					"1f468-1f3fc-200d-1f9b2",
					"1f468-1f3fd-200d-1f9b2",
					"1f468-1f3fe-200d-1f9b2",
					"1f468-1f3ff-200d-1f9b2"
				],
				a: "11"
			},
			{
				n: ["woman", "adult"],
				u: "1f469",
				v: [
					"1f469-1f3fb",
					"1f469-1f3fc",
					"1f469-1f3fd",
					"1f469-1f3fe",
					"1f469-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"adult",
					"woman",
					"red hair",
					"woman: red hair"
				],
				u: "1f469-200d-1f9b0",
				v: [
					"1f469-1f3fb-200d-1f9b0",
					"1f469-1f3fc-200d-1f9b0",
					"1f469-1f3fd-200d-1f9b0",
					"1f469-1f3fe-200d-1f9b0",
					"1f469-1f3ff-200d-1f9b0"
				],
				a: "11"
			},
			{
				n: [
					"adult",
					"person",
					"red hair",
					"gender neutral",
					"person: red hair",
					"unspecified gender"
				],
				u: "1f9d1-200d-1f9b0",
				v: [
					"1f9d1-1f3fb-200d-1f9b0",
					"1f9d1-1f3fc-200d-1f9b0",
					"1f9d1-1f3fd-200d-1f9b0",
					"1f9d1-1f3fe-200d-1f9b0",
					"1f9d1-1f3ff-200d-1f9b0"
				],
				a: "12.1"
			},
			{
				n: [
					"adult",
					"woman",
					"curly hair",
					"woman: curly hair"
				],
				u: "1f469-200d-1f9b1",
				v: [
					"1f469-1f3fb-200d-1f9b1",
					"1f469-1f3fc-200d-1f9b1",
					"1f469-1f3fd-200d-1f9b1",
					"1f469-1f3fe-200d-1f9b1",
					"1f469-1f3ff-200d-1f9b1"
				],
				a: "11"
			},
			{
				n: [
					"adult",
					"person",
					"curly hair",
					"gender neutral",
					"person: curly hair",
					"unspecified gender"
				],
				u: "1f9d1-200d-1f9b1",
				v: [
					"1f9d1-1f3fb-200d-1f9b1",
					"1f9d1-1f3fc-200d-1f9b1",
					"1f9d1-1f3fd-200d-1f9b1",
					"1f9d1-1f3fe-200d-1f9b1",
					"1f9d1-1f3ff-200d-1f9b1"
				],
				a: "12.1"
			},
			{
				n: [
					"adult",
					"woman",
					"white hair",
					"woman: white hair"
				],
				u: "1f469-200d-1f9b3",
				v: [
					"1f469-1f3fb-200d-1f9b3",
					"1f469-1f3fc-200d-1f9b3",
					"1f469-1f3fd-200d-1f9b3",
					"1f469-1f3fe-200d-1f9b3",
					"1f469-1f3ff-200d-1f9b3"
				],
				a: "11"
			},
			{
				n: [
					"adult",
					"person",
					"white hair",
					"gender neutral",
					"person: white hair",
					"unspecified gender"
				],
				u: "1f9d1-200d-1f9b3",
				v: [
					"1f9d1-1f3fb-200d-1f9b3",
					"1f9d1-1f3fc-200d-1f9b3",
					"1f9d1-1f3fd-200d-1f9b3",
					"1f9d1-1f3fe-200d-1f9b3",
					"1f9d1-1f3ff-200d-1f9b3"
				],
				a: "12.1"
			},
			{
				n: [
					"bald",
					"adult",
					"woman",
					"woman: bald"
				],
				u: "1f469-200d-1f9b2",
				v: [
					"1f469-1f3fb-200d-1f9b2",
					"1f469-1f3fc-200d-1f9b2",
					"1f469-1f3fd-200d-1f9b2",
					"1f469-1f3fe-200d-1f9b2",
					"1f469-1f3ff-200d-1f9b2"
				],
				a: "11"
			},
			{
				n: [
					"bald",
					"adult",
					"person",
					"person: bald",
					"gender neutral",
					"unspecified gender"
				],
				u: "1f9d1-200d-1f9b2",
				v: [
					"1f9d1-1f3fb-200d-1f9b2",
					"1f9d1-1f3fc-200d-1f9b2",
					"1f9d1-1f3fd-200d-1f9b2",
					"1f9d1-1f3fe-200d-1f9b2",
					"1f9d1-1f3ff-200d-1f9b2"
				],
				a: "12.1"
			},
			{
				n: [
					"hair",
					"woman",
					"blonde",
					"woman: blond hair",
					"blond haired woman"
				],
				u: "1f471-200d-2640-fe0f",
				v: [
					"1f471-1f3fb-200d-2640-fe0f",
					"1f471-1f3fc-200d-2640-fe0f",
					"1f471-1f3fd-200d-2640-fe0f",
					"1f471-1f3fe-200d-2640-fe0f",
					"1f471-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"man",
					"hair",
					"blond",
					"man: blond hair",
					"blond haired man"
				],
				u: "1f471-200d-2642-fe0f",
				v: [
					"1f471-1f3fb-200d-2642-fe0f",
					"1f471-1f3fc-200d-2642-fe0f",
					"1f471-1f3fd-200d-2642-fe0f",
					"1f471-1f3fe-200d-2642-fe0f",
					"1f471-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"old",
					"adult",
					"older person",
					"gender neutral",
					"unspecified gender"
				],
				u: "1f9d3",
				v: [
					"1f9d3-1f3fb",
					"1f9d3-1f3fc",
					"1f9d3-1f3fd",
					"1f9d3-1f3fe",
					"1f9d3-1f3ff"
				],
				a: "5"
			},
			{
				n: [
					"man",
					"old",
					"adult",
					"old man"
				],
				u: "1f474",
				v: [
					"1f474-1f3fb",
					"1f474-1f3fc",
					"1f474-1f3fd",
					"1f474-1f3fe",
					"1f474-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"old",
					"adult",
					"woman",
					"old woman"
				],
				u: "1f475",
				v: [
					"1f475-1f3fb",
					"1f475-1f3fc",
					"1f475-1f3fd",
					"1f475-1f3fe",
					"1f475-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"frown",
					"gesture",
					"person frowning"
				],
				u: "1f64d",
				v: [
					"1f64d-1f3fb",
					"1f64d-1f3fc",
					"1f64d-1f3fd",
					"1f64d-1f3fe",
					"1f64d-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"gesture",
					"frowning",
					"man frowning"
				],
				u: "1f64d-200d-2642-fe0f",
				v: [
					"1f64d-1f3fb-200d-2642-fe0f",
					"1f64d-1f3fc-200d-2642-fe0f",
					"1f64d-1f3fd-200d-2642-fe0f",
					"1f64d-1f3fe-200d-2642-fe0f",
					"1f64d-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"gesture",
					"frowning",
					"woman frowning"
				],
				u: "1f64d-200d-2640-fe0f",
				v: [
					"1f64d-1f3fb-200d-2640-fe0f",
					"1f64d-1f3fc-200d-2640-fe0f",
					"1f64d-1f3fd-200d-2640-fe0f",
					"1f64d-1f3fe-200d-2640-fe0f",
					"1f64d-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"gesture",
					"pouting",
					"person pouting"
				],
				u: "1f64e",
				v: [
					"1f64e-1f3fb",
					"1f64e-1f3fc",
					"1f64e-1f3fd",
					"1f64e-1f3fe",
					"1f64e-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"gesture",
					"pouting",
					"man pouting"
				],
				u: "1f64e-200d-2642-fe0f",
				v: [
					"1f64e-1f3fb-200d-2642-fe0f",
					"1f64e-1f3fc-200d-2642-fe0f",
					"1f64e-1f3fd-200d-2642-fe0f",
					"1f64e-1f3fe-200d-2642-fe0f",
					"1f64e-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"gesture",
					"pouting",
					"woman pouting"
				],
				u: "1f64e-200d-2640-fe0f",
				v: [
					"1f64e-1f3fb-200d-2640-fe0f",
					"1f64e-1f3fc-200d-2640-fe0f",
					"1f64e-1f3fd-200d-2640-fe0f",
					"1f64e-1f3fe-200d-2640-fe0f",
					"1f64e-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"hand",
					"gesture",
					"forbidden",
					"prohibited",
					"person gesturing NO",
					"person gesturing no"
				],
				u: "1f645",
				v: [
					"1f645-1f3fb",
					"1f645-1f3fc",
					"1f645-1f3fd",
					"1f645-1f3fe",
					"1f645-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"hand",
					"gesture",
					"forbidden",
					"prohibited",
					"man gesturing NO",
					"man gesturing no"
				],
				u: "1f645-200d-2642-fe0f",
				v: [
					"1f645-1f3fb-200d-2642-fe0f",
					"1f645-1f3fc-200d-2642-fe0f",
					"1f645-1f3fd-200d-2642-fe0f",
					"1f645-1f3fe-200d-2642-fe0f",
					"1f645-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"hand",
					"woman",
					"gesture",
					"forbidden",
					"prohibited",
					"woman gesturing NO",
					"woman gesturing no"
				],
				u: "1f645-200d-2640-fe0f",
				v: [
					"1f645-1f3fb-200d-2640-fe0f",
					"1f645-1f3fc-200d-2640-fe0f",
					"1f645-1f3fd-200d-2640-fe0f",
					"1f645-1f3fe-200d-2640-fe0f",
					"1f645-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"ok",
					"hand",
					"gesture",
					"person gesturing OK",
					"person gesturing ok"
				],
				u: "1f646",
				v: [
					"1f646-1f3fb",
					"1f646-1f3fc",
					"1f646-1f3fd",
					"1f646-1f3fe",
					"1f646-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"ok",
					"man",
					"hand",
					"gesture",
					"man gesturing OK",
					"man gesturing ok"
				],
				u: "1f646-200d-2642-fe0f",
				v: [
					"1f646-1f3fb-200d-2642-fe0f",
					"1f646-1f3fc-200d-2642-fe0f",
					"1f646-1f3fd-200d-2642-fe0f",
					"1f646-1f3fe-200d-2642-fe0f",
					"1f646-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"ok",
					"hand",
					"woman",
					"gesture",
					"woman gesturing OK",
					"woman gesturing ok"
				],
				u: "1f646-200d-2640-fe0f",
				v: [
					"1f646-1f3fb-200d-2640-fe0f",
					"1f646-1f3fc-200d-2640-fe0f",
					"1f646-1f3fd-200d-2640-fe0f",
					"1f646-1f3fe-200d-2640-fe0f",
					"1f646-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"hand",
					"help",
					"sassy",
					"tipping",
					"information",
					"person tipping hand"
				],
				u: "1f481",
				v: [
					"1f481-1f3fb",
					"1f481-1f3fc",
					"1f481-1f3fd",
					"1f481-1f3fe",
					"1f481-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"sassy",
					"tipping hand",
					"man tipping hand"
				],
				u: "1f481-200d-2642-fe0f",
				v: [
					"1f481-1f3fb-200d-2642-fe0f",
					"1f481-1f3fc-200d-2642-fe0f",
					"1f481-1f3fd-200d-2642-fe0f",
					"1f481-1f3fe-200d-2642-fe0f",
					"1f481-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"sassy",
					"woman",
					"tipping hand",
					"woman tipping hand"
				],
				u: "1f481-200d-2640-fe0f",
				v: [
					"1f481-1f3fb-200d-2640-fe0f",
					"1f481-1f3fc-200d-2640-fe0f",
					"1f481-1f3fd-200d-2640-fe0f",
					"1f481-1f3fe-200d-2640-fe0f",
					"1f481-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"hand",
					"happy",
					"raised",
					"gesture",
					"person raising hand"
				],
				u: "1f64b",
				v: [
					"1f64b-1f3fb",
					"1f64b-1f3fc",
					"1f64b-1f3fd",
					"1f64b-1f3fe",
					"1f64b-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"gesture",
					"raising hand",
					"man raising hand"
				],
				u: "1f64b-200d-2642-fe0f",
				v: [
					"1f64b-1f3fb-200d-2642-fe0f",
					"1f64b-1f3fc-200d-2642-fe0f",
					"1f64b-1f3fd-200d-2642-fe0f",
					"1f64b-1f3fe-200d-2642-fe0f",
					"1f64b-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"gesture",
					"raising hand",
					"woman raising hand"
				],
				u: "1f64b-200d-2640-fe0f",
				v: [
					"1f64b-1f3fb-200d-2640-fe0f",
					"1f64b-1f3fc-200d-2640-fe0f",
					"1f64b-1f3fd-200d-2640-fe0f",
					"1f64b-1f3fe-200d-2640-fe0f",
					"1f64b-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"ear",
					"deaf",
					"hear",
					"deaf person",
					"accessibility"
				],
				u: "1f9cf",
				v: [
					"1f9cf-1f3fb",
					"1f9cf-1f3fc",
					"1f9cf-1f3fd",
					"1f9cf-1f3fe",
					"1f9cf-1f3ff"
				],
				a: "12"
			},
			{
				n: [
					"man",
					"deaf",
					"deaf man"
				],
				u: "1f9cf-200d-2642-fe0f",
				v: [
					"1f9cf-1f3fb-200d-2642-fe0f",
					"1f9cf-1f3fc-200d-2642-fe0f",
					"1f9cf-1f3fd-200d-2642-fe0f",
					"1f9cf-1f3fe-200d-2642-fe0f",
					"1f9cf-1f3ff-200d-2642-fe0f"
				],
				a: "12"
			},
			{
				n: [
					"deaf",
					"woman",
					"deaf woman"
				],
				u: "1f9cf-200d-2640-fe0f",
				v: [
					"1f9cf-1f3fb-200d-2640-fe0f",
					"1f9cf-1f3fc-200d-2640-fe0f",
					"1f9cf-1f3fd-200d-2640-fe0f",
					"1f9cf-1f3fe-200d-2640-fe0f",
					"1f9cf-1f3ff-200d-2640-fe0f"
				],
				a: "12"
			},
			{
				n: [
					"bow",
					"sorry",
					"apology",
					"gesture",
					"person bowing"
				],
				u: "1f647",
				v: [
					"1f647-1f3fb",
					"1f647-1f3fc",
					"1f647-1f3fd",
					"1f647-1f3fe",
					"1f647-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"favor",
					"sorry",
					"bowing",
					"apology",
					"gesture",
					"man bowing"
				],
				u: "1f647-200d-2642-fe0f",
				v: [
					"1f647-1f3fb-200d-2642-fe0f",
					"1f647-1f3fc-200d-2642-fe0f",
					"1f647-1f3fd-200d-2642-fe0f",
					"1f647-1f3fe-200d-2642-fe0f",
					"1f647-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"favor",
					"sorry",
					"woman",
					"bowing",
					"apology",
					"gesture",
					"woman bowing"
				],
				u: "1f647-200d-2640-fe0f",
				v: [
					"1f647-1f3fb-200d-2640-fe0f",
					"1f647-1f3fc-200d-2640-fe0f",
					"1f647-1f3fd-200d-2640-fe0f",
					"1f647-1f3fe-200d-2640-fe0f",
					"1f647-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"face",
					"palm",
					"disbelief",
					"exasperation",
					"person facepalming"
				],
				u: "1f926",
				v: [
					"1f926-1f3fb",
					"1f926-1f3fc",
					"1f926-1f3fd",
					"1f926-1f3fe",
					"1f926-1f3ff"
				],
				a: "3"
			},
			{
				n: [
					"man",
					"facepalm",
					"disbelief",
					"exasperation",
					"man facepalming"
				],
				u: "1f926-200d-2642-fe0f",
				v: [
					"1f926-1f3fb-200d-2642-fe0f",
					"1f926-1f3fc-200d-2642-fe0f",
					"1f926-1f3fd-200d-2642-fe0f",
					"1f926-1f3fe-200d-2642-fe0f",
					"1f926-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"facepalm",
					"disbelief",
					"exasperation",
					"woman facepalming"
				],
				u: "1f926-200d-2640-fe0f",
				v: [
					"1f926-1f3fb-200d-2640-fe0f",
					"1f926-1f3fc-200d-2640-fe0f",
					"1f926-1f3fd-200d-2640-fe0f",
					"1f926-1f3fe-200d-2640-fe0f",
					"1f926-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"doubt",
					"shrug",
					"ignorance",
					"indifference",
					"person shrugging"
				],
				u: "1f937",
				v: [
					"1f937-1f3fb",
					"1f937-1f3fc",
					"1f937-1f3fd",
					"1f937-1f3fe",
					"1f937-1f3ff"
				],
				a: "3"
			},
			{
				n: [
					"man",
					"doubt",
					"shrug",
					"ignorance",
					"indifference",
					"man shrugging"
				],
				u: "1f937-200d-2642-fe0f",
				v: [
					"1f937-1f3fb-200d-2642-fe0f",
					"1f937-1f3fc-200d-2642-fe0f",
					"1f937-1f3fd-200d-2642-fe0f",
					"1f937-1f3fe-200d-2642-fe0f",
					"1f937-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"doubt",
					"shrug",
					"woman",
					"ignorance",
					"indifference",
					"woman shrugging"
				],
				u: "1f937-200d-2640-fe0f",
				v: [
					"1f937-1f3fb-200d-2640-fe0f",
					"1f937-1f3fc-200d-2640-fe0f",
					"1f937-1f3fd-200d-2640-fe0f",
					"1f937-1f3fe-200d-2640-fe0f",
					"1f937-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"nurse",
					"doctor",
					"therapist",
					"healthcare",
					"health worker"
				],
				u: "1f9d1-200d-2695-fe0f",
				v: [
					"1f9d1-1f3fb-200d-2695-fe0f",
					"1f9d1-1f3fc-200d-2695-fe0f",
					"1f9d1-1f3fd-200d-2695-fe0f",
					"1f9d1-1f3fe-200d-2695-fe0f",
					"1f9d1-1f3ff-200d-2695-fe0f"
				],
				a: "12.1"
			},
			{
				n: [
					"man",
					"nurse",
					"doctor",
					"therapist",
					"healthcare",
					"man health worker"
				],
				u: "1f468-200d-2695-fe0f",
				v: [
					"1f468-1f3fb-200d-2695-fe0f",
					"1f468-1f3fc-200d-2695-fe0f",
					"1f468-1f3fd-200d-2695-fe0f",
					"1f468-1f3fe-200d-2695-fe0f",
					"1f468-1f3ff-200d-2695-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"nurse",
					"woman",
					"doctor",
					"therapist",
					"healthcare",
					"woman health worker"
				],
				u: "1f469-200d-2695-fe0f",
				v: [
					"1f469-1f3fb-200d-2695-fe0f",
					"1f469-1f3fc-200d-2695-fe0f",
					"1f469-1f3fd-200d-2695-fe0f",
					"1f469-1f3fe-200d-2695-fe0f",
					"1f469-1f3ff-200d-2695-fe0f"
				],
				a: "4"
			},
			{
				n: ["student", "graduate"],
				u: "1f9d1-200d-1f393",
				v: [
					"1f9d1-1f3fb-200d-1f393",
					"1f9d1-1f3fc-200d-1f393",
					"1f9d1-1f3fd-200d-1f393",
					"1f9d1-1f3fe-200d-1f393",
					"1f9d1-1f3ff-200d-1f393"
				],
				a: "12.1"
			},
			{
				n: [
					"man",
					"student",
					"graduate",
					"man student"
				],
				u: "1f468-200d-1f393",
				v: [
					"1f468-1f3fb-200d-1f393",
					"1f468-1f3fc-200d-1f393",
					"1f468-1f3fd-200d-1f393",
					"1f468-1f3fe-200d-1f393",
					"1f468-1f3ff-200d-1f393"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"student",
					"graduate",
					"woman student"
				],
				u: "1f469-200d-1f393",
				v: [
					"1f469-1f3fb-200d-1f393",
					"1f469-1f3fc-200d-1f393",
					"1f469-1f3fd-200d-1f393",
					"1f469-1f3fe-200d-1f393",
					"1f469-1f3ff-200d-1f393"
				],
				a: "4"
			},
			{
				n: [
					"teacher",
					"lecturer",
					"professor",
					"instructor"
				],
				u: "1f9d1-200d-1f3eb",
				v: [
					"1f9d1-1f3fb-200d-1f3eb",
					"1f9d1-1f3fc-200d-1f3eb",
					"1f9d1-1f3fd-200d-1f3eb",
					"1f9d1-1f3fe-200d-1f3eb",
					"1f9d1-1f3ff-200d-1f3eb"
				],
				a: "12.1"
			},
			{
				n: [
					"man",
					"teacher",
					"lecturer",
					"professor",
					"instructor",
					"man teacher"
				],
				u: "1f468-200d-1f3eb",
				v: [
					"1f468-1f3fb-200d-1f3eb",
					"1f468-1f3fc-200d-1f3eb",
					"1f468-1f3fd-200d-1f3eb",
					"1f468-1f3fe-200d-1f3eb",
					"1f468-1f3ff-200d-1f3eb"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"teacher",
					"lecturer",
					"professor",
					"instructor",
					"woman teacher"
				],
				u: "1f469-200d-1f3eb",
				v: [
					"1f469-1f3fb-200d-1f3eb",
					"1f469-1f3fc-200d-1f3eb",
					"1f469-1f3fd-200d-1f3eb",
					"1f469-1f3fe-200d-1f3eb",
					"1f469-1f3ff-200d-1f3eb"
				],
				a: "4"
			},
			{
				n: [
					"law",
					"judge",
					"scales",
					"justice"
				],
				u: "1f9d1-200d-2696-fe0f",
				v: [
					"1f9d1-1f3fb-200d-2696-fe0f",
					"1f9d1-1f3fc-200d-2696-fe0f",
					"1f9d1-1f3fd-200d-2696-fe0f",
					"1f9d1-1f3fe-200d-2696-fe0f",
					"1f9d1-1f3ff-200d-2696-fe0f"
				],
				a: "12.1"
			},
			{
				n: [
					"law",
					"man",
					"judge",
					"scales",
					"justice",
					"man judge"
				],
				u: "1f468-200d-2696-fe0f",
				v: [
					"1f468-1f3fb-200d-2696-fe0f",
					"1f468-1f3fc-200d-2696-fe0f",
					"1f468-1f3fd-200d-2696-fe0f",
					"1f468-1f3fe-200d-2696-fe0f",
					"1f468-1f3ff-200d-2696-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"law",
					"judge",
					"woman",
					"scales",
					"justice",
					"woman judge"
				],
				u: "1f469-200d-2696-fe0f",
				v: [
					"1f469-1f3fb-200d-2696-fe0f",
					"1f469-1f3fc-200d-2696-fe0f",
					"1f469-1f3fd-200d-2696-fe0f",
					"1f469-1f3fe-200d-2696-fe0f",
					"1f469-1f3ff-200d-2696-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"farmer",
					"rancher",
					"gardener"
				],
				u: "1f9d1-200d-1f33e",
				v: [
					"1f9d1-1f3fb-200d-1f33e",
					"1f9d1-1f3fc-200d-1f33e",
					"1f9d1-1f3fd-200d-1f33e",
					"1f9d1-1f3fe-200d-1f33e",
					"1f9d1-1f3ff-200d-1f33e"
				],
				a: "12.1"
			},
			{
				n: [
					"man",
					"farmer",
					"rancher",
					"gardener",
					"man farmer"
				],
				u: "1f468-200d-1f33e",
				v: [
					"1f468-1f3fb-200d-1f33e",
					"1f468-1f3fc-200d-1f33e",
					"1f468-1f3fd-200d-1f33e",
					"1f468-1f3fe-200d-1f33e",
					"1f468-1f3ff-200d-1f33e"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"farmer",
					"rancher",
					"gardener",
					"woman farmer"
				],
				u: "1f469-200d-1f33e",
				v: [
					"1f469-1f3fb-200d-1f33e",
					"1f469-1f3fc-200d-1f33e",
					"1f469-1f3fd-200d-1f33e",
					"1f469-1f3fe-200d-1f33e",
					"1f469-1f3ff-200d-1f33e"
				],
				a: "4"
			},
			{
				n: ["cook", "chef"],
				u: "1f9d1-200d-1f373",
				v: [
					"1f9d1-1f3fb-200d-1f373",
					"1f9d1-1f3fc-200d-1f373",
					"1f9d1-1f3fd-200d-1f373",
					"1f9d1-1f3fe-200d-1f373",
					"1f9d1-1f3ff-200d-1f373"
				],
				a: "12.1"
			},
			{
				n: [
					"man",
					"chef",
					"cook",
					"man cook"
				],
				u: "1f468-200d-1f373",
				v: [
					"1f468-1f3fb-200d-1f373",
					"1f468-1f3fc-200d-1f373",
					"1f468-1f3fd-200d-1f373",
					"1f468-1f3fe-200d-1f373",
					"1f468-1f3ff-200d-1f373"
				],
				a: "4"
			},
			{
				n: [
					"chef",
					"cook",
					"woman",
					"woman cook"
				],
				u: "1f469-200d-1f373",
				v: [
					"1f469-1f3fb-200d-1f373",
					"1f469-1f3fc-200d-1f373",
					"1f469-1f3fd-200d-1f373",
					"1f469-1f3fe-200d-1f373",
					"1f469-1f3ff-200d-1f373"
				],
				a: "4"
			},
			{
				n: [
					"plumber",
					"mechanic",
					"electrician",
					"tradesperson"
				],
				u: "1f9d1-200d-1f527",
				v: [
					"1f9d1-1f3fb-200d-1f527",
					"1f9d1-1f3fc-200d-1f527",
					"1f9d1-1f3fd-200d-1f527",
					"1f9d1-1f3fe-200d-1f527",
					"1f9d1-1f3ff-200d-1f527"
				],
				a: "12.1"
			},
			{
				n: [
					"man",
					"plumber",
					"mechanic",
					"electrician",
					"man mechanic",
					"tradesperson"
				],
				u: "1f468-200d-1f527",
				v: [
					"1f468-1f3fb-200d-1f527",
					"1f468-1f3fc-200d-1f527",
					"1f468-1f3fd-200d-1f527",
					"1f468-1f3fe-200d-1f527",
					"1f468-1f3ff-200d-1f527"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"plumber",
					"mechanic",
					"electrician",
					"tradesperson",
					"woman mechanic"
				],
				u: "1f469-200d-1f527",
				v: [
					"1f469-1f3fb-200d-1f527",
					"1f469-1f3fc-200d-1f527",
					"1f469-1f3fd-200d-1f527",
					"1f469-1f3fe-200d-1f527",
					"1f469-1f3ff-200d-1f527"
				],
				a: "4"
			},
			{
				n: [
					"worker",
					"factory",
					"assembly",
					"industrial",
					"factory worker"
				],
				u: "1f9d1-200d-1f3ed",
				v: [
					"1f9d1-1f3fb-200d-1f3ed",
					"1f9d1-1f3fc-200d-1f3ed",
					"1f9d1-1f3fd-200d-1f3ed",
					"1f9d1-1f3fe-200d-1f3ed",
					"1f9d1-1f3ff-200d-1f3ed"
				],
				a: "12.1"
			},
			{
				n: [
					"man",
					"worker",
					"factory",
					"assembly",
					"industrial",
					"man factory worker"
				],
				u: "1f468-200d-1f3ed",
				v: [
					"1f468-1f3fb-200d-1f3ed",
					"1f468-1f3fc-200d-1f3ed",
					"1f468-1f3fd-200d-1f3ed",
					"1f468-1f3fe-200d-1f3ed",
					"1f468-1f3ff-200d-1f3ed"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"worker",
					"factory",
					"assembly",
					"industrial",
					"woman factory worker"
				],
				u: "1f469-200d-1f3ed",
				v: [
					"1f469-1f3fb-200d-1f3ed",
					"1f469-1f3fc-200d-1f3ed",
					"1f469-1f3fd-200d-1f3ed",
					"1f469-1f3fe-200d-1f3ed",
					"1f469-1f3ff-200d-1f3ed"
				],
				a: "4"
			},
			{
				n: [
					"manager",
					"business",
					"architect",
					"white collar",
					"office worker"
				],
				u: "1f9d1-200d-1f4bc",
				v: [
					"1f9d1-1f3fb-200d-1f4bc",
					"1f9d1-1f3fc-200d-1f4bc",
					"1f9d1-1f3fd-200d-1f4bc",
					"1f9d1-1f3fe-200d-1f4bc",
					"1f9d1-1f3ff-200d-1f4bc"
				],
				a: "12.1"
			},
			{
				n: [
					"man",
					"manager",
					"business",
					"architect",
					"white collar",
					"man office worker"
				],
				u: "1f468-200d-1f4bc",
				v: [
					"1f468-1f3fb-200d-1f4bc",
					"1f468-1f3fc-200d-1f4bc",
					"1f468-1f3fd-200d-1f4bc",
					"1f468-1f3fe-200d-1f4bc",
					"1f468-1f3ff-200d-1f4bc"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"manager",
					"business",
					"architect",
					"white collar",
					"woman office worker"
				],
				u: "1f469-200d-1f4bc",
				v: [
					"1f469-1f3fb-200d-1f4bc",
					"1f469-1f3fc-200d-1f4bc",
					"1f469-1f3fd-200d-1f4bc",
					"1f469-1f3fe-200d-1f4bc",
					"1f469-1f3ff-200d-1f4bc"
				],
				a: "4"
			},
			{
				n: [
					"chemist",
					"engineer",
					"scientist",
					"biologist",
					"physicist"
				],
				u: "1f9d1-200d-1f52c",
				v: [
					"1f9d1-1f3fb-200d-1f52c",
					"1f9d1-1f3fc-200d-1f52c",
					"1f9d1-1f3fd-200d-1f52c",
					"1f9d1-1f3fe-200d-1f52c",
					"1f9d1-1f3ff-200d-1f52c"
				],
				a: "12.1"
			},
			{
				n: [
					"man",
					"chemist",
					"engineer",
					"biologist",
					"physicist",
					"scientist",
					"man scientist"
				],
				u: "1f468-200d-1f52c",
				v: [
					"1f468-1f3fb-200d-1f52c",
					"1f468-1f3fc-200d-1f52c",
					"1f468-1f3fd-200d-1f52c",
					"1f468-1f3fe-200d-1f52c",
					"1f468-1f3ff-200d-1f52c"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"chemist",
					"engineer",
					"biologist",
					"physicist",
					"scientist",
					"woman scientist"
				],
				u: "1f469-200d-1f52c",
				v: [
					"1f469-1f3fb-200d-1f52c",
					"1f469-1f3fc-200d-1f52c",
					"1f469-1f3fd-200d-1f52c",
					"1f469-1f3fe-200d-1f52c",
					"1f469-1f3ff-200d-1f52c"
				],
				a: "4"
			},
			{
				n: [
					"coder",
					"inventor",
					"software",
					"developer",
					"technologist"
				],
				u: "1f9d1-200d-1f4bb",
				v: [
					"1f9d1-1f3fb-200d-1f4bb",
					"1f9d1-1f3fc-200d-1f4bb",
					"1f9d1-1f3fd-200d-1f4bb",
					"1f9d1-1f3fe-200d-1f4bb",
					"1f9d1-1f3ff-200d-1f4bb"
				],
				a: "12.1"
			},
			{
				n: [
					"man",
					"coder",
					"inventor",
					"software",
					"developer",
					"technologist",
					"man technologist"
				],
				u: "1f468-200d-1f4bb",
				v: [
					"1f468-1f3fb-200d-1f4bb",
					"1f468-1f3fc-200d-1f4bb",
					"1f468-1f3fd-200d-1f4bb",
					"1f468-1f3fe-200d-1f4bb",
					"1f468-1f3ff-200d-1f4bb"
				],
				a: "4"
			},
			{
				n: [
					"coder",
					"woman",
					"inventor",
					"software",
					"developer",
					"technologist",
					"woman technologist"
				],
				u: "1f469-200d-1f4bb",
				v: [
					"1f469-1f3fb-200d-1f4bb",
					"1f469-1f3fc-200d-1f4bb",
					"1f469-1f3fd-200d-1f4bb",
					"1f469-1f3fe-200d-1f4bb",
					"1f469-1f3ff-200d-1f4bb"
				],
				a: "4"
			},
			{
				n: [
					"rock",
					"star",
					"actor",
					"singer",
					"entertainer"
				],
				u: "1f9d1-200d-1f3a4",
				v: [
					"1f9d1-1f3fb-200d-1f3a4",
					"1f9d1-1f3fc-200d-1f3a4",
					"1f9d1-1f3fd-200d-1f3a4",
					"1f9d1-1f3fe-200d-1f3a4",
					"1f9d1-1f3ff-200d-1f3a4"
				],
				a: "12.1"
			},
			{
				n: [
					"man",
					"rock",
					"star",
					"actor",
					"singer",
					"man singer",
					"entertainer"
				],
				u: "1f468-200d-1f3a4",
				v: [
					"1f468-1f3fb-200d-1f3a4",
					"1f468-1f3fc-200d-1f3a4",
					"1f468-1f3fd-200d-1f3a4",
					"1f468-1f3fe-200d-1f3a4",
					"1f468-1f3ff-200d-1f3a4"
				],
				a: "4"
			},
			{
				n: [
					"rock",
					"star",
					"actor",
					"woman",
					"singer",
					"entertainer",
					"woman singer"
				],
				u: "1f469-200d-1f3a4",
				v: [
					"1f469-1f3fb-200d-1f3a4",
					"1f469-1f3fc-200d-1f3a4",
					"1f469-1f3fd-200d-1f3a4",
					"1f469-1f3fe-200d-1f3a4",
					"1f469-1f3ff-200d-1f3a4"
				],
				a: "4"
			},
			{
				n: ["artist", "palette"],
				u: "1f9d1-200d-1f3a8",
				v: [
					"1f9d1-1f3fb-200d-1f3a8",
					"1f9d1-1f3fc-200d-1f3a8",
					"1f9d1-1f3fd-200d-1f3a8",
					"1f9d1-1f3fe-200d-1f3a8",
					"1f9d1-1f3ff-200d-1f3a8"
				],
				a: "12.1"
			},
			{
				n: [
					"man",
					"artist",
					"palette",
					"man artist"
				],
				u: "1f468-200d-1f3a8",
				v: [
					"1f468-1f3fb-200d-1f3a8",
					"1f468-1f3fc-200d-1f3a8",
					"1f468-1f3fd-200d-1f3a8",
					"1f468-1f3fe-200d-1f3a8",
					"1f468-1f3ff-200d-1f3a8"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"artist",
					"palette",
					"woman artist"
				],
				u: "1f469-200d-1f3a8",
				v: [
					"1f469-1f3fb-200d-1f3a8",
					"1f469-1f3fc-200d-1f3a8",
					"1f469-1f3fd-200d-1f3a8",
					"1f469-1f3fe-200d-1f3a8",
					"1f469-1f3ff-200d-1f3a8"
				],
				a: "4"
			},
			{
				n: ["pilot", "plane"],
				u: "1f9d1-200d-2708-fe0f",
				v: [
					"1f9d1-1f3fb-200d-2708-fe0f",
					"1f9d1-1f3fc-200d-2708-fe0f",
					"1f9d1-1f3fd-200d-2708-fe0f",
					"1f9d1-1f3fe-200d-2708-fe0f",
					"1f9d1-1f3ff-200d-2708-fe0f"
				],
				a: "12.1"
			},
			{
				n: [
					"man",
					"pilot",
					"plane",
					"man pilot"
				],
				u: "1f468-200d-2708-fe0f",
				v: [
					"1f468-1f3fb-200d-2708-fe0f",
					"1f468-1f3fc-200d-2708-fe0f",
					"1f468-1f3fd-200d-2708-fe0f",
					"1f468-1f3fe-200d-2708-fe0f",
					"1f468-1f3ff-200d-2708-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"pilot",
					"plane",
					"woman",
					"woman pilot"
				],
				u: "1f469-200d-2708-fe0f",
				v: [
					"1f469-1f3fb-200d-2708-fe0f",
					"1f469-1f3fc-200d-2708-fe0f",
					"1f469-1f3fd-200d-2708-fe0f",
					"1f469-1f3fe-200d-2708-fe0f",
					"1f469-1f3ff-200d-2708-fe0f"
				],
				a: "4"
			},
			{
				n: ["rocket", "astronaut"],
				u: "1f9d1-200d-1f680",
				v: [
					"1f9d1-1f3fb-200d-1f680",
					"1f9d1-1f3fc-200d-1f680",
					"1f9d1-1f3fd-200d-1f680",
					"1f9d1-1f3fe-200d-1f680",
					"1f9d1-1f3ff-200d-1f680"
				],
				a: "12.1"
			},
			{
				n: [
					"man",
					"rocket",
					"astronaut",
					"man astronaut"
				],
				u: "1f468-200d-1f680",
				v: [
					"1f468-1f3fb-200d-1f680",
					"1f468-1f3fc-200d-1f680",
					"1f468-1f3fd-200d-1f680",
					"1f468-1f3fe-200d-1f680",
					"1f468-1f3ff-200d-1f680"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"rocket",
					"astronaut",
					"woman astronaut"
				],
				u: "1f469-200d-1f680",
				v: [
					"1f469-1f3fb-200d-1f680",
					"1f469-1f3fc-200d-1f680",
					"1f469-1f3fd-200d-1f680",
					"1f469-1f3fe-200d-1f680",
					"1f469-1f3ff-200d-1f680"
				],
				a: "4"
			},
			{
				n: [
					"fire",
					"firetruck",
					"firefighter"
				],
				u: "1f9d1-200d-1f692",
				v: [
					"1f9d1-1f3fb-200d-1f692",
					"1f9d1-1f3fc-200d-1f692",
					"1f9d1-1f3fd-200d-1f692",
					"1f9d1-1f3fe-200d-1f692",
					"1f9d1-1f3ff-200d-1f692"
				],
				a: "12.1"
			},
			{
				n: [
					"man",
					"firetruck",
					"firefighter",
					"man firefighter"
				],
				u: "1f468-200d-1f692",
				v: [
					"1f468-1f3fb-200d-1f692",
					"1f468-1f3fc-200d-1f692",
					"1f468-1f3fd-200d-1f692",
					"1f468-1f3fe-200d-1f692",
					"1f468-1f3ff-200d-1f692"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"firetruck",
					"firefighter",
					"woman firefighter"
				],
				u: "1f469-200d-1f692",
				v: [
					"1f469-1f3fb-200d-1f692",
					"1f469-1f3fc-200d-1f692",
					"1f469-1f3fd-200d-1f692",
					"1f469-1f3fe-200d-1f692",
					"1f469-1f3ff-200d-1f692"
				],
				a: "4"
			},
			{
				n: [
					"cop",
					"police",
					"officer",
					"police officer"
				],
				u: "1f46e",
				v: [
					"1f46e-1f3fb",
					"1f46e-1f3fc",
					"1f46e-1f3fd",
					"1f46e-1f3fe",
					"1f46e-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"cop",
					"man",
					"police",
					"officer",
					"man police officer"
				],
				u: "1f46e-200d-2642-fe0f",
				v: [
					"1f46e-1f3fb-200d-2642-fe0f",
					"1f46e-1f3fc-200d-2642-fe0f",
					"1f46e-1f3fd-200d-2642-fe0f",
					"1f46e-1f3fe-200d-2642-fe0f",
					"1f46e-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"cop",
					"woman",
					"police",
					"officer",
					"woman police officer"
				],
				u: "1f46e-200d-2640-fe0f",
				v: [
					"1f46e-1f3fb-200d-2640-fe0f",
					"1f46e-1f3fc-200d-2640-fe0f",
					"1f46e-1f3fd-200d-2640-fe0f",
					"1f46e-1f3fe-200d-2640-fe0f",
					"1f46e-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"spy",
					"sleuth",
					"detective"
				],
				u: "1f575-fe0f",
				v: [
					"1f575-1f3fb",
					"1f575-1f3fc",
					"1f575-1f3fd",
					"1f575-1f3fe",
					"1f575-1f3ff"
				],
				a: "0.7"
			},
			{
				n: [
					"man",
					"spy",
					"sleuth",
					"detective",
					"man detective"
				],
				u: "1f575-fe0f-200d-2642-fe0f",
				v: [
					"1f575-1f3fb-200d-2642-fe0f",
					"1f575-1f3fc-200d-2642-fe0f",
					"1f575-1f3fd-200d-2642-fe0f",
					"1f575-1f3fe-200d-2642-fe0f",
					"1f575-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"spy",
					"woman",
					"sleuth",
					"detective",
					"woman detective"
				],
				u: "1f575-fe0f-200d-2640-fe0f",
				v: [
					"1f575-1f3fb-200d-2640-fe0f",
					"1f575-1f3fc-200d-2640-fe0f",
					"1f575-1f3fd-200d-2640-fe0f",
					"1f575-1f3fe-200d-2640-fe0f",
					"1f575-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: ["guard"],
				u: "1f482",
				v: [
					"1f482-1f3fb",
					"1f482-1f3fc",
					"1f482-1f3fd",
					"1f482-1f3fe",
					"1f482-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"guard",
					"man guard"
				],
				u: "1f482-200d-2642-fe0f",
				v: [
					"1f482-1f3fb-200d-2642-fe0f",
					"1f482-1f3fc-200d-2642-fe0f",
					"1f482-1f3fd-200d-2642-fe0f",
					"1f482-1f3fe-200d-2642-fe0f",
					"1f482-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"guard",
					"woman",
					"woman guard"
				],
				u: "1f482-200d-2640-fe0f",
				v: [
					"1f482-1f3fb-200d-2640-fe0f",
					"1f482-1f3fc-200d-2640-fe0f",
					"1f482-1f3fd-200d-2640-fe0f",
					"1f482-1f3fe-200d-2640-fe0f",
					"1f482-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"ninja",
					"hidden",
					"fighter",
					"stealth"
				],
				u: "1f977",
				v: [
					"1f977-1f3fb",
					"1f977-1f3fc",
					"1f977-1f3fd",
					"1f977-1f3fe",
					"1f977-1f3ff"
				],
				a: "13"
			},
			{
				n: [
					"hat",
					"worker",
					"construction",
					"construction worker"
				],
				u: "1f477",
				v: [
					"1f477-1f3fb",
					"1f477-1f3fc",
					"1f477-1f3fd",
					"1f477-1f3fe",
					"1f477-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"worker",
					"construction",
					"man construction worker"
				],
				u: "1f477-200d-2642-fe0f",
				v: [
					"1f477-1f3fb-200d-2642-fe0f",
					"1f477-1f3fc-200d-2642-fe0f",
					"1f477-1f3fd-200d-2642-fe0f",
					"1f477-1f3fe-200d-2642-fe0f",
					"1f477-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"worker",
					"construction",
					"woman construction worker"
				],
				u: "1f477-200d-2640-fe0f",
				v: [
					"1f477-1f3fb-200d-2640-fe0f",
					"1f477-1f3fc-200d-2640-fe0f",
					"1f477-1f3fd-200d-2640-fe0f",
					"1f477-1f3fe-200d-2640-fe0f",
					"1f477-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"noble",
					"regal",
					"monarch",
					"royalty",
					"person with crown"
				],
				u: "1fac5",
				v: [
					"1fac5-1f3fb",
					"1fac5-1f3fc",
					"1fac5-1f3fd",
					"1fac5-1f3fe",
					"1fac5-1f3ff"
				],
				a: "14"
			},
			{
				n: ["prince"],
				u: "1f934",
				v: [
					"1f934-1f3fb",
					"1f934-1f3fc",
					"1f934-1f3fd",
					"1f934-1f3fe",
					"1f934-1f3ff"
				],
				a: "3"
			},
			{
				n: [
					"fantasy",
					"princess",
					"fairy tale"
				],
				u: "1f478",
				v: [
					"1f478-1f3fb",
					"1f478-1f3fc",
					"1f478-1f3fd",
					"1f478-1f3fe",
					"1f478-1f3ff"
				],
				a: "0.6"
			},
			{
				n: ["turban", "person wearing turban"],
				u: "1f473",
				v: [
					"1f473-1f3fb",
					"1f473-1f3fc",
					"1f473-1f3fd",
					"1f473-1f3fe",
					"1f473-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"turban",
					"man wearing turban"
				],
				u: "1f473-200d-2642-fe0f",
				v: [
					"1f473-1f3fb-200d-2642-fe0f",
					"1f473-1f3fc-200d-2642-fe0f",
					"1f473-1f3fd-200d-2642-fe0f",
					"1f473-1f3fe-200d-2642-fe0f",
					"1f473-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"turban",
					"woman wearing turban"
				],
				u: "1f473-200d-2640-fe0f",
				v: [
					"1f473-1f3fb-200d-2640-fe0f",
					"1f473-1f3fc-200d-2640-fe0f",
					"1f473-1f3fd-200d-2640-fe0f",
					"1f473-1f3fe-200d-2640-fe0f",
					"1f473-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"cap",
					"hat",
					"person",
					"skullcap",
					"gua pi mao",
					"person with skullcap"
				],
				u: "1f472",
				v: [
					"1f472-1f3fb",
					"1f472-1f3fc",
					"1f472-1f3fd",
					"1f472-1f3fe",
					"1f472-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"hijab",
					"tichel",
					"mantilla",
					"headscarf",
					"woman with headscarf"
				],
				u: "1f9d5",
				v: [
					"1f9d5-1f3fb",
					"1f9d5-1f3fc",
					"1f9d5-1f3fd",
					"1f9d5-1f3fe",
					"1f9d5-1f3ff"
				],
				a: "5"
			},
			{
				n: [
					"groom",
					"person",
					"tuxedo",
					"person in tuxedo"
				],
				u: "1f935",
				v: [
					"1f935-1f3fb",
					"1f935-1f3fc",
					"1f935-1f3fd",
					"1f935-1f3fe",
					"1f935-1f3ff"
				],
				a: "3"
			},
			{
				n: [
					"man",
					"tuxedo",
					"man in tuxedo"
				],
				u: "1f935-200d-2642-fe0f",
				v: [
					"1f935-1f3fb-200d-2642-fe0f",
					"1f935-1f3fc-200d-2642-fe0f",
					"1f935-1f3fd-200d-2642-fe0f",
					"1f935-1f3fe-200d-2642-fe0f",
					"1f935-1f3ff-200d-2642-fe0f"
				],
				a: "13"
			},
			{
				n: [
					"woman",
					"tuxedo",
					"woman in tuxedo"
				],
				u: "1f935-200d-2640-fe0f",
				v: [
					"1f935-1f3fb-200d-2640-fe0f",
					"1f935-1f3fc-200d-2640-fe0f",
					"1f935-1f3fd-200d-2640-fe0f",
					"1f935-1f3fe-200d-2640-fe0f",
					"1f935-1f3ff-200d-2640-fe0f"
				],
				a: "13"
			},
			{
				n: [
					"veil",
					"bride",
					"person",
					"wedding",
					"person with veil"
				],
				u: "1f470",
				v: [
					"1f470-1f3fb",
					"1f470-1f3fc",
					"1f470-1f3fd",
					"1f470-1f3fe",
					"1f470-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"veil",
					"man with veil"
				],
				u: "1f470-200d-2642-fe0f",
				v: [
					"1f470-1f3fb-200d-2642-fe0f",
					"1f470-1f3fc-200d-2642-fe0f",
					"1f470-1f3fd-200d-2642-fe0f",
					"1f470-1f3fe-200d-2642-fe0f",
					"1f470-1f3ff-200d-2642-fe0f"
				],
				a: "13"
			},
			{
				n: [
					"veil",
					"woman",
					"woman with veil"
				],
				u: "1f470-200d-2640-fe0f",
				v: [
					"1f470-1f3fb-200d-2640-fe0f",
					"1f470-1f3fc-200d-2640-fe0f",
					"1f470-1f3fd-200d-2640-fe0f",
					"1f470-1f3fe-200d-2640-fe0f",
					"1f470-1f3ff-200d-2640-fe0f"
				],
				a: "13"
			},
			{
				n: [
					"woman",
					"pregnant",
					"pregnant woman"
				],
				u: "1f930",
				v: [
					"1f930-1f3fb",
					"1f930-1f3fc",
					"1f930-1f3fd",
					"1f930-1f3fe",
					"1f930-1f3ff"
				],
				a: "3"
			},
			{
				n: [
					"full",
					"belly",
					"bloated",
					"pregnant",
					"pregnant man"
				],
				u: "1fac3",
				v: [
					"1fac3-1f3fb",
					"1fac3-1f3fc",
					"1fac3-1f3fd",
					"1fac3-1f3fe",
					"1fac3-1f3ff"
				],
				a: "14"
			},
			{
				n: [
					"full",
					"belly",
					"bloated",
					"pregnant",
					"pregnant person"
				],
				u: "1fac4",
				v: [
					"1fac4-1f3fb",
					"1fac4-1f3fc",
					"1fac4-1f3fd",
					"1fac4-1f3fe",
					"1fac4-1f3ff"
				],
				a: "14"
			},
			{
				n: [
					"baby",
					"breast",
					"nursing",
					"breast feeding"
				],
				u: "1f931",
				v: [
					"1f931-1f3fb",
					"1f931-1f3fc",
					"1f931-1f3fd",
					"1f931-1f3fe",
					"1f931-1f3ff"
				],
				a: "5"
			},
			{
				n: [
					"baby",
					"woman",
					"feeding",
					"nursing",
					"woman feeding baby"
				],
				u: "1f469-200d-1f37c",
				v: [
					"1f469-1f3fb-200d-1f37c",
					"1f469-1f3fc-200d-1f37c",
					"1f469-1f3fd-200d-1f37c",
					"1f469-1f3fe-200d-1f37c",
					"1f469-1f3ff-200d-1f37c"
				],
				a: "13"
			},
			{
				n: [
					"man",
					"baby",
					"feeding",
					"nursing",
					"man feeding baby"
				],
				u: "1f468-200d-1f37c",
				v: [
					"1f468-1f3fb-200d-1f37c",
					"1f468-1f3fc-200d-1f37c",
					"1f468-1f3fd-200d-1f37c",
					"1f468-1f3fe-200d-1f37c",
					"1f468-1f3ff-200d-1f37c"
				],
				a: "13"
			},
			{
				n: [
					"baby",
					"person",
					"feeding",
					"nursing",
					"person feeding baby"
				],
				u: "1f9d1-200d-1f37c",
				v: [
					"1f9d1-1f3fb-200d-1f37c",
					"1f9d1-1f3fc-200d-1f37c",
					"1f9d1-1f3fd-200d-1f37c",
					"1f9d1-1f3fe-200d-1f37c",
					"1f9d1-1f3ff-200d-1f37c"
				],
				a: "13"
			},
			{
				n: [
					"baby",
					"face",
					"angel",
					"fantasy",
					"baby angel",
					"fairy tale"
				],
				u: "1f47c",
				v: [
					"1f47c-1f3fb",
					"1f47c-1f3fc",
					"1f47c-1f3fd",
					"1f47c-1f3fe",
					"1f47c-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"claus",
					"santa",
					"father",
					"christmas",
					"Santa Claus",
					"celebration"
				],
				u: "1f385",
				v: [
					"1f385-1f3fb",
					"1f385-1f3fc",
					"1f385-1f3fd",
					"1f385-1f3fe",
					"1f385-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"mrs.",
					"claus",
					"mother",
					"christmas",
					"Mrs. Claus",
					"celebration"
				],
				u: "1f936",
				v: [
					"1f936-1f3fb",
					"1f936-1f3fc",
					"1f936-1f3fd",
					"1f936-1f3fe",
					"1f936-1f3ff"
				],
				a: "3"
			},
			{
				n: [
					"claus",
					"mx claus",
					"christmas"
				],
				u: "1f9d1-200d-1f384",
				v: [
					"1f9d1-1f3fb-200d-1f384",
					"1f9d1-1f3fc-200d-1f384",
					"1f9d1-1f3fd-200d-1f384",
					"1f9d1-1f3fe-200d-1f384",
					"1f9d1-1f3ff-200d-1f384"
				],
				a: "13"
			},
			{
				n: [
					"good",
					"hero",
					"heroine",
					"superhero",
					"superpower"
				],
				u: "1f9b8",
				v: [
					"1f9b8-1f3fb",
					"1f9b8-1f3fc",
					"1f9b8-1f3fd",
					"1f9b8-1f3fe",
					"1f9b8-1f3ff"
				],
				a: "11"
			},
			{
				n: [
					"man",
					"good",
					"hero",
					"superpower",
					"man superhero"
				],
				u: "1f9b8-200d-2642-fe0f",
				v: [
					"1f9b8-1f3fb-200d-2642-fe0f",
					"1f9b8-1f3fc-200d-2642-fe0f",
					"1f9b8-1f3fd-200d-2642-fe0f",
					"1f9b8-1f3fe-200d-2642-fe0f",
					"1f9b8-1f3ff-200d-2642-fe0f"
				],
				a: "11"
			},
			{
				n: [
					"good",
					"hero",
					"woman",
					"heroine",
					"superpower",
					"woman superhero"
				],
				u: "1f9b8-200d-2640-fe0f",
				v: [
					"1f9b8-1f3fb-200d-2640-fe0f",
					"1f9b8-1f3fc-200d-2640-fe0f",
					"1f9b8-1f3fd-200d-2640-fe0f",
					"1f9b8-1f3fe-200d-2640-fe0f",
					"1f9b8-1f3ff-200d-2640-fe0f"
				],
				a: "11"
			},
			{
				n: [
					"evil",
					"villain",
					"criminal",
					"superpower",
					"supervillain"
				],
				u: "1f9b9",
				v: [
					"1f9b9-1f3fb",
					"1f9b9-1f3fc",
					"1f9b9-1f3fd",
					"1f9b9-1f3fe",
					"1f9b9-1f3ff"
				],
				a: "11"
			},
			{
				n: [
					"man",
					"evil",
					"villain",
					"criminal",
					"superpower",
					"man supervillain"
				],
				u: "1f9b9-200d-2642-fe0f",
				v: [
					"1f9b9-1f3fb-200d-2642-fe0f",
					"1f9b9-1f3fc-200d-2642-fe0f",
					"1f9b9-1f3fd-200d-2642-fe0f",
					"1f9b9-1f3fe-200d-2642-fe0f",
					"1f9b9-1f3ff-200d-2642-fe0f"
				],
				a: "11"
			},
			{
				n: [
					"evil",
					"woman",
					"villain",
					"criminal",
					"superpower",
					"woman supervillain"
				],
				u: "1f9b9-200d-2640-fe0f",
				v: [
					"1f9b9-1f3fb-200d-2640-fe0f",
					"1f9b9-1f3fc-200d-2640-fe0f",
					"1f9b9-1f3fd-200d-2640-fe0f",
					"1f9b9-1f3fe-200d-2640-fe0f",
					"1f9b9-1f3ff-200d-2640-fe0f"
				],
				a: "11"
			},
			{
				n: [
					"mage",
					"witch",
					"wizard",
					"sorcerer",
					"sorceress"
				],
				u: "1f9d9",
				v: [
					"1f9d9-1f3fb",
					"1f9d9-1f3fc",
					"1f9d9-1f3fd",
					"1f9d9-1f3fe",
					"1f9d9-1f3ff"
				],
				a: "5"
			},
			{
				n: [
					"wizard",
					"man mage",
					"sorcerer"
				],
				u: "1f9d9-200d-2642-fe0f",
				v: [
					"1f9d9-1f3fb-200d-2642-fe0f",
					"1f9d9-1f3fc-200d-2642-fe0f",
					"1f9d9-1f3fd-200d-2642-fe0f",
					"1f9d9-1f3fe-200d-2642-fe0f",
					"1f9d9-1f3ff-200d-2642-fe0f"
				],
				a: "5"
			},
			{
				n: [
					"witch",
					"sorceress",
					"woman mage"
				],
				u: "1f9d9-200d-2640-fe0f",
				v: [
					"1f9d9-1f3fb-200d-2640-fe0f",
					"1f9d9-1f3fc-200d-2640-fe0f",
					"1f9d9-1f3fd-200d-2640-fe0f",
					"1f9d9-1f3fe-200d-2640-fe0f",
					"1f9d9-1f3ff-200d-2640-fe0f"
				],
				a: "5"
			},
			{
				n: [
					"puck",
					"fairy",
					"oberon",
					"titania"
				],
				u: "1f9da",
				v: [
					"1f9da-1f3fb",
					"1f9da-1f3fc",
					"1f9da-1f3fd",
					"1f9da-1f3fe",
					"1f9da-1f3ff"
				],
				a: "5"
			},
			{
				n: [
					"puck",
					"oberon",
					"man fairy"
				],
				u: "1f9da-200d-2642-fe0f",
				v: [
					"1f9da-1f3fb-200d-2642-fe0f",
					"1f9da-1f3fc-200d-2642-fe0f",
					"1f9da-1f3fd-200d-2642-fe0f",
					"1f9da-1f3fe-200d-2642-fe0f",
					"1f9da-1f3ff-200d-2642-fe0f"
				],
				a: "5"
			},
			{
				n: ["titania", "woman fairy"],
				u: "1f9da-200d-2640-fe0f",
				v: [
					"1f9da-1f3fb-200d-2640-fe0f",
					"1f9da-1f3fc-200d-2640-fe0f",
					"1f9da-1f3fd-200d-2640-fe0f",
					"1f9da-1f3fe-200d-2640-fe0f",
					"1f9da-1f3ff-200d-2640-fe0f"
				],
				a: "5"
			},
			{
				n: [
					"undead",
					"vampire",
					"dracula"
				],
				u: "1f9db",
				v: [
					"1f9db-1f3fb",
					"1f9db-1f3fc",
					"1f9db-1f3fd",
					"1f9db-1f3fe",
					"1f9db-1f3ff"
				],
				a: "5"
			},
			{
				n: [
					"undead",
					"dracula",
					"man vampire"
				],
				u: "1f9db-200d-2642-fe0f",
				v: [
					"1f9db-1f3fb-200d-2642-fe0f",
					"1f9db-1f3fc-200d-2642-fe0f",
					"1f9db-1f3fd-200d-2642-fe0f",
					"1f9db-1f3fe-200d-2642-fe0f",
					"1f9db-1f3ff-200d-2642-fe0f"
				],
				a: "5"
			},
			{
				n: ["undead", "woman vampire"],
				u: "1f9db-200d-2640-fe0f",
				v: [
					"1f9db-1f3fb-200d-2640-fe0f",
					"1f9db-1f3fc-200d-2640-fe0f",
					"1f9db-1f3fd-200d-2640-fe0f",
					"1f9db-1f3fe-200d-2640-fe0f",
					"1f9db-1f3ff-200d-2640-fe0f"
				],
				a: "5"
			},
			{
				n: [
					"merman",
					"mermaid",
					"merwoman",
					"merperson"
				],
				u: "1f9dc",
				v: [
					"1f9dc-1f3fb",
					"1f9dc-1f3fc",
					"1f9dc-1f3fd",
					"1f9dc-1f3fe",
					"1f9dc-1f3ff"
				],
				a: "5"
			},
			{
				n: ["merman", "triton"],
				u: "1f9dc-200d-2642-fe0f",
				v: [
					"1f9dc-1f3fb-200d-2642-fe0f",
					"1f9dc-1f3fc-200d-2642-fe0f",
					"1f9dc-1f3fd-200d-2642-fe0f",
					"1f9dc-1f3fe-200d-2642-fe0f",
					"1f9dc-1f3ff-200d-2642-fe0f"
				],
				a: "5"
			},
			{
				n: ["mermaid", "merwoman"],
				u: "1f9dc-200d-2640-fe0f",
				v: [
					"1f9dc-1f3fb-200d-2640-fe0f",
					"1f9dc-1f3fc-200d-2640-fe0f",
					"1f9dc-1f3fd-200d-2640-fe0f",
					"1f9dc-1f3fe-200d-2640-fe0f",
					"1f9dc-1f3ff-200d-2640-fe0f"
				],
				a: "5"
			},
			{
				n: ["elf", "magical"],
				u: "1f9dd",
				v: [
					"1f9dd-1f3fb",
					"1f9dd-1f3fc",
					"1f9dd-1f3fd",
					"1f9dd-1f3fe",
					"1f9dd-1f3ff"
				],
				a: "5"
			},
			{
				n: ["man elf", "magical"],
				u: "1f9dd-200d-2642-fe0f",
				v: [
					"1f9dd-1f3fb-200d-2642-fe0f",
					"1f9dd-1f3fc-200d-2642-fe0f",
					"1f9dd-1f3fd-200d-2642-fe0f",
					"1f9dd-1f3fe-200d-2642-fe0f",
					"1f9dd-1f3ff-200d-2642-fe0f"
				],
				a: "5"
			},
			{
				n: ["magical", "woman elf"],
				u: "1f9dd-200d-2640-fe0f",
				v: [
					"1f9dd-1f3fb-200d-2640-fe0f",
					"1f9dd-1f3fc-200d-2640-fe0f",
					"1f9dd-1f3fd-200d-2640-fe0f",
					"1f9dd-1f3fe-200d-2640-fe0f",
					"1f9dd-1f3ff-200d-2640-fe0f"
				],
				a: "5"
			},
			{
				n: ["genie", "djinn"],
				u: "1f9de",
				a: "5"
			},
			{
				n: ["djinn", "man genie"],
				u: "1f9de-200d-2642-fe0f",
				a: "5"
			},
			{
				n: ["djinn", "woman genie"],
				u: "1f9de-200d-2640-fe0f",
				a: "5"
			},
			{
				n: [
					"zombie",
					"undead",
					"walking dead"
				],
				u: "1f9df",
				a: "5"
			},
			{
				n: [
					"undead",
					"man zombie",
					"walking dead"
				],
				u: "1f9df-200d-2642-fe0f",
				a: "5"
			},
			{
				n: [
					"undead",
					"woman zombie",
					"walking dead"
				],
				u: "1f9df-200d-2640-fe0f",
				a: "5"
			},
			{
				n: [
					"troll",
					"fantasy",
					"monster",
					"fairy tale"
				],
				u: "1f9cc",
				a: "14"
			},
			{
				n: [
					"face",
					"salon",
					"massage",
					"person getting massage"
				],
				u: "1f486",
				v: [
					"1f486-1f3fb",
					"1f486-1f3fc",
					"1f486-1f3fd",
					"1f486-1f3fe",
					"1f486-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"face",
					"massage",
					"man getting massage"
				],
				u: "1f486-200d-2642-fe0f",
				v: [
					"1f486-1f3fb-200d-2642-fe0f",
					"1f486-1f3fc-200d-2642-fe0f",
					"1f486-1f3fd-200d-2642-fe0f",
					"1f486-1f3fe-200d-2642-fe0f",
					"1f486-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"face",
					"woman",
					"massage",
					"woman getting massage"
				],
				u: "1f486-200d-2640-fe0f",
				v: [
					"1f486-1f3fb-200d-2640-fe0f",
					"1f486-1f3fc-200d-2640-fe0f",
					"1f486-1f3fd-200d-2640-fe0f",
					"1f486-1f3fe-200d-2640-fe0f",
					"1f486-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"barber",
					"beauty",
					"parlor",
					"haircut",
					"person getting haircut"
				],
				u: "1f487",
				v: [
					"1f487-1f3fb",
					"1f487-1f3fc",
					"1f487-1f3fd",
					"1f487-1f3fe",
					"1f487-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"haircut",
					"man getting haircut"
				],
				u: "1f487-200d-2642-fe0f",
				v: [
					"1f487-1f3fb-200d-2642-fe0f",
					"1f487-1f3fc-200d-2642-fe0f",
					"1f487-1f3fd-200d-2642-fe0f",
					"1f487-1f3fe-200d-2642-fe0f",
					"1f487-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"haircut",
					"woman getting haircut"
				],
				u: "1f487-200d-2640-fe0f",
				v: [
					"1f487-1f3fb-200d-2640-fe0f",
					"1f487-1f3fc-200d-2640-fe0f",
					"1f487-1f3fd-200d-2640-fe0f",
					"1f487-1f3fe-200d-2640-fe0f",
					"1f487-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"hike",
					"walk",
					"walking",
					"person walking"
				],
				u: "1f6b6",
				v: [
					"1f6b6-1f3fb",
					"1f6b6-1f3fc",
					"1f6b6-1f3fd",
					"1f6b6-1f3fe",
					"1f6b6-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"hike",
					"walk",
					"man walking"
				],
				u: "1f6b6-200d-2642-fe0f",
				v: [
					"1f6b6-1f3fb-200d-2642-fe0f",
					"1f6b6-1f3fc-200d-2642-fe0f",
					"1f6b6-1f3fd-200d-2642-fe0f",
					"1f6b6-1f3fe-200d-2642-fe0f",
					"1f6b6-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"hike",
					"walk",
					"woman",
					"woman walking"
				],
				u: "1f6b6-200d-2640-fe0f",
				v: [
					"1f6b6-1f3fb-200d-2640-fe0f",
					"1f6b6-1f3fc-200d-2640-fe0f",
					"1f6b6-1f3fd-200d-2640-fe0f",
					"1f6b6-1f3fe-200d-2640-fe0f",
					"1f6b6-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"hike",
					"walk",
					"walking",
					"person walking",
					"person walking facing right"
				],
				u: "1f6b6-200d-27a1-fe0f",
				v: [
					"1f6b6-1f3fb-200d-27a1-fe0f",
					"1f6b6-1f3fc-200d-27a1-fe0f",
					"1f6b6-1f3fd-200d-27a1-fe0f",
					"1f6b6-1f3fe-200d-27a1-fe0f",
					"1f6b6-1f3ff-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"hike",
					"walk",
					"woman",
					"woman walking",
					"woman walking facing right"
				],
				u: "1f6b6-200d-2640-fe0f-200d-27a1-fe0f",
				v: [
					"1f6b6-1f3fb-200d-2640-fe0f-200d-27a1-fe0f",
					"1f6b6-1f3fc-200d-2640-fe0f-200d-27a1-fe0f",
					"1f6b6-1f3fd-200d-2640-fe0f-200d-27a1-fe0f",
					"1f6b6-1f3fe-200d-2640-fe0f-200d-27a1-fe0f",
					"1f6b6-1f3ff-200d-2640-fe0f-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"man",
					"hike",
					"walk",
					"man walking",
					"man walking facing right"
				],
				u: "1f6b6-200d-2642-fe0f-200d-27a1-fe0f",
				v: [
					"1f6b6-1f3fb-200d-2642-fe0f-200d-27a1-fe0f",
					"1f6b6-1f3fc-200d-2642-fe0f-200d-27a1-fe0f",
					"1f6b6-1f3fd-200d-2642-fe0f-200d-27a1-fe0f",
					"1f6b6-1f3fe-200d-2642-fe0f-200d-27a1-fe0f",
					"1f6b6-1f3ff-200d-2642-fe0f-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"stand",
					"standing",
					"person standing"
				],
				u: "1f9cd",
				v: [
					"1f9cd-1f3fb",
					"1f9cd-1f3fc",
					"1f9cd-1f3fd",
					"1f9cd-1f3fe",
					"1f9cd-1f3ff"
				],
				a: "12"
			},
			{
				n: [
					"man",
					"standing",
					"man standing"
				],
				u: "1f9cd-200d-2642-fe0f",
				v: [
					"1f9cd-1f3fb-200d-2642-fe0f",
					"1f9cd-1f3fc-200d-2642-fe0f",
					"1f9cd-1f3fd-200d-2642-fe0f",
					"1f9cd-1f3fe-200d-2642-fe0f",
					"1f9cd-1f3ff-200d-2642-fe0f"
				],
				a: "12"
			},
			{
				n: [
					"woman",
					"standing",
					"woman standing"
				],
				u: "1f9cd-200d-2640-fe0f",
				v: [
					"1f9cd-1f3fb-200d-2640-fe0f",
					"1f9cd-1f3fc-200d-2640-fe0f",
					"1f9cd-1f3fd-200d-2640-fe0f",
					"1f9cd-1f3fe-200d-2640-fe0f",
					"1f9cd-1f3ff-200d-2640-fe0f"
				],
				a: "12"
			},
			{
				n: [
					"kneel",
					"kneeling",
					"person kneeling"
				],
				u: "1f9ce",
				v: [
					"1f9ce-1f3fb",
					"1f9ce-1f3fc",
					"1f9ce-1f3fd",
					"1f9ce-1f3fe",
					"1f9ce-1f3ff"
				],
				a: "12"
			},
			{
				n: [
					"man",
					"kneeling",
					"man kneeling"
				],
				u: "1f9ce-200d-2642-fe0f",
				v: [
					"1f9ce-1f3fb-200d-2642-fe0f",
					"1f9ce-1f3fc-200d-2642-fe0f",
					"1f9ce-1f3fd-200d-2642-fe0f",
					"1f9ce-1f3fe-200d-2642-fe0f",
					"1f9ce-1f3ff-200d-2642-fe0f"
				],
				a: "12"
			},
			{
				n: [
					"woman",
					"kneeling",
					"woman kneeling"
				],
				u: "1f9ce-200d-2640-fe0f",
				v: [
					"1f9ce-1f3fb-200d-2640-fe0f",
					"1f9ce-1f3fc-200d-2640-fe0f",
					"1f9ce-1f3fd-200d-2640-fe0f",
					"1f9ce-1f3fe-200d-2640-fe0f",
					"1f9ce-1f3ff-200d-2640-fe0f"
				],
				a: "12"
			},
			{
				n: [
					"kneel",
					"kneeling",
					"person kneeling",
					"person kneeling facing right"
				],
				u: "1f9ce-200d-27a1-fe0f",
				v: [
					"1f9ce-1f3fb-200d-27a1-fe0f",
					"1f9ce-1f3fc-200d-27a1-fe0f",
					"1f9ce-1f3fd-200d-27a1-fe0f",
					"1f9ce-1f3fe-200d-27a1-fe0f",
					"1f9ce-1f3ff-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"woman",
					"kneeling",
					"woman kneeling facing right"
				],
				u: "1f9ce-200d-2640-fe0f-200d-27a1-fe0f",
				v: [
					"1f9ce-1f3fb-200d-2640-fe0f-200d-27a1-fe0f",
					"1f9ce-1f3fc-200d-2640-fe0f-200d-27a1-fe0f",
					"1f9ce-1f3fd-200d-2640-fe0f-200d-27a1-fe0f",
					"1f9ce-1f3fe-200d-2640-fe0f-200d-27a1-fe0f",
					"1f9ce-1f3ff-200d-2640-fe0f-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"man",
					"kneeling",
					"man kneeling facing right"
				],
				u: "1f9ce-200d-2642-fe0f-200d-27a1-fe0f",
				v: [
					"1f9ce-1f3fb-200d-2642-fe0f-200d-27a1-fe0f",
					"1f9ce-1f3fc-200d-2642-fe0f-200d-27a1-fe0f",
					"1f9ce-1f3fd-200d-2642-fe0f-200d-27a1-fe0f",
					"1f9ce-1f3fe-200d-2642-fe0f-200d-27a1-fe0f",
					"1f9ce-1f3ff-200d-2642-fe0f-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"blind",
					"accessibility",
					"person with white cane"
				],
				u: "1f9d1-200d-1f9af",
				v: [
					"1f9d1-1f3fb-200d-1f9af",
					"1f9d1-1f3fc-200d-1f9af",
					"1f9d1-1f3fd-200d-1f9af",
					"1f9d1-1f3fe-200d-1f9af",
					"1f9d1-1f3ff-200d-1f9af"
				],
				a: "12.1"
			},
			{
				n: [
					"blind",
					"accessibility",
					"person with white cane",
					"person with white cane facing right"
				],
				u: "1f9d1-200d-1f9af-200d-27a1-fe0f",
				v: [
					"1f9d1-1f3fb-200d-1f9af-200d-27a1-fe0f",
					"1f9d1-1f3fc-200d-1f9af-200d-27a1-fe0f",
					"1f9d1-1f3fd-200d-1f9af-200d-27a1-fe0f",
					"1f9d1-1f3fe-200d-1f9af-200d-27a1-fe0f",
					"1f9d1-1f3ff-200d-1f9af-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"man",
					"blind",
					"accessibility",
					"man with white cane"
				],
				u: "1f468-200d-1f9af",
				v: [
					"1f468-1f3fb-200d-1f9af",
					"1f468-1f3fc-200d-1f9af",
					"1f468-1f3fd-200d-1f9af",
					"1f468-1f3fe-200d-1f9af",
					"1f468-1f3ff-200d-1f9af"
				],
				a: "12"
			},
			{
				n: [
					"man",
					"blind",
					"accessibility",
					"man with white cane",
					"man with white cane facing right"
				],
				u: "1f468-200d-1f9af-200d-27a1-fe0f",
				v: [
					"1f468-1f3fb-200d-1f9af-200d-27a1-fe0f",
					"1f468-1f3fc-200d-1f9af-200d-27a1-fe0f",
					"1f468-1f3fd-200d-1f9af-200d-27a1-fe0f",
					"1f468-1f3fe-200d-1f9af-200d-27a1-fe0f",
					"1f468-1f3ff-200d-1f9af-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"blind",
					"woman",
					"accessibility",
					"woman with white cane"
				],
				u: "1f469-200d-1f9af",
				v: [
					"1f469-1f3fb-200d-1f9af",
					"1f469-1f3fc-200d-1f9af",
					"1f469-1f3fd-200d-1f9af",
					"1f469-1f3fe-200d-1f9af",
					"1f469-1f3ff-200d-1f9af"
				],
				a: "12"
			},
			{
				n: [
					"blind",
					"woman",
					"accessibility",
					"woman with white cane",
					"woman with white cane facing right"
				],
				u: "1f469-200d-1f9af-200d-27a1-fe0f",
				v: [
					"1f469-1f3fb-200d-1f9af-200d-27a1-fe0f",
					"1f469-1f3fc-200d-1f9af-200d-27a1-fe0f",
					"1f469-1f3fd-200d-1f9af-200d-27a1-fe0f",
					"1f469-1f3fe-200d-1f9af-200d-27a1-fe0f",
					"1f469-1f3ff-200d-1f9af-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"wheelchair",
					"accessibility",
					"person in motorized wheelchair"
				],
				u: "1f9d1-200d-1f9bc",
				v: [
					"1f9d1-1f3fb-200d-1f9bc",
					"1f9d1-1f3fc-200d-1f9bc",
					"1f9d1-1f3fd-200d-1f9bc",
					"1f9d1-1f3fe-200d-1f9bc",
					"1f9d1-1f3ff-200d-1f9bc"
				],
				a: "12.1"
			},
			{
				n: [
					"wheelchair",
					"accessibility",
					"person in motorized wheelchair",
					"person in motorized wheelchair facing right"
				],
				u: "1f9d1-200d-1f9bc-200d-27a1-fe0f",
				v: [
					"1f9d1-1f3fb-200d-1f9bc-200d-27a1-fe0f",
					"1f9d1-1f3fc-200d-1f9bc-200d-27a1-fe0f",
					"1f9d1-1f3fd-200d-1f9bc-200d-27a1-fe0f",
					"1f9d1-1f3fe-200d-1f9bc-200d-27a1-fe0f",
					"1f9d1-1f3ff-200d-1f9bc-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"man",
					"wheelchair",
					"accessibility",
					"man in motorized wheelchair"
				],
				u: "1f468-200d-1f9bc",
				v: [
					"1f468-1f3fb-200d-1f9bc",
					"1f468-1f3fc-200d-1f9bc",
					"1f468-1f3fd-200d-1f9bc",
					"1f468-1f3fe-200d-1f9bc",
					"1f468-1f3ff-200d-1f9bc"
				],
				a: "12"
			},
			{
				n: [
					"man",
					"wheelchair",
					"accessibility",
					"man in motorized wheelchair",
					"man in motorized wheelchair facing right"
				],
				u: "1f468-200d-1f9bc-200d-27a1-fe0f",
				v: [
					"1f468-1f3fb-200d-1f9bc-200d-27a1-fe0f",
					"1f468-1f3fc-200d-1f9bc-200d-27a1-fe0f",
					"1f468-1f3fd-200d-1f9bc-200d-27a1-fe0f",
					"1f468-1f3fe-200d-1f9bc-200d-27a1-fe0f",
					"1f468-1f3ff-200d-1f9bc-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"woman",
					"wheelchair",
					"accessibility",
					"woman in motorized wheelchair"
				],
				u: "1f469-200d-1f9bc",
				v: [
					"1f469-1f3fb-200d-1f9bc",
					"1f469-1f3fc-200d-1f9bc",
					"1f469-1f3fd-200d-1f9bc",
					"1f469-1f3fe-200d-1f9bc",
					"1f469-1f3ff-200d-1f9bc"
				],
				a: "12"
			},
			{
				n: [
					"woman",
					"wheelchair",
					"accessibility",
					"woman in motorized wheelchair",
					"woman in motorized wheelchair facing right"
				],
				u: "1f469-200d-1f9bc-200d-27a1-fe0f",
				v: [
					"1f469-1f3fb-200d-1f9bc-200d-27a1-fe0f",
					"1f469-1f3fc-200d-1f9bc-200d-27a1-fe0f",
					"1f469-1f3fd-200d-1f9bc-200d-27a1-fe0f",
					"1f469-1f3fe-200d-1f9bc-200d-27a1-fe0f",
					"1f469-1f3ff-200d-1f9bc-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"wheelchair",
					"accessibility",
					"person in manual wheelchair"
				],
				u: "1f9d1-200d-1f9bd",
				v: [
					"1f9d1-1f3fb-200d-1f9bd",
					"1f9d1-1f3fc-200d-1f9bd",
					"1f9d1-1f3fd-200d-1f9bd",
					"1f9d1-1f3fe-200d-1f9bd",
					"1f9d1-1f3ff-200d-1f9bd"
				],
				a: "12.1"
			},
			{
				n: [
					"wheelchair",
					"accessibility",
					"person in manual wheelchair",
					"person in manual wheelchair facing right"
				],
				u: "1f9d1-200d-1f9bd-200d-27a1-fe0f",
				v: [
					"1f9d1-1f3fb-200d-1f9bd-200d-27a1-fe0f",
					"1f9d1-1f3fc-200d-1f9bd-200d-27a1-fe0f",
					"1f9d1-1f3fd-200d-1f9bd-200d-27a1-fe0f",
					"1f9d1-1f3fe-200d-1f9bd-200d-27a1-fe0f",
					"1f9d1-1f3ff-200d-1f9bd-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"man",
					"wheelchair",
					"accessibility",
					"man in manual wheelchair"
				],
				u: "1f468-200d-1f9bd",
				v: [
					"1f468-1f3fb-200d-1f9bd",
					"1f468-1f3fc-200d-1f9bd",
					"1f468-1f3fd-200d-1f9bd",
					"1f468-1f3fe-200d-1f9bd",
					"1f468-1f3ff-200d-1f9bd"
				],
				a: "12"
			},
			{
				n: [
					"man",
					"wheelchair",
					"accessibility",
					"man in manual wheelchair",
					"man in manual wheelchair facing right"
				],
				u: "1f468-200d-1f9bd-200d-27a1-fe0f",
				v: [
					"1f468-1f3fb-200d-1f9bd-200d-27a1-fe0f",
					"1f468-1f3fc-200d-1f9bd-200d-27a1-fe0f",
					"1f468-1f3fd-200d-1f9bd-200d-27a1-fe0f",
					"1f468-1f3fe-200d-1f9bd-200d-27a1-fe0f",
					"1f468-1f3ff-200d-1f9bd-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"woman",
					"wheelchair",
					"accessibility",
					"woman in manual wheelchair"
				],
				u: "1f469-200d-1f9bd",
				v: [
					"1f469-1f3fb-200d-1f9bd",
					"1f469-1f3fc-200d-1f9bd",
					"1f469-1f3fd-200d-1f9bd",
					"1f469-1f3fe-200d-1f9bd",
					"1f469-1f3ff-200d-1f9bd"
				],
				a: "12"
			},
			{
				n: [
					"woman",
					"wheelchair",
					"accessibility",
					"woman in manual wheelchair",
					"woman in manual wheelchair facing right"
				],
				u: "1f469-200d-1f9bd-200d-27a1-fe0f",
				v: [
					"1f469-1f3fb-200d-1f9bd-200d-27a1-fe0f",
					"1f469-1f3fc-200d-1f9bd-200d-27a1-fe0f",
					"1f469-1f3fd-200d-1f9bd-200d-27a1-fe0f",
					"1f469-1f3fe-200d-1f9bd-200d-27a1-fe0f",
					"1f469-1f3ff-200d-1f9bd-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"running",
					"marathon",
					"person running"
				],
				u: "1f3c3",
				v: [
					"1f3c3-1f3fb",
					"1f3c3-1f3fc",
					"1f3c3-1f3fd",
					"1f3c3-1f3fe",
					"1f3c3-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"racing",
					"running",
					"marathon",
					"man running"
				],
				u: "1f3c3-200d-2642-fe0f",
				v: [
					"1f3c3-1f3fb-200d-2642-fe0f",
					"1f3c3-1f3fc-200d-2642-fe0f",
					"1f3c3-1f3fd-200d-2642-fe0f",
					"1f3c3-1f3fe-200d-2642-fe0f",
					"1f3c3-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"racing",
					"running",
					"marathon",
					"woman running"
				],
				u: "1f3c3-200d-2640-fe0f",
				v: [
					"1f3c3-1f3fb-200d-2640-fe0f",
					"1f3c3-1f3fc-200d-2640-fe0f",
					"1f3c3-1f3fd-200d-2640-fe0f",
					"1f3c3-1f3fe-200d-2640-fe0f",
					"1f3c3-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"running",
					"marathon",
					"person running",
					"person running facing right"
				],
				u: "1f3c3-200d-27a1-fe0f",
				v: [
					"1f3c3-1f3fb-200d-27a1-fe0f",
					"1f3c3-1f3fc-200d-27a1-fe0f",
					"1f3c3-1f3fd-200d-27a1-fe0f",
					"1f3c3-1f3fe-200d-27a1-fe0f",
					"1f3c3-1f3ff-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"woman",
					"racing",
					"running",
					"marathon",
					"woman running facing right"
				],
				u: "1f3c3-200d-2640-fe0f-200d-27a1-fe0f",
				v: [
					"1f3c3-1f3fb-200d-2640-fe0f-200d-27a1-fe0f",
					"1f3c3-1f3fc-200d-2640-fe0f-200d-27a1-fe0f",
					"1f3c3-1f3fd-200d-2640-fe0f-200d-27a1-fe0f",
					"1f3c3-1f3fe-200d-2640-fe0f-200d-27a1-fe0f",
					"1f3c3-1f3ff-200d-2640-fe0f-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"man",
					"racing",
					"running",
					"marathon",
					"man running facing right"
				],
				u: "1f3c3-200d-2642-fe0f-200d-27a1-fe0f",
				v: [
					"1f3c3-1f3fb-200d-2642-fe0f-200d-27a1-fe0f",
					"1f3c3-1f3fc-200d-2642-fe0f-200d-27a1-fe0f",
					"1f3c3-1f3fd-200d-2642-fe0f-200d-27a1-fe0f",
					"1f3c3-1f3fe-200d-2642-fe0f-200d-27a1-fe0f",
					"1f3c3-1f3ff-200d-2642-fe0f-200d-27a1-fe0f"
				],
				a: "15.1"
			},
			{
				n: [
					"dance",
					"woman",
					"dancing",
					"woman dancing"
				],
				u: "1f483",
				v: [
					"1f483-1f3fb",
					"1f483-1f3fc",
					"1f483-1f3fd",
					"1f483-1f3fe",
					"1f483-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"dance",
					"dancing",
					"man dancing"
				],
				u: "1f57a",
				v: [
					"1f57a-1f3fb",
					"1f57a-1f3fc",
					"1f57a-1f3fd",
					"1f57a-1f3fe",
					"1f57a-1f3ff"
				],
				a: "3"
			},
			{
				n: [
					"suit",
					"person",
					"business",
					"person in suit levitating"
				],
				u: "1f574-fe0f",
				v: [
					"1f574-1f3fb",
					"1f574-1f3fc",
					"1f574-1f3fd",
					"1f574-1f3fe",
					"1f574-1f3ff"
				],
				a: "0.7"
			},
			{
				n: [
					"dancer",
					"partying",
					"bunny ear",
					"people with bunny ears"
				],
				u: "1f46f",
				a: "0.6"
			},
			{
				n: [
					"men",
					"dancer",
					"partying",
					"bunny ear",
					"men with bunny ears"
				],
				u: "1f46f-200d-2642-fe0f",
				a: "4"
			},
			{
				n: [
					"women",
					"dancer",
					"partying",
					"bunny ear",
					"women with bunny ears"
				],
				u: "1f46f-200d-2640-fe0f",
				a: "4"
			},
			{
				n: [
					"sauna",
					"steam room",
					"person in steamy room"
				],
				u: "1f9d6",
				v: [
					"1f9d6-1f3fb",
					"1f9d6-1f3fc",
					"1f9d6-1f3fd",
					"1f9d6-1f3fe",
					"1f9d6-1f3ff"
				],
				a: "5"
			},
			{
				n: [
					"sauna",
					"steam room",
					"man in steamy room"
				],
				u: "1f9d6-200d-2642-fe0f",
				v: [
					"1f9d6-1f3fb-200d-2642-fe0f",
					"1f9d6-1f3fc-200d-2642-fe0f",
					"1f9d6-1f3fd-200d-2642-fe0f",
					"1f9d6-1f3fe-200d-2642-fe0f",
					"1f9d6-1f3ff-200d-2642-fe0f"
				],
				a: "5"
			},
			{
				n: [
					"sauna",
					"steam room",
					"woman in steamy room"
				],
				u: "1f9d6-200d-2640-fe0f",
				v: [
					"1f9d6-1f3fb-200d-2640-fe0f",
					"1f9d6-1f3fc-200d-2640-fe0f",
					"1f9d6-1f3fd-200d-2640-fe0f",
					"1f9d6-1f3fe-200d-2640-fe0f",
					"1f9d6-1f3ff-200d-2640-fe0f"
				],
				a: "5"
			},
			{
				n: ["climber", "person climbing"],
				u: "1f9d7",
				v: [
					"1f9d7-1f3fb",
					"1f9d7-1f3fc",
					"1f9d7-1f3fd",
					"1f9d7-1f3fe",
					"1f9d7-1f3ff"
				],
				a: "5"
			},
			{
				n: ["climber", "man climbing"],
				u: "1f9d7-200d-2642-fe0f",
				v: [
					"1f9d7-1f3fb-200d-2642-fe0f",
					"1f9d7-1f3fc-200d-2642-fe0f",
					"1f9d7-1f3fd-200d-2642-fe0f",
					"1f9d7-1f3fe-200d-2642-fe0f",
					"1f9d7-1f3ff-200d-2642-fe0f"
				],
				a: "5"
			},
			{
				n: ["climber", "woman climbing"],
				u: "1f9d7-200d-2640-fe0f",
				v: [
					"1f9d7-1f3fb-200d-2640-fe0f",
					"1f9d7-1f3fc-200d-2640-fe0f",
					"1f9d7-1f3fd-200d-2640-fe0f",
					"1f9d7-1f3fe-200d-2640-fe0f",
					"1f9d7-1f3ff-200d-2640-fe0f"
				],
				a: "5"
			},
			{
				n: [
					"sword",
					"fencer",
					"fencing",
					"person fencing"
				],
				u: "1f93a",
				a: "3"
			},
			{
				n: [
					"horse",
					"jockey",
					"racing",
					"racehorse",
					"horse racing"
				],
				u: "1f3c7",
				v: [
					"1f3c7-1f3fb",
					"1f3c7-1f3fc",
					"1f3c7-1f3fd",
					"1f3c7-1f3fe",
					"1f3c7-1f3ff"
				],
				a: "1"
			},
			{
				n: [
					"ski",
					"snow",
					"skier"
				],
				u: "26f7-fe0f",
				a: "0.7"
			},
			{
				n: [
					"ski",
					"snow",
					"snowboard",
					"snowboarder"
				],
				u: "1f3c2",
				v: [
					"1f3c2-1f3fb",
					"1f3c2-1f3fc",
					"1f3c2-1f3fd",
					"1f3c2-1f3fe",
					"1f3c2-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"ball",
					"golf",
					"person golfing"
				],
				u: "1f3cc-fe0f",
				v: [
					"1f3cc-1f3fb",
					"1f3cc-1f3fc",
					"1f3cc-1f3fd",
					"1f3cc-1f3fe",
					"1f3cc-1f3ff"
				],
				a: "0.7"
			},
			{
				n: [
					"man",
					"golf",
					"man golfing"
				],
				u: "1f3cc-fe0f-200d-2642-fe0f",
				v: [
					"1f3cc-1f3fb-200d-2642-fe0f",
					"1f3cc-1f3fc-200d-2642-fe0f",
					"1f3cc-1f3fd-200d-2642-fe0f",
					"1f3cc-1f3fe-200d-2642-fe0f",
					"1f3cc-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"golf",
					"woman",
					"woman golfing"
				],
				u: "1f3cc-fe0f-200d-2640-fe0f",
				v: [
					"1f3cc-1f3fb-200d-2640-fe0f",
					"1f3cc-1f3fc-200d-2640-fe0f",
					"1f3cc-1f3fd-200d-2640-fe0f",
					"1f3cc-1f3fe-200d-2640-fe0f",
					"1f3cc-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: ["surfing", "person surfing"],
				u: "1f3c4",
				v: [
					"1f3c4-1f3fb",
					"1f3c4-1f3fc",
					"1f3c4-1f3fd",
					"1f3c4-1f3fe",
					"1f3c4-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"surfing",
					"man surfing"
				],
				u: "1f3c4-200d-2642-fe0f",
				v: [
					"1f3c4-1f3fb-200d-2642-fe0f",
					"1f3c4-1f3fc-200d-2642-fe0f",
					"1f3c4-1f3fd-200d-2642-fe0f",
					"1f3c4-1f3fe-200d-2642-fe0f",
					"1f3c4-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"surfing",
					"woman surfing"
				],
				u: "1f3c4-200d-2640-fe0f",
				v: [
					"1f3c4-1f3fb-200d-2640-fe0f",
					"1f3c4-1f3fc-200d-2640-fe0f",
					"1f3c4-1f3fd-200d-2640-fe0f",
					"1f3c4-1f3fe-200d-2640-fe0f",
					"1f3c4-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"boat",
					"rowboat",
					"person rowing boat"
				],
				u: "1f6a3",
				v: [
					"1f6a3-1f3fb",
					"1f6a3-1f3fc",
					"1f6a3-1f3fd",
					"1f6a3-1f3fe",
					"1f6a3-1f3ff"
				],
				a: "1"
			},
			{
				n: [
					"man",
					"boat",
					"rowboat",
					"man rowing boat"
				],
				u: "1f6a3-200d-2642-fe0f",
				v: [
					"1f6a3-1f3fb-200d-2642-fe0f",
					"1f6a3-1f3fc-200d-2642-fe0f",
					"1f6a3-1f3fd-200d-2642-fe0f",
					"1f6a3-1f3fe-200d-2642-fe0f",
					"1f6a3-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"boat",
					"woman",
					"rowboat",
					"woman rowing boat"
				],
				u: "1f6a3-200d-2640-fe0f",
				v: [
					"1f6a3-1f3fb-200d-2640-fe0f",
					"1f6a3-1f3fc-200d-2640-fe0f",
					"1f6a3-1f3fd-200d-2640-fe0f",
					"1f6a3-1f3fe-200d-2640-fe0f",
					"1f6a3-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: ["swim", "person swimming"],
				u: "1f3ca",
				v: [
					"1f3ca-1f3fb",
					"1f3ca-1f3fc",
					"1f3ca-1f3fd",
					"1f3ca-1f3fe",
					"1f3ca-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"swim",
					"man swimming"
				],
				u: "1f3ca-200d-2642-fe0f",
				v: [
					"1f3ca-1f3fb-200d-2642-fe0f",
					"1f3ca-1f3fc-200d-2642-fe0f",
					"1f3ca-1f3fd-200d-2642-fe0f",
					"1f3ca-1f3fe-200d-2642-fe0f",
					"1f3ca-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"swim",
					"woman",
					"woman swimming"
				],
				u: "1f3ca-200d-2640-fe0f",
				v: [
					"1f3ca-1f3fb-200d-2640-fe0f",
					"1f3ca-1f3fc-200d-2640-fe0f",
					"1f3ca-1f3fd-200d-2640-fe0f",
					"1f3ca-1f3fe-200d-2640-fe0f",
					"1f3ca-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: ["ball", "person bouncing ball"],
				u: "26f9-fe0f",
				v: [
					"26f9-1f3fb",
					"26f9-1f3fc",
					"26f9-1f3fd",
					"26f9-1f3fe",
					"26f9-1f3ff"
				],
				a: "0.7"
			},
			{
				n: [
					"man",
					"ball",
					"man bouncing ball"
				],
				u: "26f9-fe0f-200d-2642-fe0f",
				v: [
					"26f9-1f3fb-200d-2642-fe0f",
					"26f9-1f3fc-200d-2642-fe0f",
					"26f9-1f3fd-200d-2642-fe0f",
					"26f9-1f3fe-200d-2642-fe0f",
					"26f9-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"ball",
					"woman",
					"woman bouncing ball"
				],
				u: "26f9-fe0f-200d-2640-fe0f",
				v: [
					"26f9-1f3fb-200d-2640-fe0f",
					"26f9-1f3fc-200d-2640-fe0f",
					"26f9-1f3fd-200d-2640-fe0f",
					"26f9-1f3fe-200d-2640-fe0f",
					"26f9-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"lifter",
					"weight",
					"person lifting weights"
				],
				u: "1f3cb-fe0f",
				v: [
					"1f3cb-1f3fb",
					"1f3cb-1f3fc",
					"1f3cb-1f3fd",
					"1f3cb-1f3fe",
					"1f3cb-1f3ff"
				],
				a: "0.7"
			},
			{
				n: [
					"man",
					"weight lifter",
					"man lifting weights"
				],
				u: "1f3cb-fe0f-200d-2642-fe0f",
				v: [
					"1f3cb-1f3fb-200d-2642-fe0f",
					"1f3cb-1f3fc-200d-2642-fe0f",
					"1f3cb-1f3fd-200d-2642-fe0f",
					"1f3cb-1f3fe-200d-2642-fe0f",
					"1f3cb-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"weight lifter",
					"woman lifting weights"
				],
				u: "1f3cb-fe0f-200d-2640-fe0f",
				v: [
					"1f3cb-1f3fb-200d-2640-fe0f",
					"1f3cb-1f3fc-200d-2640-fe0f",
					"1f3cb-1f3fd-200d-2640-fe0f",
					"1f3cb-1f3fe-200d-2640-fe0f",
					"1f3cb-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"biking",
					"bicycle",
					"cyclist",
					"person biking"
				],
				u: "1f6b4",
				v: [
					"1f6b4-1f3fb",
					"1f6b4-1f3fc",
					"1f6b4-1f3fd",
					"1f6b4-1f3fe",
					"1f6b4-1f3ff"
				],
				a: "1"
			},
			{
				n: [
					"man",
					"biking",
					"bicycle",
					"cyclist",
					"man biking"
				],
				u: "1f6b4-200d-2642-fe0f",
				v: [
					"1f6b4-1f3fb-200d-2642-fe0f",
					"1f6b4-1f3fc-200d-2642-fe0f",
					"1f6b4-1f3fd-200d-2642-fe0f",
					"1f6b4-1f3fe-200d-2642-fe0f",
					"1f6b4-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"biking",
					"bicycle",
					"cyclist",
					"woman biking"
				],
				u: "1f6b4-200d-2640-fe0f",
				v: [
					"1f6b4-1f3fb-200d-2640-fe0f",
					"1f6b4-1f3fc-200d-2640-fe0f",
					"1f6b4-1f3fd-200d-2640-fe0f",
					"1f6b4-1f3fe-200d-2640-fe0f",
					"1f6b4-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"bike",
					"bicycle",
					"cyclist",
					"mountain",
					"bicyclist",
					"person mountain biking"
				],
				u: "1f6b5",
				v: [
					"1f6b5-1f3fb",
					"1f6b5-1f3fc",
					"1f6b5-1f3fd",
					"1f6b5-1f3fe",
					"1f6b5-1f3ff"
				],
				a: "1"
			},
			{
				n: [
					"man",
					"bike",
					"bicycle",
					"cyclist",
					"mountain",
					"man mountain biking"
				],
				u: "1f6b5-200d-2642-fe0f",
				v: [
					"1f6b5-1f3fb-200d-2642-fe0f",
					"1f6b5-1f3fc-200d-2642-fe0f",
					"1f6b5-1f3fd-200d-2642-fe0f",
					"1f6b5-1f3fe-200d-2642-fe0f",
					"1f6b5-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"bike",
					"woman",
					"biking",
					"bicycle",
					"cyclist",
					"mountain",
					"woman mountain biking"
				],
				u: "1f6b5-200d-2640-fe0f",
				v: [
					"1f6b5-1f3fb-200d-2640-fe0f",
					"1f6b5-1f3fc-200d-2640-fe0f",
					"1f6b5-1f3fd-200d-2640-fe0f",
					"1f6b5-1f3fe-200d-2640-fe0f",
					"1f6b5-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"cartwheel",
					"gymnastics",
					"person cartwheeling"
				],
				u: "1f938",
				v: [
					"1f938-1f3fb",
					"1f938-1f3fc",
					"1f938-1f3fd",
					"1f938-1f3fe",
					"1f938-1f3ff"
				],
				a: "3"
			},
			{
				n: [
					"man",
					"cartwheel",
					"gymnastics",
					"man cartwheeling"
				],
				u: "1f938-200d-2642-fe0f",
				v: [
					"1f938-1f3fb-200d-2642-fe0f",
					"1f938-1f3fc-200d-2642-fe0f",
					"1f938-1f3fd-200d-2642-fe0f",
					"1f938-1f3fe-200d-2642-fe0f",
					"1f938-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"cartwheel",
					"gymnastics",
					"woman cartwheeling"
				],
				u: "1f938-200d-2640-fe0f",
				v: [
					"1f938-1f3fb-200d-2640-fe0f",
					"1f938-1f3fc-200d-2640-fe0f",
					"1f938-1f3fd-200d-2640-fe0f",
					"1f938-1f3fe-200d-2640-fe0f",
					"1f938-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"wrestle",
					"wrestler",
					"people wrestling"
				],
				u: "1f93c",
				a: "3"
			},
			{
				n: [
					"men",
					"wrestle",
					"men wrestling"
				],
				u: "1f93c-200d-2642-fe0f",
				a: "4"
			},
			{
				n: [
					"women",
					"wrestle",
					"women wrestling"
				],
				u: "1f93c-200d-2640-fe0f",
				a: "4"
			},
			{
				n: [
					"polo",
					"water",
					"person playing water polo"
				],
				u: "1f93d",
				v: [
					"1f93d-1f3fb",
					"1f93d-1f3fc",
					"1f93d-1f3fd",
					"1f93d-1f3fe",
					"1f93d-1f3ff"
				],
				a: "3"
			},
			{
				n: [
					"man",
					"water polo",
					"man playing water polo"
				],
				u: "1f93d-200d-2642-fe0f",
				v: [
					"1f93d-1f3fb-200d-2642-fe0f",
					"1f93d-1f3fc-200d-2642-fe0f",
					"1f93d-1f3fd-200d-2642-fe0f",
					"1f93d-1f3fe-200d-2642-fe0f",
					"1f93d-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"water polo",
					"woman playing water polo"
				],
				u: "1f93d-200d-2640-fe0f",
				v: [
					"1f93d-1f3fb-200d-2640-fe0f",
					"1f93d-1f3fc-200d-2640-fe0f",
					"1f93d-1f3fd-200d-2640-fe0f",
					"1f93d-1f3fe-200d-2640-fe0f",
					"1f93d-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"ball",
					"handball",
					"person playing handball"
				],
				u: "1f93e",
				v: [
					"1f93e-1f3fb",
					"1f93e-1f3fc",
					"1f93e-1f3fd",
					"1f93e-1f3fe",
					"1f93e-1f3ff"
				],
				a: "3"
			},
			{
				n: [
					"man",
					"handball",
					"man playing handball"
				],
				u: "1f93e-200d-2642-fe0f",
				v: [
					"1f93e-1f3fb-200d-2642-fe0f",
					"1f93e-1f3fc-200d-2642-fe0f",
					"1f93e-1f3fd-200d-2642-fe0f",
					"1f93e-1f3fe-200d-2642-fe0f",
					"1f93e-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"handball",
					"woman playing handball"
				],
				u: "1f93e-200d-2640-fe0f",
				v: [
					"1f93e-1f3fb-200d-2640-fe0f",
					"1f93e-1f3fc-200d-2640-fe0f",
					"1f93e-1f3fd-200d-2640-fe0f",
					"1f93e-1f3fe-200d-2640-fe0f",
					"1f93e-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"skill",
					"juggle",
					"balance",
					"multitask",
					"person juggling"
				],
				u: "1f939",
				v: [
					"1f939-1f3fb",
					"1f939-1f3fc",
					"1f939-1f3fd",
					"1f939-1f3fe",
					"1f939-1f3ff"
				],
				a: "3"
			},
			{
				n: [
					"man",
					"juggling",
					"multitask",
					"man juggling"
				],
				u: "1f939-200d-2642-fe0f",
				v: [
					"1f939-1f3fb-200d-2642-fe0f",
					"1f939-1f3fc-200d-2642-fe0f",
					"1f939-1f3fd-200d-2642-fe0f",
					"1f939-1f3fe-200d-2642-fe0f",
					"1f939-1f3ff-200d-2642-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"woman",
					"juggling",
					"multitask",
					"woman juggling"
				],
				u: "1f939-200d-2640-fe0f",
				v: [
					"1f939-1f3fb-200d-2640-fe0f",
					"1f939-1f3fc-200d-2640-fe0f",
					"1f939-1f3fd-200d-2640-fe0f",
					"1f939-1f3fe-200d-2640-fe0f",
					"1f939-1f3ff-200d-2640-fe0f"
				],
				a: "4"
			},
			{
				n: [
					"yoga",
					"meditation",
					"person in lotus position"
				],
				u: "1f9d8",
				v: [
					"1f9d8-1f3fb",
					"1f9d8-1f3fc",
					"1f9d8-1f3fd",
					"1f9d8-1f3fe",
					"1f9d8-1f3ff"
				],
				a: "5"
			},
			{
				n: [
					"yoga",
					"meditation",
					"man in lotus position"
				],
				u: "1f9d8-200d-2642-fe0f",
				v: [
					"1f9d8-1f3fb-200d-2642-fe0f",
					"1f9d8-1f3fc-200d-2642-fe0f",
					"1f9d8-1f3fd-200d-2642-fe0f",
					"1f9d8-1f3fe-200d-2642-fe0f",
					"1f9d8-1f3ff-200d-2642-fe0f"
				],
				a: "5"
			},
			{
				n: [
					"yoga",
					"meditation",
					"woman in lotus position"
				],
				u: "1f9d8-200d-2640-fe0f",
				v: [
					"1f9d8-1f3fb-200d-2640-fe0f",
					"1f9d8-1f3fc-200d-2640-fe0f",
					"1f9d8-1f3fd-200d-2640-fe0f",
					"1f9d8-1f3fe-200d-2640-fe0f",
					"1f9d8-1f3ff-200d-2640-fe0f"
				],
				a: "5"
			},
			{
				n: [
					"bath",
					"bathtub",
					"person taking bath"
				],
				u: "1f6c0",
				v: [
					"1f6c0-1f3fb",
					"1f6c0-1f3fc",
					"1f6c0-1f3fd",
					"1f6c0-1f3fe",
					"1f6c0-1f3ff"
				],
				a: "0.6"
			},
			{
				n: [
					"hotel",
					"sleep",
					"good night",
					"person in bed"
				],
				u: "1f6cc",
				v: [
					"1f6cc-1f3fb",
					"1f6cc-1f3fc",
					"1f6cc-1f3fd",
					"1f6cc-1f3fe",
					"1f6cc-1f3ff"
				],
				a: "1"
			},
			{
				n: [
					"hand",
					"hold",
					"couple",
					"person",
					"holding hands",
					"people holding hands"
				],
				u: "1f9d1-200d-1f91d-200d-1f9d1",
				v: [
					"1f9d1-1f3fb-200d-1f91d-200d-1f9d1-1f3fb",
					"1f9d1-1f3fb-200d-1f91d-200d-1f9d1-1f3fc",
					"1f9d1-1f3fb-200d-1f91d-200d-1f9d1-1f3fd",
					"1f9d1-1f3fb-200d-1f91d-200d-1f9d1-1f3fe",
					"1f9d1-1f3fb-200d-1f91d-200d-1f9d1-1f3ff",
					"1f9d1-1f3fc-200d-1f91d-200d-1f9d1-1f3fb",
					"1f9d1-1f3fc-200d-1f91d-200d-1f9d1-1f3fc",
					"1f9d1-1f3fc-200d-1f91d-200d-1f9d1-1f3fd",
					"1f9d1-1f3fc-200d-1f91d-200d-1f9d1-1f3fe",
					"1f9d1-1f3fc-200d-1f91d-200d-1f9d1-1f3ff",
					"1f9d1-1f3fd-200d-1f91d-200d-1f9d1-1f3fb",
					"1f9d1-1f3fd-200d-1f91d-200d-1f9d1-1f3fc",
					"1f9d1-1f3fd-200d-1f91d-200d-1f9d1-1f3fd",
					"1f9d1-1f3fd-200d-1f91d-200d-1f9d1-1f3fe",
					"1f9d1-1f3fd-200d-1f91d-200d-1f9d1-1f3ff",
					"1f9d1-1f3fe-200d-1f91d-200d-1f9d1-1f3fb",
					"1f9d1-1f3fe-200d-1f91d-200d-1f9d1-1f3fc",
					"1f9d1-1f3fe-200d-1f91d-200d-1f9d1-1f3fd",
					"1f9d1-1f3fe-200d-1f91d-200d-1f9d1-1f3fe",
					"1f9d1-1f3fe-200d-1f91d-200d-1f9d1-1f3ff",
					"1f9d1-1f3ff-200d-1f91d-200d-1f9d1-1f3fb",
					"1f9d1-1f3ff-200d-1f91d-200d-1f9d1-1f3fc",
					"1f9d1-1f3ff-200d-1f91d-200d-1f9d1-1f3fd",
					"1f9d1-1f3ff-200d-1f91d-200d-1f9d1-1f3fe",
					"1f9d1-1f3ff-200d-1f91d-200d-1f9d1-1f3ff"
				],
				a: "12"
			},
			{
				n: [
					"hand",
					"women",
					"couple",
					"holding hands",
					"women holding hands"
				],
				u: "1f46d",
				v: [
					"1f46d-1f3fb",
					"1f46d-1f3fc",
					"1f46d-1f3fd",
					"1f46d-1f3fe",
					"1f46d-1f3ff",
					"1f469-1f3fb-200d-1f91d-200d-1f469-1f3fc",
					"1f469-1f3fb-200d-1f91d-200d-1f469-1f3fd",
					"1f469-1f3fb-200d-1f91d-200d-1f469-1f3fe",
					"1f469-1f3fb-200d-1f91d-200d-1f469-1f3ff",
					"1f469-1f3fc-200d-1f91d-200d-1f469-1f3fb",
					"1f469-1f3fc-200d-1f91d-200d-1f469-1f3fd",
					"1f469-1f3fc-200d-1f91d-200d-1f469-1f3fe",
					"1f469-1f3fc-200d-1f91d-200d-1f469-1f3ff",
					"1f469-1f3fd-200d-1f91d-200d-1f469-1f3fb",
					"1f469-1f3fd-200d-1f91d-200d-1f469-1f3fc",
					"1f469-1f3fd-200d-1f91d-200d-1f469-1f3fe",
					"1f469-1f3fd-200d-1f91d-200d-1f469-1f3ff",
					"1f469-1f3fe-200d-1f91d-200d-1f469-1f3fb",
					"1f469-1f3fe-200d-1f91d-200d-1f469-1f3fc",
					"1f469-1f3fe-200d-1f91d-200d-1f469-1f3fd",
					"1f469-1f3fe-200d-1f91d-200d-1f469-1f3ff",
					"1f469-1f3ff-200d-1f91d-200d-1f469-1f3fb",
					"1f469-1f3ff-200d-1f91d-200d-1f469-1f3fc",
					"1f469-1f3ff-200d-1f91d-200d-1f469-1f3fd",
					"1f469-1f3ff-200d-1f91d-200d-1f469-1f3fe"
				],
				a: "1"
			},
			{
				n: [
					"man",
					"hand",
					"hold",
					"woman",
					"couple",
					"holding hands",
					"woman and man holding hands"
				],
				u: "1f46b",
				v: [
					"1f46b-1f3fb",
					"1f46b-1f3fc",
					"1f46b-1f3fd",
					"1f46b-1f3fe",
					"1f46b-1f3ff",
					"1f469-1f3fb-200d-1f91d-200d-1f468-1f3fc",
					"1f469-1f3fb-200d-1f91d-200d-1f468-1f3fd",
					"1f469-1f3fb-200d-1f91d-200d-1f468-1f3fe",
					"1f469-1f3fb-200d-1f91d-200d-1f468-1f3ff",
					"1f469-1f3fc-200d-1f91d-200d-1f468-1f3fb",
					"1f469-1f3fc-200d-1f91d-200d-1f468-1f3fd",
					"1f469-1f3fc-200d-1f91d-200d-1f468-1f3fe",
					"1f469-1f3fc-200d-1f91d-200d-1f468-1f3ff",
					"1f469-1f3fd-200d-1f91d-200d-1f468-1f3fb",
					"1f469-1f3fd-200d-1f91d-200d-1f468-1f3fc",
					"1f469-1f3fd-200d-1f91d-200d-1f468-1f3fe",
					"1f469-1f3fd-200d-1f91d-200d-1f468-1f3ff",
					"1f469-1f3fe-200d-1f91d-200d-1f468-1f3fb",
					"1f469-1f3fe-200d-1f91d-200d-1f468-1f3fc",
					"1f469-1f3fe-200d-1f91d-200d-1f468-1f3fd",
					"1f469-1f3fe-200d-1f91d-200d-1f468-1f3ff",
					"1f469-1f3ff-200d-1f91d-200d-1f468-1f3fb",
					"1f469-1f3ff-200d-1f91d-200d-1f468-1f3fc",
					"1f469-1f3ff-200d-1f91d-200d-1f468-1f3fd",
					"1f469-1f3ff-200d-1f91d-200d-1f468-1f3fe"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"men",
					"twins",
					"couple",
					"gemini",
					"zodiac",
					"holding hands",
					"men holding hands"
				],
				u: "1f46c",
				v: [
					"1f46c-1f3fb",
					"1f46c-1f3fc",
					"1f46c-1f3fd",
					"1f46c-1f3fe",
					"1f46c-1f3ff",
					"1f468-1f3fb-200d-1f91d-200d-1f468-1f3fc",
					"1f468-1f3fb-200d-1f91d-200d-1f468-1f3fd",
					"1f468-1f3fb-200d-1f91d-200d-1f468-1f3fe",
					"1f468-1f3fb-200d-1f91d-200d-1f468-1f3ff",
					"1f468-1f3fc-200d-1f91d-200d-1f468-1f3fb",
					"1f468-1f3fc-200d-1f91d-200d-1f468-1f3fd",
					"1f468-1f3fc-200d-1f91d-200d-1f468-1f3fe",
					"1f468-1f3fc-200d-1f91d-200d-1f468-1f3ff",
					"1f468-1f3fd-200d-1f91d-200d-1f468-1f3fb",
					"1f468-1f3fd-200d-1f91d-200d-1f468-1f3fc",
					"1f468-1f3fd-200d-1f91d-200d-1f468-1f3fe",
					"1f468-1f3fd-200d-1f91d-200d-1f468-1f3ff",
					"1f468-1f3fe-200d-1f91d-200d-1f468-1f3fb",
					"1f468-1f3fe-200d-1f91d-200d-1f468-1f3fc",
					"1f468-1f3fe-200d-1f91d-200d-1f468-1f3fd",
					"1f468-1f3fe-200d-1f91d-200d-1f468-1f3ff",
					"1f468-1f3ff-200d-1f91d-200d-1f468-1f3fb",
					"1f468-1f3ff-200d-1f91d-200d-1f468-1f3fc",
					"1f468-1f3ff-200d-1f91d-200d-1f468-1f3fd",
					"1f468-1f3ff-200d-1f91d-200d-1f468-1f3fe"
				],
				a: "1"
			},
			{
				n: ["kiss", "couple"],
				u: "1f48f",
				v: [
					"1f48f-1f3fb",
					"1f48f-1f3fc",
					"1f48f-1f3fd",
					"1f48f-1f3fe",
					"1f48f-1f3ff",
					"1f9d1-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3fc",
					"1f9d1-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3fd",
					"1f9d1-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3fe",
					"1f9d1-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3ff",
					"1f9d1-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3fb",
					"1f9d1-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3fd",
					"1f9d1-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3fe",
					"1f9d1-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3ff",
					"1f9d1-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3fb",
					"1f9d1-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3fc",
					"1f9d1-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3fe",
					"1f9d1-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3ff",
					"1f9d1-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3fb",
					"1f9d1-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3fc",
					"1f9d1-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3fd",
					"1f9d1-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3ff",
					"1f9d1-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3fb",
					"1f9d1-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3fc",
					"1f9d1-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3fd",
					"1f9d1-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f9d1-1f3fe"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"kiss",
					"woman",
					"couple",
					"kiss: woman, man"
				],
				u: "1f469-200d-2764-fe0f-200d-1f48b-200d-1f468",
				v: [
					"1f469-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fb",
					"1f469-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fc",
					"1f469-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fd",
					"1f469-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fe",
					"1f469-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3ff",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fb",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fc",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fd",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fe",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3ff",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fb",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fc",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fd",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fe",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3ff",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fb",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fc",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fd",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fe",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3ff",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fb",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fc",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fd",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fe",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3ff"
				],
				a: "2"
			},
			{
				n: [
					"man",
					"kiss",
					"couple",
					"kiss: man, man"
				],
				u: "1f468-200d-2764-fe0f-200d-1f48b-200d-1f468",
				v: [
					"1f468-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fb",
					"1f468-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fc",
					"1f468-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fd",
					"1f468-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fe",
					"1f468-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3ff",
					"1f468-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fb",
					"1f468-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fc",
					"1f468-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fd",
					"1f468-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fe",
					"1f468-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3ff",
					"1f468-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fb",
					"1f468-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fc",
					"1f468-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fd",
					"1f468-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fe",
					"1f468-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3ff",
					"1f468-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fb",
					"1f468-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fc",
					"1f468-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fd",
					"1f468-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fe",
					"1f468-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3ff",
					"1f468-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fb",
					"1f468-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fc",
					"1f468-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fd",
					"1f468-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3fe",
					"1f468-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f468-1f3ff"
				],
				a: "2"
			},
			{
				n: [
					"kiss",
					"woman",
					"couple",
					"kiss: woman, woman"
				],
				u: "1f469-200d-2764-fe0f-200d-1f48b-200d-1f469",
				v: [
					"1f469-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fb",
					"1f469-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fc",
					"1f469-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fd",
					"1f469-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fe",
					"1f469-1f3fb-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3ff",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fb",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fc",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fd",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fe",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3ff",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fb",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fc",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fd",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fe",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3ff",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fb",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fc",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fd",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fe",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3ff",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fb",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fc",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fd",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3fe",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f48b-200d-1f469-1f3ff"
				],
				a: "2"
			},
			{
				n: [
					"love",
					"couple",
					"couple with heart"
				],
				u: "1f491",
				v: [
					"1f491-1f3fb",
					"1f491-1f3fc",
					"1f491-1f3fd",
					"1f491-1f3fe",
					"1f491-1f3ff",
					"1f9d1-1f3fb-200d-2764-fe0f-200d-1f9d1-1f3fc",
					"1f9d1-1f3fb-200d-2764-fe0f-200d-1f9d1-1f3fd",
					"1f9d1-1f3fb-200d-2764-fe0f-200d-1f9d1-1f3fe",
					"1f9d1-1f3fb-200d-2764-fe0f-200d-1f9d1-1f3ff",
					"1f9d1-1f3fc-200d-2764-fe0f-200d-1f9d1-1f3fb",
					"1f9d1-1f3fc-200d-2764-fe0f-200d-1f9d1-1f3fd",
					"1f9d1-1f3fc-200d-2764-fe0f-200d-1f9d1-1f3fe",
					"1f9d1-1f3fc-200d-2764-fe0f-200d-1f9d1-1f3ff",
					"1f9d1-1f3fd-200d-2764-fe0f-200d-1f9d1-1f3fb",
					"1f9d1-1f3fd-200d-2764-fe0f-200d-1f9d1-1f3fc",
					"1f9d1-1f3fd-200d-2764-fe0f-200d-1f9d1-1f3fe",
					"1f9d1-1f3fd-200d-2764-fe0f-200d-1f9d1-1f3ff",
					"1f9d1-1f3fe-200d-2764-fe0f-200d-1f9d1-1f3fb",
					"1f9d1-1f3fe-200d-2764-fe0f-200d-1f9d1-1f3fc",
					"1f9d1-1f3fe-200d-2764-fe0f-200d-1f9d1-1f3fd",
					"1f9d1-1f3fe-200d-2764-fe0f-200d-1f9d1-1f3ff",
					"1f9d1-1f3ff-200d-2764-fe0f-200d-1f9d1-1f3fb",
					"1f9d1-1f3ff-200d-2764-fe0f-200d-1f9d1-1f3fc",
					"1f9d1-1f3ff-200d-2764-fe0f-200d-1f9d1-1f3fd",
					"1f9d1-1f3ff-200d-2764-fe0f-200d-1f9d1-1f3fe"
				],
				a: "0.6"
			},
			{
				n: [
					"man",
					"love",
					"woman",
					"couple",
					"couple with heart",
					"couple with heart: woman, man"
				],
				u: "1f469-200d-2764-fe0f-200d-1f468",
				v: [
					"1f469-1f3fb-200d-2764-fe0f-200d-1f468-1f3fb",
					"1f469-1f3fb-200d-2764-fe0f-200d-1f468-1f3fc",
					"1f469-1f3fb-200d-2764-fe0f-200d-1f468-1f3fd",
					"1f469-1f3fb-200d-2764-fe0f-200d-1f468-1f3fe",
					"1f469-1f3fb-200d-2764-fe0f-200d-1f468-1f3ff",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f468-1f3fb",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f468-1f3fc",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f468-1f3fd",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f468-1f3fe",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f468-1f3ff",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f468-1f3fb",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f468-1f3fc",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f468-1f3fd",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f468-1f3fe",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f468-1f3ff",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f468-1f3fb",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f468-1f3fc",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f468-1f3fd",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f468-1f3fe",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f468-1f3ff",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f468-1f3fb",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f468-1f3fc",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f468-1f3fd",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f468-1f3fe",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f468-1f3ff"
				],
				a: "2"
			},
			{
				n: [
					"man",
					"love",
					"couple",
					"couple with heart",
					"couple with heart: man, man"
				],
				u: "1f468-200d-2764-fe0f-200d-1f468",
				v: [
					"1f468-1f3fb-200d-2764-fe0f-200d-1f468-1f3fb",
					"1f468-1f3fb-200d-2764-fe0f-200d-1f468-1f3fc",
					"1f468-1f3fb-200d-2764-fe0f-200d-1f468-1f3fd",
					"1f468-1f3fb-200d-2764-fe0f-200d-1f468-1f3fe",
					"1f468-1f3fb-200d-2764-fe0f-200d-1f468-1f3ff",
					"1f468-1f3fc-200d-2764-fe0f-200d-1f468-1f3fb",
					"1f468-1f3fc-200d-2764-fe0f-200d-1f468-1f3fc",
					"1f468-1f3fc-200d-2764-fe0f-200d-1f468-1f3fd",
					"1f468-1f3fc-200d-2764-fe0f-200d-1f468-1f3fe",
					"1f468-1f3fc-200d-2764-fe0f-200d-1f468-1f3ff",
					"1f468-1f3fd-200d-2764-fe0f-200d-1f468-1f3fb",
					"1f468-1f3fd-200d-2764-fe0f-200d-1f468-1f3fc",
					"1f468-1f3fd-200d-2764-fe0f-200d-1f468-1f3fd",
					"1f468-1f3fd-200d-2764-fe0f-200d-1f468-1f3fe",
					"1f468-1f3fd-200d-2764-fe0f-200d-1f468-1f3ff",
					"1f468-1f3fe-200d-2764-fe0f-200d-1f468-1f3fb",
					"1f468-1f3fe-200d-2764-fe0f-200d-1f468-1f3fc",
					"1f468-1f3fe-200d-2764-fe0f-200d-1f468-1f3fd",
					"1f468-1f3fe-200d-2764-fe0f-200d-1f468-1f3fe",
					"1f468-1f3fe-200d-2764-fe0f-200d-1f468-1f3ff",
					"1f468-1f3ff-200d-2764-fe0f-200d-1f468-1f3fb",
					"1f468-1f3ff-200d-2764-fe0f-200d-1f468-1f3fc",
					"1f468-1f3ff-200d-2764-fe0f-200d-1f468-1f3fd",
					"1f468-1f3ff-200d-2764-fe0f-200d-1f468-1f3fe",
					"1f468-1f3ff-200d-2764-fe0f-200d-1f468-1f3ff"
				],
				a: "2"
			},
			{
				n: [
					"love",
					"woman",
					"couple",
					"couple with heart",
					"couple with heart: woman, woman"
				],
				u: "1f469-200d-2764-fe0f-200d-1f469",
				v: [
					"1f469-1f3fb-200d-2764-fe0f-200d-1f469-1f3fb",
					"1f469-1f3fb-200d-2764-fe0f-200d-1f469-1f3fc",
					"1f469-1f3fb-200d-2764-fe0f-200d-1f469-1f3fd",
					"1f469-1f3fb-200d-2764-fe0f-200d-1f469-1f3fe",
					"1f469-1f3fb-200d-2764-fe0f-200d-1f469-1f3ff",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f469-1f3fb",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f469-1f3fc",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f469-1f3fd",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f469-1f3fe",
					"1f469-1f3fc-200d-2764-fe0f-200d-1f469-1f3ff",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f469-1f3fb",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f469-1f3fc",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f469-1f3fd",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f469-1f3fe",
					"1f469-1f3fd-200d-2764-fe0f-200d-1f469-1f3ff",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f469-1f3fb",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f469-1f3fc",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f469-1f3fd",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f469-1f3fe",
					"1f469-1f3fe-200d-2764-fe0f-200d-1f469-1f3ff",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f469-1f3fb",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f469-1f3fc",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f469-1f3fd",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f469-1f3fe",
					"1f469-1f3ff-200d-2764-fe0f-200d-1f469-1f3ff"
				],
				a: "2"
			},
			{
				n: [
					"boy",
					"man",
					"woman",
					"family",
					"family: man, woman, boy"
				],
				u: "1f468-200d-1f469-200d-1f466",
				a: "2"
			},
			{
				n: [
					"man",
					"girl",
					"woman",
					"family",
					"family: man, woman, girl"
				],
				u: "1f468-200d-1f469-200d-1f467",
				a: "2"
			},
			{
				n: [
					"boy",
					"man",
					"girl",
					"woman",
					"family",
					"family: man, woman, girl, boy"
				],
				u: "1f468-200d-1f469-200d-1f467-200d-1f466",
				a: "2"
			},
			{
				n: [
					"boy",
					"man",
					"woman",
					"family",
					"family: man, woman, boy, boy"
				],
				u: "1f468-200d-1f469-200d-1f466-200d-1f466",
				a: "2"
			},
			{
				n: [
					"man",
					"girl",
					"woman",
					"family",
					"family: man, woman, girl, girl"
				],
				u: "1f468-200d-1f469-200d-1f467-200d-1f467",
				a: "2"
			},
			{
				n: [
					"boy",
					"man",
					"family",
					"family: man, man, boy"
				],
				u: "1f468-200d-1f468-200d-1f466",
				a: "2"
			},
			{
				n: [
					"man",
					"girl",
					"family",
					"family: man, man, girl"
				],
				u: "1f468-200d-1f468-200d-1f467",
				a: "2"
			},
			{
				n: [
					"boy",
					"man",
					"girl",
					"family",
					"family: man, man, girl, boy"
				],
				u: "1f468-200d-1f468-200d-1f467-200d-1f466",
				a: "2"
			},
			{
				n: [
					"boy",
					"man",
					"family",
					"family: man, man, boy, boy"
				],
				u: "1f468-200d-1f468-200d-1f466-200d-1f466",
				a: "2"
			},
			{
				n: [
					"man",
					"girl",
					"family",
					"family: man, man, girl, girl"
				],
				u: "1f468-200d-1f468-200d-1f467-200d-1f467",
				a: "2"
			},
			{
				n: [
					"boy",
					"woman",
					"family",
					"family: woman, woman, boy"
				],
				u: "1f469-200d-1f469-200d-1f466",
				a: "2"
			},
			{
				n: [
					"girl",
					"woman",
					"family",
					"family: woman, woman, girl"
				],
				u: "1f469-200d-1f469-200d-1f467",
				a: "2"
			},
			{
				n: [
					"boy",
					"girl",
					"woman",
					"family",
					"family: woman, woman, girl, boy"
				],
				u: "1f469-200d-1f469-200d-1f467-200d-1f466",
				a: "2"
			},
			{
				n: [
					"boy",
					"woman",
					"family",
					"family: woman, woman, boy, boy"
				],
				u: "1f469-200d-1f469-200d-1f466-200d-1f466",
				a: "2"
			},
			{
				n: [
					"girl",
					"woman",
					"family",
					"family: woman, woman, girl, girl"
				],
				u: "1f469-200d-1f469-200d-1f467-200d-1f467",
				a: "2"
			},
			{
				n: [
					"boy",
					"man",
					"family",
					"family: man, boy"
				],
				u: "1f468-200d-1f466",
				a: "4"
			},
			{
				n: [
					"boy",
					"man",
					"family",
					"family: man, boy, boy"
				],
				u: "1f468-200d-1f466-200d-1f466",
				a: "4"
			},
			{
				n: [
					"man",
					"girl",
					"family",
					"family: man, girl"
				],
				u: "1f468-200d-1f467",
				a: "4"
			},
			{
				n: [
					"boy",
					"man",
					"girl",
					"family",
					"family: man, girl, boy"
				],
				u: "1f468-200d-1f467-200d-1f466",
				a: "4"
			},
			{
				n: [
					"man",
					"girl",
					"family",
					"family: man, girl, girl"
				],
				u: "1f468-200d-1f467-200d-1f467",
				a: "4"
			},
			{
				n: [
					"boy",
					"woman",
					"family",
					"family: woman, boy"
				],
				u: "1f469-200d-1f466",
				a: "4"
			},
			{
				n: [
					"boy",
					"woman",
					"family",
					"family: woman, boy, boy"
				],
				u: "1f469-200d-1f466-200d-1f466",
				a: "4"
			},
			{
				n: [
					"girl",
					"woman",
					"family",
					"family: woman, girl"
				],
				u: "1f469-200d-1f467",
				a: "4"
			},
			{
				n: [
					"boy",
					"girl",
					"woman",
					"family",
					"family: woman, girl, boy"
				],
				u: "1f469-200d-1f467-200d-1f466",
				a: "4"
			},
			{
				n: [
					"girl",
					"woman",
					"family",
					"family: woman, girl, girl"
				],
				u: "1f469-200d-1f467-200d-1f467",
				a: "4"
			},
			{
				n: [
					"face",
					"head",
					"speak",
					"speaking",
					"silhouette",
					"speaking head"
				],
				u: "1f5e3-fe0f",
				a: "0.7"
			},
			{
				n: [
					"bust",
					"silhouette",
					"bust in silhouette"
				],
				u: "1f464",
				a: "0.6"
			},
			{
				n: [
					"bust",
					"silhouette",
					"busts in silhouette"
				],
				u: "1f465",
				a: "1"
			},
			{
				n: [
					"hug",
					"hello",
					"thanks",
					"goodbye",
					"people hugging"
				],
				u: "1fac2",
				a: "13"
			},
			{
				n: ["family"],
				u: "1f46a",
				a: "0.6"
			},
			{
				n: ["family: adult, adult, child"],
				u: "1f9d1-200d-1f9d1-200d-1f9d2",
				a: "15.1"
			},
			{
				n: ["family: adult, adult, child, child"],
				u: "1f9d1-200d-1f9d1-200d-1f9d2-200d-1f9d2",
				a: "15.1"
			},
			{
				n: ["family: adult, child"],
				u: "1f9d1-200d-1f9d2",
				a: "15.1"
			},
			{
				n: ["family: adult, child, child"],
				u: "1f9d1-200d-1f9d2-200d-1f9d2",
				a: "15.1"
			},
			{
				n: [
					"print",
					"clothing",
					"footprint",
					"footprints"
				],
				u: "1f463",
				a: "0.6"
			}
		],
		animals_nature: [
			{
				n: [
					"face",
					"monkey",
					"monkey face"
				],
				u: "1f435",
				a: "0.6"
			},
			{
				n: ["monkey"],
				u: "1f412",
				a: "0.6"
			},
			{
				n: ["gorilla"],
				u: "1f98d",
				a: "3"
			},
			{
				n: ["ape", "orangutan"],
				u: "1f9a7",
				a: "12"
			},
			{
				n: [
					"dog",
					"pet",
					"face",
					"dog face"
				],
				u: "1f436",
				a: "0.6"
			},
			{
				n: ["dog", "pet"],
				u: "1f415",
				a: "0.7"
			},
			{
				n: [
					"blind",
					"guide",
					"guide dog",
					"accessibility"
				],
				u: "1f9ae",
				a: "12"
			},
			{
				n: [
					"dog",
					"service",
					"assistance",
					"service dog",
					"accessibility"
				],
				u: "1f415-200d-1f9ba",
				a: "12"
			},
			{
				n: ["dog", "poodle"],
				u: "1f429",
				a: "0.6"
			},
			{
				n: ["wolf", "face"],
				u: "1f43a",
				a: "0.6"
			},
			{
				n: ["fox", "face"],
				u: "1f98a",
				a: "3"
			},
			{
				n: [
					"sly",
					"raccoon",
					"curious"
				],
				u: "1f99d",
				a: "11"
			},
			{
				n: [
					"cat",
					"pet",
					"face",
					"cat face"
				],
				u: "1f431",
				a: "0.6"
			},
			{
				n: ["cat", "pet"],
				u: "1f408",
				a: "0.7"
			},
			{
				n: [
					"cat",
					"black",
					"unlucky",
					"black cat"
				],
				u: "1f408-200d-2b1b",
				a: "13"
			},
			{
				n: [
					"leo",
					"lion",
					"face",
					"zodiac"
				],
				u: "1f981",
				a: "1"
			},
			{
				n: [
					"face",
					"tiger",
					"tiger face"
				],
				u: "1f42f",
				a: "0.6"
			},
			{
				n: ["tiger"],
				u: "1f405",
				a: "1"
			},
			{
				n: ["leopard"],
				u: "1f406",
				a: "1"
			},
			{
				n: [
					"face",
					"horse",
					"horse face"
				],
				u: "1f434",
				a: "0.6"
			},
			{
				n: [
					"elk",
					"moose",
					"animal",
					"mammal",
					"antlers"
				],
				u: "1face",
				a: "15"
			},
			{
				n: [
					"ass",
					"mule",
					"burro",
					"donkey",
					"animal",
					"mammal",
					"stubborn"
				],
				u: "1facf",
				a: "15"
			},
			{
				n: [
					"horse",
					"racing",
					"racehorse",
					"equestrian"
				],
				u: "1f40e",
				a: "0.6"
			},
			{
				n: ["face", "unicorn"],
				u: "1f984",
				a: "1"
			},
			{
				n: ["zebra", "stripe"],
				u: "1f993",
				a: "5"
			},
			{
				n: ["deer"],
				u: "1f98c",
				a: "3"
			},
			{
				n: [
					"herd",
					"bison",
					"wisent",
					"buffalo"
				],
				u: "1f9ac",
				a: "13"
			},
			{
				n: [
					"cow",
					"face",
					"cow face"
				],
				u: "1f42e",
				a: "0.6"
			},
			{
				n: [
					"ox",
					"bull",
					"taurus",
					"zodiac"
				],
				u: "1f402",
				a: "1"
			},
			{
				n: [
					"water",
					"buffalo",
					"water buffalo"
				],
				u: "1f403",
				a: "1"
			},
			{
				n: ["cow"],
				u: "1f404",
				a: "1"
			},
			{
				n: [
					"pig",
					"face",
					"pig face"
				],
				u: "1f437",
				a: "0.6"
			},
			{
				n: ["pig", "sow"],
				u: "1f416",
				a: "1"
			},
			{
				n: ["pig", "boar"],
				u: "1f417",
				a: "0.6"
			},
			{
				n: [
					"pig",
					"face",
					"nose",
					"pig nose"
				],
				u: "1f43d",
				a: "0.6"
			},
			{
				n: [
					"ram",
					"male",
					"aries",
					"sheep",
					"zodiac"
				],
				u: "1f40f",
				a: "1"
			},
			{
				n: [
					"ewe",
					"sheep",
					"female"
				],
				u: "1f411",
				a: "0.6"
			},
			{
				n: [
					"goat",
					"zodiac",
					"capricorn"
				],
				u: "1f410",
				a: "1"
			},
			{
				n: [
					"hump",
					"camel",
					"dromedary"
				],
				u: "1f42a",
				a: "1"
			},
			{
				n: [
					"hump",
					"camel",
					"bactrian",
					"two hump camel"
				],
				u: "1f42b",
				a: "0.6"
			},
			{
				n: [
					"wool",
					"llama",
					"alpaca",
					"vicuña",
					"guanaco"
				],
				u: "1f999",
				a: "11"
			},
			{
				n: ["spots", "giraffe"],
				u: "1f992",
				a: "5"
			},
			{
				n: ["elephant"],
				u: "1f418",
				a: "0.6"
			},
			{
				n: [
					"tusk",
					"large",
					"woolly",
					"mammoth",
					"extinction"
				],
				u: "1f9a3",
				a: "13"
			},
			{
				n: ["rhinoceros"],
				u: "1f98f",
				a: "3"
			},
			{
				n: ["hippo", "hippopotamus"],
				u: "1f99b",
				a: "11"
			},
			{
				n: [
					"face",
					"mouse",
					"mouse face"
				],
				u: "1f42d",
				a: "0.6"
			},
			{
				n: ["mouse"],
				u: "1f401",
				a: "1"
			},
			{
				n: ["rat"],
				u: "1f400",
				a: "1"
			},
			{
				n: [
					"pet",
					"face",
					"hamster"
				],
				u: "1f439",
				a: "0.6"
			},
			{
				n: [
					"pet",
					"face",
					"bunny",
					"rabbit",
					"rabbit face"
				],
				u: "1f430",
				a: "0.6"
			},
			{
				n: [
					"pet",
					"bunny",
					"rabbit"
				],
				u: "1f407",
				a: "1"
			},
			{
				n: ["chipmunk", "squirrel"],
				u: "1f43f-fe0f",
				a: "0.7"
			},
			{
				n: ["dam", "beaver"],
				u: "1f9ab",
				a: "13"
			},
			{
				n: ["spiny", "hedgehog"],
				u: "1f994",
				a: "5"
			},
			{
				n: ["bat", "vampire"],
				u: "1f987",
				a: "3"
			},
			{
				n: ["bear", "face"],
				u: "1f43b",
				a: "0.6"
			},
			{
				n: [
					"bear",
					"white",
					"arctic",
					"polar bear"
				],
				u: "1f43b-200d-2744-fe0f",
				a: "13"
			},
			{
				n: [
					"face",
					"koala",
					"marsupial"
				],
				u: "1f428",
				a: "0.6"
			},
			{
				n: ["face", "panda"],
				u: "1f43c",
				a: "0.6"
			},
			{
				n: [
					"lazy",
					"slow",
					"sloth"
				],
				u: "1f9a5",
				a: "12"
			},
			{
				n: [
					"otter",
					"fishing",
					"playful"
				],
				u: "1f9a6",
				a: "12"
			},
			{
				n: ["skunk", "stink"],
				u: "1f9a8",
				a: "12"
			},
			{
				n: [
					"joey",
					"jump",
					"kangaroo",
					"marsupial"
				],
				u: "1f998",
				a: "11"
			},
			{
				n: [
					"badger",
					"pester",
					"honey badger"
				],
				u: "1f9a1",
				a: "11"
			},
			{
				n: [
					"paw",
					"feet",
					"print",
					"paw prints"
				],
				u: "1f43e",
				a: "0.6"
			},
			{
				n: ["bird", "turkey"],
				u: "1f983",
				a: "1"
			},
			{
				n: ["bird", "chicken"],
				u: "1f414",
				a: "0.6"
			},
			{
				n: ["bird", "rooster"],
				u: "1f413",
				a: "1"
			},
			{
				n: [
					"baby",
					"bird",
					"chick",
					"hatching",
					"hatching chick"
				],
				u: "1f423",
				a: "0.6"
			},
			{
				n: [
					"baby",
					"bird",
					"chick",
					"baby chick"
				],
				u: "1f424",
				a: "0.6"
			},
			{
				n: [
					"baby",
					"bird",
					"chick",
					"front facing baby chick"
				],
				u: "1f425",
				a: "0.6"
			},
			{
				n: ["bird"],
				u: "1f426",
				a: "0.6"
			},
			{
				n: ["bird", "penguin"],
				u: "1f427",
				a: "0.6"
			},
			{
				n: [
					"fly",
					"dove",
					"bird",
					"peace"
				],
				u: "1f54a-fe0f",
				a: "0.7"
			},
			{
				n: ["bird", "eagle"],
				u: "1f985",
				a: "3"
			},
			{
				n: ["duck", "bird"],
				u: "1f986",
				a: "3"
			},
			{
				n: [
					"swan",
					"bird",
					"cygnet",
					"ugly duckling"
				],
				u: "1f9a2",
				a: "11"
			},
			{
				n: [
					"owl",
					"bird",
					"wise"
				],
				u: "1f989",
				a: "3"
			},
			{
				n: [
					"dodo",
					"large",
					"mauritius",
					"extinction"
				],
				u: "1f9a4",
				a: "13"
			},
			{
				n: [
					"bird",
					"light",
					"flight",
					"feather",
					"plumage"
				],
				u: "1fab6",
				a: "13"
			},
			{
				n: [
					"flamingo",
					"tropical",
					"flamboyant"
				],
				u: "1f9a9",
				a: "12"
			},
			{
				n: [
					"bird",
					"proud",
					"peahen",
					"peacock",
					"ostentatious"
				],
				u: "1f99a",
				a: "11"
			},
			{
				n: [
					"bird",
					"talk",
					"parrot",
					"pirate"
				],
				u: "1f99c",
				a: "11"
			},
			{
				n: [
					"wing",
					"bird",
					"flying",
					"angelic",
					"aviation",
					"mythology"
				],
				u: "1fabd",
				a: "15"
			},
			{
				n: [
					"bird",
					"crow",
					"rook",
					"black",
					"raven",
					"black bird"
				],
				u: "1f426-200d-2b1b",
				a: "15"
			},
			{
				n: [
					"bird",
					"fowl",
					"honk",
					"goose",
					"silly"
				],
				u: "1fabf",
				a: "15"
			},
			{
				n: [
					"phoenix",
					"fantasy",
					"rebirth",
					"firebird",
					"reincarnation"
				],
				u: "1f426-200d-1f525",
				a: "15.1"
			},
			{
				n: ["frog", "face"],
				u: "1f438",
				a: "0.6"
			},
			{
				n: ["crocodile"],
				u: "1f40a",
				a: "1"
			},
			{
				n: [
					"turtle",
					"terrapin",
					"tortoise"
				],
				u: "1f422",
				a: "0.6"
			},
			{
				n: ["lizard", "reptile"],
				u: "1f98e",
				a: "3"
			},
			{
				n: [
					"snake",
					"bearer",
					"zodiac",
					"serpent",
					"ophiuchus"
				],
				u: "1f40d",
				a: "0.6"
			},
			{
				n: [
					"face",
					"dragon",
					"fairy tale",
					"dragon face"
				],
				u: "1f432",
				a: "0.6"
			},
			{
				n: ["dragon", "fairy tale"],
				u: "1f409",
				a: "1"
			},
			{
				n: [
					"sauropod",
					"diplodocus",
					"brontosaurus",
					"brachiosaurus"
				],
				u: "1f995",
				a: "5"
			},
			{
				n: [
					"T Rex",
					"t rex",
					"tyrannosaurus rex"
				],
				u: "1f996",
				a: "5"
			},
			{
				n: [
					"face",
					"whale",
					"spouting",
					"spouting whale"
				],
				u: "1f433",
				a: "0.6"
			},
			{
				n: ["whale"],
				u: "1f40b",
				a: "1"
			},
			{
				n: ["dolphin", "flipper"],
				u: "1f42c",
				a: "0.6"
			},
			{
				n: ["seal", "sea lion"],
				u: "1f9ad",
				a: "13"
			},
			{
				n: [
					"fish",
					"pisces",
					"zodiac"
				],
				u: "1f41f",
				a: "0.6"
			},
			{
				n: [
					"fish",
					"tropical",
					"tropical fish"
				],
				u: "1f420",
				a: "0.6"
			},
			{
				n: ["fish", "blowfish"],
				u: "1f421",
				a: "0.6"
			},
			{
				n: ["fish", "shark"],
				u: "1f988",
				a: "3"
			},
			{
				n: ["octopus"],
				u: "1f419",
				a: "0.6"
			},
			{
				n: [
					"shell",
					"spiral",
					"spiral shell"
				],
				u: "1f41a",
				a: "0.6"
			},
			{
				n: [
					"reef",
					"coral",
					"ocean"
				],
				u: "1fab8",
				a: "14"
			},
			{
				n: [
					"burn",
					"ouch",
					"jelly",
					"marine",
					"stinger",
					"jellyfish",
					"invertebrate"
				],
				u: "1fabc",
				a: "15"
			},
			{
				n: ["snail"],
				u: "1f40c",
				a: "0.6"
			},
			{
				n: [
					"insect",
					"pretty",
					"butterfly"
				],
				u: "1f98b",
				a: "3"
			},
			{
				n: ["bug", "insect"],
				u: "1f41b",
				a: "0.6"
			},
			{
				n: ["ant", "insect"],
				u: "1f41c",
				a: "0.6"
			},
			{
				n: [
					"bee",
					"insect",
					"honeybee"
				],
				u: "1f41d",
				a: "0.6"
			},
			{
				n: [
					"bug",
					"beetle",
					"insect"
				],
				u: "1fab2",
				a: "13"
			},
			{
				n: [
					"beetle",
					"insect",
					"ladybug",
					"ladybird",
					"lady beetle"
				],
				u: "1f41e",
				a: "0.6"
			},
			{
				n: ["cricket", "grasshopper"],
				u: "1f997",
				a: "5"
			},
			{
				n: [
					"pest",
					"roach",
					"insect",
					"cockroach"
				],
				u: "1fab3",
				a: "13"
			},
			{
				n: ["spider", "insect"],
				u: "1f577-fe0f",
				a: "0.7"
			},
			{
				n: [
					"web",
					"spider",
					"spider web"
				],
				u: "1f578-fe0f",
				a: "0.7"
			},
			{
				n: [
					"zodiac",
					"scorpio",
					"scorpion"
				],
				u: "1f982",
				a: "1"
			},
			{
				n: [
					"pest",
					"fever",
					"virus",
					"disease",
					"malaria",
					"mosquito"
				],
				u: "1f99f",
				a: "11"
			},
			{
				n: [
					"fly",
					"pest",
					"maggot",
					"disease",
					"rotting"
				],
				u: "1fab0",
				a: "13"
			},
			{
				n: [
					"worm",
					"annelid",
					"parasite",
					"earthworm"
				],
				u: "1fab1",
				a: "13"
			},
			{
				n: [
					"virus",
					"amoeba",
					"microbe",
					"bacteria"
				],
				u: "1f9a0",
				a: "11"
			},
			{
				n: ["flower", "bouquet"],
				u: "1f490",
				a: "0.6"
			},
			{
				n: [
					"cherry",
					"flower",
					"blossom",
					"cherry blossom"
				],
				u: "1f338",
				a: "0.6"
			},
			{
				n: ["flower", "white flower"],
				u: "1f4ae",
				a: "0.6"
			},
			{
				n: [
					"lotus",
					"flower",
					"purity",
					"buddhism",
					"hinduism"
				],
				u: "1fab7",
				a: "14"
			},
			{
				n: ["plant", "rosette"],
				u: "1f3f5-fe0f",
				a: "0.7"
			},
			{
				n: ["rose", "flower"],
				u: "1f339",
				a: "0.6"
			},
			{
				n: [
					"flower",
					"wilted",
					"wilted flower"
				],
				u: "1f940",
				a: "3"
			},
			{
				n: ["flower", "hibiscus"],
				u: "1f33a",
				a: "0.6"
			},
			{
				n: [
					"sun",
					"flower",
					"sunflower"
				],
				u: "1f33b",
				a: "0.6"
			},
			{
				n: ["flower", "blossom"],
				u: "1f33c",
				a: "0.6"
			},
			{
				n: ["tulip", "flower"],
				u: "1f337",
				a: "0.6"
			},
			{
				n: [
					"flower",
					"lupine",
					"hyacinth",
					"lavender",
					"bluebonnet",
					"snapdragon"
				],
				u: "1fabb",
				a: "15"
			},
			{
				n: ["young", "seedling"],
				u: "1f331",
				a: "0.6"
			},
			{
				n: [
					"grow",
					"house",
					"plant",
					"boring",
					"useless",
					"nurturing",
					"potted plant"
				],
				u: "1fab4",
				a: "13"
			},
			{
				n: ["tree", "evergreen tree"],
				u: "1f332",
				a: "1"
			},
			{
				n: [
					"tree",
					"shedding",
					"deciduous",
					"deciduous tree"
				],
				u: "1f333",
				a: "1"
			},
			{
				n: [
					"palm",
					"tree",
					"palm tree"
				],
				u: "1f334",
				a: "0.6"
			},
			{
				n: ["plant", "cactus"],
				u: "1f335",
				a: "0.6"
			},
			{
				n: [
					"ear",
					"rice",
					"grain",
					"sheaf of rice"
				],
				u: "1f33e",
				a: "0.6"
			},
			{
				n: ["herb", "leaf"],
				u: "1f33f",
				a: "0.6"
			},
			{
				n: ["plant", "shamrock"],
				u: "2618-fe0f",
				a: "1"
			},
			{
				n: [
					"4",
					"four",
					"leaf",
					"clover",
					"four leaf clover"
				],
				u: "1f340",
				a: "0.6"
			},
			{
				n: [
					"leaf",
					"maple",
					"falling",
					"maple leaf"
				],
				u: "1f341",
				a: "0.6"
			},
			{
				n: [
					"leaf",
					"falling",
					"fallen leaf"
				],
				u: "1f342",
				a: "0.6"
			},
			{
				n: [
					"blow",
					"leaf",
					"wind",
					"flutter",
					"leaf fluttering in wind"
				],
				u: "1f343",
				a: "0.6"
			},
			{
				n: ["nesting", "empty nest"],
				u: "1fab9",
				a: "14"
			},
			{
				n: ["nesting", "nest with eggs"],
				u: "1faba",
				a: "14"
			},
			{
				n: ["mushroom", "toadstool"],
				u: "1f344",
				a: "0.6"
			}
		],
		food_drink: [
			{
				n: [
					"fruit",
					"grape",
					"grapes"
				],
				u: "1f347",
				a: "0.6"
			},
			{
				n: ["melon", "fruit"],
				u: "1f348",
				a: "0.6"
			},
			{
				n: ["fruit", "watermelon"],
				u: "1f349",
				a: "0.6"
			},
			{
				n: [
					"fruit",
					"orange",
					"tangerine"
				],
				u: "1f34a",
				a: "0.6"
			},
			{
				n: [
					"lemon",
					"fruit",
					"citrus"
				],
				u: "1f34b",
				a: "1"
			},
			{
				n: [
					"lime",
					"fruit",
					"citrus",
					"tropical"
				],
				u: "1f34b-200d-1f7e9",
				a: "15.1"
			},
			{
				n: ["fruit", "banana"],
				u: "1f34c",
				a: "0.6"
			},
			{
				n: ["fruit", "pineapple"],
				u: "1f34d",
				a: "0.6"
			},
			{
				n: [
					"mango",
					"fruit",
					"tropical"
				],
				u: "1f96d",
				a: "11"
			},
			{
				n: [
					"red",
					"apple",
					"fruit",
					"red apple"
				],
				u: "1f34e",
				a: "0.6"
			},
			{
				n: [
					"apple",
					"fruit",
					"green",
					"green apple"
				],
				u: "1f34f",
				a: "0.6"
			},
			{
				n: ["pear", "fruit"],
				u: "1f350",
				a: "1"
			},
			{
				n: ["peach", "fruit"],
				u: "1f351",
				a: "0.6"
			},
			{
				n: [
					"red",
					"fruit",
					"cherry",
					"berries",
					"cherries"
				],
				u: "1f352",
				a: "0.6"
			},
			{
				n: [
					"berry",
					"fruit",
					"strawberry"
				],
				u: "1f353",
				a: "0.6"
			},
			{
				n: [
					"blue",
					"berry",
					"bilberry",
					"blueberry",
					"blueberries"
				],
				u: "1fad0",
				a: "13"
			},
			{
				n: [
					"food",
					"kiwi",
					"fruit",
					"kiwi fruit"
				],
				u: "1f95d",
				a: "3"
			},
			{
				n: [
					"fruit",
					"tomato",
					"vegetable"
				],
				u: "1f345",
				a: "0.6"
			},
			{
				n: ["food", "olive"],
				u: "1fad2",
				a: "13"
			},
			{
				n: [
					"palm",
					"coconut",
					"piña colada"
				],
				u: "1f965",
				a: "5"
			},
			{
				n: [
					"food",
					"fruit",
					"avocado"
				],
				u: "1f951",
				a: "3"
			},
			{
				n: [
					"eggplant",
					"aubergine",
					"vegetable"
				],
				u: "1f346",
				a: "0.6"
			},
			{
				n: [
					"food",
					"potato",
					"vegetable"
				],
				u: "1f954",
				a: "3"
			},
			{
				n: [
					"food",
					"carrot",
					"vegetable"
				],
				u: "1f955",
				a: "3"
			},
			{
				n: [
					"ear",
					"corn",
					"maze",
					"maize",
					"ear of corn"
				],
				u: "1f33d",
				a: "0.6"
			},
			{
				n: [
					"hot",
					"pepper",
					"hot pepper"
				],
				u: "1f336-fe0f",
				a: "0.7"
			},
			{
				n: [
					"pepper",
					"capsicum",
					"vegetable",
					"bell pepper"
				],
				u: "1fad1",
				a: "13"
			},
			{
				n: [
					"food",
					"pickle",
					"cucumber",
					"vegetable"
				],
				u: "1f952",
				a: "3"
			},
			{
				n: [
					"kale",
					"cabbage",
					"lettuce",
					"bok choy",
					"leafy green"
				],
				u: "1f96c",
				a: "11"
			},
			{
				n: ["broccoli", "wild cabbage"],
				u: "1f966",
				a: "5"
			},
			{
				n: ["garlic", "flavoring"],
				u: "1f9c4",
				a: "12"
			},
			{
				n: ["onion", "flavoring"],
				u: "1f9c5",
				a: "12"
			},
			{
				n: [
					"nut",
					"food",
					"peanut",
					"peanuts",
					"vegetable"
				],
				u: "1f95c",
				a: "3"
			},
			{
				n: [
					"food",
					"beans",
					"kidney",
					"legume"
				],
				u: "1fad8",
				a: "14"
			},
			{
				n: ["plant", "chestnut"],
				u: "1f330",
				a: "0.6"
			},
			{
				n: [
					"beer",
					"root",
					"spice",
					"ginger root"
				],
				u: "1fada",
				a: "15"
			},
			{
				n: [
					"pea",
					"pod",
					"beans",
					"legume",
					"pea pod",
					"edamame",
					"vegetable"
				],
				u: "1fadb",
				a: "15"
			},
			{
				n: [
					"food",
					"fungus",
					"nature",
					"vegetable",
					"brown mushroom"
				],
				u: "1f344-200d-1f7eb",
				a: "15.1"
			},
			{
				n: ["loaf", "bread"],
				u: "1f35e",
				a: "0.6"
			},
			{
				n: [
					"food",
					"roll",
					"bread",
					"french",
					"croissant",
					"breakfast"
				],
				u: "1f950",
				a: "3"
			},
			{
				n: [
					"food",
					"bread",
					"french",
					"baguette",
					"baguette bread"
				],
				u: "1f956",
				a: "3"
			},
			{
				n: [
					"naan",
					"pita",
					"arepa",
					"lavash",
					"flatbread"
				],
				u: "1fad3",
				a: "13"
			},
			{
				n: ["pretzel", "twisted"],
				u: "1f968",
				a: "5"
			},
			{
				n: [
					"bagel",
					"bakery",
					"schmear",
					"breakfast"
				],
				u: "1f96f",
				a: "11"
			},
			{
				n: [
					"food",
					"crêpe",
					"hotcake",
					"pancake",
					"pancakes",
					"breakfast"
				],
				u: "1f95e",
				a: "3"
			},
			{
				n: [
					"iron",
					"waffle",
					"breakfast",
					"indecisive"
				],
				u: "1f9c7",
				a: "12"
			},
			{
				n: ["cheese", "cheese wedge"],
				u: "1f9c0",
				a: "1"
			},
			{
				n: [
					"bone",
					"meat",
					"meat on bone"
				],
				u: "1f356",
				a: "0.6"
			},
			{
				n: [
					"leg",
					"bone",
					"chicken",
					"poultry",
					"drumstick",
					"poultry leg"
				],
				u: "1f357",
				a: "0.6"
			},
			{
				n: [
					"chop",
					"steak",
					"lambchop",
					"porkchop",
					"cut of meat"
				],
				u: "1f969",
				a: "5"
			},
			{
				n: [
					"food",
					"meat",
					"bacon",
					"breakfast"
				],
				u: "1f953",
				a: "3"
			},
			{
				n: ["burger", "hamburger"],
				u: "1f354",
				a: "0.6"
			},
			{
				n: [
					"fries",
					"french",
					"french fries"
				],
				u: "1f35f",
				a: "0.6"
			},
			{
				n: [
					"pizza",
					"slice",
					"cheese"
				],
				u: "1f355",
				a: "0.6"
			},
			{
				n: [
					"hotdog",
					"hot dog",
					"sausage",
					"frankfurter"
				],
				u: "1f32d",
				a: "1"
			},
			{
				n: ["bread", "sandwich"],
				u: "1f96a",
				a: "5"
			},
			{
				n: ["taco", "mexican"],
				u: "1f32e",
				a: "1"
			},
			{
				n: [
					"wrap",
					"burrito",
					"mexican"
				],
				u: "1f32f",
				a: "1"
			},
			{
				n: [
					"tamale",
					"mexican",
					"wrapped"
				],
				u: "1fad4",
				a: "13"
			},
			{
				n: [
					"food",
					"gyro",
					"kebab",
					"falafel",
					"stuffed",
					"flatbread",
					"stuffed flatbread"
				],
				u: "1f959",
				a: "3"
			},
			{
				n: [
					"falafel",
					"chickpea",
					"meatball"
				],
				u: "1f9c6",
				a: "12"
			},
			{
				n: [
					"egg",
					"food",
					"breakfast"
				],
				u: "1f95a",
				a: "3"
			},
			{
				n: [
					"egg",
					"pan",
					"frying",
					"cooking",
					"breakfast"
				],
				u: "1f373",
				a: "0.6"
			},
			{
				n: [
					"pan",
					"food",
					"paella",
					"shallow",
					"casserole",
					"shallow pan of food"
				],
				u: "1f958",
				a: "3"
			},
			{
				n: [
					"pot",
					"stew",
					"pot of food"
				],
				u: "1f372",
				a: "0.6"
			},
			{
				n: [
					"pot",
					"swiss",
					"fondue",
					"cheese",
					"melted",
					"chocolate"
				],
				u: "1fad5",
				a: "13"
			},
			{
				n: [
					"cereal",
					"congee",
					"breakfast",
					"bowl with spoon"
				],
				u: "1f963",
				a: "5"
			},
			{
				n: [
					"food",
					"green",
					"salad",
					"green salad"
				],
				u: "1f957",
				a: "3"
			},
			{
				n: ["popcorn"],
				u: "1f37f",
				a: "1"
			},
			{
				n: ["dairy", "butter"],
				u: "1f9c8",
				a: "12"
			},
			{
				n: [
					"salt",
					"shaker",
					"condiment"
				],
				u: "1f9c2",
				a: "11"
			},
			{
				n: ["can", "canned food"],
				u: "1f96b",
				a: "5"
			},
			{
				n: [
					"box",
					"bento",
					"bento box"
				],
				u: "1f371",
				a: "0.6"
			},
			{
				n: [
					"rice",
					"cracker",
					"rice cracker"
				],
				u: "1f358",
				a: "0.6"
			},
			{
				n: [
					"ball",
					"rice",
					"japanese",
					"rice ball"
				],
				u: "1f359",
				a: "0.6"
			},
			{
				n: [
					"rice",
					"cooked",
					"cooked rice"
				],
				u: "1f35a",
				a: "0.6"
			},
			{
				n: [
					"rice",
					"curry",
					"curry rice"
				],
				u: "1f35b",
				a: "0.6"
			},
			{
				n: [
					"bowl",
					"ramen",
					"noodle",
					"steaming",
					"steaming bowl"
				],
				u: "1f35c",
				a: "0.6"
			},
			{
				n: ["pasta", "spaghetti"],
				u: "1f35d",
				a: "0.6"
			},
			{
				n: [
					"sweet",
					"potato",
					"roasted",
					"roasted sweet potato"
				],
				u: "1f360",
				a: "0.6"
			},
			{
				n: [
					"oden",
					"kebab",
					"stick",
					"skewer",
					"seafood"
				],
				u: "1f362",
				a: "0.6"
			},
			{
				n: ["sushi"],
				u: "1f363",
				a: "0.6"
			},
			{
				n: [
					"fried",
					"prawn",
					"shrimp",
					"tempura",
					"fried shrimp"
				],
				u: "1f364",
				a: "0.6"
			},
			{
				n: [
					"cake",
					"fish",
					"swirl",
					"pastry",
					"fish cake with swirl"
				],
				u: "1f365",
				a: "0.6"
			},
			{
				n: [
					"autumn",
					"yuèbǐng",
					"festival",
					"moon cake"
				],
				u: "1f96e",
				a: "11"
			},
			{
				n: [
					"dango",
					"stick",
					"sweet",
					"skewer",
					"dessert",
					"japanese"
				],
				u: "1f361",
				a: "0.6"
			},
			{
				n: [
					"gyōza",
					"jiaozi",
					"pierogi",
					"dumpling",
					"empanada",
					"potsticker"
				],
				u: "1f95f",
				a: "5"
			},
			{
				n: ["prophecy", "fortune cookie"],
				u: "1f960",
				a: "5"
			},
			{
				n: ["takeout box", "oyster pail"],
				u: "1f961",
				a: "5"
			},
			{
				n: [
					"crab",
					"cancer",
					"zodiac"
				],
				u: "1f980",
				a: "1"
			},
			{
				n: [
					"claws",
					"bisque",
					"lobster",
					"seafood"
				],
				u: "1f99e",
				a: "11"
			},
			{
				n: [
					"food",
					"small",
					"shrimp",
					"shellfish"
				],
				u: "1f990",
				a: "3"
			},
			{
				n: [
					"food",
					"squid",
					"molusc"
				],
				u: "1f991",
				a: "3"
			},
			{
				n: [
					"pearl",
					"oyster",
					"diving"
				],
				u: "1f9aa",
				a: "12"
			},
			{
				n: [
					"ice",
					"soft",
					"cream",
					"sweet",
					"dessert",
					"icecream",
					"soft ice cream"
				],
				u: "1f366",
				a: "0.6"
			},
			{
				n: [
					"ice",
					"sweet",
					"shaved",
					"dessert",
					"shaved ice"
				],
				u: "1f367",
				a: "0.6"
			},
			{
				n: [
					"ice",
					"cream",
					"sweet",
					"dessert",
					"ice cream"
				],
				u: "1f368",
				a: "0.6"
			},
			{
				n: [
					"donut",
					"sweet",
					"dessert",
					"doughnut",
					"breakfast"
				],
				u: "1f369",
				a: "0.6"
			},
			{
				n: [
					"sweet",
					"cookie",
					"dessert"
				],
				u: "1f36a",
				a: "0.6"
			},
			{
				n: [
					"cake",
					"sweet",
					"pastry",
					"dessert",
					"birthday",
					"celebration",
					"birthday cake"
				],
				u: "1f382",
				a: "0.6"
			},
			{
				n: [
					"cake",
					"slice",
					"sweet",
					"pastry",
					"dessert",
					"shortcake"
				],
				u: "1f370",
				a: "0.6"
			},
			{
				n: [
					"sweet",
					"bakery",
					"cupcake"
				],
				u: "1f9c1",
				a: "11"
			},
			{
				n: [
					"pie",
					"pastry",
					"filling"
				],
				u: "1f967",
				a: "5"
			},
			{
				n: [
					"bar",
					"sweet",
					"dessert",
					"chocolate",
					"chocolate bar"
				],
				u: "1f36b",
				a: "0.6"
			},
			{
				n: [
					"candy",
					"sweet",
					"dessert"
				],
				u: "1f36c",
				a: "0.6"
			},
			{
				n: [
					"candy",
					"sweet",
					"dessert",
					"lollipop"
				],
				u: "1f36d",
				a: "0.6"
			},
			{
				n: [
					"sweet",
					"custard",
					"dessert",
					"pudding"
				],
				u: "1f36e",
				a: "0.6"
			},
			{
				n: [
					"pot",
					"honey",
					"sweet",
					"honeypot",
					"honey pot"
				],
				u: "1f36f",
				a: "0.6"
			},
			{
				n: [
					"baby",
					"milk",
					"drink",
					"bottle",
					"baby bottle"
				],
				u: "1f37c",
				a: "1"
			},
			{
				n: [
					"milk",
					"drink",
					"glass",
					"glass of milk"
				],
				u: "1f95b",
				a: "3"
			},
			{
				n: [
					"hot",
					"tea",
					"drink",
					"coffee",
					"beverage",
					"steaming",
					"hot beverage"
				],
				u: "2615",
				a: "0.6"
			},
			{
				n: [
					"pot",
					"tea",
					"drink",
					"teapot"
				],
				u: "1fad6",
				a: "13"
			},
			{
				n: [
					"cup",
					"tea",
					"drink",
					"teacup",
					"beverage",
					"teacup without handle"
				],
				u: "1f375",
				a: "0.6"
			},
			{
				n: [
					"bar",
					"cup",
					"sake",
					"drink",
					"bottle",
					"beverage"
				],
				u: "1f376",
				a: "0.6"
			},
			{
				n: [
					"bar",
					"cork",
					"drink",
					"bottle",
					"popping",
					"bottle with popping cork"
				],
				u: "1f37e",
				a: "1"
			},
			{
				n: [
					"bar",
					"wine",
					"drink",
					"glass",
					"beverage",
					"wine glass"
				],
				u: "1f377",
				a: "0.6"
			},
			{
				n: [
					"bar",
					"drink",
					"glass",
					"cocktail",
					"cocktail glass"
				],
				u: "1f378",
				a: "0.6"
			},
			{
				n: [
					"bar",
					"drink",
					"tropical",
					"tropical drink"
				],
				u: "1f379",
				a: "0.6"
			},
			{
				n: [
					"bar",
					"mug",
					"beer",
					"drink",
					"beer mug"
				],
				u: "1f37a",
				a: "0.6"
			},
			{
				n: [
					"bar",
					"mug",
					"beer",
					"clink",
					"drink",
					"clinking beer mugs"
				],
				u: "1f37b",
				a: "0.6"
			},
			{
				n: [
					"clink",
					"drink",
					"glass",
					"celebrate",
					"clinking glasses"
				],
				u: "1f942",
				a: "3"
			},
			{
				n: [
					"shot",
					"glass",
					"liquor",
					"whisky",
					"tumbler",
					"tumbler glass"
				],
				u: "1f943",
				a: "3"
			},
			{
				n: [
					"drink",
					"empty",
					"glass",
					"spill",
					"pouring liquid"
				],
				u: "1fad7",
				a: "14"
			},
			{
				n: [
					"soda",
					"juice",
					"cup with straw"
				],
				u: "1f964",
				a: "5"
			},
			{
				n: [
					"tea",
					"milk",
					"pearl",
					"bubble",
					"bubble tea"
				],
				u: "1f9cb",
				a: "13"
			},
			{
				n: [
					"box",
					"juice",
					"straw",
					"sweet",
					"beverage",
					"beverage box"
				],
				u: "1f9c3",
				a: "12"
			},
			{
				n: ["mate", "drink"],
				u: "1f9c9",
				a: "12"
			},
			{
				n: [
					"ice",
					"cold",
					"iceberg",
					"ice cube"
				],
				u: "1f9ca",
				a: "12"
			},
			{
				n: ["hashi", "chopsticks"],
				u: "1f962",
				a: "5"
			},
			{
				n: [
					"fork",
					"knife",
					"plate",
					"cooking",
					"fork and knife with plate"
				],
				u: "1f37d-fe0f",
				a: "0.7"
			},
			{
				n: [
					"fork",
					"knife",
					"cooking",
					"cutlery",
					"fork and knife"
				],
				u: "1f374",
				a: "0.6"
			},
			{
				n: ["spoon", "tableware"],
				u: "1f944",
				a: "3"
			},
			{
				n: [
					"tool",
					"hocho",
					"knife",
					"weapon",
					"cooking",
					"kitchen knife"
				],
				u: "1f52a",
				a: "0.6"
			},
			{
				n: [
					"jar",
					"empty",
					"sauce",
					"store",
					"condiment",
					"container"
				],
				u: "1fad9",
				a: "14"
			},
			{
				n: [
					"jug",
					"drink",
					"zodiac",
					"amphora",
					"cooking",
					"aquarius"
				],
				u: "1f3fa",
				a: "1"
			}
		],
		travel_places: [
			{
				n: [
					"earth",
					"globe",
					"world",
					"africa",
					"europe",
					"globe showing Europe Africa",
					"globe showing europe africa"
				],
				u: "1f30d",
				a: "0.7"
			},
			{
				n: [
					"earth",
					"globe",
					"world",
					"americas",
					"globe showing Americas",
					"globe showing americas"
				],
				u: "1f30e",
				a: "0.7"
			},
			{
				n: [
					"asia",
					"earth",
					"globe",
					"world",
					"australia",
					"globe showing Asia Australia",
					"globe showing asia australia"
				],
				u: "1f30f",
				a: "0.6"
			},
			{
				n: [
					"earth",
					"globe",
					"world",
					"meridians",
					"globe with meridians"
				],
				u: "1f310",
				a: "1"
			},
			{
				n: [
					"map",
					"world",
					"world map"
				],
				u: "1f5fa-fe0f",
				a: "0.7"
			},
			{
				n: [
					"map",
					"japan",
					"map of Japan",
					"map of japan"
				],
				u: "1f5fe",
				a: "0.6"
			},
			{
				n: [
					"compass",
					"magnetic",
					"navigation",
					"orienteering"
				],
				u: "1f9ed",
				a: "11"
			},
			{
				n: [
					"cold",
					"snow",
					"mountain",
					"snow capped mountain"
				],
				u: "1f3d4-fe0f",
				a: "0.7"
			},
			{
				n: ["mountain"],
				u: "26f0-fe0f",
				a: "0.7"
			},
			{
				n: [
					"volcano",
					"eruption",
					"mountain"
				],
				u: "1f30b",
				a: "0.6"
			},
			{
				n: [
					"fuji",
					"mountain",
					"mount fuji"
				],
				u: "1f5fb",
				a: "0.6"
			},
			{
				n: ["camping"],
				u: "1f3d5-fe0f",
				a: "0.7"
			},
			{
				n: [
					"beach",
					"umbrella",
					"beach with umbrella"
				],
				u: "1f3d6-fe0f",
				a: "0.7"
			},
			{
				n: ["desert"],
				u: "1f3dc-fe0f",
				a: "0.7"
			},
			{
				n: [
					"desert",
					"island",
					"desert island"
				],
				u: "1f3dd-fe0f",
				a: "0.7"
			},
			{
				n: ["park", "national park"],
				u: "1f3de-fe0f",
				a: "0.7"
			},
			{
				n: ["stadium"],
				u: "1f3df-fe0f",
				a: "0.7"
			},
			{
				n: ["classical", "classical building"],
				u: "1f3db-fe0f",
				a: "0.7"
			},
			{
				n: ["construction", "building construction"],
				u: "1f3d7-fe0f",
				a: "0.7"
			},
			{
				n: [
					"clay",
					"wall",
					"brick",
					"bricks",
					"mortar"
				],
				u: "1f9f1",
				a: "11"
			},
			{
				n: [
					"rock",
					"heavy",
					"solid",
					"stone",
					"boulder"
				],
				u: "1faa8",
				a: "13"
			},
			{
				n: [
					"log",
					"wood",
					"lumber",
					"timber"
				],
				u: "1fab5",
				a: "13"
			},
			{
				n: [
					"hut",
					"yurt",
					"house",
					"roundhouse"
				],
				u: "1f6d6",
				a: "13"
			},
			{
				n: ["houses"],
				u: "1f3d8-fe0f",
				a: "0.7"
			},
			{
				n: [
					"house",
					"derelict",
					"derelict house"
				],
				u: "1f3da-fe0f",
				a: "0.7"
			},
			{
				n: ["home", "house"],
				u: "1f3e0",
				a: "0.6"
			},
			{
				n: [
					"home",
					"house",
					"garden",
					"house with garden"
				],
				u: "1f3e1",
				a: "0.6"
			},
			{
				n: ["building", "office building"],
				u: "1f3e2",
				a: "0.6"
			},
			{
				n: [
					"post",
					"japanese",
					"Japanese post office",
					"japanese post office"
				],
				u: "1f3e3",
				a: "0.6"
			},
			{
				n: [
					"post",
					"european",
					"post office"
				],
				u: "1f3e4",
				a: "1"
			},
			{
				n: [
					"doctor",
					"hospital",
					"medicine"
				],
				u: "1f3e5",
				a: "0.6"
			},
			{
				n: ["bank", "building"],
				u: "1f3e6",
				a: "0.6"
			},
			{
				n: ["hotel", "building"],
				u: "1f3e8",
				a: "0.6"
			},
			{
				n: [
					"love",
					"hotel",
					"love hotel"
				],
				u: "1f3e9",
				a: "0.6"
			},
			{
				n: [
					"store",
					"convenience",
					"convenience store"
				],
				u: "1f3ea",
				a: "0.6"
			},
			{
				n: ["school", "building"],
				u: "1f3eb",
				a: "0.6"
			},
			{
				n: [
					"store",
					"department",
					"department store"
				],
				u: "1f3ec",
				a: "0.6"
			},
			{
				n: ["factory", "building"],
				u: "1f3ed",
				a: "0.6"
			},
			{
				n: [
					"castle",
					"japanese",
					"Japanese castle"
				],
				u: "1f3ef",
				a: "0.6"
			},
			{
				n: ["castle", "european"],
				u: "1f3f0",
				a: "0.6"
			},
			{
				n: [
					"chapel",
					"wedding",
					"romance"
				],
				u: "1f492",
				a: "0.6"
			},
			{
				n: [
					"tokyo",
					"tower",
					"Tokyo tower"
				],
				u: "1f5fc",
				a: "0.6"
			},
			{
				n: [
					"statue",
					"liberty",
					"Statue of Liberty",
					"statue of liberty"
				],
				u: "1f5fd",
				a: "0.6"
			},
			{
				n: [
					"cross",
					"church",
					"religion",
					"christian"
				],
				u: "26ea",
				a: "0.6"
			},
			{
				n: [
					"islam",
					"mosque",
					"muslim",
					"religion"
				],
				u: "1f54c",
				a: "1"
			},
			{
				n: [
					"hindu",
					"temple",
					"hindu temple"
				],
				u: "1f6d5",
				a: "12"
			},
			{
				n: [
					"jew",
					"jewish",
					"temple",
					"religion",
					"synagogue"
				],
				u: "1f54d",
				a: "1"
			},
			{
				n: [
					"shinto",
					"shrine",
					"religion",
					"shinto shrine"
				],
				u: "26e9-fe0f",
				a: "0.7"
			},
			{
				n: [
					"kaaba",
					"islam",
					"muslim",
					"religion"
				],
				u: "1f54b",
				a: "1"
			},
			{
				n: ["fountain"],
				u: "26f2",
				a: "0.6"
			},
			{
				n: ["tent", "camping"],
				u: "26fa",
				a: "0.6"
			},
			{
				n: ["fog", "foggy"],
				u: "1f301",
				a: "0.6"
			},
			{
				n: [
					"star",
					"night",
					"night with stars"
				],
				u: "1f303",
				a: "0.6"
			},
			{
				n: ["city", "cityscape"],
				u: "1f3d9-fe0f",
				a: "0.7"
			},
			{
				n: [
					"sun",
					"morning",
					"sunrise",
					"mountain",
					"sunrise over mountains"
				],
				u: "1f304",
				a: "0.6"
			},
			{
				n: [
					"sun",
					"sunrise",
					"morning"
				],
				u: "1f305",
				a: "0.6"
			},
			{
				n: [
					"city",
					"dusk",
					"sunset",
					"evening",
					"landscape",
					"cityscape at dusk"
				],
				u: "1f306",
				a: "0.6"
			},
			{
				n: [
					"sun",
					"dusk",
					"sunset"
				],
				u: "1f307",
				a: "0.6"
			},
			{
				n: [
					"night",
					"bridge",
					"bridge at night"
				],
				u: "1f309",
				a: "0.6"
			},
			{
				n: [
					"hot",
					"springs",
					"steaming",
					"hotsprings",
					"hot springs"
				],
				u: "2668-fe0f",
				a: "0.6"
			},
			{
				n: [
					"horse",
					"carousel",
					"carousel horse"
				],
				u: "1f3a0",
				a: "0.6"
			},
			{
				n: [
					"play",
					"theme park",
					"amusement park",
					"playground slide"
				],
				u: "1f6dd",
				a: "14"
			},
			{
				n: [
					"wheel",
					"ferris",
					"theme park",
					"ferris wheel",
					"amusement park"
				],
				u: "1f3a1",
				a: "0.6"
			},
			{
				n: [
					"roller",
					"coaster",
					"theme park",
					"roller coaster",
					"amusement park"
				],
				u: "1f3a2",
				a: "0.6"
			},
			{
				n: [
					"pole",
					"barber",
					"haircut",
					"barber pole"
				],
				u: "1f488",
				a: "0.6"
			},
			{
				n: [
					"tent",
					"circus",
					"circus tent"
				],
				u: "1f3aa",
				a: "0.6"
			},
			{
				n: [
					"steam",
					"train",
					"engine",
					"railway",
					"locomotive"
				],
				u: "1f682",
				a: "1"
			},
			{
				n: [
					"car",
					"tram",
					"train",
					"railway",
					"electric",
					"trolleybus",
					"railway car"
				],
				u: "1f683",
				a: "0.6"
			},
			{
				n: [
					"speed",
					"train",
					"railway",
					"shinkansen",
					"high speed train"
				],
				u: "1f684",
				a: "0.6"
			},
			{
				n: [
					"speed",
					"train",
					"bullet",
					"railway",
					"shinkansen",
					"bullet train"
				],
				u: "1f685",
				a: "0.6"
			},
			{
				n: ["train", "railway"],
				u: "1f686",
				a: "1"
			},
			{
				n: ["metro", "subway"],
				u: "1f687",
				a: "0.6"
			},
			{
				n: ["railway", "light rail"],
				u: "1f688",
				a: "1"
			},
			{
				n: [
					"train",
					"station",
					"railway"
				],
				u: "1f689",
				a: "0.6"
			},
			{
				n: ["tram", "trolleybus"],
				u: "1f68a",
				a: "1"
			},
			{
				n: ["vehicle", "monorail"],
				u: "1f69d",
				a: "1"
			},
			{
				n: [
					"car",
					"railway",
					"mountain",
					"mountain railway"
				],
				u: "1f69e",
				a: "1"
			},
			{
				n: [
					"car",
					"tram",
					"tram car",
					"trolleybus"
				],
				u: "1f68b",
				a: "1"
			},
			{
				n: ["bus", "vehicle"],
				u: "1f68c",
				a: "0.6"
			},
			{
				n: [
					"bus",
					"oncoming",
					"oncoming bus"
				],
				u: "1f68d",
				a: "0.7"
			},
			{
				n: [
					"bus",
					"tram",
					"trolley",
					"trolleybus"
				],
				u: "1f68e",
				a: "1"
			},
			{
				n: ["bus", "minibus"],
				u: "1f690",
				a: "1"
			},
			{
				n: ["vehicle", "ambulance"],
				u: "1f691",
				a: "0.6"
			},
			{
				n: [
					"fire",
					"truck",
					"engine",
					"fire engine"
				],
				u: "1f692",
				a: "0.6"
			},
			{
				n: [
					"car",
					"patrol",
					"police",
					"police car"
				],
				u: "1f693",
				a: "0.6"
			},
			{
				n: [
					"car",
					"police",
					"oncoming",
					"oncoming police car"
				],
				u: "1f694",
				a: "0.7"
			},
			{
				n: ["taxi", "vehicle"],
				u: "1f695",
				a: "0.6"
			},
			{
				n: [
					"taxi",
					"oncoming",
					"oncoming taxi"
				],
				u: "1f696",
				a: "1"
			},
			{
				n: ["car", "automobile"],
				u: "1f697",
				a: "0.6"
			},
			{
				n: [
					"car",
					"oncoming",
					"automobile",
					"oncoming automobile"
				],
				u: "1f698",
				a: "0.7"
			},
			{
				n: [
					"recreational",
					"sport utility",
					"sport utility vehicle"
				],
				u: "1f699",
				a: "0.6"
			},
			{
				n: [
					"truck",
					"pickup",
					"pick up",
					"pickup truck"
				],
				u: "1f6fb",
				a: "13"
			},
			{
				n: [
					"truck",
					"delivery",
					"delivery truck"
				],
				u: "1f69a",
				a: "0.6"
			},
			{
				n: [
					"semi",
					"lorry",
					"truck",
					"articulated lorry"
				],
				u: "1f69b",
				a: "1"
			},
			{
				n: ["tractor", "vehicle"],
				u: "1f69c",
				a: "1"
			},
			{
				n: [
					"car",
					"racing",
					"racing car"
				],
				u: "1f3ce-fe0f",
				a: "0.7"
			},
			{
				n: ["racing", "motorcycle"],
				u: "1f3cd-fe0f",
				a: "0.7"
			},
			{
				n: [
					"motor",
					"scooter",
					"motor scooter"
				],
				u: "1f6f5",
				a: "3"
			},
			{
				n: ["accessibility", "manual wheelchair"],
				u: "1f9bd",
				a: "12"
			},
			{
				n: ["accessibility", "motorized wheelchair"],
				u: "1f9bc",
				a: "12"
			},
			{
				n: ["tuk tuk", "auto rickshaw"],
				u: "1f6fa",
				a: "12"
			},
			{
				n: ["bike", "bicycle"],
				u: "1f6b2",
				a: "0.6"
			},
			{
				n: [
					"kick",
					"scooter",
					"kick scooter"
				],
				u: "1f6f4",
				a: "3"
			},
			{
				n: ["board", "skateboard"],
				u: "1f6f9",
				a: "11"
			},
			{
				n: [
					"skate",
					"roller",
					"roller skate"
				],
				u: "1f6fc",
				a: "13"
			},
			{
				n: [
					"bus",
					"stop",
					"bus stop"
				],
				u: "1f68f",
				a: "0.6"
			},
			{
				n: [
					"road",
					"highway",
					"motorway"
				],
				u: "1f6e3-fe0f",
				a: "0.7"
			},
			{
				n: [
					"train",
					"railway",
					"railway track"
				],
				u: "1f6e4-fe0f",
				a: "0.7"
			},
			{
				n: [
					"oil",
					"drum",
					"oil drum"
				],
				u: "1f6e2-fe0f",
				a: "0.7"
			},
			{
				n: [
					"gas",
					"fuel",
					"pump",
					"diesel",
					"station",
					"fuelpump",
					"fuel pump"
				],
				u: "26fd",
				a: "0.6"
			},
			{
				n: [
					"tire",
					"turn",
					"wheel",
					"circle"
				],
				u: "1f6de",
				a: "14"
			},
			{
				n: [
					"car",
					"light",
					"beacon",
					"police",
					"revolving",
					"police car light"
				],
				u: "1f6a8",
				a: "0.6"
			},
			{
				n: [
					"light",
					"signal",
					"traffic",
					"horizontal traffic light"
				],
				u: "1f6a5",
				a: "0.6"
			},
			{
				n: [
					"light",
					"signal",
					"traffic",
					"vertical traffic light"
				],
				u: "1f6a6",
				a: "1"
			},
			{
				n: [
					"sign",
					"stop",
					"stop sign",
					"octagonal"
				],
				u: "1f6d1",
				a: "3"
			},
			{
				n: ["barrier", "construction"],
				u: "1f6a7",
				a: "0.6"
			},
			{
				n: [
					"ship",
					"tool",
					"anchor"
				],
				u: "2693",
				a: "0.6"
			},
			{
				n: [
					"float",
					"rescue",
					"safety",
					"ring buoy",
					"life saver",
					"life preserver"
				],
				u: "1f6df",
				a: "14"
			},
			{
				n: [
					"sea",
					"boat",
					"yacht",
					"resort",
					"sailboat"
				],
				u: "26f5",
				a: "0.6"
			},
			{
				n: ["boat", "canoe"],
				u: "1f6f6",
				a: "3"
			},
			{
				n: ["boat", "speedboat"],
				u: "1f6a4",
				a: "0.6"
			},
			{
				n: [
					"ship",
					"passenger",
					"passenger ship"
				],
				u: "1f6f3-fe0f",
				a: "0.7"
			},
			{
				n: [
					"boat",
					"ferry",
					"passenger"
				],
				u: "26f4-fe0f",
				a: "0.7"
			},
			{
				n: [
					"boat",
					"motorboat",
					"motor boat"
				],
				u: "1f6e5-fe0f",
				a: "0.7"
			},
			{
				n: [
					"ship",
					"boat",
					"passenger"
				],
				u: "1f6a2",
				a: "0.6"
			},
			{
				n: ["airplane", "aeroplane"],
				u: "2708-fe0f",
				a: "0.6"
			},
			{
				n: [
					"airplane",
					"aeroplane",
					"small airplane"
				],
				u: "1f6e9-fe0f",
				a: "0.7"
			},
			{
				n: [
					"airplane",
					"check in",
					"aeroplane",
					"departure",
					"departures",
					"airplane departure"
				],
				u: "1f6eb",
				a: "1"
			},
			{
				n: [
					"landing",
					"airplane",
					"arrivals",
					"arriving",
					"aeroplane",
					"airplane arrival"
				],
				u: "1f6ec",
				a: "1"
			},
			{
				n: [
					"skydive",
					"parasail",
					"parachute",
					"hang glide"
				],
				u: "1fa82",
				a: "12"
			},
			{
				n: ["seat", "chair"],
				u: "1f4ba",
				a: "0.6"
			},
			{
				n: ["vehicle", "helicopter"],
				u: "1f681",
				a: "1"
			},
			{
				n: [
					"railway",
					"suspension",
					"suspension railway"
				],
				u: "1f69f",
				a: "1"
			},
			{
				n: [
					"cable",
					"gondola",
					"mountain",
					"mountain cableway"
				],
				u: "1f6a0",
				a: "1"
			},
			{
				n: [
					"car",
					"cable",
					"aerial",
					"gondola",
					"tramway",
					"aerial tramway"
				],
				u: "1f6a1",
				a: "1"
			},
			{
				n: ["space", "satellite"],
				u: "1f6f0-fe0f",
				a: "0.7"
			},
			{
				n: ["space", "rocket"],
				u: "1f680",
				a: "0.6"
			},
			{
				n: ["ufo", "flying saucer"],
				u: "1f6f8",
				a: "5"
			},
			{
				n: [
					"bell",
					"hotel",
					"bellhop",
					"bellhop bell"
				],
				u: "1f6ce-fe0f",
				a: "0.7"
			},
			{
				n: [
					"travel",
					"luggage",
					"packing"
				],
				u: "1f9f3",
				a: "11"
			},
			{
				n: [
					"sand",
					"timer",
					"hourglass done"
				],
				u: "231b",
				a: "0.6"
			},
			{
				n: [
					"sand",
					"timer",
					"hourglass",
					"hourglass not done"
				],
				u: "23f3",
				a: "0.6"
			},
			{
				n: ["watch", "clock"],
				u: "231a",
				a: "0.6"
			},
			{
				n: [
					"alarm",
					"clock",
					"alarm clock"
				],
				u: "23f0",
				a: "0.6"
			},
			{
				n: ["clock", "stopwatch"],
				u: "23f1-fe0f",
				a: "1"
			},
			{
				n: [
					"clock",
					"timer",
					"timer clock"
				],
				u: "23f2-fe0f",
				a: "1"
			},
			{
				n: ["clock", "mantelpiece clock"],
				u: "1f570-fe0f",
				a: "0.7"
			},
			{
				n: [
					"00",
					"12",
					"12:00",
					"clock",
					"twelve",
					"o’clock",
					"twelve o’clock"
				],
				u: "1f55b",
				a: "0.6"
			},
			{
				n: [
					"12",
					"12:30",
					"clock",
					"thirty",
					"twelve",
					"twelve thirty"
				],
				u: "1f567",
				a: "0.7"
			},
			{
				n: [
					"1",
					"00",
					"one",
					"1:00",
					"clock",
					"o’clock",
					"one o’clock"
				],
				u: "1f550",
				a: "0.6"
			},
			{
				n: [
					"1",
					"one",
					"1:30",
					"clock",
					"thirty",
					"one thirty"
				],
				u: "1f55c",
				a: "0.7"
			},
			{
				n: [
					"2",
					"00",
					"two",
					"2:00",
					"clock",
					"o’clock",
					"two o’clock"
				],
				u: "1f551",
				a: "0.6"
			},
			{
				n: [
					"2",
					"two",
					"2:30",
					"clock",
					"thirty",
					"two thirty"
				],
				u: "1f55d",
				a: "0.7"
			},
			{
				n: [
					"3",
					"00",
					"3:00",
					"clock",
					"three",
					"o’clock",
					"three o’clock"
				],
				u: "1f552",
				a: "0.6"
			},
			{
				n: [
					"3",
					"3:30",
					"clock",
					"three",
					"thirty",
					"three thirty"
				],
				u: "1f55e",
				a: "0.7"
			},
			{
				n: [
					"4",
					"00",
					"4:00",
					"four",
					"clock",
					"o’clock",
					"four o’clock"
				],
				u: "1f553",
				a: "0.6"
			},
			{
				n: [
					"4",
					"4:30",
					"four",
					"clock",
					"thirty",
					"four thirty"
				],
				u: "1f55f",
				a: "0.7"
			},
			{
				n: [
					"5",
					"00",
					"5:00",
					"five",
					"clock",
					"o’clock",
					"five o’clock"
				],
				u: "1f554",
				a: "0.6"
			},
			{
				n: [
					"5",
					"5:30",
					"five",
					"clock",
					"thirty",
					"five thirty"
				],
				u: "1f560",
				a: "0.7"
			},
			{
				n: [
					"6",
					"00",
					"six",
					"6:00",
					"clock",
					"o’clock",
					"six o’clock"
				],
				u: "1f555",
				a: "0.6"
			},
			{
				n: [
					"6",
					"six",
					"6:30",
					"clock",
					"thirty",
					"six thirty"
				],
				u: "1f561",
				a: "0.7"
			},
			{
				n: [
					"7",
					"00",
					"7:00",
					"clock",
					"seven",
					"o’clock",
					"seven o’clock"
				],
				u: "1f556",
				a: "0.6"
			},
			{
				n: [
					"7",
					"7:30",
					"clock",
					"seven",
					"thirty",
					"seven thirty"
				],
				u: "1f562",
				a: "0.7"
			},
			{
				n: [
					"8",
					"00",
					"8:00",
					"clock",
					"eight",
					"o’clock",
					"eight o’clock"
				],
				u: "1f557",
				a: "0.6"
			},
			{
				n: [
					"8",
					"8:30",
					"clock",
					"eight",
					"thirty",
					"eight thirty"
				],
				u: "1f563",
				a: "0.7"
			},
			{
				n: [
					"9",
					"00",
					"9:00",
					"nine",
					"clock",
					"o’clock",
					"nine o’clock"
				],
				u: "1f558",
				a: "0.6"
			},
			{
				n: [
					"9",
					"9:30",
					"nine",
					"clock",
					"thirty",
					"nine thirty"
				],
				u: "1f564",
				a: "0.7"
			},
			{
				n: [
					"00",
					"10",
					"ten",
					"10:00",
					"clock",
					"o’clock",
					"ten o’clock"
				],
				u: "1f559",
				a: "0.6"
			},
			{
				n: [
					"10",
					"ten",
					"10:30",
					"clock",
					"thirty",
					"ten thirty"
				],
				u: "1f565",
				a: "0.7"
			},
			{
				n: [
					"00",
					"11",
					"11:00",
					"clock",
					"eleven",
					"o’clock",
					"eleven o’clock"
				],
				u: "1f55a",
				a: "0.6"
			},
			{
				n: [
					"11",
					"11:30",
					"clock",
					"eleven",
					"thirty",
					"eleven thirty"
				],
				u: "1f566",
				a: "0.7"
			},
			{
				n: [
					"dark",
					"moon",
					"new moon"
				],
				u: "1f311",
				a: "0.6"
			},
			{
				n: [
					"moon",
					"waxing",
					"crescent",
					"waxing crescent moon"
				],
				u: "1f312",
				a: "1"
			},
			{
				n: [
					"moon",
					"quarter",
					"first quarter moon"
				],
				u: "1f313",
				a: "0.6"
			},
			{
				n: [
					"moon",
					"waxing",
					"gibbous",
					"waxing gibbous moon"
				],
				u: "1f314",
				a: "0.6"
			},
			{
				n: [
					"full",
					"moon",
					"full moon"
				],
				u: "1f315",
				a: "0.6"
			},
			{
				n: [
					"moon",
					"waning",
					"gibbous",
					"waning gibbous moon"
				],
				u: "1f316",
				a: "1"
			},
			{
				n: [
					"moon",
					"quarter",
					"last quarter moon"
				],
				u: "1f317",
				a: "1"
			},
			{
				n: [
					"moon",
					"waning",
					"crescent",
					"waning crescent moon"
				],
				u: "1f318",
				a: "1"
			},
			{
				n: [
					"moon",
					"crescent",
					"crescent moon"
				],
				u: "1f319",
				a: "0.6"
			},
			{
				n: [
					"face",
					"moon",
					"new moon face"
				],
				u: "1f31a",
				a: "1"
			},
			{
				n: [
					"face",
					"moon",
					"quarter",
					"first quarter moon face"
				],
				u: "1f31b",
				a: "0.6"
			},
			{
				n: [
					"face",
					"moon",
					"quarter",
					"last quarter moon face"
				],
				u: "1f31c",
				a: "0.7"
			},
			{
				n: ["weather", "thermometer"],
				u: "1f321-fe0f",
				a: "0.7"
			},
			{
				n: [
					"sun",
					"rays",
					"sunny",
					"bright"
				],
				u: "2600-fe0f",
				a: "0.6"
			},
			{
				n: [
					"face",
					"full",
					"moon",
					"bright",
					"full moon face"
				],
				u: "1f31d",
				a: "1"
			},
			{
				n: [
					"sun",
					"face",
					"bright",
					"sun with face"
				],
				u: "1f31e",
				a: "1"
			},
			{
				n: [
					"saturn",
					"saturnine",
					"ringed planet"
				],
				u: "1fa90",
				a: "12"
			},
			{
				n: ["star"],
				u: "2b50",
				a: "0.6"
			},
			{
				n: [
					"glow",
					"star",
					"shining",
					"sparkle",
					"glittery",
					"glowing star"
				],
				u: "1f31f",
				a: "0.6"
			},
			{
				n: [
					"star",
					"falling",
					"shooting",
					"shooting star"
				],
				u: "1f320",
				a: "0.6"
			},
			{
				n: ["space", "milky way"],
				u: "1f30c",
				a: "0.6"
			},
			{
				n: ["cloud", "weather"],
				u: "2601-fe0f",
				a: "0.6"
			},
			{
				n: [
					"sun",
					"cloud",
					"sun behind cloud"
				],
				u: "26c5",
				a: "0.6"
			},
			{
				n: [
					"rain",
					"cloud",
					"thunder",
					"cloud with lightning and rain"
				],
				u: "26c8-fe0f",
				a: "0.7"
			},
			{
				n: [
					"sun",
					"cloud",
					"sun behind small cloud"
				],
				u: "1f324-fe0f",
				a: "0.7"
			},
			{
				n: [
					"sun",
					"cloud",
					"sun behind large cloud"
				],
				u: "1f325-fe0f",
				a: "0.7"
			},
			{
				n: [
					"sun",
					"rain",
					"cloud",
					"sun behind rain cloud"
				],
				u: "1f326-fe0f",
				a: "0.7"
			},
			{
				n: [
					"rain",
					"cloud",
					"cloud with rain"
				],
				u: "1f327-fe0f",
				a: "0.7"
			},
			{
				n: [
					"cold",
					"snow",
					"cloud",
					"cloud with snow"
				],
				u: "1f328-fe0f",
				a: "0.7"
			},
			{
				n: [
					"cloud",
					"lightning",
					"cloud with lightning"
				],
				u: "1f329-fe0f",
				a: "0.7"
			},
			{
				n: [
					"cloud",
					"tornado",
					"whirlwind"
				],
				u: "1f32a-fe0f",
				a: "0.7"
			},
			{
				n: ["fog", "cloud"],
				u: "1f32b-fe0f",
				a: "0.7"
			},
			{
				n: [
					"blow",
					"face",
					"wind",
					"cloud",
					"wind face"
				],
				u: "1f32c-fe0f",
				a: "0.7"
			},
			{
				n: [
					"dizzy",
					"cyclone",
					"twister",
					"typhoon",
					"hurricane"
				],
				u: "1f300",
				a: "0.6"
			},
			{
				n: ["rain", "rainbow"],
				u: "1f308",
				a: "0.6"
			},
			{
				n: [
					"rain",
					"clothing",
					"umbrella",
					"closed umbrella"
				],
				u: "1f302",
				a: "0.6"
			},
			{
				n: [
					"rain",
					"umbrella",
					"clothing"
				],
				u: "2602-fe0f",
				a: "0.7"
			},
			{
				n: [
					"drop",
					"rain",
					"clothing",
					"umbrella",
					"umbrella with rain drops"
				],
				u: "2614",
				a: "0.6"
			},
			{
				n: [
					"sun",
					"rain",
					"umbrella",
					"umbrella on ground"
				],
				u: "26f1-fe0f",
				a: "0.7"
			},
			{
				n: [
					"zap",
					"danger",
					"voltage",
					"electric",
					"lightning",
					"high voltage"
				],
				u: "26a1",
				a: "0.6"
			},
			{
				n: [
					"cold",
					"snow",
					"snowflake"
				],
				u: "2744-fe0f",
				a: "0.6"
			},
			{
				n: [
					"cold",
					"snow",
					"snowman"
				],
				u: "2603-fe0f",
				a: "0.7"
			},
			{
				n: [
					"cold",
					"snow",
					"snowman",
					"snowman without snow"
				],
				u: "26c4",
				a: "0.6"
			},
			{
				n: ["comet", "space"],
				u: "2604-fe0f",
				a: "1"
			},
			{
				n: [
					"fire",
					"tool",
					"flame"
				],
				u: "1f525",
				a: "0.6"
			},
			{
				n: [
					"cold",
					"drop",
					"comic",
					"sweat",
					"droplet"
				],
				u: "1f4a7",
				a: "0.6"
			},
			{
				n: [
					"wave",
					"ocean",
					"water",
					"water wave"
				],
				u: "1f30a",
				a: "0.6"
			}
		],
		activities: [
			{
				n: [
					"jack",
					"lantern",
					"halloween",
					"celebration",
					"jack o lantern"
				],
				u: "1f383",
				a: "0.6"
			},
			{
				n: [
					"tree",
					"christmas",
					"celebration",
					"Christmas tree"
				],
				u: "1f384",
				a: "0.6"
			},
			{
				n: ["fireworks", "celebration"],
				u: "1f386",
				a: "0.6"
			},
			{
				n: [
					"sparkle",
					"sparkler",
					"fireworks",
					"celebration"
				],
				u: "1f387",
				a: "0.6"
			},
			{
				n: [
					"dynamite",
					"explosive",
					"fireworks",
					"firecracker"
				],
				u: "1f9e8",
				a: "11"
			},
			{
				n: [
					"*",
					"star",
					"sparkle",
					"sparkles"
				],
				u: "2728",
				a: "0.6"
			},
			{
				n: ["balloon", "celebration"],
				u: "1f388",
				a: "0.6"
			},
			{
				n: [
					"tada",
					"party",
					"popper",
					"celebration",
					"party popper"
				],
				u: "1f389",
				a: "0.6"
			},
			{
				n: [
					"ball",
					"confetti",
					"celebration",
					"confetti ball"
				],
				u: "1f38a",
				a: "0.6"
			},
			{
				n: [
					"tree",
					"banner",
					"japanese",
					"celebration",
					"tanabata tree"
				],
				u: "1f38b",
				a: "0.6"
			},
			{
				n: [
					"pine",
					"bamboo",
					"japanese",
					"celebration",
					"pine decoration"
				],
				u: "1f38d",
				a: "0.6"
			},
			{
				n: [
					"doll",
					"festival",
					"japanese",
					"celebration",
					"Japanese dolls",
					"japanese dolls"
				],
				u: "1f38e",
				a: "0.6"
			},
			{
				n: [
					"carp",
					"streamer",
					"celebration",
					"carp streamer"
				],
				u: "1f38f",
				a: "0.6"
			},
			{
				n: [
					"bell",
					"wind",
					"chime",
					"wind chime",
					"celebration"
				],
				u: "1f390",
				a: "0.6"
			},
			{
				n: [
					"moon",
					"ceremony",
					"celebration",
					"moon viewing ceremony"
				],
				u: "1f391",
				a: "0.6"
			},
			{
				n: [
					"gift",
					"money",
					"hóngbāo",
					"lai see",
					"good luck",
					"red envelope"
				],
				u: "1f9e7",
				a: "11"
			},
			{
				n: ["ribbon", "celebration"],
				u: "1f380",
				a: "0.6"
			},
			{
				n: [
					"box",
					"gift",
					"present",
					"wrapped",
					"celebration",
					"wrapped gift"
				],
				u: "1f381",
				a: "0.6"
			},
			{
				n: [
					"ribbon",
					"reminder",
					"celebration",
					"reminder ribbon"
				],
				u: "1f397-fe0f",
				a: "0.7"
			},
			{
				n: [
					"ticket",
					"admission",
					"admission tickets"
				],
				u: "1f39f-fe0f",
				a: "0.7"
			},
			{
				n: ["ticket", "admission"],
				u: "1f3ab",
				a: "0.6"
			},
			{
				n: [
					"medal",
					"military",
					"celebration",
					"military medal"
				],
				u: "1f396-fe0f",
				a: "0.7"
			},
			{
				n: ["prize", "trophy"],
				u: "1f3c6",
				a: "0.6"
			},
			{
				n: ["medal", "sports medal"],
				u: "1f3c5",
				a: "1"
			},
			{
				n: [
					"gold",
					"first",
					"medal",
					"1st place medal"
				],
				u: "1f947",
				a: "3"
			},
			{
				n: [
					"medal",
					"second",
					"silver",
					"2nd place medal"
				],
				u: "1f948",
				a: "3"
			},
			{
				n: [
					"medal",
					"third",
					"bronze",
					"3rd place medal"
				],
				u: "1f949",
				a: "3"
			},
			{
				n: [
					"ball",
					"soccer",
					"football",
					"soccer ball"
				],
				u: "26bd",
				a: "0.6"
			},
			{
				n: ["ball", "baseball"],
				u: "26be",
				a: "0.6"
			},
			{
				n: [
					"ball",
					"glove",
					"softball",
					"underarm"
				],
				u: "1f94e",
				a: "11"
			},
			{
				n: [
					"ball",
					"hoop",
					"basketball"
				],
				u: "1f3c0",
				a: "0.6"
			},
			{
				n: [
					"ball",
					"game",
					"volleyball"
				],
				u: "1f3d0",
				a: "1"
			},
			{
				n: [
					"ball",
					"american",
					"football",
					"american football"
				],
				u: "1f3c8",
				a: "0.6"
			},
			{
				n: [
					"ball",
					"rugby",
					"football",
					"rugby football"
				],
				u: "1f3c9",
				a: "1"
			},
			{
				n: [
					"ball",
					"tennis",
					"racquet"
				],
				u: "1f3be",
				a: "0.6"
			},
			{
				n: ["ultimate", "flying disc"],
				u: "1f94f",
				a: "11"
			},
			{
				n: [
					"ball",
					"game",
					"bowling"
				],
				u: "1f3b3",
				a: "0.6"
			},
			{
				n: [
					"bat",
					"ball",
					"game",
					"cricket game"
				],
				u: "1f3cf",
				a: "1"
			},
			{
				n: [
					"ball",
					"game",
					"field",
					"stick",
					"hockey",
					"field hockey"
				],
				u: "1f3d1",
				a: "1"
			},
			{
				n: [
					"ice",
					"game",
					"puck",
					"stick",
					"hockey",
					"ice hockey"
				],
				u: "1f3d2",
				a: "1"
			},
			{
				n: [
					"ball",
					"goal",
					"stick",
					"lacrosse"
				],
				u: "1f94d",
				a: "11"
			},
			{
				n: [
					"bat",
					"ball",
					"game",
					"paddle",
					"ping pong",
					"table tennis"
				],
				u: "1f3d3",
				a: "1"
			},
			{
				n: [
					"game",
					"birdie",
					"racquet",
					"badminton",
					"shuttlecock"
				],
				u: "1f3f8",
				a: "1"
			},
			{
				n: [
					"glove",
					"boxing",
					"boxing glove"
				],
				u: "1f94a",
				a: "3"
			},
			{
				n: [
					"judo",
					"karate",
					"uniform",
					"taekwondo",
					"martial arts",
					"martial arts uniform"
				],
				u: "1f94b",
				a: "3"
			},
			{
				n: [
					"net",
					"goal",
					"goal net"
				],
				u: "1f945",
				a: "3"
			},
			{
				n: [
					"golf",
					"hole",
					"flag in hole"
				],
				u: "26f3",
				a: "0.6"
			},
			{
				n: [
					"ice",
					"skate",
					"ice skate"
				],
				u: "26f8-fe0f",
				a: "0.7"
			},
			{
				n: [
					"fish",
					"pole",
					"fishing pole"
				],
				u: "1f3a3",
				a: "0.6"
			},
			{
				n: [
					"scuba",
					"diving",
					"snorkeling",
					"diving mask"
				],
				u: "1f93f",
				a: "12"
			},
			{
				n: [
					"sash",
					"shirt",
					"running",
					"athletics",
					"running shirt"
				],
				u: "1f3bd",
				a: "0.6"
			},
			{
				n: [
					"ski",
					"skis",
					"snow"
				],
				u: "1f3bf",
				a: "0.6"
			},
			{
				n: [
					"sled",
					"sledge",
					"sleigh"
				],
				u: "1f6f7",
				a: "5"
			},
			{
				n: [
					"game",
					"rock",
					"curling stone"
				],
				u: "1f94c",
				a: "5"
			},
			{
				n: [
					"hit",
					"dart",
					"game",
					"target",
					"bullseye",
					"direct hit"
				],
				u: "1f3af",
				a: "0.6"
			},
			{
				n: [
					"toy",
					"yo yo",
					"fluctuate"
				],
				u: "1fa80",
				a: "12"
			},
			{
				n: [
					"fly",
					"kite",
					"soar"
				],
				u: "1fa81",
				a: "12"
			},
			{
				n: [
					"gun",
					"tool",
					"water",
					"pistol",
					"weapon",
					"handgun",
					"revolver",
					"water pistol"
				],
				u: "1f52b",
				a: "0.6"
			},
			{
				n: [
					"8",
					"ball",
					"game",
					"eight",
					"billiard",
					"pool 8 ball"
				],
				u: "1f3b1",
				a: "0.6"
			},
			{
				n: [
					"ball",
					"tool",
					"crystal",
					"fantasy",
					"fortune",
					"fairy tale",
					"crystal ball"
				],
				u: "1f52e",
				a: "0.6"
			},
			{
				n: [
					"magic",
					"witch",
					"wizard",
					"magic wand"
				],
				u: "1fa84",
				a: "13"
			},
			{
				n: [
					"game",
					"video game",
					"controller"
				],
				u: "1f3ae",
				a: "0.6"
			},
			{
				n: [
					"game",
					"joystick",
					"video game"
				],
				u: "1f579-fe0f",
				a: "0.7"
			},
			{
				n: [
					"game",
					"slot",
					"slot machine"
				],
				u: "1f3b0",
				a: "0.6"
			},
			{
				n: [
					"die",
					"dice",
					"game",
					"game die"
				],
				u: "1f3b2",
				a: "0.6"
			},
			{
				n: [
					"clue",
					"piece",
					"jigsaw",
					"puzzle",
					"puzzle piece",
					"interlocking"
				],
				u: "1f9e9",
				a: "11"
			},
			{
				n: [
					"toy",
					"plush",
					"stuffed",
					"plaything",
					"teddy bear"
				],
				u: "1f9f8",
				a: "11"
			},
			{
				n: [
					"party",
					"piñata",
					"celebration"
				],
				u: "1fa85",
				a: "13"
			},
			{
				n: [
					"dance",
					"disco",
					"party",
					"glitter",
					"mirror ball"
				],
				u: "1faa9",
				a: "14"
			},
			{
				n: [
					"doll",
					"russia",
					"nesting",
					"nesting dolls"
				],
				u: "1fa86",
				a: "13"
			},
			{
				n: [
					"card",
					"game",
					"spade suit"
				],
				u: "2660-fe0f",
				a: "0.6"
			},
			{
				n: [
					"card",
					"game",
					"heart suit"
				],
				u: "2665-fe0f",
				a: "0.6"
			},
			{
				n: [
					"card",
					"game",
					"diamond suit"
				],
				u: "2666-fe0f",
				a: "0.6"
			},
			{
				n: [
					"card",
					"game",
					"club suit"
				],
				u: "2663-fe0f",
				a: "0.6"
			},
			{
				n: [
					"dupe",
					"chess",
					"chess pawn",
					"expendable"
				],
				u: "265f-fe0f",
				a: "11"
			},
			{
				n: [
					"card",
					"game",
					"joker",
					"wildcard"
				],
				u: "1f0cf",
				a: "0.6"
			},
			{
				n: [
					"red",
					"game",
					"mahjong",
					"mahjong red dragon"
				],
				u: "1f004",
				a: "0.6"
			},
			{
				n: [
					"card",
					"game",
					"flower",
					"playing",
					"japanese",
					"flower playing cards"
				],
				u: "1f3b4",
				a: "0.6"
			},
			{
				n: [
					"art",
					"mask",
					"theater",
					"theatre",
					"performing",
					"performing arts"
				],
				u: "1f3ad",
				a: "0.6"
			},
			{
				n: [
					"art",
					"frame",
					"museum",
					"picture",
					"painting",
					"framed picture"
				],
				u: "1f5bc-fe0f",
				a: "0.7"
			},
			{
				n: [
					"art",
					"museum",
					"palette",
					"painting",
					"artist palette"
				],
				u: "1f3a8",
				a: "0.6"
			},
			{
				n: [
					"spool",
					"thread",
					"needle",
					"sewing",
					"string"
				],
				u: "1f9f5",
				a: "11"
			},
			{
				n: [
					"needle",
					"sewing",
					"sutures",
					"stitches",
					"tailoring",
					"embroidery",
					"sewing needle"
				],
				u: "1faa1",
				a: "13"
			},
			{
				n: [
					"yarn",
					"ball",
					"knit",
					"crochet"
				],
				u: "1f9f6",
				a: "11"
			},
			{
				n: [
					"tie",
					"knot",
					"rope",
					"twine",
					"twist",
					"tangled"
				],
				u: "1faa2",
				a: "13"
			}
		],
		objects: [
			{
				n: [
					"eye",
					"glasses",
					"eyewear",
					"clothing",
					"eyeglasses"
				],
				u: "1f453",
				a: "0.6"
			},
			{
				n: [
					"eye",
					"dark",
					"eyewear",
					"glasses",
					"sunglasses"
				],
				u: "1f576-fe0f",
				a: "0.7"
			},
			{
				n: [
					"goggles",
					"welding",
					"swimming",
					"eye protection"
				],
				u: "1f97d",
				a: "11"
			},
			{
				n: [
					"doctor",
					"lab coat",
					"scientist",
					"experiment"
				],
				u: "1f97c",
				a: "11"
			},
			{
				n: [
					"vest",
					"safety",
					"emergency",
					"safety vest"
				],
				u: "1f9ba",
				a: "12"
			},
			{
				n: [
					"tie",
					"necktie",
					"clothing"
				],
				u: "1f454",
				a: "0.6"
			},
			{
				n: [
					"shirt",
					"tshirt",
					"t shirt",
					"clothing"
				],
				u: "1f455",
				a: "0.6"
			},
			{
				n: [
					"jeans",
					"pants",
					"clothing",
					"trousers"
				],
				u: "1f456",
				a: "0.6"
			},
			{
				n: ["neck", "scarf"],
				u: "1f9e3",
				a: "5"
			},
			{
				n: ["hand", "gloves"],
				u: "1f9e4",
				a: "5"
			},
			{
				n: ["coat", "jacket"],
				u: "1f9e5",
				a: "5"
			},
			{
				n: ["socks", "stocking"],
				u: "1f9e6",
				a: "5"
			},
			{
				n: ["dress", "clothing"],
				u: "1f457",
				a: "0.6"
			},
			{
				n: ["kimono", "clothing"],
				u: "1f458",
				a: "0.6"
			},
			{
				n: [
					"sari",
					"dress",
					"clothing"
				],
				u: "1f97b",
				a: "12"
			},
			{
				n: ["bathing suit", "one piece swimsuit"],
				u: "1fa71",
				a: "12"
			},
			{
				n: [
					"briefs",
					"swimsuit",
					"one piece",
					"underwear",
					"bathing suit"
				],
				u: "1fa72",
				a: "12"
			},
			{
				n: [
					"pants",
					"shorts",
					"underwear",
					"bathing suit"
				],
				u: "1fa73",
				a: "12"
			},
			{
				n: [
					"swim",
					"bikini",
					"clothing"
				],
				u: "1f459",
				a: "0.6"
			},
			{
				n: [
					"woman",
					"clothing",
					"woman’s clothes"
				],
				u: "1f45a",
				a: "0.6"
			},
			{
				n: [
					"fan",
					"hot",
					"shy",
					"dance",
					"cooling",
					"flutter",
					"folding hand fan"
				],
				u: "1faad",
				a: "15"
			},
			{
				n: [
					"coin",
					"purse",
					"clothing"
				],
				u: "1f45b",
				a: "0.6"
			},
			{
				n: [
					"bag",
					"purse",
					"handbag",
					"clothing"
				],
				u: "1f45c",
				a: "0.6"
			},
			{
				n: [
					"bag",
					"pouch",
					"clothing",
					"clutch bag"
				],
				u: "1f45d",
				a: "0.6"
			},
			{
				n: [
					"bag",
					"hotel",
					"shopping",
					"shopping bags"
				],
				u: "1f6cd-fe0f",
				a: "0.7"
			},
			{
				n: [
					"bag",
					"school",
					"satchel",
					"backpack",
					"rucksack"
				],
				u: "1f392",
				a: "0.6"
			},
			{
				n: [
					"zōri",
					"thongs",
					"sandals",
					"thong sandal",
					"beach sandals",
					"thong sandals"
				],
				u: "1fa74",
				a: "13"
			},
			{
				n: [
					"man",
					"shoe",
					"clothing",
					"man’s shoe"
				],
				u: "1f45e",
				a: "0.6"
			},
			{
				n: [
					"shoe",
					"sneaker",
					"athletic",
					"clothing",
					"running shoe"
				],
				u: "1f45f",
				a: "0.6"
			},
			{
				n: [
					"boot",
					"hiking",
					"camping",
					"hiking boot",
					"backpacking"
				],
				u: "1f97e",
				a: "11"
			},
			{
				n: [
					"slip on",
					"slipper",
					"flat shoe",
					"ballet flat"
				],
				u: "1f97f",
				a: "11"
			},
			{
				n: [
					"heel",
					"shoe",
					"woman",
					"clothing",
					"high heeled shoe"
				],
				u: "1f460",
				a: "0.6"
			},
			{
				n: [
					"shoe",
					"woman",
					"sandal",
					"clothing",
					"woman’s sandal"
				],
				u: "1f461",
				a: "0.6"
			},
			{
				n: [
					"dance",
					"ballet",
					"ballet shoes"
				],
				u: "1fa70",
				a: "12"
			},
			{
				n: [
					"boot",
					"shoe",
					"woman",
					"clothing",
					"woman’s boot"
				],
				u: "1f462",
				a: "0.6"
			},
			{
				n: [
					"afro",
					"comb",
					"hair",
					"pick",
					"hair pick"
				],
				u: "1faae",
				a: "15"
			},
			{
				n: [
					"king",
					"crown",
					"queen",
					"clothing"
				],
				u: "1f451",
				a: "0.6"
			},
			{
				n: [
					"hat",
					"woman",
					"clothing",
					"woman’s hat"
				],
				u: "1f452",
				a: "0.6"
			},
			{
				n: [
					"hat",
					"top",
					"tophat",
					"top hat",
					"clothing"
				],
				u: "1f3a9",
				a: "0.6"
			},
			{
				n: [
					"cap",
					"hat",
					"clothing",
					"graduation",
					"celebration",
					"graduation cap"
				],
				u: "1f393",
				a: "0.6"
			},
			{
				n: ["billed cap", "baseball cap"],
				u: "1f9e2",
				a: "5"
			},
			{
				n: [
					"army",
					"helmet",
					"soldier",
					"warrior",
					"military",
					"military helmet"
				],
				u: "1fa96",
				a: "13"
			},
			{
				n: [
					"aid",
					"hat",
					"face",
					"cross",
					"helmet",
					"rescue worker’s helmet"
				],
				u: "26d1-fe0f",
				a: "0.7"
			},
			{
				n: [
					"beads",
					"prayer",
					"clothing",
					"necklace",
					"religion",
					"prayer beads"
				],
				u: "1f4ff",
				a: "1"
			},
			{
				n: [
					"makeup",
					"lipstick",
					"cosmetics"
				],
				u: "1f484",
				a: "0.6"
			},
			{
				n: ["ring", "diamond"],
				u: "1f48d",
				a: "0.6"
			},
			{
				n: [
					"gem",
					"jewel",
					"diamond",
					"gem stone"
				],
				u: "1f48e",
				a: "0.6"
			},
			{
				n: [
					"mute",
					"quiet",
					"silent",
					"speaker",
					"muted speaker"
				],
				u: "1f507",
				a: "1"
			},
			{
				n: ["soft", "speaker low volume"],
				u: "1f508",
				a: "0.7"
			},
			{
				n: ["medium", "speaker medium volume"],
				u: "1f509",
				a: "1"
			},
			{
				n: ["loud", "speaker high volume"],
				u: "1f50a",
				a: "0.6"
			},
			{
				n: [
					"loud",
					"loudspeaker",
					"public address"
				],
				u: "1f4e2",
				a: "0.6"
			},
			{
				n: ["cheering", "megaphone"],
				u: "1f4e3",
				a: "0.6"
			},
			{
				n: [
					"horn",
					"post",
					"postal",
					"postal horn"
				],
				u: "1f4ef",
				a: "1"
			},
			{
				n: ["bell"],
				u: "1f514",
				a: "0.6"
			},
			{
				n: [
					"bell",
					"mute",
					"quiet",
					"silent",
					"forbidden",
					"bell with slash"
				],
				u: "1f515",
				a: "1"
			},
			{
				n: [
					"music",
					"score",
					"musical score"
				],
				u: "1f3bc",
				a: "0.6"
			},
			{
				n: [
					"note",
					"music",
					"musical note"
				],
				u: "1f3b5",
				a: "0.6"
			},
			{
				n: [
					"note",
					"music",
					"notes",
					"musical notes"
				],
				u: "1f3b6",
				a: "0.6"
			},
			{
				n: [
					"mic",
					"music",
					"studio",
					"microphone",
					"studio microphone"
				],
				u: "1f399-fe0f",
				a: "0.7"
			},
			{
				n: [
					"level",
					"music",
					"slider",
					"level slider"
				],
				u: "1f39a-fe0f",
				a: "0.7"
			},
			{
				n: [
					"knobs",
					"music",
					"control",
					"control knobs"
				],
				u: "1f39b-fe0f",
				a: "0.7"
			},
			{
				n: [
					"mic",
					"karaoke",
					"microphone"
				],
				u: "1f3a4",
				a: "0.6"
			},
			{
				n: ["earbud", "headphone"],
				u: "1f3a7",
				a: "0.6"
			},
			{
				n: ["radio", "video"],
				u: "1f4fb",
				a: "0.6"
			},
			{
				n: [
					"sax",
					"music",
					"saxophone",
					"instrument"
				],
				u: "1f3b7",
				a: "0.6"
			},
			{
				n: [
					"accordion",
					"concertina",
					"squeeze box"
				],
				u: "1fa97",
				a: "13"
			},
			{
				n: [
					"music",
					"guitar",
					"instrument"
				],
				u: "1f3b8",
				a: "0.6"
			},
			{
				n: [
					"music",
					"piano",
					"keyboard",
					"instrument",
					"musical keyboard"
				],
				u: "1f3b9",
				a: "0.6"
			},
			{
				n: [
					"music",
					"trumpet",
					"instrument"
				],
				u: "1f3ba",
				a: "0.6"
			},
			{
				n: [
					"music",
					"violin",
					"instrument"
				],
				u: "1f3bb",
				a: "0.6"
			},
			{
				n: [
					"banjo",
					"music",
					"stringed"
				],
				u: "1fa95",
				a: "12"
			},
			{
				n: [
					"drum",
					"music",
					"drumsticks"
				],
				u: "1f941",
				a: "3"
			},
			{
				n: [
					"beat",
					"drum",
					"conga",
					"rhythm",
					"long drum"
				],
				u: "1fa98",
				a: "13"
			},
			{
				n: [
					"music",
					"shake",
					"rattle",
					"maracas",
					"instrument",
					"percussion"
				],
				u: "1fa87",
				a: "15"
			},
			{
				n: [
					"fife",
					"pipe",
					"flute",
					"music",
					"recorder",
					"woodwind"
				],
				u: "1fa88",
				a: "15"
			},
			{
				n: [
					"cell",
					"phone",
					"mobile",
					"telephone",
					"mobile phone"
				],
				u: "1f4f1",
				a: "0.6"
			},
			{
				n: [
					"cell",
					"arrow",
					"phone",
					"mobile",
					"receive",
					"mobile phone with arrow"
				],
				u: "1f4f2",
				a: "0.6"
			},
			{
				n: ["phone", "telephone"],
				u: "260e-fe0f",
				a: "0.6"
			},
			{
				n: [
					"phone",
					"receiver",
					"telephone",
					"telephone receiver"
				],
				u: "1f4de",
				a: "0.6"
			},
			{
				n: ["pager"],
				u: "1f4df",
				a: "0.6"
			},
			{
				n: ["fax", "fax machine"],
				u: "1f4e0",
				a: "0.6"
			},
			{
				n: ["battery"],
				u: "1f50b",
				a: "0.6"
			},
			{
				n: [
					"electronic",
					"low energy",
					"low battery"
				],
				u: "1faab",
				a: "14"
			},
			{
				n: [
					"plug",
					"electric",
					"electricity",
					"electric plug"
				],
				u: "1f50c",
				a: "0.6"
			},
			{
				n: [
					"pc",
					"laptop",
					"computer",
					"personal"
				],
				u: "1f4bb",
				a: "0.6"
			},
			{
				n: [
					"desktop",
					"computer",
					"desktop computer"
				],
				u: "1f5a5-fe0f",
				a: "0.7"
			},
			{
				n: ["printer", "computer"],
				u: "1f5a8-fe0f",
				a: "0.7"
			},
			{
				n: ["keyboard", "computer"],
				u: "2328-fe0f",
				a: "1"
			},
			{
				n: ["computer", "computer mouse"],
				u: "1f5b1-fe0f",
				a: "0.7"
			},
			{
				n: ["computer", "trackball"],
				u: "1f5b2-fe0f",
				a: "0.7"
			},
			{
				n: [
					"disk",
					"optical",
					"computer",
					"minidisk",
					"computer disk"
				],
				u: "1f4bd",
				a: "0.6"
			},
			{
				n: [
					"disk",
					"floppy",
					"computer",
					"floppy disk"
				],
				u: "1f4be",
				a: "0.6"
			},
			{
				n: [
					"cd",
					"disk",
					"optical",
					"computer",
					"optical disk"
				],
				u: "1f4bf",
				a: "0.6"
			},
			{
				n: [
					"dvd",
					"disk",
					"blu ray",
					"optical",
					"computer"
				],
				u: "1f4c0",
				a: "0.6"
			},
			{
				n: ["abacus", "calculation"],
				u: "1f9ee",
				a: "11"
			},
			{
				n: [
					"movie",
					"camera",
					"cinema",
					"movie camera"
				],
				u: "1f3a5",
				a: "0.6"
			},
			{
				n: [
					"film",
					"movie",
					"cinema",
					"frames",
					"film frames"
				],
				u: "1f39e-fe0f",
				a: "0.7"
			},
			{
				n: [
					"film",
					"movie",
					"video",
					"cinema",
					"projector",
					"film projector"
				],
				u: "1f4fd-fe0f",
				a: "0.7"
			},
			{
				n: [
					"movie",
					"clapper",
					"clapper board"
				],
				u: "1f3ac",
				a: "0.6"
			},
			{
				n: [
					"tv",
					"video",
					"television"
				],
				u: "1f4fa",
				a: "0.6"
			},
			{
				n: ["video", "camera"],
				u: "1f4f7",
				a: "0.6"
			},
			{
				n: [
					"flash",
					"video",
					"camera",
					"camera with flash"
				],
				u: "1f4f8",
				a: "1"
			},
			{
				n: [
					"video",
					"camera",
					"video camera"
				],
				u: "1f4f9",
				a: "0.6"
			},
			{
				n: [
					"vhs",
					"tape",
					"video",
					"videocassette"
				],
				u: "1f4fc",
				a: "0.6"
			},
			{
				n: [
					"tool",
					"glass",
					"search",
					"magnifying",
					"magnifying glass tilted left"
				],
				u: "1f50d",
				a: "0.6"
			},
			{
				n: [
					"tool",
					"glass",
					"search",
					"magnifying",
					"magnifying glass tilted right"
				],
				u: "1f50e",
				a: "0.6"
			},
			{
				n: ["light", "candle"],
				u: "1f56f-fe0f",
				a: "0.7"
			},
			{
				n: [
					"bulb",
					"idea",
					"comic",
					"light",
					"electric",
					"light bulb"
				],
				u: "1f4a1",
				a: "0.6"
			},
			{
				n: [
					"tool",
					"light",
					"torch",
					"electric",
					"flashlight"
				],
				u: "1f526",
				a: "0.6"
			},
			{
				n: [
					"bar",
					"red",
					"light",
					"lantern",
					"red paper lantern"
				],
				u: "1f3ee",
				a: "0.6"
			},
			{
				n: [
					"oil",
					"diya",
					"lamp",
					"diya lamp"
				],
				u: "1fa94",
				a: "12"
			},
			{
				n: [
					"book",
					"cover",
					"notebook",
					"decorated",
					"notebook with decorative cover"
				],
				u: "1f4d4",
				a: "0.6"
			},
			{
				n: [
					"book",
					"closed",
					"closed book"
				],
				u: "1f4d5",
				a: "0.6"
			},
			{
				n: [
					"book",
					"open",
					"open book"
				],
				u: "1f4d6",
				a: "0.6"
			},
			{
				n: [
					"book",
					"green",
					"green book"
				],
				u: "1f4d7",
				a: "0.6"
			},
			{
				n: [
					"blue",
					"book",
					"blue book"
				],
				u: "1f4d8",
				a: "0.6"
			},
			{
				n: [
					"book",
					"orange",
					"orange book"
				],
				u: "1f4d9",
				a: "0.6"
			},
			{
				n: ["book", "books"],
				u: "1f4da",
				a: "0.6"
			},
			{
				n: ["notebook"],
				u: "1f4d3",
				a: "0.6"
			},
			{
				n: ["ledger", "notebook"],
				u: "1f4d2",
				a: "0.6"
			},
			{
				n: [
					"curl",
					"page",
					"document",
					"page with curl"
				],
				u: "1f4c3",
				a: "0.6"
			},
			{
				n: ["paper", "scroll"],
				u: "1f4dc",
				a: "0.6"
			},
			{
				n: [
					"page",
					"document",
					"page facing up"
				],
				u: "1f4c4",
				a: "0.6"
			},
			{
				n: [
					"news",
					"paper",
					"newspaper"
				],
				u: "1f4f0",
				a: "0.6"
			},
			{
				n: [
					"news",
					"paper",
					"rolled",
					"newspaper",
					"rolled up newspaper"
				],
				u: "1f5de-fe0f",
				a: "0.7"
			},
			{
				n: [
					"mark",
					"tabs",
					"marker",
					"bookmark",
					"bookmark tabs"
				],
				u: "1f4d1",
				a: "0.6"
			},
			{
				n: ["mark", "bookmark"],
				u: "1f516",
				a: "0.6"
			},
			{
				n: ["label"],
				u: "1f3f7-fe0f",
				a: "0.7"
			},
			{
				n: [
					"bag",
					"money",
					"dollar",
					"moneybag",
					"money bag"
				],
				u: "1f4b0",
				a: "0.6"
			},
			{
				n: [
					"coin",
					"gold",
					"metal",
					"money",
					"silver",
					"treasure"
				],
				u: "1fa99",
				a: "13"
			},
			{
				n: [
					"yen",
					"bill",
					"note",
					"money",
					"banknote",
					"currency",
					"yen banknote"
				],
				u: "1f4b4",
				a: "0.6"
			},
			{
				n: [
					"bill",
					"note",
					"money",
					"dollar",
					"banknote",
					"currency",
					"dollar banknote"
				],
				u: "1f4b5",
				a: "0.6"
			},
			{
				n: [
					"bill",
					"euro",
					"note",
					"money",
					"banknote",
					"currency",
					"euro banknote"
				],
				u: "1f4b6",
				a: "1"
			},
			{
				n: [
					"bill",
					"note",
					"money",
					"pound",
					"banknote",
					"currency",
					"pound banknote"
				],
				u: "1f4b7",
				a: "1"
			},
			{
				n: [
					"fly",
					"bill",
					"money",
					"wings",
					"banknote",
					"money with wings"
				],
				u: "1f4b8",
				a: "0.6"
			},
			{
				n: [
					"card",
					"money",
					"credit",
					"credit card"
				],
				u: "1f4b3",
				a: "0.6"
			},
			{
				n: [
					"proof",
					"receipt",
					"evidence",
					"accounting",
					"bookkeeping"
				],
				u: "1f9fe",
				a: "11"
			},
			{
				n: [
					"yen",
					"chart",
					"graph",
					"money",
					"growth",
					"chart increasing with yen"
				],
				u: "1f4b9",
				a: "0.6"
			},
			{
				n: [
					"email",
					"letter",
					"envelope"
				],
				u: "2709-fe0f",
				a: "0.6"
			},
			{
				n: [
					"mail",
					"email",
					"e mail",
					"letter"
				],
				u: "1f4e7",
				a: "0.6"
			},
			{
				n: [
					"email",
					"e mail",
					"letter",
					"receive",
					"envelope",
					"incoming",
					"incoming envelope"
				],
				u: "1f4e8",
				a: "0.6"
			},
			{
				n: [
					"arrow",
					"email",
					"e mail",
					"envelope",
					"outgoing",
					"envelope with arrow"
				],
				u: "1f4e9",
				a: "0.6"
			},
			{
				n: [
					"box",
					"mail",
					"sent",
					"tray",
					"letter",
					"outbox",
					"outbox tray"
				],
				u: "1f4e4",
				a: "0.6"
			},
			{
				n: [
					"box",
					"mail",
					"tray",
					"inbox",
					"letter",
					"receive",
					"inbox tray"
				],
				u: "1f4e5",
				a: "0.6"
			},
			{
				n: [
					"box",
					"parcel",
					"package"
				],
				u: "1f4e6",
				a: "0.6"
			},
			{
				n: [
					"mail",
					"closed",
					"mailbox",
					"postbox",
					"closed mailbox with raised flag"
				],
				u: "1f4eb",
				a: "0.6"
			},
			{
				n: [
					"mail",
					"closed",
					"lowered",
					"mailbox",
					"postbox",
					"closed mailbox with lowered flag"
				],
				u: "1f4ea",
				a: "0.6"
			},
			{
				n: [
					"mail",
					"open",
					"mailbox",
					"postbox",
					"open mailbox with raised flag"
				],
				u: "1f4ec",
				a: "0.7"
			},
			{
				n: [
					"mail",
					"open",
					"lowered",
					"mailbox",
					"postbox",
					"open mailbox with lowered flag"
				],
				u: "1f4ed",
				a: "0.7"
			},
			{
				n: [
					"mail",
					"postbox",
					"mailbox"
				],
				u: "1f4ee",
				a: "0.6"
			},
			{
				n: [
					"box",
					"ballot",
					"ballot box with ballot"
				],
				u: "1f5f3-fe0f",
				a: "0.7"
			},
			{
				n: ["pencil"],
				u: "270f-fe0f",
				a: "0.6"
			},
			{
				n: [
					"nib",
					"pen",
					"black nib"
				],
				u: "2712-fe0f",
				a: "0.6"
			},
			{
				n: [
					"pen",
					"fountain",
					"fountain pen"
				],
				u: "1f58b-fe0f",
				a: "0.7"
			},
			{
				n: ["pen", "ballpoint"],
				u: "1f58a-fe0f",
				a: "0.7"
			},
			{
				n: ["painting", "paintbrush"],
				u: "1f58c-fe0f",
				a: "0.7"
			},
			{
				n: ["crayon"],
				u: "1f58d-fe0f",
				a: "0.7"
			},
			{
				n: ["memo", "pencil"],
				u: "1f4dd",
				a: "0.6"
			},
			{
				n: ["briefcase"],
				u: "1f4bc",
				a: "0.6"
			},
			{
				n: [
					"file",
					"folder",
					"file folder"
				],
				u: "1f4c1",
				a: "0.6"
			},
			{
				n: [
					"file",
					"open",
					"folder",
					"open file folder"
				],
				u: "1f4c2",
				a: "0.6"
			},
			{
				n: [
					"card",
					"index",
					"dividers",
					"card index dividers"
				],
				u: "1f5c2-fe0f",
				a: "0.7"
			},
			{
				n: ["date", "calendar"],
				u: "1f4c5",
				a: "0.6"
			},
			{
				n: ["calendar", "tear off calendar"],
				u: "1f4c6",
				a: "0.6"
			},
			{
				n: [
					"pad",
					"note",
					"spiral",
					"spiral notepad"
				],
				u: "1f5d2-fe0f",
				a: "0.7"
			},
			{
				n: [
					"pad",
					"spiral",
					"calendar",
					"spiral calendar"
				],
				u: "1f5d3-fe0f",
				a: "0.7"
			},
			{
				n: [
					"card",
					"index",
					"rolodex",
					"card index"
				],
				u: "1f4c7",
				a: "0.6"
			},
			{
				n: [
					"chart",
					"graph",
					"trend",
					"growth",
					"upward",
					"chart increasing"
				],
				u: "1f4c8",
				a: "0.6"
			},
			{
				n: [
					"down",
					"chart",
					"graph",
					"trend",
					"chart decreasing"
				],
				u: "1f4c9",
				a: "0.6"
			},
			{
				n: [
					"bar",
					"chart",
					"graph",
					"bar chart"
				],
				u: "1f4ca",
				a: "0.6"
			},
			{
				n: ["clipboard"],
				u: "1f4cb",
				a: "0.6"
			},
			{
				n: ["pin", "pushpin"],
				u: "1f4cc",
				a: "0.6"
			},
			{
				n: [
					"pin",
					"pushpin",
					"round pushpin"
				],
				u: "1f4cd",
				a: "0.6"
			},
			{
				n: ["paperclip"],
				u: "1f4ce",
				a: "0.6"
			},
			{
				n: [
					"link",
					"paperclip",
					"linked paperclips"
				],
				u: "1f587-fe0f",
				a: "0.7"
			},
			{
				n: [
					"ruler",
					"straight edge",
					"straight ruler"
				],
				u: "1f4cf",
				a: "0.6"
			},
			{
				n: [
					"set",
					"ruler",
					"triangle",
					"triangular ruler"
				],
				u: "1f4d0",
				a: "0.6"
			},
			{
				n: [
					"tool",
					"cutting",
					"scissors"
				],
				u: "2702-fe0f",
				a: "0.6"
			},
			{
				n: [
					"box",
					"card",
					"file",
					"card file box"
				],
				u: "1f5c3-fe0f",
				a: "0.7"
			},
			{
				n: [
					"file",
					"filing",
					"cabinet",
					"file cabinet"
				],
				u: "1f5c4-fe0f",
				a: "0.7"
			},
			{
				n: ["wastebasket"],
				u: "1f5d1-fe0f",
				a: "0.7"
			},
			{
				n: ["locked", "closed"],
				u: "1f512",
				a: "0.6"
			},
			{
				n: [
					"lock",
					"open",
					"unlock",
					"unlocked"
				],
				u: "1f513",
				a: "0.6"
			},
			{
				n: [
					"ink",
					"nib",
					"pen",
					"lock",
					"privacy",
					"locked with pen"
				],
				u: "1f50f",
				a: "0.6"
			},
			{
				n: [
					"key",
					"lock",
					"closed",
					"secure",
					"locked with key"
				],
				u: "1f510",
				a: "0.6"
			},
			{
				n: [
					"key",
					"lock",
					"password"
				],
				u: "1f511",
				a: "0.6"
			},
			{
				n: [
					"key",
					"old",
					"clue",
					"lock",
					"old key"
				],
				u: "1f5dd-fe0f",
				a: "0.7"
			},
			{
				n: ["tool", "hammer"],
				u: "1f528",
				a: "0.6"
			},
			{
				n: [
					"axe",
					"chop",
					"wood",
					"split",
					"hatchet"
				],
				u: "1fa93",
				a: "12"
			},
			{
				n: [
					"pick",
					"tool",
					"mining"
				],
				u: "26cf-fe0f",
				a: "0.7"
			},
			{
				n: [
					"pick",
					"tool",
					"hammer",
					"hammer and pick"
				],
				u: "2692-fe0f",
				a: "1"
			},
			{
				n: [
					"tool",
					"hammer",
					"wrench",
					"spanner",
					"hammer and wrench"
				],
				u: "1f6e0-fe0f",
				a: "0.7"
			},
			{
				n: [
					"knife",
					"dagger",
					"weapon"
				],
				u: "1f5e1-fe0f",
				a: "0.7"
			},
			{
				n: [
					"swords",
					"weapon",
					"crossed",
					"crossed swords"
				],
				u: "2694-fe0f",
				a: "1"
			},
			{
				n: ["bomb", "comic"],
				u: "1f4a3",
				a: "0.6"
			},
			{
				n: [
					"rebound",
					"boomerang",
					"repercussion"
				],
				u: "1fa83",
				a: "13"
			},
			{
				n: [
					"bow",
					"arrow",
					"archer",
					"zodiac",
					"sagittarius",
					"bow and arrow"
				],
				u: "1f3f9",
				a: "1"
			},
			{
				n: ["shield", "weapon"],
				u: "1f6e1-fe0f",
				a: "0.7"
			},
			{
				n: [
					"saw",
					"tool",
					"lumber",
					"carpenter",
					"carpentry saw"
				],
				u: "1fa9a",
				a: "13"
			},
			{
				n: [
					"tool",
					"wrench",
					"spanner"
				],
				u: "1f527",
				a: "0.6"
			},
			{
				n: [
					"tool",
					"screw",
					"screwdriver"
				],
				u: "1fa9b",
				a: "13"
			},
			{
				n: [
					"nut",
					"bolt",
					"tool",
					"nut and bolt"
				],
				u: "1f529",
				a: "0.6"
			},
			{
				n: [
					"cog",
					"gear",
					"tool",
					"cogwheel"
				],
				u: "2699-fe0f",
				a: "1"
			},
			{
				n: [
					"tool",
					"vice",
					"clamp",
					"compress"
				],
				u: "1f5dc-fe0f",
				a: "0.7"
			},
			{
				n: [
					"libra",
					"scale",
					"zodiac",
					"balance",
					"justice",
					"balance scale"
				],
				u: "2696-fe0f",
				a: "1"
			},
			{
				n: [
					"blind",
					"white cane",
					"accessibility"
				],
				u: "1f9af",
				a: "12"
			},
			{
				n: ["link"],
				u: "1f517",
				a: "0.6"
			},
			{
				n: [
					"break",
					"chain",
					"cuffs",
					"freedom",
					"breaking",
					"broken chain"
				],
				u: "26d3-fe0f-200d-1f4a5",
				a: "15.1"
			},
			{
				n: ["chain", "chains"],
				u: "26d3-fe0f",
				a: "0.7"
			},
			{
				n: [
					"hook",
					"catch",
					"crook",
					"curve",
					"ensnare",
					"selling point"
				],
				u: "1fa9d",
				a: "13"
			},
			{
				n: [
					"tool",
					"chest",
					"toolbox",
					"mechanic"
				],
				u: "1f9f0",
				a: "11"
			},
			{
				n: [
					"magnet",
					"magnetic",
					"horseshoe",
					"attraction"
				],
				u: "1f9f2",
				a: "11"
			},
			{
				n: [
					"rung",
					"step",
					"climb",
					"ladder"
				],
				u: "1fa9c",
				a: "13"
			},
			{
				n: [
					"tool",
					"alembic",
					"chemistry"
				],
				u: "2697-fe0f",
				a: "1"
			},
			{
				n: [
					"lab",
					"chemist",
					"science",
					"test tube",
					"chemistry",
					"experiment"
				],
				u: "1f9ea",
				a: "11"
			},
			{
				n: [
					"lab",
					"biology",
					"culture",
					"bacteria",
					"biologist",
					"petri dish"
				],
				u: "1f9eb",
				a: "11"
			},
			{
				n: [
					"dna",
					"gene",
					"life",
					"genetics",
					"biologist",
					"evolution"
				],
				u: "1f9ec",
				a: "11"
			},
			{
				n: [
					"tool",
					"science",
					"microscope"
				],
				u: "1f52c",
				a: "1"
			},
			{
				n: [
					"tool",
					"science",
					"telescope"
				],
				u: "1f52d",
				a: "1"
			},
			{
				n: [
					"dish",
					"antenna",
					"satellite",
					"satellite antenna"
				],
				u: "1f4e1",
				a: "0.6"
			},
			{
				n: [
					"shot",
					"sick",
					"needle",
					"syringe",
					"medicine"
				],
				u: "1f489",
				a: "0.6"
			},
			{
				n: [
					"bleed",
					"injury",
					"medicine",
					"menstruation",
					"drop of blood",
					"blood donation"
				],
				u: "1fa78",
				a: "12"
			},
			{
				n: [
					"pill",
					"sick",
					"doctor",
					"medicine"
				],
				u: "1f48a",
				a: "0.6"
			},
			{
				n: ["bandage", "adhesive bandage"],
				u: "1fa79",
				a: "12"
			},
			{
				n: [
					"cane",
					"hurt",
					"stick",
					"crutch",
					"disability",
					"mobility aid"
				],
				u: "1fa7c",
				a: "14"
			},
			{
				n: [
					"heart",
					"doctor",
					"medicine",
					"stethoscope"
				],
				u: "1fa7a",
				a: "12"
			},
			{
				n: [
					"x ray",
					"bones",
					"doctor",
					"medical",
					"skeleton"
				],
				u: "1fa7b",
				a: "14"
			},
			{
				n: ["door"],
				u: "1f6aa",
				a: "0.6"
			},
			{
				n: [
					"lift",
					"hoist",
					"elevator",
					"accessibility"
				],
				u: "1f6d7",
				a: "13"
			},
			{
				n: [
					"mirror",
					"speculum",
					"reflector",
					"reflection"
				],
				u: "1fa9e",
				a: "13"
			},
			{
				n: [
					"view",
					"frame",
					"window",
					"opening",
					"fresh air",
					"transparent"
				],
				u: "1fa9f",
				a: "13"
			},
			{
				n: [
					"bed",
					"hotel",
					"sleep"
				],
				u: "1f6cf-fe0f",
				a: "0.7"
			},
			{
				n: [
					"lamp",
					"couch",
					"hotel",
					"couch and lamp"
				],
				u: "1f6cb-fe0f",
				a: "0.7"
			},
			{
				n: [
					"sit",
					"seat",
					"chair"
				],
				u: "1fa91",
				a: "12"
			},
			{
				n: ["toilet"],
				u: "1f6bd",
				a: "0.6"
			},
			{
				n: [
					"toilet",
					"plunger",
					"plumber",
					"suction",
					"force cup"
				],
				u: "1faa0",
				a: "13"
			},
			{
				n: ["water", "shower"],
				u: "1f6bf",
				a: "1"
			},
			{
				n: ["bath", "bathtub"],
				u: "1f6c1",
				a: "1"
			},
			{
				n: [
					"bait",
					"trap",
					"snare",
					"mousetrap",
					"mouse trap"
				],
				u: "1faa4",
				a: "13"
			},
			{
				n: [
					"razor",
					"sharp",
					"shave"
				],
				u: "1fa92",
				a: "12"
			},
			{
				n: [
					"lotion",
					"shampoo",
					"sunscreen",
					"moisturizer",
					"lotion bottle"
				],
				u: "1f9f4",
				a: "11"
			},
			{
				n: [
					"diaper",
					"punk rock",
					"safety pin"
				],
				u: "1f9f7",
				a: "11"
			},
			{
				n: [
					"broom",
					"witch",
					"cleaning",
					"sweeping"
				],
				u: "1f9f9",
				a: "11"
			},
			{
				n: [
					"basket",
					"picnic",
					"farming",
					"laundry"
				],
				u: "1f9fa",
				a: "11"
			},
			{
				n: [
					"paper towels",
					"toilet paper",
					"roll of paper"
				],
				u: "1f9fb",
				a: "11"
			},
			{
				n: [
					"vat",
					"cask",
					"pail",
					"bucket"
				],
				u: "1faa3",
				a: "13"
			},
			{
				n: [
					"bar",
					"soap",
					"lather",
					"bathing",
					"cleaning",
					"soapdish"
				],
				u: "1f9fc",
				a: "11"
			},
			{
				n: [
					"burp",
					"soap",
					"clean",
					"bubbles",
					"underwater"
				],
				u: "1fae7",
				a: "14"
			},
			{
				n: [
					"brush",
					"clean",
					"teeth",
					"dental",
					"hygiene",
					"bathroom",
					"toothbrush"
				],
				u: "1faa5",
				a: "13"
			},
			{
				n: [
					"sponge",
					"porous",
					"cleaning",
					"absorbing"
				],
				u: "1f9fd",
				a: "11"
			},
			{
				n: [
					"fire",
					"quench",
					"extinguish",
					"fire extinguisher"
				],
				u: "1f9ef",
				a: "11"
			},
			{
				n: [
					"cart",
					"trolley",
					"shopping",
					"shopping cart"
				],
				u: "1f6d2",
				a: "3"
			},
			{
				n: ["smoking", "cigarette"],
				u: "1f6ac",
				a: "0.6"
			},
			{
				n: ["death", "coffin"],
				u: "26b0-fe0f",
				a: "1"
			},
			{
				n: [
					"grave",
					"cemetery",
					"headstone",
					"graveyard",
					"tombstone"
				],
				u: "1faa6",
				a: "13"
			},
			{
				n: [
					"urn",
					"ashes",
					"death",
					"funeral",
					"funeral urn"
				],
				u: "26b1-fe0f",
				a: "1"
			},
			{
				n: [
					"bead",
					"charm",
					"nazar",
					"evil eye",
					"talisman",
					"nazar amulet"
				],
				u: "1f9ff",
				a: "11"
			},
			{
				n: [
					"hand",
					"mary",
					"hamsa",
					"amulet",
					"fatima",
					"miriam",
					"protection"
				],
				u: "1faac",
				a: "14"
			},
			{
				n: [
					"moai",
					"face",
					"moyai",
					"statue"
				],
				u: "1f5ff",
				a: "0.6"
			},
			{
				n: [
					"sign",
					"picket",
					"placard",
					"protest",
					"demonstration"
				],
				u: "1faa7",
				a: "13"
			},
			{
				n: [
					"id",
					"license",
					"security",
					"credentials",
					"identification card"
				],
				u: "1faaa",
				a: "14"
			}
		],
		symbols: [
			{
				n: [
					"atm",
					"bank",
					"teller",
					"ATM sign",
					"atm sign",
					"automated"
				],
				u: "1f3e7",
				a: "0.6"
			},
			{
				n: [
					"litter",
					"litter bin",
					"litter in bin sign"
				],
				u: "1f6ae",
				a: "1"
			},
			{
				n: [
					"water",
					"potable",
					"drinking",
					"potable water"
				],
				u: "1f6b0",
				a: "1"
			},
			{
				n: ["access", "wheelchair symbol"],
				u: "267f",
				a: "0.6"
			},
			{
				n: [
					"wc",
					"man",
					"toilet",
					"bathroom",
					"lavatory",
					"restroom",
					"men’s room"
				],
				u: "1f6b9",
				a: "0.6"
			},
			{
				n: [
					"wc",
					"woman",
					"toilet",
					"bathroom",
					"lavatory",
					"restroom",
					"women’s room"
				],
				u: "1f6ba",
				a: "0.6"
			},
			{
				n: [
					"wc",
					"toilet",
					"restroom",
					"bathroom",
					"lavatory"
				],
				u: "1f6bb",
				a: "0.6"
			},
			{
				n: [
					"baby",
					"changing",
					"baby symbol"
				],
				u: "1f6bc",
				a: "0.6"
			},
			{
				n: [
					"wc",
					"water",
					"closet",
					"toilet",
					"bathroom",
					"lavatory",
					"restroom",
					"water closet"
				],
				u: "1f6be",
				a: "0.6"
			},
			{
				n: [
					"control",
					"passport",
					"passport control"
				],
				u: "1f6c2",
				a: "1"
			},
			{
				n: ["customs"],
				u: "1f6c3",
				a: "1"
			},
			{
				n: [
					"claim",
					"baggage",
					"baggage claim"
				],
				u: "1f6c4",
				a: "1"
			},
			{
				n: [
					"locker",
					"baggage",
					"luggage",
					"left luggage"
				],
				u: "1f6c5",
				a: "1"
			},
			{
				n: ["warning"],
				u: "26a0-fe0f",
				a: "0.6"
			},
			{
				n: [
					"child",
					"traffic",
					"crossing",
					"pedestrian",
					"children crossing"
				],
				u: "1f6b8",
				a: "1"
			},
			{
				n: [
					"no",
					"not",
					"entry",
					"traffic",
					"no entry",
					"forbidden",
					"prohibited"
				],
				u: "26d4",
				a: "0.6"
			},
			{
				n: [
					"no",
					"not",
					"entry",
					"forbidden",
					"prohibited"
				],
				u: "1f6ab",
				a: "0.6"
			},
			{
				n: [
					"no",
					"bike",
					"bicycle",
					"forbidden",
					"prohibited",
					"no bicycles"
				],
				u: "1f6b3",
				a: "1"
			},
			{
				n: [
					"no",
					"not",
					"smoking",
					"forbidden",
					"no smoking",
					"prohibited"
				],
				u: "1f6ad",
				a: "0.6"
			},
			{
				n: [
					"no",
					"not",
					"litter",
					"forbidden",
					"prohibited",
					"no littering"
				],
				u: "1f6af",
				a: "1"
			},
			{
				n: [
					"water",
					"non potable",
					"non drinking",
					"non potable water"
				],
				u: "1f6b1",
				a: "1"
			},
			{
				n: [
					"no",
					"not",
					"forbidden",
					"pedestrian",
					"prohibited",
					"no pedestrians"
				],
				u: "1f6b7",
				a: "1"
			},
			{
				n: [
					"no",
					"cell",
					"phone",
					"mobile",
					"forbidden",
					"no mobile phones"
				],
				u: "1f4f5",
				a: "1"
			},
			{
				n: [
					"18",
					"eighteen",
					"underage",
					"prohibited",
					"age restriction",
					"no one under eighteen"
				],
				u: "1f51e",
				a: "0.6"
			},
			{
				n: ["sign", "radioactive"],
				u: "2622-fe0f",
				a: "1"
			},
			{
				n: ["sign", "biohazard"],
				u: "2623-fe0f",
				a: "1"
			},
			{
				n: [
					"arrow",
					"north",
					"up arrow",
					"cardinal",
					"direction"
				],
				u: "2b06-fe0f",
				a: "0.6"
			},
			{
				n: [
					"arrow",
					"direction",
					"northeast",
					"intercardinal",
					"up right arrow"
				],
				u: "2197-fe0f",
				a: "0.6"
			},
			{
				n: [
					"east",
					"arrow",
					"cardinal",
					"direction",
					"right arrow"
				],
				u: "27a1-fe0f",
				a: "0.6"
			},
			{
				n: [
					"arrow",
					"direction",
					"southeast",
					"intercardinal",
					"down right arrow"
				],
				u: "2198-fe0f",
				a: "0.6"
			},
			{
				n: [
					"down",
					"arrow",
					"south",
					"cardinal",
					"direction",
					"down arrow"
				],
				u: "2b07-fe0f",
				a: "0.6"
			},
			{
				n: [
					"arrow",
					"direction",
					"southwest",
					"intercardinal",
					"down left arrow"
				],
				u: "2199-fe0f",
				a: "0.6"
			},
			{
				n: [
					"west",
					"arrow",
					"cardinal",
					"direction",
					"left arrow"
				],
				u: "2b05-fe0f",
				a: "0.6"
			},
			{
				n: [
					"arrow",
					"direction",
					"northwest",
					"up left arrow",
					"intercardinal"
				],
				u: "2196-fe0f",
				a: "0.6"
			},
			{
				n: ["arrow", "up down arrow"],
				u: "2195-fe0f",
				a: "0.6"
			},
			{
				n: ["arrow", "left right arrow"],
				u: "2194-fe0f",
				a: "0.6"
			},
			{
				n: ["arrow", "right arrow curving left"],
				u: "21a9-fe0f",
				a: "0.6"
			},
			{
				n: ["arrow", "left arrow curving right"],
				u: "21aa-fe0f",
				a: "0.6"
			},
			{
				n: ["arrow", "right arrow curving up"],
				u: "2934-fe0f",
				a: "0.6"
			},
			{
				n: [
					"down",
					"arrow",
					"right arrow curving down"
				],
				u: "2935-fe0f",
				a: "0.6"
			},
			{
				n: [
					"arrow",
					"reload",
					"clockwise",
					"clockwise vertical arrows"
				],
				u: "1f503",
				a: "0.6"
			},
			{
				n: [
					"arrow",
					"withershins",
					"anticlockwise",
					"counterclockwise",
					"counterclockwise arrows button"
				],
				u: "1f504",
				a: "1"
			},
			{
				n: [
					"back",
					"arrow",
					"BACK arrow"
				],
				u: "1f519",
				a: "0.6"
			},
			{
				n: [
					"end",
					"arrow",
					"END arrow"
				],
				u: "1f51a",
				a: "0.6"
			},
			{
				n: [
					"on",
					"on!",
					"mark",
					"arrow",
					"ON! arrow"
				],
				u: "1f51b",
				a: "0.6"
			},
			{
				n: [
					"soon",
					"arrow",
					"SOON arrow"
				],
				u: "1f51c",
				a: "0.6"
			},
			{
				n: [
					"up",
					"top",
					"arrow",
					"TOP arrow"
				],
				u: "1f51d",
				a: "0.6"
			},
			{
				n: [
					"worship",
					"religion",
					"place of worship"
				],
				u: "1f6d0",
				a: "1"
			},
			{
				n: [
					"atom",
					"atheist",
					"atom symbol"
				],
				u: "269b-fe0f",
				a: "1"
			},
			{
				n: [
					"om",
					"hindu",
					"religion"
				],
				u: "1f549-fe0f",
				a: "0.7"
			},
			{
				n: [
					"jew",
					"star",
					"david",
					"jewish",
					"religion",
					"star of David",
					"star of david"
				],
				u: "2721-fe0f",
				a: "0.7"
			},
			{
				n: [
					"wheel",
					"dharma",
					"buddhist",
					"religion",
					"wheel of dharma"
				],
				u: "2638-fe0f",
				a: "0.7"
			},
			{
				n: [
					"tao",
					"yin",
					"yang",
					"taoist",
					"yin yang",
					"religion"
				],
				u: "262f-fe0f",
				a: "0.7"
			},
			{
				n: [
					"cross",
					"religion",
					"christian",
					"latin cross"
				],
				u: "271d-fe0f",
				a: "0.7"
			},
			{
				n: [
					"cross",
					"religion",
					"christian",
					"orthodox cross"
				],
				u: "2626-fe0f",
				a: "1"
			},
			{
				n: [
					"islam",
					"muslim",
					"religion",
					"star and crescent"
				],
				u: "262a-fe0f",
				a: "0.7"
			},
			{
				n: ["peace", "peace symbol"],
				u: "262e-fe0f",
				a: "1"
			},
			{
				n: [
					"menorah",
					"religion",
					"candelabrum",
					"candlestick"
				],
				u: "1f54e",
				a: "1"
			},
			{
				n: [
					"star",
					"fortune",
					"dotted six pointed star"
				],
				u: "1f52f",
				a: "0.6"
			},
			{
				n: [
					"sikh",
					"khanda",
					"religion"
				],
				u: "1faaf",
				a: "15"
			},
			{
				n: [
					"ram",
					"Aries",
					"aries",
					"zodiac"
				],
				u: "2648",
				a: "0.6"
			},
			{
				n: [
					"ox",
					"bull",
					"Taurus",
					"taurus",
					"zodiac"
				],
				u: "2649",
				a: "0.6"
			},
			{
				n: [
					"twins",
					"Gemini",
					"gemini",
					"zodiac"
				],
				u: "264a",
				a: "0.6"
			},
			{
				n: [
					"crab",
					"Cancer",
					"cancer",
					"zodiac"
				],
				u: "264b",
				a: "0.6"
			},
			{
				n: [
					"Leo",
					"leo",
					"lion",
					"zodiac"
				],
				u: "264c",
				a: "0.6"
			},
			{
				n: [
					"Virgo",
					"virgo",
					"zodiac"
				],
				u: "264d",
				a: "0.6"
			},
			{
				n: [
					"Libra",
					"libra",
					"scales",
					"zodiac",
					"balance",
					"justice"
				],
				u: "264e",
				a: "0.6"
			},
			{
				n: [
					"zodiac",
					"Scorpio",
					"scorpio",
					"scorpion",
					"scorpius"
				],
				u: "264f",
				a: "0.6"
			},
			{
				n: [
					"archer",
					"zodiac",
					"Sagittarius",
					"sagittarius"
				],
				u: "2650",
				a: "0.6"
			},
			{
				n: [
					"goat",
					"zodiac",
					"Capricorn",
					"capricorn"
				],
				u: "2651",
				a: "0.6"
			},
			{
				n: [
					"water",
					"bearer",
					"zodiac",
					"Aquarius",
					"aquarius"
				],
				u: "2652",
				a: "0.6"
			},
			{
				n: [
					"fish",
					"Pisces",
					"pisces",
					"zodiac"
				],
				u: "2653",
				a: "0.6"
			},
			{
				n: [
					"snake",
					"bearer",
					"zodiac",
					"serpent",
					"Ophiuchus",
					"ophiuchus"
				],
				u: "26ce",
				a: "0.6"
			},
			{
				n: [
					"arrow",
					"crossed",
					"shuffle tracks button"
				],
				u: "1f500",
				a: "1"
			},
			{
				n: [
					"arrow",
					"repeat",
					"clockwise",
					"repeat button"
				],
				u: "1f501",
				a: "1"
			},
			{
				n: [
					"once",
					"arrow",
					"clockwise",
					"repeat single button"
				],
				u: "1f502",
				a: "1"
			},
			{
				n: [
					"play",
					"arrow",
					"right",
					"triangle",
					"play button"
				],
				u: "25b6-fe0f",
				a: "0.6"
			},
			{
				n: [
					"fast",
					"arrow",
					"double",
					"forward",
					"fast forward button"
				],
				u: "23e9",
				a: "0.6"
			},
			{
				n: [
					"arrow",
					"triangle",
					"next scene",
					"next track",
					"next track button"
				],
				u: "23ed-fe0f",
				a: "0.7"
			},
			{
				n: [
					"play",
					"arrow",
					"pause",
					"right",
					"triangle",
					"play or pause button"
				],
				u: "23ef-fe0f",
				a: "1"
			},
			{
				n: [
					"left",
					"arrow",
					"reverse",
					"triangle",
					"reverse button"
				],
				u: "25c0-fe0f",
				a: "0.6"
			},
			{
				n: [
					"arrow",
					"double",
					"rewind",
					"fast reverse button"
				],
				u: "23ea",
				a: "0.6"
			},
			{
				n: [
					"arrow",
					"triangle",
					"previous scene",
					"previous track",
					"last track button"
				],
				u: "23ee-fe0f",
				a: "0.7"
			},
			{
				n: [
					"arrow",
					"button",
					"upwards button"
				],
				u: "1f53c",
				a: "0.6"
			},
			{
				n: [
					"arrow",
					"double",
					"fast up button"
				],
				u: "23eb",
				a: "0.6"
			},
			{
				n: [
					"down",
					"arrow",
					"button",
					"downwards button"
				],
				u: "1f53d",
				a: "0.6"
			},
			{
				n: [
					"down",
					"arrow",
					"double",
					"fast down button"
				],
				u: "23ec",
				a: "0.6"
			},
			{
				n: [
					"bar",
					"pause",
					"double",
					"vertical",
					"pause button"
				],
				u: "23f8-fe0f",
				a: "0.7"
			},
			{
				n: [
					"stop",
					"square",
					"stop button"
				],
				u: "23f9-fe0f",
				a: "0.7"
			},
			{
				n: [
					"circle",
					"record",
					"record button"
				],
				u: "23fa-fe0f",
				a: "0.7"
			},
			{
				n: ["eject", "eject button"],
				u: "23cf-fe0f",
				a: "1"
			},
			{
				n: [
					"film",
					"movie",
					"cinema",
					"camera"
				],
				u: "1f3a6",
				a: "0.6"
			},
			{
				n: [
					"dim",
					"low",
					"dim button",
					"brightness"
				],
				u: "1f505",
				a: "1"
			},
			{
				n: [
					"bright",
					"brightness",
					"bright button"
				],
				u: "1f506",
				a: "1"
			},
			{
				n: [
					"bar",
					"cell",
					"phone",
					"mobile",
					"antenna",
					"antenna bars"
				],
				u: "1f4f6",
				a: "0.6"
			},
			{
				n: [
					"wifi",
					"wi fi",
					"network",
					"wireless",
					"computer",
					"internet"
				],
				u: "1f6dc",
				a: "15"
			},
			{
				n: [
					"cell",
					"mode",
					"phone",
					"mobile",
					"telephone",
					"vibration",
					"vibration mode"
				],
				u: "1f4f3",
				a: "0.6"
			},
			{
				n: [
					"off",
					"cell",
					"phone",
					"mobile",
					"telephone",
					"mobile phone off"
				],
				u: "1f4f4",
				a: "0.6"
			},
			{
				n: ["woman", "female sign"],
				u: "2640-fe0f",
				a: "4"
			},
			{
				n: ["man", "male sign"],
				u: "2642-fe0f",
				a: "4"
			},
			{
				n: ["transgender", "transgender symbol"],
				u: "26a7-fe0f",
				a: "13"
			},
			{
				n: [
					"x",
					"×",
					"sign",
					"cancel",
					"multiply",
					"multiplication"
				],
				u: "2716-fe0f",
				a: "0.6"
			},
			{
				n: [
					"+",
					"plus",
					"math",
					"sign"
				],
				u: "2795",
				a: "0.6"
			},
			{
				n: [
					" ",
					"−",
					"math",
					"sign",
					"minus"
				],
				u: "2796",
				a: "0.6"
			},
			{
				n: [
					"÷",
					"math",
					"sign",
					"divide",
					"division"
				],
				u: "2797",
				a: "0.6"
			},
			{
				n: [
					"math",
					"equality",
					"heavy equals sign"
				],
				u: "1f7f0",
				a: "14"
			},
			{
				n: [
					"forever",
					"infinity",
					"unbounded",
					"universal"
				],
				u: "267e-fe0f",
				a: "11"
			},
			{
				n: [
					"!",
					"!!",
					"mark",
					"bangbang",
					"exclamation",
					"double exclamation mark"
				],
				u: "203c-fe0f",
				a: "0.6"
			},
			{
				n: [
					"!",
					"?",
					"!?",
					"mark",
					"question",
					"exclamation",
					"interrobang",
					"punctuation",
					"exclamation question mark"
				],
				u: "2049-fe0f",
				a: "0.6"
			},
			{
				n: [
					"?",
					"mark",
					"question",
					"punctuation",
					"red question mark"
				],
				u: "2753",
				a: "0.6"
			},
			{
				n: [
					"?",
					"mark",
					"outlined",
					"question",
					"punctuation",
					"white question mark"
				],
				u: "2754",
				a: "0.6"
			},
			{
				n: [
					"!",
					"mark",
					"outlined",
					"exclamation",
					"punctuation",
					"white exclamation mark"
				],
				u: "2755",
				a: "0.6"
			},
			{
				n: [
					"!",
					"mark",
					"exclamation",
					"punctuation",
					"red exclamation mark"
				],
				u: "2757",
				a: "0.6"
			},
			{
				n: [
					"dash",
					"wavy",
					"wavy dash",
					"punctuation"
				],
				u: "3030-fe0f",
				a: "0.6"
			},
			{
				n: [
					"bank",
					"money",
					"currency",
					"exchange",
					"currency exchange"
				],
				u: "1f4b1",
				a: "0.6"
			},
			{
				n: [
					"money",
					"dollar",
					"currency",
					"heavy dollar sign"
				],
				u: "1f4b2",
				a: "0.6"
			},
			{
				n: [
					"staff",
					"medicine",
					"aesculapius",
					"medical symbol"
				],
				u: "2695-fe0f",
				a: "4"
			},
			{
				n: ["recycle", "recycling symbol"],
				u: "267b-fe0f",
				a: "0.6"
			},
			{
				n: ["fleur de lis"],
				u: "269c-fe0f",
				a: "1"
			},
			{
				n: [
					"ship",
					"tool",
					"anchor",
					"emblem",
					"trident",
					"trident emblem"
				],
				u: "1f531",
				a: "0.6"
			},
			{
				n: [
					"name",
					"badge",
					"name badge"
				],
				u: "1f4db",
				a: "0.6"
			},
			{
				n: [
					"leaf",
					"chevron",
					"beginner",
					"japanese",
					"Japanese symbol for beginner",
					"japanese symbol for beginner"
				],
				u: "1f530",
				a: "0.6"
			},
			{
				n: [
					"o",
					"red",
					"large",
					"circle",
					"hollow red circle"
				],
				u: "2b55",
				a: "0.6"
			},
			{
				n: [
					"✓",
					"mark",
					"check",
					"button",
					"check mark button"
				],
				u: "2705",
				a: "0.6"
			},
			{
				n: [
					"✓",
					"box",
					"check",
					"check box with check"
				],
				u: "2611-fe0f",
				a: "0.6"
			},
			{
				n: [
					"✓",
					"mark",
					"check",
					"check mark"
				],
				u: "2714-fe0f",
				a: "0.6"
			},
			{
				n: [
					"x",
					"×",
					"mark",
					"cross",
					"cancel",
					"multiply",
					"cross mark",
					"multiplication"
				],
				u: "274c",
				a: "0.6"
			},
			{
				n: [
					"x",
					"×",
					"mark",
					"square",
					"cross mark button"
				],
				u: "274e",
				a: "0.6"
			},
			{
				n: [
					"curl",
					"loop",
					"curly loop"
				],
				u: "27b0",
				a: "0.6"
			},
			{
				n: [
					"curl",
					"loop",
					"double",
					"double curly loop"
				],
				u: "27bf",
				a: "1"
			},
			{
				n: [
					"mark",
					"part",
					"part alternation mark"
				],
				u: "303d-fe0f",
				a: "0.6"
			},
			{
				n: [
					"*",
					"asterisk",
					"eight spoked asterisk"
				],
				u: "2733-fe0f",
				a: "0.6"
			},
			{
				n: [
					"*",
					"star",
					"eight pointed star"
				],
				u: "2734-fe0f",
				a: "0.6"
			},
			{
				n: ["*", "sparkle"],
				u: "2747-fe0f",
				a: "0.6"
			},
			{
				n: ["c", "copyright"],
				u: "00a9-fe0f",
				a: "0.6"
			},
			{
				n: ["r", "registered"],
				u: "00ae-fe0f",
				a: "0.6"
			},
			{
				n: [
					"tm",
					"mark",
					"trademark",
					"trade mark"
				],
				u: "2122-fe0f",
				a: "0.6"
			},
			{
				n: ["keycap", "keycap: #"],
				u: "0023-fe0f-20e3",
				a: "0.6"
			},
			{
				n: ["keycap", "keycap: *"],
				u: "002a-fe0f-20e3",
				a: "2"
			},
			{
				n: ["keycap", "keycap: 0"],
				u: "0030-fe0f-20e3",
				a: "0.6"
			},
			{
				n: ["keycap", "keycap: 1"],
				u: "0031-fe0f-20e3",
				a: "0.6"
			},
			{
				n: ["keycap", "keycap: 2"],
				u: "0032-fe0f-20e3",
				a: "0.6"
			},
			{
				n: ["keycap", "keycap: 3"],
				u: "0033-fe0f-20e3",
				a: "0.6"
			},
			{
				n: ["keycap", "keycap: 4"],
				u: "0034-fe0f-20e3",
				a: "0.6"
			},
			{
				n: ["keycap", "keycap: 5"],
				u: "0035-fe0f-20e3",
				a: "0.6"
			},
			{
				n: ["keycap", "keycap: 6"],
				u: "0036-fe0f-20e3",
				a: "0.6"
			},
			{
				n: ["keycap", "keycap: 7"],
				u: "0037-fe0f-20e3",
				a: "0.6"
			},
			{
				n: ["keycap", "keycap: 8"],
				u: "0038-fe0f-20e3",
				a: "0.6"
			},
			{
				n: ["keycap", "keycap: 9"],
				u: "0039-fe0f-20e3",
				a: "0.6"
			},
			{
				n: ["keycap", "keycap: 10"],
				u: "1f51f",
				a: "0.6"
			},
			{
				n: [
					"abcd",
					"input",
					"latin",
					"letters",
					"uppercase",
					"input latin uppercase"
				],
				u: "1f520",
				a: "0.6"
			},
			{
				n: [
					"abcd",
					"input",
					"latin",
					"letters",
					"lowercase",
					"input latin lowercase"
				],
				u: "1f521",
				a: "0.6"
			},
			{
				n: [
					"1234",
					"input",
					"numbers",
					"input numbers"
				],
				u: "1f522",
				a: "0.6"
			},
			{
				n: [
					"〒♪&%",
					"input",
					"input symbols"
				],
				u: "1f523",
				a: "0.6"
			},
			{
				n: [
					"abc",
					"input",
					"latin",
					"letters",
					"alphabet",
					"input latin letters"
				],
				u: "1f524",
				a: "0.6"
			},
			{
				n: [
					"a",
					"blood type",
					"A button (blood type)",
					"a button (blood type)"
				],
				u: "1f170-fe0f",
				a: "0.6"
			},
			{
				n: [
					"ab",
					"blood type",
					"AB button (blood type)",
					"ab button (blood type)"
				],
				u: "1f18e",
				a: "0.6"
			},
			{
				n: [
					"b",
					"blood type",
					"B button (blood type)",
					"b button (blood type)"
				],
				u: "1f171-fe0f",
				a: "0.6"
			},
			{
				n: [
					"cl",
					"CL button",
					"cl button"
				],
				u: "1f191",
				a: "0.6"
			},
			{
				n: [
					"cool",
					"COOL button",
					"cool button"
				],
				u: "1f192",
				a: "0.6"
			},
			{
				n: [
					"free",
					"FREE button",
					"free button"
				],
				u: "1f193",
				a: "0.6"
			},
			{
				n: ["i", "information"],
				u: "2139-fe0f",
				a: "0.6"
			},
			{
				n: [
					"id",
					"identity",
					"ID button",
					"id button"
				],
				u: "1f194",
				a: "0.6"
			},
			{
				n: [
					"m",
					"circle",
					"circled M",
					"circled m"
				],
				u: "24c2-fe0f",
				a: "0.6"
			},
			{
				n: [
					"new",
					"NEW button",
					"new button"
				],
				u: "1f195",
				a: "0.6"
			},
			{
				n: [
					"ng",
					"NG button",
					"ng button"
				],
				u: "1f196",
				a: "0.6"
			},
			{
				n: [
					"o",
					"blood type",
					"O button (blood type)",
					"o button (blood type)"
				],
				u: "1f17e-fe0f",
				a: "0.6"
			},
			{
				n: [
					"ok",
					"OK button",
					"ok button"
				],
				u: "1f197",
				a: "0.6"
			},
			{
				n: [
					"p",
					"parking",
					"P button",
					"p button"
				],
				u: "1f17f-fe0f",
				a: "0.6"
			},
			{
				n: [
					"sos",
					"help",
					"SOS button",
					"sos button"
				],
				u: "1f198",
				a: "0.6"
			},
			{
				n: [
					"up",
					"up!",
					"mark",
					"UP! button",
					"up! button"
				],
				u: "1f199",
				a: "0.6"
			},
			{
				n: [
					"vs",
					"versus",
					"VS button",
					"vs button"
				],
				u: "1f19a",
				a: "0.6"
			},
			{
				n: [
					"ココ",
					"“here”",
					"japanese",
					"katakana",
					"Japanese “here” button",
					"japanese “here” button"
				],
				u: "1f201",
				a: "0.6"
			},
			{
				n: [
					"サ",
					"japanese",
					"katakana",
					"“service charge”",
					"Japanese “service charge” button",
					"japanese “service charge” button"
				],
				u: "1f202-fe0f",
				a: "0.6"
			},
			{
				n: [
					"月",
					"japanese",
					"ideograph",
					"“monthly amount”",
					"Japanese “monthly amount” button",
					"japanese “monthly amount” button"
				],
				u: "1f237-fe0f",
				a: "0.6"
			},
			{
				n: [
					"有",
					"japanese",
					"ideograph",
					"“not free of charge”",
					"Japanese “not free of charge” button",
					"japanese “not free of charge” button"
				],
				u: "1f236",
				a: "0.6"
			},
			{
				n: [
					"指",
					"japanese",
					"ideograph",
					"“reserved”",
					"Japanese “reserved” button",
					"japanese “reserved” button"
				],
				u: "1f22f",
				a: "0.6"
			},
			{
				n: [
					"得",
					"japanese",
					"ideograph",
					"“bargain”",
					"Japanese “bargain” button",
					"japanese “bargain” button"
				],
				u: "1f250",
				a: "0.6"
			},
			{
				n: [
					"割",
					"japanese",
					"ideograph",
					"“discount”",
					"Japanese “discount” button",
					"japanese “discount” button"
				],
				u: "1f239",
				a: "0.6"
			},
			{
				n: [
					"無",
					"japanese",
					"ideograph",
					"“free of charge”",
					"Japanese “free of charge” button",
					"japanese “free of charge” button"
				],
				u: "1f21a",
				a: "0.6"
			},
			{
				n: [
					"禁",
					"japanese",
					"ideograph",
					"“prohibited”",
					"Japanese “prohibited” button",
					"japanese “prohibited” button"
				],
				u: "1f232",
				a: "0.6"
			},
			{
				n: [
					"可",
					"japanese",
					"ideograph",
					"“acceptable”",
					"Japanese “acceptable” button",
					"japanese “acceptable” button"
				],
				u: "1f251",
				a: "0.6"
			},
			{
				n: [
					"申",
					"japanese",
					"ideograph",
					"“application”",
					"Japanese “application” button",
					"japanese “application” button"
				],
				u: "1f238",
				a: "0.6"
			},
			{
				n: [
					"合",
					"japanese",
					"ideograph",
					"“passing grade”",
					"Japanese “passing grade” button",
					"japanese “passing grade” button"
				],
				u: "1f234",
				a: "0.6"
			},
			{
				n: [
					"空",
					"japanese",
					"ideograph",
					"“vacancy”",
					"Japanese “vacancy” button",
					"japanese “vacancy” button"
				],
				u: "1f233",
				a: "0.6"
			},
			{
				n: [
					"祝",
					"japanese",
					"ideograph",
					"“congratulations”",
					"Japanese “congratulations” button",
					"japanese “congratulations” button"
				],
				u: "3297-fe0f",
				a: "0.6"
			},
			{
				n: [
					"秘",
					"japanese",
					"“secret”",
					"ideograph",
					"Japanese “secret” button",
					"japanese “secret” button"
				],
				u: "3299-fe0f",
				a: "0.6"
			},
			{
				n: [
					"営",
					"japanese",
					"ideograph",
					"“open for business”",
					"Japanese “open for business” button",
					"japanese “open for business” button"
				],
				u: "1f23a",
				a: "0.6"
			},
			{
				n: [
					"満",
					"japanese",
					"ideograph",
					"“no vacancy”",
					"Japanese “no vacancy” button",
					"japanese “no vacancy” button"
				],
				u: "1f235",
				a: "0.6"
			},
			{
				n: [
					"red",
					"circle",
					"geometric",
					"red circle"
				],
				u: "1f534",
				a: "0.6"
			},
			{
				n: [
					"circle",
					"orange",
					"orange circle"
				],
				u: "1f7e0",
				a: "12"
			},
			{
				n: [
					"circle",
					"yellow",
					"yellow circle"
				],
				u: "1f7e1",
				a: "12"
			},
			{
				n: [
					"green",
					"circle",
					"green circle"
				],
				u: "1f7e2",
				a: "12"
			},
			{
				n: [
					"blue",
					"circle",
					"geometric",
					"blue circle"
				],
				u: "1f535",
				a: "0.6"
			},
			{
				n: [
					"circle",
					"purple",
					"purple circle"
				],
				u: "1f7e3",
				a: "12"
			},
			{
				n: [
					"brown",
					"circle",
					"brown circle"
				],
				u: "1f7e4",
				a: "12"
			},
			{
				n: [
					"circle",
					"geometric",
					"black circle"
				],
				u: "26ab",
				a: "0.6"
			},
			{
				n: [
					"circle",
					"geometric",
					"white circle"
				],
				u: "26aa",
				a: "0.6"
			},
			{
				n: [
					"red",
					"square",
					"red square"
				],
				u: "1f7e5",
				a: "12"
			},
			{
				n: [
					"orange",
					"square",
					"orange square"
				],
				u: "1f7e7",
				a: "12"
			},
			{
				n: [
					"square",
					"yellow",
					"yellow square"
				],
				u: "1f7e8",
				a: "12"
			},
			{
				n: [
					"green",
					"square",
					"green square"
				],
				u: "1f7e9",
				a: "12"
			},
			{
				n: [
					"blue",
					"square",
					"blue square"
				],
				u: "1f7e6",
				a: "12"
			},
			{
				n: [
					"purple",
					"square",
					"purple square"
				],
				u: "1f7ea",
				a: "12"
			},
			{
				n: [
					"brown",
					"square",
					"brown square"
				],
				u: "1f7eb",
				a: "12"
			},
			{
				n: [
					"square",
					"geometric",
					"black large square"
				],
				u: "2b1b",
				a: "0.6"
			},
			{
				n: [
					"square",
					"geometric",
					"white large square"
				],
				u: "2b1c",
				a: "0.6"
			},
			{
				n: [
					"square",
					"geometric",
					"black medium square"
				],
				u: "25fc-fe0f",
				a: "0.6"
			},
			{
				n: [
					"square",
					"geometric",
					"white medium square"
				],
				u: "25fb-fe0f",
				a: "0.6"
			},
			{
				n: [
					"square",
					"geometric",
					"black medium small square"
				],
				u: "25fe",
				a: "0.6"
			},
			{
				n: [
					"square",
					"geometric",
					"white medium small square"
				],
				u: "25fd",
				a: "0.6"
			},
			{
				n: [
					"square",
					"geometric",
					"black small square"
				],
				u: "25aa-fe0f",
				a: "0.6"
			},
			{
				n: [
					"square",
					"geometric",
					"white small square"
				],
				u: "25ab-fe0f",
				a: "0.6"
			},
			{
				n: [
					"orange",
					"diamond",
					"geometric",
					"large orange diamond"
				],
				u: "1f536",
				a: "0.6"
			},
			{
				n: [
					"blue",
					"diamond",
					"geometric",
					"large blue diamond"
				],
				u: "1f537",
				a: "0.6"
			},
			{
				n: [
					"orange",
					"diamond",
					"geometric",
					"small orange diamond"
				],
				u: "1f538",
				a: "0.6"
			},
			{
				n: [
					"blue",
					"diamond",
					"geometric",
					"small blue diamond"
				],
				u: "1f539",
				a: "0.6"
			},
			{
				n: [
					"red",
					"geometric",
					"red triangle pointed up"
				],
				u: "1f53a",
				a: "0.6"
			},
			{
				n: [
					"red",
					"down",
					"geometric",
					"red triangle pointed down"
				],
				u: "1f53b",
				a: "0.6"
			},
			{
				n: [
					"comic",
					"inside",
					"diamond",
					"geometric",
					"diamond with a dot"
				],
				u: "1f4a0",
				a: "0.6"
			},
			{
				n: [
					"radio",
					"button",
					"geometric",
					"radio button"
				],
				u: "1f518",
				a: "0.6"
			},
			{
				n: [
					"button",
					"square",
					"outlined",
					"geometric",
					"white square button"
				],
				u: "1f533",
				a: "0.6"
			},
			{
				n: [
					"button",
					"square",
					"geometric",
					"black square button"
				],
				u: "1f532",
				a: "0.6"
			}
		],
		flags: [
			{
				n: [
					"racing",
					"checkered",
					"chequered",
					"chequered flag"
				],
				u: "1f3c1",
				a: "0.6"
			},
			{
				n: ["post", "triangular flag"],
				u: "1f6a9",
				a: "0.6"
			},
			{
				n: [
					"cross",
					"crossed",
					"japanese",
					"celebration",
					"crossed flags"
				],
				u: "1f38c",
				a: "0.6"
			},
			{
				n: ["waving", "black flag"],
				u: "1f3f4",
				a: "1"
			},
			{
				n: ["waving", "white flag"],
				u: "1f3f3-fe0f",
				a: "0.7"
			},
			{
				n: [
					"pride",
					"rainbow",
					"rainbow flag"
				],
				u: "1f3f3-fe0f-200d-1f308",
				a: "4"
			},
			{
				n: [
					"flag",
					"pink",
					"white",
					"light blue",
					"transgender",
					"transgender flag"
				],
				u: "1f3f3-fe0f-200d-26a7-fe0f",
				a: "13"
			},
			{
				n: [
					"pirate",
					"plunder",
					"treasure",
					"pirate flag",
					"jolly roger"
				],
				u: "1f3f4-200d-2620-fe0f",
				a: "11"
			},
			{
				n: [
					"AC",
					"flag",
					"flag: Ascension Island",
					"flag: ascension island"
				],
				u: "1f1e6-1f1e8",
				a: "2"
			},
			{
				n: [
					"AD",
					"flag",
					"flag: Andorra",
					"flag: andorra"
				],
				u: "1f1e6-1f1e9",
				a: "2"
			},
			{
				n: [
					"AE",
					"flag",
					"flag: United Arab Emirates",
					"flag: united arab emirates"
				],
				u: "1f1e6-1f1ea",
				a: "2"
			},
			{
				n: [
					"AF",
					"flag",
					"flag: Afghanistan",
					"flag: afghanistan"
				],
				u: "1f1e6-1f1eb",
				a: "2"
			},
			{
				n: [
					"AG",
					"flag",
					"flag: Antigua & Barbuda",
					"flag: antigua & barbuda"
				],
				u: "1f1e6-1f1ec",
				a: "2"
			},
			{
				n: [
					"AI",
					"flag",
					"flag: Anguilla",
					"flag: anguilla"
				],
				u: "1f1e6-1f1ee",
				a: "2"
			},
			{
				n: [
					"AL",
					"flag",
					"flag: Albania",
					"flag: albania"
				],
				u: "1f1e6-1f1f1",
				a: "2"
			},
			{
				n: [
					"AM",
					"flag",
					"flag: Armenia",
					"flag: armenia"
				],
				u: "1f1e6-1f1f2",
				a: "2"
			},
			{
				n: [
					"AO",
					"flag",
					"flag: Angola",
					"flag: angola"
				],
				u: "1f1e6-1f1f4",
				a: "2"
			},
			{
				n: [
					"AQ",
					"flag",
					"flag: Antarctica",
					"flag: antarctica"
				],
				u: "1f1e6-1f1f6",
				a: "2"
			},
			{
				n: [
					"AR",
					"flag",
					"flag: Argentina",
					"flag: argentina"
				],
				u: "1f1e6-1f1f7",
				a: "2"
			},
			{
				n: [
					"AS",
					"flag",
					"flag: American Samoa",
					"flag: american samoa"
				],
				u: "1f1e6-1f1f8",
				a: "2"
			},
			{
				n: [
					"AT",
					"flag",
					"flag: Austria",
					"flag: austria"
				],
				u: "1f1e6-1f1f9",
				a: "2"
			},
			{
				n: [
					"AU",
					"flag",
					"flag: Australia",
					"flag: australia"
				],
				u: "1f1e6-1f1fa",
				a: "2"
			},
			{
				n: [
					"AW",
					"flag",
					"flag: Aruba",
					"flag: aruba"
				],
				u: "1f1e6-1f1fc",
				a: "2"
			},
			{
				n: [
					"AX",
					"flag",
					"flag: Åland Islands",
					"flag: åland islands"
				],
				u: "1f1e6-1f1fd",
				a: "2"
			},
			{
				n: [
					"AZ",
					"flag",
					"flag: Azerbaijan",
					"flag: azerbaijan"
				],
				u: "1f1e6-1f1ff",
				a: "2"
			},
			{
				n: [
					"BA",
					"flag",
					"flag: Bosnia & Herzegovina",
					"flag: bosnia & herzegovina"
				],
				u: "1f1e7-1f1e6",
				a: "2"
			},
			{
				n: [
					"BB",
					"flag",
					"flag: Barbados",
					"flag: barbados"
				],
				u: "1f1e7-1f1e7",
				a: "2"
			},
			{
				n: [
					"BD",
					"flag",
					"flag: Bangladesh",
					"flag: bangladesh"
				],
				u: "1f1e7-1f1e9",
				a: "2"
			},
			{
				n: [
					"BE",
					"flag",
					"flag: Belgium",
					"flag: belgium"
				],
				u: "1f1e7-1f1ea",
				a: "2"
			},
			{
				n: [
					"BF",
					"flag",
					"flag: Burkina Faso",
					"flag: burkina faso"
				],
				u: "1f1e7-1f1eb",
				a: "2"
			},
			{
				n: [
					"BG",
					"flag",
					"flag: Bulgaria",
					"flag: bulgaria"
				],
				u: "1f1e7-1f1ec",
				a: "2"
			},
			{
				n: [
					"BH",
					"flag",
					"flag: Bahrain",
					"flag: bahrain"
				],
				u: "1f1e7-1f1ed",
				a: "2"
			},
			{
				n: [
					"BI",
					"flag",
					"flag: Burundi",
					"flag: burundi"
				],
				u: "1f1e7-1f1ee",
				a: "2"
			},
			{
				n: [
					"BJ",
					"flag",
					"flag: Benin",
					"flag: benin"
				],
				u: "1f1e7-1f1ef",
				a: "2"
			},
			{
				n: [
					"BL",
					"flag",
					"flag: St. Barthélemy",
					"flag: st. barthélemy"
				],
				u: "1f1e7-1f1f1",
				a: "2"
			},
			{
				n: [
					"BM",
					"flag",
					"flag: Bermuda",
					"flag: bermuda"
				],
				u: "1f1e7-1f1f2",
				a: "2"
			},
			{
				n: [
					"BN",
					"flag",
					"flag: Brunei",
					"flag: brunei"
				],
				u: "1f1e7-1f1f3",
				a: "2"
			},
			{
				n: [
					"BO",
					"flag",
					"flag: Bolivia",
					"flag: bolivia"
				],
				u: "1f1e7-1f1f4",
				a: "2"
			},
			{
				n: [
					"BQ",
					"flag",
					"flag: Caribbean Netherlands",
					"flag: caribbean netherlands"
				],
				u: "1f1e7-1f1f6",
				a: "2"
			},
			{
				n: [
					"BR",
					"flag",
					"flag: Brazil",
					"flag: brazil"
				],
				u: "1f1e7-1f1f7",
				a: "2"
			},
			{
				n: [
					"BS",
					"flag",
					"flag: Bahamas",
					"flag: bahamas"
				],
				u: "1f1e7-1f1f8",
				a: "2"
			},
			{
				n: [
					"BT",
					"flag",
					"flag: Bhutan",
					"flag: bhutan"
				],
				u: "1f1e7-1f1f9",
				a: "2"
			},
			{
				n: [
					"BV",
					"flag",
					"flag: Bouvet Island",
					"flag: bouvet island"
				],
				u: "1f1e7-1f1fb",
				a: "2"
			},
			{
				n: [
					"BW",
					"flag",
					"flag: Botswana",
					"flag: botswana"
				],
				u: "1f1e7-1f1fc",
				a: "2"
			},
			{
				n: [
					"BY",
					"flag",
					"flag: Belarus",
					"flag: belarus"
				],
				u: "1f1e7-1f1fe",
				a: "2"
			},
			{
				n: [
					"BZ",
					"flag",
					"flag: Belize",
					"flag: belize"
				],
				u: "1f1e7-1f1ff",
				a: "2"
			},
			{
				n: [
					"CA",
					"flag",
					"flag: Canada",
					"flag: canada"
				],
				u: "1f1e8-1f1e6",
				a: "2"
			},
			{
				n: [
					"CC",
					"flag",
					"flag: Cocos (Keeling) Islands",
					"flag: cocos (keeling) islands"
				],
				u: "1f1e8-1f1e8",
				a: "2"
			},
			{
				n: [
					"CD",
					"flag",
					"flag: Congo   Kinshasa",
					"flag: congo   kinshasa"
				],
				u: "1f1e8-1f1e9",
				a: "2"
			},
			{
				n: [
					"CF",
					"flag",
					"flag: Central African Republic",
					"flag: central african republic"
				],
				u: "1f1e8-1f1eb",
				a: "2"
			},
			{
				n: [
					"CG",
					"flag",
					"flag: Congo   Brazzaville",
					"flag: congo   brazzaville"
				],
				u: "1f1e8-1f1ec",
				a: "2"
			},
			{
				n: [
					"CH",
					"flag",
					"flag: Switzerland",
					"flag: switzerland"
				],
				u: "1f1e8-1f1ed",
				a: "2"
			},
			{
				n: [
					"CI",
					"flag",
					"flag: Côte d’Ivoire",
					"flag: côte d’ivoire"
				],
				u: "1f1e8-1f1ee",
				a: "2"
			},
			{
				n: [
					"CK",
					"flag",
					"flag: Cook Islands",
					"flag: cook islands"
				],
				u: "1f1e8-1f1f0",
				a: "2"
			},
			{
				n: [
					"CL",
					"flag",
					"flag: Chile",
					"flag: chile"
				],
				u: "1f1e8-1f1f1",
				a: "2"
			},
			{
				n: [
					"CM",
					"flag",
					"flag: Cameroon",
					"flag: cameroon"
				],
				u: "1f1e8-1f1f2",
				a: "2"
			},
			{
				n: [
					"CN",
					"flag",
					"flag: China",
					"flag: china"
				],
				u: "1f1e8-1f1f3",
				a: "0.6"
			},
			{
				n: [
					"CO",
					"flag",
					"flag: Colombia",
					"flag: colombia"
				],
				u: "1f1e8-1f1f4",
				a: "2"
			},
			{
				n: [
					"CP",
					"flag",
					"flag: Clipperton Island",
					"flag: clipperton island"
				],
				u: "1f1e8-1f1f5",
				a: "2"
			},
			{
				n: [
					"CR",
					"flag",
					"flag: Costa Rica",
					"flag: costa rica"
				],
				u: "1f1e8-1f1f7",
				a: "2"
			},
			{
				n: [
					"CU",
					"flag",
					"flag: Cuba",
					"flag: cuba"
				],
				u: "1f1e8-1f1fa",
				a: "2"
			},
			{
				n: [
					"CV",
					"flag",
					"flag: Cape Verde",
					"flag: cape verde"
				],
				u: "1f1e8-1f1fb",
				a: "2"
			},
			{
				n: [
					"CW",
					"flag",
					"flag: Curaçao",
					"flag: curaçao"
				],
				u: "1f1e8-1f1fc",
				a: "2"
			},
			{
				n: [
					"CX",
					"flag",
					"flag: Christmas Island",
					"flag: christmas island"
				],
				u: "1f1e8-1f1fd",
				a: "2"
			},
			{
				n: [
					"CY",
					"flag",
					"flag: Cyprus",
					"flag: cyprus"
				],
				u: "1f1e8-1f1fe",
				a: "2"
			},
			{
				n: [
					"CZ",
					"flag",
					"flag: Czechia",
					"flag: czechia"
				],
				u: "1f1e8-1f1ff",
				a: "2"
			},
			{
				n: [
					"DE",
					"flag",
					"flag: Germany",
					"flag: germany"
				],
				u: "1f1e9-1f1ea",
				a: "0.6"
			},
			{
				n: [
					"DG",
					"flag",
					"flag: Diego Garcia",
					"flag: diego garcia"
				],
				u: "1f1e9-1f1ec",
				a: "2"
			},
			{
				n: [
					"DJ",
					"flag",
					"flag: Djibouti",
					"flag: djibouti"
				],
				u: "1f1e9-1f1ef",
				a: "2"
			},
			{
				n: [
					"DK",
					"flag",
					"flag: Denmark",
					"flag: denmark"
				],
				u: "1f1e9-1f1f0",
				a: "2"
			},
			{
				n: [
					"DM",
					"flag",
					"flag: Dominica",
					"flag: dominica"
				],
				u: "1f1e9-1f1f2",
				a: "2"
			},
			{
				n: [
					"DO",
					"flag",
					"flag: Dominican Republic",
					"flag: dominican republic"
				],
				u: "1f1e9-1f1f4",
				a: "2"
			},
			{
				n: [
					"DZ",
					"flag",
					"flag: Algeria",
					"flag: algeria"
				],
				u: "1f1e9-1f1ff",
				a: "2"
			},
			{
				n: [
					"EA",
					"flag",
					"flag: Ceuta & Melilla",
					"flag: ceuta & melilla"
				],
				u: "1f1ea-1f1e6",
				a: "2"
			},
			{
				n: [
					"EC",
					"flag",
					"flag: Ecuador",
					"flag: ecuador"
				],
				u: "1f1ea-1f1e8",
				a: "2"
			},
			{
				n: [
					"EE",
					"flag",
					"flag: Estonia",
					"flag: estonia"
				],
				u: "1f1ea-1f1ea",
				a: "2"
			},
			{
				n: [
					"EG",
					"flag",
					"flag: Egypt",
					"flag: egypt"
				],
				u: "1f1ea-1f1ec",
				a: "2"
			},
			{
				n: [
					"EH",
					"flag",
					"flag: Western Sahara",
					"flag: western sahara"
				],
				u: "1f1ea-1f1ed",
				a: "2"
			},
			{
				n: [
					"ER",
					"flag",
					"flag: Eritrea",
					"flag: eritrea"
				],
				u: "1f1ea-1f1f7",
				a: "2"
			},
			{
				n: [
					"ES",
					"flag",
					"flag: Spain",
					"flag: spain"
				],
				u: "1f1ea-1f1f8",
				a: "0.6"
			},
			{
				n: [
					"ET",
					"flag",
					"flag: Ethiopia",
					"flag: ethiopia"
				],
				u: "1f1ea-1f1f9",
				a: "2"
			},
			{
				n: [
					"EU",
					"flag",
					"flag: European Union",
					"flag: european union"
				],
				u: "1f1ea-1f1fa",
				a: "2"
			},
			{
				n: [
					"FI",
					"flag",
					"flag: Finland",
					"flag: finland"
				],
				u: "1f1eb-1f1ee",
				a: "2"
			},
			{
				n: [
					"FJ",
					"flag",
					"flag: Fiji",
					"flag: fiji"
				],
				u: "1f1eb-1f1ef",
				a: "2"
			},
			{
				n: [
					"FK",
					"flag",
					"flag: Falkland Islands",
					"flag: falkland islands"
				],
				u: "1f1eb-1f1f0",
				a: "2"
			},
			{
				n: [
					"FM",
					"flag",
					"flag: Micronesia",
					"flag: micronesia"
				],
				u: "1f1eb-1f1f2",
				a: "2"
			},
			{
				n: [
					"FO",
					"flag",
					"flag: Faroe Islands",
					"flag: faroe islands"
				],
				u: "1f1eb-1f1f4",
				a: "2"
			},
			{
				n: [
					"FR",
					"flag",
					"flag: France",
					"flag: france"
				],
				u: "1f1eb-1f1f7",
				a: "0.6"
			},
			{
				n: [
					"GA",
					"flag",
					"flag: Gabon",
					"flag: gabon"
				],
				u: "1f1ec-1f1e6",
				a: "2"
			},
			{
				n: [
					"GB",
					"flag",
					"flag: United Kingdom",
					"flag: united kingdom"
				],
				u: "1f1ec-1f1e7",
				a: "0.6"
			},
			{
				n: [
					"GD",
					"flag",
					"flag: Grenada",
					"flag: grenada"
				],
				u: "1f1ec-1f1e9",
				a: "2"
			},
			{
				n: [
					"GE",
					"flag",
					"flag: Georgia",
					"flag: georgia"
				],
				u: "1f1ec-1f1ea",
				a: "2"
			},
			{
				n: [
					"GF",
					"flag",
					"flag: French Guiana",
					"flag: french guiana"
				],
				u: "1f1ec-1f1eb",
				a: "2"
			},
			{
				n: [
					"GG",
					"flag",
					"flag: Guernsey",
					"flag: guernsey"
				],
				u: "1f1ec-1f1ec",
				a: "2"
			},
			{
				n: [
					"GH",
					"flag",
					"flag: Ghana",
					"flag: ghana"
				],
				u: "1f1ec-1f1ed",
				a: "2"
			},
			{
				n: [
					"GI",
					"flag",
					"flag: Gibraltar",
					"flag: gibraltar"
				],
				u: "1f1ec-1f1ee",
				a: "2"
			},
			{
				n: [
					"GL",
					"flag",
					"flag: Greenland",
					"flag: greenland"
				],
				u: "1f1ec-1f1f1",
				a: "2"
			},
			{
				n: [
					"GM",
					"flag",
					"flag: Gambia",
					"flag: gambia"
				],
				u: "1f1ec-1f1f2",
				a: "2"
			},
			{
				n: [
					"GN",
					"flag",
					"flag: Guinea",
					"flag: guinea"
				],
				u: "1f1ec-1f1f3",
				a: "2"
			},
			{
				n: [
					"GP",
					"flag",
					"flag: Guadeloupe",
					"flag: guadeloupe"
				],
				u: "1f1ec-1f1f5",
				a: "2"
			},
			{
				n: [
					"GQ",
					"flag",
					"flag: Equatorial Guinea",
					"flag: equatorial guinea"
				],
				u: "1f1ec-1f1f6",
				a: "2"
			},
			{
				n: [
					"GR",
					"flag",
					"flag: Greece",
					"flag: greece"
				],
				u: "1f1ec-1f1f7",
				a: "2"
			},
			{
				n: [
					"GS",
					"flag",
					"flag: South Georgia & South Sandwich Islands",
					"flag: south georgia & south sandwich islands"
				],
				u: "1f1ec-1f1f8",
				a: "2"
			},
			{
				n: [
					"GT",
					"flag",
					"flag: Guatemala",
					"flag: guatemala"
				],
				u: "1f1ec-1f1f9",
				a: "2"
			},
			{
				n: [
					"GU",
					"flag",
					"flag: Guam",
					"flag: guam"
				],
				u: "1f1ec-1f1fa",
				a: "2"
			},
			{
				n: [
					"GW",
					"flag",
					"flag: Guinea Bissau",
					"flag: guinea bissau"
				],
				u: "1f1ec-1f1fc",
				a: "2"
			},
			{
				n: [
					"GY",
					"flag",
					"flag: Guyana",
					"flag: guyana"
				],
				u: "1f1ec-1f1fe",
				a: "2"
			},
			{
				n: [
					"HK",
					"flag",
					"flag: Hong Kong SAR China",
					"flag: hong kong sar china"
				],
				u: "1f1ed-1f1f0",
				a: "2"
			},
			{
				n: [
					"HM",
					"flag",
					"flag: Heard & McDonald Islands",
					"flag: heard & mcdonald islands"
				],
				u: "1f1ed-1f1f2",
				a: "2"
			},
			{
				n: [
					"HN",
					"flag",
					"flag: Honduras",
					"flag: honduras"
				],
				u: "1f1ed-1f1f3",
				a: "2"
			},
			{
				n: [
					"HR",
					"flag",
					"flag: Croatia",
					"flag: croatia"
				],
				u: "1f1ed-1f1f7",
				a: "2"
			},
			{
				n: [
					"HT",
					"flag",
					"flag: Haiti",
					"flag: haiti"
				],
				u: "1f1ed-1f1f9",
				a: "2"
			},
			{
				n: [
					"HU",
					"flag",
					"flag: Hungary",
					"flag: hungary"
				],
				u: "1f1ed-1f1fa",
				a: "2"
			},
			{
				n: [
					"IC",
					"flag",
					"flag: Canary Islands",
					"flag: canary islands"
				],
				u: "1f1ee-1f1e8",
				a: "2"
			},
			{
				n: [
					"ID",
					"flag",
					"flag: Indonesia",
					"flag: indonesia"
				],
				u: "1f1ee-1f1e9",
				a: "2"
			},
			{
				n: [
					"IE",
					"flag",
					"flag: Ireland",
					"flag: ireland"
				],
				u: "1f1ee-1f1ea",
				a: "2"
			},
			{
				n: [
					"IL",
					"flag",
					"flag: Israel",
					"flag: israel"
				],
				u: "1f1ee-1f1f1",
				a: "2"
			},
			{
				n: [
					"IM",
					"flag",
					"flag: Isle of Man",
					"flag: isle of man"
				],
				u: "1f1ee-1f1f2",
				a: "2"
			},
			{
				n: [
					"IN",
					"flag",
					"flag: India",
					"flag: india"
				],
				u: "1f1ee-1f1f3",
				a: "2"
			},
			{
				n: [
					"IO",
					"flag",
					"flag: British Indian Ocean Territory",
					"flag: british indian ocean territory"
				],
				u: "1f1ee-1f1f4",
				a: "2"
			},
			{
				n: [
					"IQ",
					"flag",
					"flag: Iraq",
					"flag: iraq"
				],
				u: "1f1ee-1f1f6",
				a: "2"
			},
			{
				n: [
					"IR",
					"flag",
					"flag: Iran",
					"flag: iran"
				],
				u: "1f1ee-1f1f7",
				a: "2"
			},
			{
				n: [
					"IS",
					"flag",
					"flag: Iceland",
					"flag: iceland"
				],
				u: "1f1ee-1f1f8",
				a: "2"
			},
			{
				n: [
					"IT",
					"flag",
					"flag: Italy",
					"flag: italy"
				],
				u: "1f1ee-1f1f9",
				a: "0.6"
			},
			{
				n: [
					"JE",
					"flag",
					"flag: Jersey",
					"flag: jersey"
				],
				u: "1f1ef-1f1ea",
				a: "2"
			},
			{
				n: [
					"JM",
					"flag",
					"flag: Jamaica",
					"flag: jamaica"
				],
				u: "1f1ef-1f1f2",
				a: "2"
			},
			{
				n: [
					"JO",
					"flag",
					"flag: Jordan",
					"flag: jordan"
				],
				u: "1f1ef-1f1f4",
				a: "2"
			},
			{
				n: [
					"JP",
					"flag",
					"flag: Japan",
					"flag: japan"
				],
				u: "1f1ef-1f1f5",
				a: "0.6"
			},
			{
				n: [
					"KE",
					"flag",
					"flag: Kenya",
					"flag: kenya"
				],
				u: "1f1f0-1f1ea",
				a: "2"
			},
			{
				n: [
					"KG",
					"flag",
					"flag: Kyrgyzstan",
					"flag: kyrgyzstan"
				],
				u: "1f1f0-1f1ec",
				a: "2"
			},
			{
				n: [
					"KH",
					"flag",
					"flag: Cambodia",
					"flag: cambodia"
				],
				u: "1f1f0-1f1ed",
				a: "2"
			},
			{
				n: [
					"KI",
					"flag",
					"flag: Kiribati",
					"flag: kiribati"
				],
				u: "1f1f0-1f1ee",
				a: "2"
			},
			{
				n: [
					"KM",
					"flag",
					"flag: Comoros",
					"flag: comoros"
				],
				u: "1f1f0-1f1f2",
				a: "2"
			},
			{
				n: [
					"KN",
					"flag",
					"flag: St. Kitts & Nevis",
					"flag: st. kitts & nevis"
				],
				u: "1f1f0-1f1f3",
				a: "2"
			},
			{
				n: [
					"KP",
					"flag",
					"flag: North Korea",
					"flag: north korea"
				],
				u: "1f1f0-1f1f5",
				a: "2"
			},
			{
				n: [
					"KR",
					"flag",
					"flag: South Korea",
					"flag: south korea"
				],
				u: "1f1f0-1f1f7",
				a: "0.6"
			},
			{
				n: [
					"KW",
					"flag",
					"flag: Kuwait",
					"flag: kuwait"
				],
				u: "1f1f0-1f1fc",
				a: "2"
			},
			{
				n: [
					"KY",
					"flag",
					"flag: Cayman Islands",
					"flag: cayman islands"
				],
				u: "1f1f0-1f1fe",
				a: "2"
			},
			{
				n: [
					"KZ",
					"flag",
					"flag: Kazakhstan",
					"flag: kazakhstan"
				],
				u: "1f1f0-1f1ff",
				a: "2"
			},
			{
				n: [
					"LA",
					"flag",
					"flag: Laos",
					"flag: laos"
				],
				u: "1f1f1-1f1e6",
				a: "2"
			},
			{
				n: [
					"LB",
					"flag",
					"flag: Lebanon",
					"flag: lebanon"
				],
				u: "1f1f1-1f1e7",
				a: "2"
			},
			{
				n: [
					"LC",
					"flag",
					"flag: St. Lucia",
					"flag: st. lucia"
				],
				u: "1f1f1-1f1e8",
				a: "2"
			},
			{
				n: [
					"LI",
					"flag",
					"flag: Liechtenstein",
					"flag: liechtenstein"
				],
				u: "1f1f1-1f1ee",
				a: "2"
			},
			{
				n: [
					"LK",
					"flag",
					"flag: Sri Lanka",
					"flag: sri lanka"
				],
				u: "1f1f1-1f1f0",
				a: "2"
			},
			{
				n: [
					"LR",
					"flag",
					"flag: Liberia",
					"flag: liberia"
				],
				u: "1f1f1-1f1f7",
				a: "2"
			},
			{
				n: [
					"LS",
					"flag",
					"flag: Lesotho",
					"flag: lesotho"
				],
				u: "1f1f1-1f1f8",
				a: "2"
			},
			{
				n: [
					"LT",
					"flag",
					"flag: Lithuania",
					"flag: lithuania"
				],
				u: "1f1f1-1f1f9",
				a: "2"
			},
			{
				n: [
					"LU",
					"flag",
					"flag: Luxembourg",
					"flag: luxembourg"
				],
				u: "1f1f1-1f1fa",
				a: "2"
			},
			{
				n: [
					"LV",
					"flag",
					"flag: Latvia",
					"flag: latvia"
				],
				u: "1f1f1-1f1fb",
				a: "2"
			},
			{
				n: [
					"LY",
					"flag",
					"flag: Libya",
					"flag: libya"
				],
				u: "1f1f1-1f1fe",
				a: "2"
			},
			{
				n: [
					"MA",
					"flag",
					"flag: Morocco",
					"flag: morocco"
				],
				u: "1f1f2-1f1e6",
				a: "2"
			},
			{
				n: [
					"MC",
					"flag",
					"flag: Monaco",
					"flag: monaco"
				],
				u: "1f1f2-1f1e8",
				a: "2"
			},
			{
				n: [
					"MD",
					"flag",
					"flag: Moldova",
					"flag: moldova"
				],
				u: "1f1f2-1f1e9",
				a: "2"
			},
			{
				n: [
					"ME",
					"flag",
					"flag: Montenegro",
					"flag: montenegro"
				],
				u: "1f1f2-1f1ea",
				a: "2"
			},
			{
				n: [
					"MF",
					"flag",
					"flag: St. Martin",
					"flag: st. martin"
				],
				u: "1f1f2-1f1eb",
				a: "2"
			},
			{
				n: [
					"MG",
					"flag",
					"flag: Madagascar",
					"flag: madagascar"
				],
				u: "1f1f2-1f1ec",
				a: "2"
			},
			{
				n: [
					"MH",
					"flag",
					"flag: Marshall Islands",
					"flag: marshall islands"
				],
				u: "1f1f2-1f1ed",
				a: "2"
			},
			{
				n: [
					"MK",
					"flag",
					"flag: North Macedonia",
					"flag: north macedonia"
				],
				u: "1f1f2-1f1f0",
				a: "2"
			},
			{
				n: [
					"ML",
					"flag",
					"flag: Mali",
					"flag: mali"
				],
				u: "1f1f2-1f1f1",
				a: "2"
			},
			{
				n: [
					"MM",
					"flag",
					"flag: Myanmar (Burma)",
					"flag: myanmar (burma)"
				],
				u: "1f1f2-1f1f2",
				a: "2"
			},
			{
				n: [
					"MN",
					"flag",
					"flag: Mongolia",
					"flag: mongolia"
				],
				u: "1f1f2-1f1f3",
				a: "2"
			},
			{
				n: [
					"MO",
					"flag",
					"flag: Macao SAR China",
					"flag: macao sar china"
				],
				u: "1f1f2-1f1f4",
				a: "2"
			},
			{
				n: [
					"MP",
					"flag",
					"flag: Northern Mariana Islands",
					"flag: northern mariana islands"
				],
				u: "1f1f2-1f1f5",
				a: "2"
			},
			{
				n: [
					"MQ",
					"flag",
					"flag: Martinique",
					"flag: martinique"
				],
				u: "1f1f2-1f1f6",
				a: "2"
			},
			{
				n: [
					"MR",
					"flag",
					"flag: Mauritania",
					"flag: mauritania"
				],
				u: "1f1f2-1f1f7",
				a: "2"
			},
			{
				n: [
					"MS",
					"flag",
					"flag: Montserrat",
					"flag: montserrat"
				],
				u: "1f1f2-1f1f8",
				a: "2"
			},
			{
				n: [
					"MT",
					"flag",
					"flag: Malta",
					"flag: malta"
				],
				u: "1f1f2-1f1f9",
				a: "2"
			},
			{
				n: [
					"MU",
					"flag",
					"flag: Mauritius",
					"flag: mauritius"
				],
				u: "1f1f2-1f1fa",
				a: "2"
			},
			{
				n: [
					"MV",
					"flag",
					"flag: Maldives",
					"flag: maldives"
				],
				u: "1f1f2-1f1fb",
				a: "2"
			},
			{
				n: [
					"MW",
					"flag",
					"flag: Malawi",
					"flag: malawi"
				],
				u: "1f1f2-1f1fc",
				a: "2"
			},
			{
				n: [
					"MX",
					"flag",
					"flag: Mexico",
					"flag: mexico"
				],
				u: "1f1f2-1f1fd",
				a: "2"
			},
			{
				n: [
					"MY",
					"flag",
					"flag: Malaysia",
					"flag: malaysia"
				],
				u: "1f1f2-1f1fe",
				a: "2"
			},
			{
				n: [
					"MZ",
					"flag",
					"flag: Mozambique",
					"flag: mozambique"
				],
				u: "1f1f2-1f1ff",
				a: "2"
			},
			{
				n: [
					"NA",
					"flag",
					"flag: Namibia",
					"flag: namibia"
				],
				u: "1f1f3-1f1e6",
				a: "2"
			},
			{
				n: [
					"NC",
					"flag",
					"flag: New Caledonia",
					"flag: new caledonia"
				],
				u: "1f1f3-1f1e8",
				a: "2"
			},
			{
				n: [
					"NE",
					"flag",
					"flag: Niger",
					"flag: niger"
				],
				u: "1f1f3-1f1ea",
				a: "2"
			},
			{
				n: [
					"NF",
					"flag",
					"flag: Norfolk Island",
					"flag: norfolk island"
				],
				u: "1f1f3-1f1eb",
				a: "2"
			},
			{
				n: [
					"NG",
					"flag",
					"flag: Nigeria",
					"flag: nigeria"
				],
				u: "1f1f3-1f1ec",
				a: "2"
			},
			{
				n: [
					"NI",
					"flag",
					"flag: Nicaragua",
					"flag: nicaragua"
				],
				u: "1f1f3-1f1ee",
				a: "2"
			},
			{
				n: [
					"NL",
					"flag",
					"flag: Netherlands",
					"flag: netherlands"
				],
				u: "1f1f3-1f1f1",
				a: "2"
			},
			{
				n: [
					"NO",
					"flag",
					"flag: Norway",
					"flag: norway"
				],
				u: "1f1f3-1f1f4",
				a: "2"
			},
			{
				n: [
					"NP",
					"flag",
					"flag: Nepal",
					"flag: nepal"
				],
				u: "1f1f3-1f1f5",
				a: "2"
			},
			{
				n: [
					"NR",
					"flag",
					"flag: Nauru",
					"flag: nauru"
				],
				u: "1f1f3-1f1f7",
				a: "2"
			},
			{
				n: [
					"NU",
					"flag",
					"flag: Niue",
					"flag: niue"
				],
				u: "1f1f3-1f1fa",
				a: "2"
			},
			{
				n: [
					"NZ",
					"flag",
					"flag: New Zealand",
					"flag: new zealand"
				],
				u: "1f1f3-1f1ff",
				a: "2"
			},
			{
				n: [
					"OM",
					"flag",
					"flag: Oman",
					"flag: oman"
				],
				u: "1f1f4-1f1f2",
				a: "2"
			},
			{
				n: [
					"PA",
					"flag",
					"flag: Panama",
					"flag: panama"
				],
				u: "1f1f5-1f1e6",
				a: "2"
			},
			{
				n: [
					"PE",
					"flag",
					"flag: Peru",
					"flag: peru"
				],
				u: "1f1f5-1f1ea",
				a: "2"
			},
			{
				n: [
					"PF",
					"flag",
					"flag: French Polynesia",
					"flag: french polynesia"
				],
				u: "1f1f5-1f1eb",
				a: "2"
			},
			{
				n: [
					"PG",
					"flag",
					"flag: Papua New Guinea",
					"flag: papua new guinea"
				],
				u: "1f1f5-1f1ec",
				a: "2"
			},
			{
				n: [
					"PH",
					"flag",
					"flag: Philippines",
					"flag: philippines"
				],
				u: "1f1f5-1f1ed",
				a: "2"
			},
			{
				n: [
					"PK",
					"flag",
					"flag: Pakistan",
					"flag: pakistan"
				],
				u: "1f1f5-1f1f0",
				a: "2"
			},
			{
				n: [
					"PL",
					"flag",
					"flag: Poland",
					"flag: poland"
				],
				u: "1f1f5-1f1f1",
				a: "2"
			},
			{
				n: [
					"PM",
					"flag",
					"flag: St. Pierre & Miquelon",
					"flag: st. pierre & miquelon"
				],
				u: "1f1f5-1f1f2",
				a: "2"
			},
			{
				n: [
					"PN",
					"flag",
					"flag: Pitcairn Islands",
					"flag: pitcairn islands"
				],
				u: "1f1f5-1f1f3",
				a: "2"
			},
			{
				n: [
					"PR",
					"flag",
					"flag: Puerto Rico",
					"flag: puerto rico"
				],
				u: "1f1f5-1f1f7",
				a: "2"
			},
			{
				n: [
					"PS",
					"flag",
					"flag: Palestinian Territories",
					"flag: palestinian territories"
				],
				u: "1f1f5-1f1f8",
				a: "2"
			},
			{
				n: [
					"PT",
					"flag",
					"flag: Portugal",
					"flag: portugal"
				],
				u: "1f1f5-1f1f9",
				a: "2"
			},
			{
				n: [
					"PW",
					"flag",
					"flag: Palau",
					"flag: palau"
				],
				u: "1f1f5-1f1fc",
				a: "2"
			},
			{
				n: [
					"PY",
					"flag",
					"flag: Paraguay",
					"flag: paraguay"
				],
				u: "1f1f5-1f1fe",
				a: "2"
			},
			{
				n: [
					"QA",
					"flag",
					"flag: Qatar",
					"flag: qatar"
				],
				u: "1f1f6-1f1e6",
				a: "2"
			},
			{
				n: [
					"RE",
					"flag",
					"flag: Réunion",
					"flag: réunion"
				],
				u: "1f1f7-1f1ea",
				a: "2"
			},
			{
				n: [
					"RO",
					"flag",
					"flag: Romania",
					"flag: romania"
				],
				u: "1f1f7-1f1f4",
				a: "2"
			},
			{
				n: [
					"RS",
					"flag",
					"flag: Serbia",
					"flag: serbia"
				],
				u: "1f1f7-1f1f8",
				a: "2"
			},
			{
				n: [
					"RU",
					"flag",
					"flag: Russia",
					"flag: russia"
				],
				u: "1f1f7-1f1fa",
				a: "0.6"
			},
			{
				n: [
					"RW",
					"flag",
					"flag: Rwanda",
					"flag: rwanda"
				],
				u: "1f1f7-1f1fc",
				a: "2"
			},
			{
				n: [
					"SA",
					"flag",
					"flag: Saudi Arabia",
					"flag: saudi arabia"
				],
				u: "1f1f8-1f1e6",
				a: "2"
			},
			{
				n: [
					"SB",
					"flag",
					"flag: Solomon Islands",
					"flag: solomon islands"
				],
				u: "1f1f8-1f1e7",
				a: "2"
			},
			{
				n: [
					"SC",
					"flag",
					"flag: Seychelles",
					"flag: seychelles"
				],
				u: "1f1f8-1f1e8",
				a: "2"
			},
			{
				n: [
					"SD",
					"flag",
					"flag: Sudan",
					"flag: sudan"
				],
				u: "1f1f8-1f1e9",
				a: "2"
			},
			{
				n: [
					"SE",
					"flag",
					"flag: Sweden",
					"flag: sweden"
				],
				u: "1f1f8-1f1ea",
				a: "2"
			},
			{
				n: [
					"SG",
					"flag",
					"flag: Singapore",
					"flag: singapore"
				],
				u: "1f1f8-1f1ec",
				a: "2"
			},
			{
				n: [
					"SH",
					"flag",
					"flag: St. Helena",
					"flag: st. helena"
				],
				u: "1f1f8-1f1ed",
				a: "2"
			},
			{
				n: [
					"SI",
					"flag",
					"flag: Slovenia",
					"flag: slovenia"
				],
				u: "1f1f8-1f1ee",
				a: "2"
			},
			{
				n: [
					"SJ",
					"flag",
					"flag: Svalbard & Jan Mayen",
					"flag: svalbard & jan mayen"
				],
				u: "1f1f8-1f1ef",
				a: "2"
			},
			{
				n: [
					"SK",
					"flag",
					"flag: Slovakia",
					"flag: slovakia"
				],
				u: "1f1f8-1f1f0",
				a: "2"
			},
			{
				n: [
					"SL",
					"flag",
					"flag: Sierra Leone",
					"flag: sierra leone"
				],
				u: "1f1f8-1f1f1",
				a: "2"
			},
			{
				n: [
					"SM",
					"flag",
					"flag: San Marino",
					"flag: san marino"
				],
				u: "1f1f8-1f1f2",
				a: "2"
			},
			{
				n: [
					"SN",
					"flag",
					"flag: Senegal",
					"flag: senegal"
				],
				u: "1f1f8-1f1f3",
				a: "2"
			},
			{
				n: [
					"SO",
					"flag",
					"flag: Somalia",
					"flag: somalia"
				],
				u: "1f1f8-1f1f4",
				a: "2"
			},
			{
				n: [
					"SR",
					"flag",
					"flag: Suriname",
					"flag: suriname"
				],
				u: "1f1f8-1f1f7",
				a: "2"
			},
			{
				n: [
					"SS",
					"flag",
					"flag: South Sudan",
					"flag: south sudan"
				],
				u: "1f1f8-1f1f8",
				a: "2"
			},
			{
				n: [
					"ST",
					"flag",
					"flag: São Tomé & Príncipe",
					"flag: são tomé & príncipe"
				],
				u: "1f1f8-1f1f9",
				a: "2"
			},
			{
				n: [
					"SV",
					"flag",
					"flag: El Salvador",
					"flag: el salvador"
				],
				u: "1f1f8-1f1fb",
				a: "2"
			},
			{
				n: [
					"SX",
					"flag",
					"flag: Sint Maarten",
					"flag: sint maarten"
				],
				u: "1f1f8-1f1fd",
				a: "2"
			},
			{
				n: [
					"SY",
					"flag",
					"flag: Syria",
					"flag: syria"
				],
				u: "1f1f8-1f1fe",
				a: "2"
			},
			{
				n: [
					"SZ",
					"flag",
					"flag: Eswatini",
					"flag: eswatini"
				],
				u: "1f1f8-1f1ff",
				a: "2"
			},
			{
				n: [
					"TA",
					"flag",
					"flag: Tristan da Cunha",
					"flag: tristan da cunha"
				],
				u: "1f1f9-1f1e6",
				a: "2"
			},
			{
				n: [
					"TC",
					"flag",
					"flag: Turks & Caicos Islands",
					"flag: turks & caicos islands"
				],
				u: "1f1f9-1f1e8",
				a: "2"
			},
			{
				n: [
					"TD",
					"flag",
					"flag: Chad",
					"flag: chad"
				],
				u: "1f1f9-1f1e9",
				a: "2"
			},
			{
				n: [
					"TF",
					"flag",
					"flag: French Southern Territories",
					"flag: french southern territories"
				],
				u: "1f1f9-1f1eb",
				a: "2"
			},
			{
				n: [
					"TG",
					"flag",
					"flag: Togo",
					"flag: togo"
				],
				u: "1f1f9-1f1ec",
				a: "2"
			},
			{
				n: [
					"TH",
					"flag",
					"flag: Thailand",
					"flag: thailand"
				],
				u: "1f1f9-1f1ed",
				a: "2"
			},
			{
				n: [
					"TJ",
					"flag",
					"flag: Tajikistan",
					"flag: tajikistan"
				],
				u: "1f1f9-1f1ef",
				a: "2"
			},
			{
				n: [
					"TK",
					"flag",
					"flag: Tokelau",
					"flag: tokelau"
				],
				u: "1f1f9-1f1f0",
				a: "2"
			},
			{
				n: [
					"TL",
					"flag",
					"flag: Timor Leste",
					"flag: timor leste"
				],
				u: "1f1f9-1f1f1",
				a: "2"
			},
			{
				n: [
					"TM",
					"flag",
					"flag: Turkmenistan",
					"flag: turkmenistan"
				],
				u: "1f1f9-1f1f2",
				a: "2"
			},
			{
				n: [
					"TN",
					"flag",
					"flag: Tunisia",
					"flag: tunisia"
				],
				u: "1f1f9-1f1f3",
				a: "2"
			},
			{
				n: [
					"TO",
					"flag",
					"flag: Tonga",
					"flag: tonga"
				],
				u: "1f1f9-1f1f4",
				a: "2"
			},
			{
				n: [
					"TR",
					"flag",
					"flag: Türkiye",
					"flag: türkiye"
				],
				u: "1f1f9-1f1f7",
				a: "2"
			},
			{
				n: [
					"TT",
					"flag",
					"flag: Trinidad & Tobago",
					"flag: trinidad & tobago"
				],
				u: "1f1f9-1f1f9",
				a: "2"
			},
			{
				n: [
					"TV",
					"flag",
					"flag: Tuvalu",
					"flag: tuvalu"
				],
				u: "1f1f9-1f1fb",
				a: "2"
			},
			{
				n: [
					"TW",
					"flag",
					"flag: Taiwan",
					"flag: taiwan"
				],
				u: "1f1f9-1f1fc",
				a: "2"
			},
			{
				n: [
					"TZ",
					"flag",
					"flag: Tanzania",
					"flag: tanzania"
				],
				u: "1f1f9-1f1ff",
				a: "2"
			},
			{
				n: [
					"UA",
					"flag",
					"flag: Ukraine",
					"flag: ukraine"
				],
				u: "1f1fa-1f1e6",
				a: "2"
			},
			{
				n: [
					"UG",
					"flag",
					"flag: Uganda",
					"flag: uganda"
				],
				u: "1f1fa-1f1ec",
				a: "2"
			},
			{
				n: [
					"UM",
					"flag",
					"flag: U.S. Outlying Islands",
					"flag: u.s. outlying islands"
				],
				u: "1f1fa-1f1f2",
				a: "2"
			},
			{
				n: [
					"UN",
					"flag",
					"flag: United Nations",
					"flag: united nations"
				],
				u: "1f1fa-1f1f3",
				a: "4"
			},
			{
				n: [
					"US",
					"flag",
					"flag: United States",
					"flag: united states"
				],
				u: "1f1fa-1f1f8",
				a: "0.6"
			},
			{
				n: [
					"UY",
					"flag",
					"flag: Uruguay",
					"flag: uruguay"
				],
				u: "1f1fa-1f1fe",
				a: "2"
			},
			{
				n: [
					"UZ",
					"flag",
					"flag: Uzbekistan",
					"flag: uzbekistan"
				],
				u: "1f1fa-1f1ff",
				a: "2"
			},
			{
				n: [
					"VA",
					"flag",
					"flag: Vatican City",
					"flag: vatican city"
				],
				u: "1f1fb-1f1e6",
				a: "2"
			},
			{
				n: [
					"VC",
					"flag",
					"flag: St. Vincent & Grenadines",
					"flag: st. vincent & grenadines"
				],
				u: "1f1fb-1f1e8",
				a: "2"
			},
			{
				n: [
					"VE",
					"flag",
					"flag: Venezuela",
					"flag: venezuela"
				],
				u: "1f1fb-1f1ea",
				a: "2"
			},
			{
				n: [
					"VG",
					"flag",
					"flag: British Virgin Islands",
					"flag: british virgin islands"
				],
				u: "1f1fb-1f1ec",
				a: "2"
			},
			{
				n: [
					"VI",
					"flag",
					"flag: U.S. Virgin Islands",
					"flag: u.s. virgin islands"
				],
				u: "1f1fb-1f1ee",
				a: "2"
			},
			{
				n: [
					"VN",
					"flag",
					"flag: Vietnam",
					"flag: vietnam"
				],
				u: "1f1fb-1f1f3",
				a: "2"
			},
			{
				n: [
					"VU",
					"flag",
					"flag: Vanuatu",
					"flag: vanuatu"
				],
				u: "1f1fb-1f1fa",
				a: "2"
			},
			{
				n: [
					"WF",
					"flag",
					"flag: Wallis & Futuna",
					"flag: wallis & futuna"
				],
				u: "1f1fc-1f1eb",
				a: "2"
			},
			{
				n: [
					"WS",
					"flag",
					"flag: Samoa",
					"flag: samoa"
				],
				u: "1f1fc-1f1f8",
				a: "2"
			},
			{
				n: [
					"XK",
					"flag",
					"flag: Kosovo",
					"flag: kosovo"
				],
				u: "1f1fd-1f1f0",
				a: "2"
			},
			{
				n: [
					"YE",
					"flag",
					"flag: Yemen",
					"flag: yemen"
				],
				u: "1f1fe-1f1ea",
				a: "2"
			},
			{
				n: [
					"YT",
					"flag",
					"flag: Mayotte",
					"flag: mayotte"
				],
				u: "1f1fe-1f1f9",
				a: "2"
			},
			{
				n: [
					"ZA",
					"flag",
					"flag: South Africa",
					"flag: south africa"
				],
				u: "1f1ff-1f1e6",
				a: "2"
			},
			{
				n: [
					"ZM",
					"flag",
					"flag: Zambia",
					"flag: zambia"
				],
				u: "1f1ff-1f1f2",
				a: "2"
			},
			{
				n: [
					"ZW",
					"flag",
					"flag: Zimbabwe",
					"flag: zimbabwe"
				],
				u: "1f1ff-1f1fc",
				a: "2"
			},
			{
				n: [
					"flag",
					"gbeng",
					"flag: England",
					"flag: england"
				],
				u: "1f3f4-e0067-e0062-e0065-e006e-e0067-e007f",
				a: "5"
			},
			{
				n: [
					"flag",
					"gbsct",
					"flag: Scotland",
					"flag: scotland"
				],
				u: "1f3f4-e0067-e0062-e0073-e0063-e0074-e007f",
				a: "5"
			},
			{
				n: [
					"flag",
					"gbwls",
					"flag: Wales",
					"flag: wales"
				],
				u: "1f3f4-e0067-e0062-e0077-e006c-e0073-e007f",
				a: "5"
			}
		]
	}
}, Cr = "epr_suggested";
function wr(e) {
	try {
		var t;
		if (!((t = window) != null && t.localStorage)) return [];
		var n = JSON.parse(window?.localStorage.getItem(Cr) ?? "[]");
		return e === Mn.FREQUENT ? n.sort(function(e, t) {
			return t.count - e.count;
		}) : n;
	} catch {
		return [];
	}
}
function Tr(e, t) {
	var n = wr(), r = J(e, t), i = J(e), a = n.find(function(e) {
		return e.unified === r;
	}), o;
	a ? o = [a].concat(n.filter(function(e) {
		return e !== a;
	})) : (a = {
		unified: r,
		original: i,
		count: 0
	}, o = [a].concat(n)), a.count++, o.length = Math.min(o.length, 14);
	try {
		var s;
		(s = window) == null || s.localStorage.setItem(Cr, JSON.stringify(o));
	} catch {}
}
function Er(e) {
	return e[G.name] ?? [];
}
function Dr(e) {
	if (!e) return "";
	var t = Er(e);
	return t[t.length - 1];
}
function Or(e) {
	var t = e.split("-");
	return Hn[t.splice(1, 1)[0]] ? t.join("-") : e;
}
function J(e, t) {
	var n = e[G.unified];
	return !t || !jr(e) ? n : Mr(e, t) ?? n;
}
function kr() {
	var e = Ei(), t = ai()[0], n = I.useMemo(function() {
		return (wr(e) ?? []).map(function(e) {
			return Nr(e.unified);
		}).filter(Boolean);
	}, [t, e]);
	return function(e) {
		return e === W.SUGGESTED ? n : Sr.emojis[e] ?? [];
	};
}
function Ar(e) {
	return e[G.variations] ?? [];
}
function jr(e) {
	return Ar(e).length > 0;
}
function Mr(e, t) {
	return t ? Ar(e).find(function(e) {
		return e.includes(t);
	}) : J(e);
}
function Nr(e) {
	if (e) return Fr[e] ? Fr[e] : Fr[Or(e)];
}
var Pr = /*#__PURE__*/ Object.values(Sr.emojis).flat(), Fr = {};
Pr.reduce(function(e, t) {
	return e[J(t)] = t, jr(t) && Ar(t).forEach(function(n) {
		e[n] = t;
	}), e;
}, Fr);
function Ir(e) {
	var t = e.split("-")[1];
	return Bn.includes(t) ? t : null;
}
var Lr = /*#__PURE__*/ I.createContext({
	emojiData: {},
	allEmojis: [],
	allEmojisByUnified: {},
	searchIndex: {},
	emojiByUnified: Nr,
	activeVariationFromUnified: function() {
		return null;
	}
});
function Rr(e) {
	var t = e.children, n = q(), r = n.customEmojis, i = n.emojiData, a = I.useMemo(function() {
		var e = JSON.parse(JSON.stringify(i || Sr));
		r && r.length > 0 && (e.emojis[W.CUSTOM] = r.map(Vr));
		var t = e.emojis || {}, n = Object.values(t).flat(), a = {}, o = {};
		return n.forEach(function(e) {
			var t = e[G.unified];
			if (a[t] = e, e[G.variations]) {
				var n;
				(n = e[G.variations]) == null || n.forEach(function(t) {
					a[t] = e;
				});
			}
			(e[G.name] || []).join("").toLowerCase().split("").forEach(function(n) {
				o[n] = o[n] ?? {}, o[n][t] = e;
			});
		}), {
			emojiData: e,
			allEmojis: n,
			allEmojisByUnified: a,
			searchIndex: o
		};
	}, [i, r]), o = I.useCallback(function(e) {
		if (e) return a.allEmojisByUnified[e] ?? a.allEmojisByUnified[Kn(e)];
	}, [a.allEmojisByUnified]);
	return I.createElement(Lr.Provider, { value: R({}, a, {
		emojiByUnified: o,
		activeVariationFromUnified: Qn
	}) }, t);
}
function zr() {
	return I.useContext(Lr);
}
function Br() {
	var e = zr(), t = e.emojiData, n = e.emojiByUnified, r = Ei(), i = ai()[0], a = I.useMemo(function() {
		return (wr(r) ?? []).map(function(e) {
			var t, r = n(e.unified);
			if (r) return R({}, r, (t = {}, t[G.unified] = e.unified, t));
		}).filter(Boolean);
	}, [
		i,
		r,
		n
	]);
	return function(e) {
		return e === W.SUGGESTED ? a : t.emojis?.[e] ?? [];
	};
}
function Vr(e) {
	var t;
	return t = {}, t[G.name] = e.names.map(function(e) {
		return e.toLowerCase();
	}), t[G.unified] = e.id.toLowerCase(), t[G.added_in] = "0", t[G.imgUrl] = e.imgUrl, t;
}
function Hr() {
	var e = Pi();
	return function(t) {
		return e.has(t);
	};
}
function Ur() {
	var e = M({}), t = ji(), n = zr().allEmojis;
	return N(function() {
		var r = parseFloat("" + t);
		return !t || Number.isNaN(r) ? e.current : n.reduce(function(e, t) {
			return Gr(t, r) && (e[qn(t)] = !0), e;
		}, e.current);
	}, [t, n]);
}
function Wr() {
	var e = Ur(), t = Hr();
	return function(n) {
		var r = Kn(qn(n));
		return !!(e[r] || t(r));
	};
}
function Gr(e, t) {
	return Wn(e) > t;
}
function Kr(e) {
	j(function() {
		e(!0);
	}, [e]);
}
function qr(e) {
	var t = e.children, n = Ur(), r = pi(), i = Ai(), a = zr().searchIndex, o = M(a);
	j(function() {
		o.current = a;
	}, [a]);
	var s = M(!1), c = M(!1), l = M(n), u = xr(Date.now(), 200), d = xr("", 100), f = A(!1), p = A(r), m = A(null), h = A(/* @__PURE__ */ new Set()), g = A(null), _ = A(i), v = A(!1), y = v[0], ee = v[1], x = A([]), S = A(null);
	return Kr(ee), b(Y.Provider, { value: {
		activeCategoryState: m,
		activeSkinTone: p,
		disallowClickRef: s,
		disallowMouseRef: c,
		disallowedEmojisRef: l,
		emojiVariationPickerState: g,
		emojisThatFailedToLoadState: h,
		filterRef: o,
		isPastInitialLoad: y,
		searchTerm: d,
		skinToneFanOpenState: f,
		suggestedUpdateState: u,
		reactionsModeState: _,
		visibleCategoriesState: x,
		emojiSizeState: S
	} }, t);
}
var Y = /*#__PURE__*/ Se({
	activeCategoryState: [null, function() {}],
	activeSkinTone: [U.NEUTRAL, function() {}],
	disallowClickRef: { current: !1 },
	disallowMouseRef: { current: !1 },
	disallowedEmojisRef: { current: {} },
	emojiVariationPickerState: [null, function() {}],
	emojisThatFailedToLoadState: [/*#__PURE__*/ new Set(), function() {}],
	filterRef: { current: {} },
	isPastInitialLoad: !0,
	searchTerm: ["", function() {
		return new Promise(function() {});
	}],
	skinToneFanOpenState: [!1, function() {}],
	suggestedUpdateState: [/*#__PURE__*/ Date.now(), function() {}],
	reactionsModeState: [!1, function() {}],
	visibleCategoriesState: [[], function() {
		return [];
	}],
	emojiSizeState: [null, function() {}]
});
function Jr() {
	return F(Y).filterRef;
}
function Yr() {
	return F(Y).disallowClickRef;
}
function Xr() {
	return F(Y).disallowMouseRef;
}
function Zr() {
	return F(Y).reactionsModeState;
}
function Qr() {
	return F(Y).searchTerm;
}
function $r() {
	return F(Y).activeSkinTone;
}
function ei() {
	return F(Y).emojisThatFailedToLoadState;
}
function ti() {
	return F(Y).emojiVariationPickerState;
}
function ni() {
	return F(Y).skinToneFanOpenState;
}
function ri() {
	return F(Y).visibleCategoriesState;
}
function ii() {
	return F(Y).emojiSizeState;
}
function ai() {
	var e = F(Y).suggestedUpdateState, t = e[0], n = e[1];
	return [t, function() {
		n(Date.now());
	}];
}
var oi = /*#__PURE__*/ I.createContext({});
function si() {
	return I.useContext(oi);
}
function ci(e) {
	var t = I.useRef({
		onEmojiClick: e.onEmojiClick || li,
		onReactionClick: e.onReactionClick || e.onEmojiClick,
		onSkinToneChange: e.onSkinToneChange || li
	});
	return I.useEffect(function() {
		t.current.onEmojiClick = e.onEmojiClick || li, t.current.onReactionClick = e.onReactionClick || e.onEmojiClick;
	}, [e.onEmojiClick, e.onReactionClick]), I.useEffect(function() {
		t.current.onSkinToneChange = e.onSkinToneChange || li;
	}, [e.onSkinToneChange]), t;
}
function li() {}
var ui;
(function(e) {
	e.REACTIONS = "reactions", e.PICKER = "picker";
})(ui ||= {});
function di() {
	var e = q();
	return [e.searchPlaceHolder, e.searchPlaceholder].find(function(e) {
		return e !== cr;
	}) ?? cr;
}
function fi() {
	return q().searchClearButtonLabel ?? lr;
}
function pi() {
	return q().defaultSkinTone;
}
function mi() {
	return q().allowExpandReactions;
}
function hi() {
	return q().skinTonesDisabled;
}
function gi() {
	return q().emojiStyle;
}
function _i() {
	return q().autoFocusSearch;
}
function vi() {
	return q().categories;
}
function yi() {
	return q().categoryIcons;
}
function bi() {
	return q().customEmojis;
}
function xi() {
	return q().open;
}
function Si(e) {
	var t = si().current, n = Zr()[1], r = t.onEmojiClick || function() {}, i = t.onReactionClick;
	return e === ui.REACTIONS && i ? function() {
		var e = [...arguments];
		return i.apply(void 0, e.concat([{ collapseToReactions: function() {
			n(function(e) {
				return e;
			});
		} }]));
	} : function() {
		var e = [...arguments];
		r.apply(void 0, e.concat([{ collapseToReactions: function() {
			n(!0);
		} }]));
	};
}
function Ci() {
	return si().current.onSkinToneChange || function() {};
}
function wi() {
	return q().previewConfig;
}
function Ti() {
	return q().theme;
}
function Ei() {
	return q().suggestedEmojisMode;
}
function Di() {
	return q().lazyLoadEmojis;
}
function Oi() {
	return q().className;
}
function ki() {
	var e = q(), t = e.height, n = e.width, r = e.style;
	return R({
		height: Li(t),
		width: Li(n)
	}, r);
}
function Ai() {
	return q().reactionsDefaultOpen;
}
function ji() {
	return q().emojiVersion;
}
function Mi() {
	return q().searchDisabled;
}
function Ni() {
	return q().skinTonePickerLocation;
}
function Pi() {
	return q().unicodeToHide;
}
function Fi() {
	return q().reactions;
}
function Ii() {
	return q().getEmojiUrl;
}
function Li(e) {
	return typeof e == "number" ? e + "px" : e;
}
function Ri(e) {
	return e > 0 ? e > 1 ? pr.replace("%n", e.toString()) : fr : ur;
}
function zi() {
	return !!Qr()[0];
}
function X(e) {
	e && requestAnimationFrame(function() {
		e.focus();
	});
}
function Bi(e) {
	if (e) {
		var t = e.previousElementSibling;
		X(t);
	}
}
function Vi(e) {
	if (e) {
		var t = e.nextElementSibling;
		X(t);
	}
}
function Hi(e) {
	if (e) {
		var t = e.firstElementChild;
		X(t);
	}
}
function Ui() {
	return document.activeElement;
}
function Wi(e) {
	var t = e.children, n = M(null), r = M(null), i = M(null), a = M(null), o = M(null), s = M(null), c = M(null), l = M(null), u = M(null);
	return b(Gi.Provider, { value: {
		AnchoredEmojiRef: r,
		BodyRef: i,
		EmojiListRef: a,
		CategoryNavigationRef: c,
		PickerMainRef: n,
		SearchInputRef: o,
		SkinTonePickerRef: s,
		VariationPickerRef: l,
		ReactionsRef: u
	} }, t);
}
var Gi = /*#__PURE__*/ Se({
	AnchoredEmojiRef: /*#__PURE__*/ S(),
	BodyRef: /*#__PURE__*/ S(),
	CategoryNavigationRef: /*#__PURE__*/ S(),
	EmojiListRef: /*#__PURE__*/ S(),
	PickerMainRef: /*#__PURE__*/ S(),
	SearchInputRef: /*#__PURE__*/ S(),
	SkinTonePickerRef: /*#__PURE__*/ S(),
	VariationPickerRef: /*#__PURE__*/ S(),
	ReactionsRef: /*#__PURE__*/ S()
});
function Ki() {
	return F(Gi);
}
function qi() {
	return Ki().EmojiListRef;
}
function Ji() {
	return Ki().PickerMainRef;
}
function Yi() {
	return Ki().AnchoredEmojiRef;
}
function Xi() {
	var e = Yi();
	return function(t) {
		t === null && e.current !== null && X(e.current), e.current = t;
	};
}
function Z() {
	return Ki().BodyRef;
}
function Zi() {
	return Ki().ReactionsRef;
}
function Qi() {
	return Ki().SearchInputRef;
}
function $i() {
	return Ki().SkinTonePickerRef;
}
function ea() {
	return Ki().CategoryNavigationRef;
}
function ta() {
	return Ki().VariationPickerRef;
}
function na(e, t) {
	t === void 0 && (t = 0);
	var n = xo(e);
	n && requestAnimationFrame(function() {
		n.scrollTop = t;
	});
}
function ra(e, t) {
	var n = xo(e);
	n && requestAnimationFrame(function() {
		n.scrollTop += t;
	});
}
function ia() {
	var e = Z();
	return P(function(t) {
		requestAnimationFrame(function() {
			e.current && (e.current.scrollTop = t);
		});
	}, [e]);
}
function aa(e) {
	if (!(!e || !bo(e)) && !e.closest(B(z.variationPicker))) {
		var t = Co(e), n = So(e);
		ra(t, -(yo(Vo(e)) - n));
	}
}
function oa(e) {
	var t = Ro(e);
	X(t), aa(t);
}
function sa(e) {
	var t = Ro(e);
	X(t), t?.click();
}
function ca(e) {
	X(Fo(e));
}
function la(e) {
	if (e) {
		var t = Io(e);
		if (!t) return oa(Bo(e));
		X(t), aa(t);
	}
}
function ua(e) {
	if (e) {
		var t = Lo(e);
		if (!t) return ca(zo(e));
		X(t), aa(t);
	}
}
function da(e, t) {
	if (e) {
		var n = pa(e);
		if (!n) return t();
		X(n), aa(n);
	}
}
function fa(e) {
	if (e) return X(ma(e));
}
function pa(e) {
	if (!e) return null;
	var t = Ho(e), n = Vo(t), r = co(t, e), i = Po(n), a = i.indexOf(e), o = a % r;
	if (a === -1) return null;
	if (i[a - r]) return i[a - r];
	var s = zo(n);
	if (!s) return null;
	var c = Po(s);
	if (o > c.length % r - 1) return c.at(-1);
	for (var l = c.length - 1; l >= 0; l--) if (l % r === o) return c[l];
	return c.at(-1);
}
function ma(e) {
	if (!e) return null;
	var t = Ho(e), n = Vo(t), r = co(t, e), i = Po(n), a = i.indexOf(e);
	if (a === -1) return null;
	if (i[a + (r - a % r - 1) + 1]) {
		for (var o = a + r; o % r >= 0; o--) if (i[o]) return i[o];
	}
	var s = a % r, c = Po(Bo(n));
	return c[s] ? c[s] : c.at(0) ?? null;
}
function ha() {
	var e = ti(), t = e[0], n = e[1], r = ni(), i = r[0], a = r[1];
	return P(function() {
		t && n(null), i && a(!1);
	}, [
		t,
		i,
		n,
		a
	]);
}
function ga() {
	var e = ti()[0], t = ni()[0];
	return function() {
		return !!e || t;
	};
}
function _a() {
	var e = Xr();
	return function() {
		e.current = !0;
	};
}
function va() {
	var e = Xr();
	return function() {
		e.current = !1;
	};
}
function ya() {
	var e = Xr();
	return function() {
		return e.current;
	};
}
function ba() {
	var e = Z(), t = va(), n = ya();
	j(function() {
		var r = e.current;
		r?.addEventListener("mousemove", i, { passive: !0 });
		function i() {
			n() && t();
		}
		return function() {
			r?.removeEventListener("mousemove", i);
		};
	}, [
		e,
		t,
		n
	]);
}
function xa() {
	var e = Qi();
	return P(function() {
		X(e.current);
	}, [e]);
}
function Sa() {
	var e = $i();
	return P(function() {
		e.current && Hi(e.current);
	}, [e]);
}
function Ca() {
	var e = ea();
	return P(function() {
		e.current && Hi(e.current);
	}, [e]);
}
function wa() {
	var e = Jr();
	return function t(n) {
		if (typeof n == "function") return t(n(e.current));
		e.current = n;
	};
}
function Ta() {
	var e = Oa(), t = Qi(), n = xa();
	return function() {
		t.current && (t.current.value = ""), e(""), n();
	};
}
function Ea() {
	var e = Qi(), t = Oa();
	return function(n) {
		e.current ? (e.current.value = "" + e.current.value + n, t(Pa(e.current.value))) : t(Pa(n));
	};
}
function Da() {
	var e = Qi(), t = Jr(), n = wa(), r = Oa(), i = Qr()[0];
	return {
		onChange: a,
		searchTerm: i,
		SearchInputRef: e,
		statusSearchResults: Fa(t.current, i)
	};
	function a(e) {
		var i = t.current, a = e.toLowerCase();
		if (i != null && i[a] || a.length <= 1) return r(a);
		var o = Na(a, i);
		if (!o) return r(a);
		n(function(e) {
			var t;
			return Object.assign(e, (t = {}, t[a] = ka(o, a), t));
		}), r(a);
	}
}
function Oa() {
	var e = Qr()[1], t = Ji();
	return function(n) {
		requestAnimationFrame(function() {
			e(n && n?.toLowerCase()).then(function() {
				na(t.current, 0);
			});
		});
	};
}
function ka(e, t) {
	var n = {};
	for (var r in e) {
		var i = e[r];
		Aa(i, t) && (n[r] = i);
	}
	return n;
}
function Aa(e, t) {
	return Un(e).some(function(e) {
		return e.includes(t);
	});
}
function ja() {
	var e = Jr().current, t = Qr()[0];
	return function(n) {
		return Ma(n, e, t);
	};
}
function Ma(e, t, n) {
	var r;
	return !t || !n ? !1 : !((r = t[n]) != null && r[e]);
}
function Na(e, t) {
	if (!t) return null;
	if (t[e]) return t[e];
	var n = Object.keys(t).sort(function(e, t) {
		return t.length - e.length;
	}).find(function(t) {
		return e.includes(t);
	});
	return n ? t[n] : null;
}
function Pa(e) {
	return !e || typeof e != "string" ? "" : e.trim().toLowerCase();
}
function Fa(e, t) {
	return e != null && e[t] ? Ri(Object.entries(e?.[t])?.length || 0) : "";
}
function Ia() {
	var e = Xi(), t = ti()[1];
	return function(n) {
		var r = ho(n)[0];
		r && (e(n), t(r));
	};
}
function La() {
	return Ni() === Pn.SEARCH;
}
function Ra() {
	return Ni() === Pn.PREVIEW;
}
var Q;
(function(e) {
	e.ArrowDown = "ArrowDown", e.ArrowUp = "ArrowUp", e.ArrowLeft = "ArrowLeft", e.ArrowRight = "ArrowRight", e.Escape = "Escape", e.Enter = "Enter", e.Space = " ";
})(Q ||= {});
function za() {
	Ba(), Va(), Ha(), Ua(), Wa();
}
function Ba() {
	var e = Ji(), t = Ta(), n = ia(), r = Qi(), i = xa(), a = ga(), o = _a(), s = ha(), c = N(function() {
		return function(e) {
			var r = e.key;
			switch (o(), r) {
				case Q.Escape:
					if (e.preventDefault(), a()) {
						s();
						return;
					}
					t(), n(0), i();
					break;
			}
		};
	}, [
		n,
		t,
		s,
		i,
		a,
		o
	]);
	j(function() {
		var t = e.current;
		if (t) return t.addEventListener("keydown", c), function() {
			t.removeEventListener("keydown", c);
		};
	}, [
		e,
		r,
		n,
		c
	]);
}
function Va() {
	var e = Sa(), t = Ji(), n = Z(), r = Qi(), i = ni()[1], a = Ga(), o = La(), s = N(function() {
		return function(t) {
			switch (t.key) {
				case Q.ArrowRight:
					if (!o) return;
					t.preventDefault(), i(!0), e();
					break;
				case Q.ArrowDown:
					t.preventDefault(), a();
					break;
				case Q.Enter:
					t.preventDefault(), sa(n.current);
					break;
			}
		};
	}, [
		e,
		a,
		i,
		n,
		o
	]);
	j(function() {
		var e = r.current;
		if (e) return e.addEventListener("keydown", s), function() {
			e.removeEventListener("keydown", s);
		};
	}, [
		t,
		r,
		s
	]);
}
function Ha() {
	var e = $i(), t = xa(), n = Qi(), r = Ga(), i = ni(), a = i[0], o = i[1], s = Ra(), c = La(), l = Ya(), u = N(function() {
		return (function(e) {
			var n = e.key;
			if (c) switch (n) {
				case Q.ArrowLeft:
					if (e.preventDefault(), !a) return t();
					qa(t);
					break;
				case Q.ArrowRight:
					if (e.preventDefault(), !a) return t();
					Ja();
					break;
				case Q.ArrowDown:
					e.preventDefault(), a && o(!1), r();
					break;
				default:
					l(e);
					break;
			}
			if (s) switch (n) {
				case Q.ArrowUp:
					if (e.preventDefault(), !a) return t();
					qa(t);
					break;
				case Q.ArrowDown:
					if (e.preventDefault(), !a) return t();
					Ja();
					break;
				default:
					l(e);
					break;
			}
		});
	}, [
		a,
		t,
		o,
		r,
		l,
		s,
		c
	]);
	j(function() {
		var t = e.current;
		if (t) return t.addEventListener("keydown", u), function() {
			t.removeEventListener("keydown", u);
		};
	}, [
		e,
		n,
		a,
		u
	]);
}
function Ua() {
	var e = xa(), t = ea(), n = Z(), r = Ya(), i = N(function() {
		return function(t) {
			switch (t.key) {
				case Q.ArrowUp:
					t.preventDefault(), e();
					break;
				case Q.ArrowRight:
					t.preventDefault(), Vi(Ui());
					break;
				case Q.ArrowLeft:
					t.preventDefault(), Bi(Ui());
					break;
				case Q.ArrowDown:
					t.preventDefault(), oa(n.current);
					break;
				default:
					r(t);
					break;
			}
		};
	}, [
		n,
		e,
		r
	]);
	j(function() {
		var e = t.current;
		if (e) return e.addEventListener("keydown", i), function() {
			e.removeEventListener("keydown", i);
		};
	}, [
		t,
		n,
		i
	]);
}
function Wa() {
	var e = Z(), t = Ka(), n = Ia(), r = ga(), i = ha(), a = Ya(), o = N(function() {
		return (function(e) {
			var o = e.key, s = $(Ui());
			switch (o) {
				case Q.ArrowRight:
					e.preventDefault(), la(s);
					break;
				case Q.ArrowLeft:
					e.preventDefault(), ua(s);
					break;
				case Q.ArrowDown:
					if (e.preventDefault(), r()) {
						i();
						break;
					}
					fa(s);
					break;
				case Q.ArrowUp:
					if (e.preventDefault(), r()) {
						i();
						break;
					}
					da(s, t);
					break;
				case Q.Space:
					e.preventDefault(), n(e.target);
					break;
				default:
					a(e);
					break;
			}
		});
	}, [
		t,
		a,
		n,
		r,
		i
	]);
	j(function() {
		var t = e.current;
		if (t) return t.addEventListener("keydown", o), function() {
			t.removeEventListener("keydown", o);
		};
	}, [e, o]);
}
function Ga() {
	var e = Ca(), t = zi(), n = Z();
	return P(function() {
		return t ? oa(n.current) : e();
	}, [
		n,
		e,
		t
	]);
}
function Ka() {
	var e = xa(), t = Ca(), n = zi();
	return P(function() {
		return n ? e() : t();
	}, [
		e,
		n,
		t
	]);
}
function qa(e) {
	var t = Ui();
	t && (uo(t) || e(), Vi(t));
}
function Ja() {
	var e = Ui();
	e && Bi(e);
}
function Ya() {
	var e = Ea(), t = xa(), n = Mi(), r = ha();
	return function(i) {
		var a = i.key;
		Xa(i) || n || a.match(/(^[a-zA-Z0-9]$){1}/) && (i.preventDefault(), r(), t(), e(a));
	};
}
function Xa(e) {
	var t = e.metaKey, n = e.ctrlKey, r = e.altKey;
	return t || n || r;
}
function Za(e, t, n, r, i, a, o, s) {
	if (e && t !== H.NATIVE) {
		var c = qn(e);
		$a.has(c) || !a || !o || setTimeout(function() {
			var c = i + a.top, l = n + r;
			c >= l && c < l + o.emojiSize * 2 && Qa(s, e, t);
		});
	}
}
function Qa(e, t, n) {
	if (t) {
		var r = qn(t);
		$a.has(r) || ($a.add(r), Yn(t).concat(r).forEach(function(t) {
			eo(e(t, n));
		}));
	}
}
var $a = /*#__PURE__*/ new Set();
function eo(e) {
	var t = new Image();
	t.src = e;
}
function to() {
	var e = Z(), t = gi(), n = Ii();
	j(function() {
		if (t === H.NATIVE) return;
		var r = e.current;
		return r?.addEventListener("focusin", i), function() {
			r?.removeEventListener("focusin", i);
		};
		function i(e) {
			var r = $(e.target);
			if (r) {
				var i = ho(r)[0];
				i && jr(i) && Qa(n, i, t);
			}
		}
	}, [
		e,
		t,
		n
	]);
}
var no = ["width", "height"], ro = 40;
function io(e) {
	var t = e.children;
	return b(qr, null, b(ao, null, t));
}
function ao(e) {
	var t, n = e.children, r = Zr()[0], i = Ti(), a = zi(), o = Ji(), s = Oi(), c = ki();
	za(), to();
	var l = c || {}, u = l.width, d = l.height, f = Sn(l, no);
	return b("aside", {
		className: L(so.main, so.baseVariables, i === Nn.DARK && so.darkTheme, i === Nn.AUTO && so.autoThemeDark, (t = {}, t[z.searchActive] = a, t), r && so.reactionsMenu, s),
		ref: o,
		style: R({}, f, !r && {
			height: d,
			width: u
		})
	}, n);
}
var oo = {
	"--epr-emoji-variation-picker-bg-color": "var(--epr-dark-emoji-variation-picker-bg-color)",
	"--epr-hover-bg-color-reduced-opacity": "var(--epr-dark-hover-bg-color-reduced-opacity)",
	"--epr-highlight-color": "var(--epr-dark-highlight-color)",
	"--epr-text-color": "var(--epr-dark-text-color)",
	"--epr-hover-bg-color": "var(--epr-dark-hover-bg-color)",
	"--epr-focus-bg-color": "var(--epr-dark-focus-bg-color)",
	"--epr-search-input-bg-color": "var(--epr-dark-search-input-bg-color)",
	"--epr-category-label-bg-color": "var(--epr-dark-category-label-bg-color)",
	"--epr-picker-border-color": "var(--epr-dark-picker-border-color)",
	"--epr-bg-color": "var(--epr-dark-bg-color)",
	"--epr-reactions-bg-color": "var(--epr-dark-reactions-bg-color)",
	"--epr-search-input-bg-color-active": "var(--epr-dark-search-input-bg-color-active)",
	"--epr-emoji-variation-indicator-color": "var(--epr-dark-emoji-variation-indicator-color)",
	"--epr-category-icon-active-color": "var(--epr-dark-category-icon-active-color)",
	"--epr-skin-tone-picker-menu-color": "var(--epr-dark-skin-tone-picker-menu-color)",
	"--epr-skin-tone-outer-border-color": "var(--epr-dark-skin-tone-outer-border-color)",
	"--epr-skin-tone-inner-border-color": "var(--epr-dark-skin-tone-inner-border-color)"
}, so = /*#__PURE__*/ V.create({
	main: {
		".": ["epr-main", z.emojiPicker],
		position: "relative",
		display: "flex",
		flexDirection: "column",
		borderWidth: "1px",
		borderStyle: "solid",
		borderRadius: "var(--epr-picker-border-radius)",
		borderColor: "var(--epr-picker-border-color)",
		backgroundColor: "var(--epr-bg-color)",
		overflow: "hidden",
		transition: "height 0.3s ease-in-out, background-color 0.1s ease-in-out",
		"*": {
			boxSizing: "border-box",
			fontFamily: "sans-serif"
		}
	},
	baseVariables: { "--": {
		"--epr-highlight-color": "#007aeb",
		"--epr-hover-bg-color": "#e5f0fa",
		"--epr-hover-bg-color-reduced-opacity": "#e5f0fa80",
		"--epr-focus-bg-color": "#e0f0ff",
		"--epr-text-color": "#858585",
		"--epr-search-input-bg-color": "#f6f6f6",
		"--epr-picker-border-color": "#e7e7e7",
		"--epr-bg-color": "#fff",
		"--epr-reactions-bg-color": "#ffffff90",
		"--epr-category-icon-active-color": "#6aa8de",
		"--epr-skin-tone-picker-menu-color": "#ffffff95",
		"--epr-skin-tone-outer-border-color": "#555555",
		"--epr-skin-tone-inner-border-color": "var(--epr-bg-color)",
		"--epr-horizontal-padding": "10px",
		"--epr-picker-border-radius": "8px",
		"--epr-header-padding": "15px var(--epr-horizontal-padding)",
		"--epr-active-skin-tone-indicator-border-color": "var(--epr-highlight-color)",
		"--epr-active-skin-hover-color": "var(--epr-hover-bg-color)",
		"--epr-search-input-bg-color-active": "var(--epr-search-input-bg-color)",
		"--epr-search-input-padding": "0 30px",
		"--epr-search-input-border-radius": "8px",
		"--epr-search-input-height": "40px",
		"--epr-search-input-text-color": "var(--epr-text-color)",
		"--epr-search-input-placeholder-color": "var(--epr-text-color)",
		"--epr-search-bar-inner-padding": "var(--epr-horizontal-padding)",
		"--epr-search-border-color": "var(--epr-search-input-bg-color)",
		"--epr-search-border-color-active": "var(--epr-highlight-color)",
		"--epr-category-navigation-button-size": "30px",
		"--epr-emoji-variation-picker-height": "45px",
		"--epr-emoji-variation-picker-bg-color": "var(--epr-bg-color)",
		"--epr-preview-height": "70px",
		"--epr-preview-text-size": "14px",
		"--epr-preview-text-padding": "0 var(--epr-horizontal-padding)",
		"--epr-preview-border-color": "var(--epr-picker-border-color)",
		"--epr-preview-text-color": "var(--epr-text-color)",
		"--epr-category-padding": "0 var(--epr-horizontal-padding)",
		"--epr-category-label-bg-color": "#ffffffe6",
		"--epr-category-label-text-color": "var(--epr-text-color)",
		"--epr-category-label-padding": "0 var(--epr-horizontal-padding)",
		"--epr-category-label-height": ro + "px",
		"--epr-emoji-size": "30px",
		"--epr-emoji-padding": "5px",
		"--epr-emoji-fullsize": "calc(var(--epr-emoji-size) + var(--epr-emoji-padding) * 2)",
		"--epr-emoji-hover-color": "var(--epr-hover-bg-color)",
		"--epr-emoji-variation-indicator-color": "var(--epr-picker-border-color)",
		"--epr-emoji-variation-indicator-color-hover": "var(--epr-text-color)",
		"--epr-header-overlay-z-index": "3",
		"--epr-emoji-variations-indictator-z-index": "1",
		"--epr-category-label-z-index": "2",
		"--epr-skin-variation-picker-z-index": "5",
		"--epr-preview-z-index": "6",
		"--epr-dark": "#000",
		"--epr-dark-emoji-variation-picker-bg-color": "var(--epr-dark)",
		"--epr-dark-highlight-color": "#c0c0c0",
		"--epr-dark-text-color": "var(--epr-highlight-color)",
		"--epr-dark-hover-bg-color": "#363636f6",
		"--epr-dark-hover-bg-color-reduced-opacity": "#36363680",
		"--epr-dark-focus-bg-color": "#474747",
		"--epr-dark-search-input-bg-color": "#333333",
		"--epr-dark-category-label-bg-color": "#222222e6",
		"--epr-dark-picker-border-color": "#151617",
		"--epr-dark-bg-color": "#222222",
		"--epr-dark-reactions-bg-color": "#22222290",
		"--epr-dark-search-input-bg-color-active": "var(--epr-dark)",
		"--epr-dark-emoji-variation-indicator-color": "#444",
		"--epr-dark-category-icon-active-color": "#3271b7",
		"--epr-dark-skin-tone-picker-menu-color": "#22222295",
		"--epr-dark-skin-tone-outer-border-color": "var(--epr-dark-picker-border-color)",
		"--epr-dark-skin-tone-inner-border-color": "#00000000"
	} },
	autoThemeDark: {
		".": z.autoTheme,
		"@media (prefers-color-scheme: dark)": { "--": oo }
	},
	darkTheme: {
		".": z.darkTheme,
		"--": oo
	},
	reactionsMenu: {
		".": "epr-reactions",
		height: "50px",
		display: "inline-flex",
		backgroundColor: "var(--epr-reactions-bg-color)",
		backdropFilter: "blur(8px)",
		"--": { "--epr-picker-border-radius": "50px" }
	}
});
function co(e, t) {
	if (!e || !t) return 0;
	var n = e.getBoundingClientRect().width, r = t.getBoundingClientRect().width;
	return Math.floor(n / r);
}
function lo(e, t, n) {
	if (n === void 0 && (n = 0), !e || !t.length) return null;
	var r = e.getBoundingClientRect().top, i = e.getBoundingClientRect().bottom, a = r + fo(e);
	return t.find(function(e) {
		var t = e.getBoundingClientRect().top, o = e.getBoundingClientRect().bottom, s = e.clientHeight * n, c = t + s, l = o - s;
		return c < a ? !1 : c >= r && c <= i || l >= r && l <= i;
	}) || null;
}
function uo(e) {
	return !!e.nextElementSibling;
}
function fo(e) {
	if (!e) return ro;
	var t = e.querySelector(B(z.label));
	if (t) {
		var n = t.getBoundingClientRect().height;
		if (n > 0) return n;
	}
	return ro;
}
var po = "button" + /*#__PURE__*/ B(z.emoji), mo = /*#__PURE__*/ [
	po,
	B(z.visible),
	":not(" + B(z.hidden) + ")"
].join("");
function $(e) {
	return e?.closest(po) ?? null;
}
function ho(e) {
	var t = Oo(e), n = Do(e);
	if (!t) return [];
	var r = Nr(n ?? t);
	return r ? [r, n] : [];
}
function go(e) {
	return !!(e?.matches(po) || e != null && e.parentElement?.matches(po));
}
function _o(e) {
	return e?.clientHeight ?? 0;
}
function vo(e) {
	if (!e) return 0;
	var t = $(e), n = Vo(t), r = yo(n);
	return To(t) + To(n) + r;
}
function yo(e) {
	if (!e) return 0;
	var t = e.querySelector(B(z.categoryContent));
	return (e?.clientHeight ?? 0) - (t?.clientHeight ?? 0);
}
function bo(e) {
	return e ? So(e) < yo(Vo(e)) : !1;
}
function xo(e) {
	return e ? e.matches(B(z.scrollBody)) ? e : e.querySelector(B(z.scrollBody)) : null;
}
function So(e) {
	return e ? vo(e) - (Co(e)?.scrollTop ?? 0) : 0;
}
function Co(e) {
	return e ? e.closest(B(z.scrollBody)) ?? null : null;
}
function wo(e) {
	var t = $(e), n = Vo(t);
	return Eo(t) + Eo(n);
}
function To(e) {
	return e?.offsetTop ?? 0;
}
function Eo(e) {
	return e?.offsetLeft ?? 0;
}
function Do(e) {
	return Ao($(e), "unified") ?? null;
}
function Oo(e) {
	var t = Do(e);
	return t ? Or(t) : null;
}
function ko(e) {
	return e ? {
		unified: Do(e),
		originalUnified: Oo(e)
	} : {
		unified: null,
		originalUnified: null
	};
}
function Ao(e, t) {
	return jo(e)[t] ?? null;
}
function jo(e) {
	return e?.dataset ?? {};
}
function Mo(e) {
	return e.classList.contains(z.visible);
}
function No(e) {
	return !e || e.classList.contains(z.hidden);
}
function Po(e) {
	return e ? Array.from(e.querySelectorAll(mo)) : [];
}
function Fo(e) {
	if (!e) return null;
	var t = Po(e).slice(-1)[0];
	return t ? Mo(t) ? t : Lo(t) : null;
}
function Io(e) {
	var t = e.nextElementSibling;
	return t ? Mo(t) ? t : Io(t) : Ro(Bo(e));
}
function Lo(e) {
	var t = e.previousElementSibling;
	return t ? Mo(t) ? t : Lo(t) : Fo(zo(e));
}
function Ro(e) {
	return e ? lo(e, Po(e), .1) : null;
}
function zo(e) {
	var t = Vo(e);
	if (!t) return null;
	var n = t.previousElementSibling;
	return n ? No(n) ? zo(n) : n : null;
}
function Bo(e) {
	var t = Vo(e);
	if (!t) return null;
	var n = t.nextElementSibling;
	return n ? No(n) ? Bo(n) : n : null;
}
function Vo(e) {
	return e ? e.closest(B(z.category)) : null;
}
function Ho(e) {
	return e ? e.closest(B(z.categoryContent)) : null;
}
function Uo(e) {
	return e.split("-").map(function(e) {
		return String.fromCodePoint(parseInt(e, 16));
	}).join("");
}
function Wo(e) {
	return e.category === W.CUSTOM;
}
function Go(e) {
	return e.imgUrl !== void 0;
}
function Ko(e, t) {
	var n = M(), r = Ia(), i = Yr(), a = ti()[1], o = ha(), s = $r()[0], c = Si(t), l = ai()[1], u = Ii(), d = gi(), f = zr().emojiByUnified, p = P(function(e) {
		if (!i.current) {
			o();
			var t = qo(e, f), n = t[0], r = t[1];
			if (!(!n || !r)) {
				var a = Ir(r) || s;
				l(), Tr(n, a), c(Jo(n, a, d, u), e);
			}
		}
	}, [
		s,
		o,
		i,
		f,
		c,
		l,
		u,
		d
	]), m = P(function(e) {
		n.current && clearTimeout(n.current);
		var t = qo(e, f)[0];
		!t || !jr(t) || (n.current = window?.setTimeout(function() {
			i.current = !0, n.current = void 0, o(), r(e.target), a(t);
		}, 500));
	}, [
		i,
		f,
		o,
		r,
		a
	]), h = P(function() {
		n.current ? (clearTimeout(n.current), n.current = void 0) : i.current && requestAnimationFrame(function() {
			i.current = !1;
		});
	}, [i]);
	j(function() {
		if (e.current) {
			var t = e.current;
			return t.addEventListener("click", p, { passive: !0 }), t.addEventListener("mousedown", m, { passive: !0 }), t.addEventListener("mouseup", h, { passive: !0 }), function() {
				t?.removeEventListener("click", p), t?.removeEventListener("mousedown", m), t?.removeEventListener("mouseup", h);
			};
		}
	}, [
		e,
		p,
		m,
		h
	]);
}
function qo(e, t) {
	var n = e?.target;
	if (!go(n)) return [];
	var r = ko(n), i = r.unified, a = r.originalUnified, o = i ?? a;
	if (!o) return [];
	var s = t(o);
	return s ? [s, i ?? o] : [];
}
function Jo(e, t, n, r) {
	var i = Er(e);
	if (Go(e)) {
		var a = J(e);
		return {
			activeSkinTone: t,
			emoji: a,
			getImageUrl: function() {
				return e.imgUrl;
			},
			imageUrl: e.imgUrl,
			isCustom: !0,
			names: i,
			unified: a,
			unifiedWithoutSkinTone: a
		};
	}
	var o = J(e, t);
	return {
		activeSkinTone: t,
		emoji: Uo(o),
		getImageUrl: function(e) {
			return e === void 0 && (e = n ?? H.APPLE), r(o, e);
		},
		imageUrl: r(o, n ?? H.APPLE),
		isCustom: !1,
		names: i,
		unified: o,
		unifiedWithoutSkinTone: J(e)
	};
}
function Yo(e) {
	return b("button", Object.assign({ type: "button" }, e, { className: L(Xo.button, e.className) }), e.children);
}
var Xo = /*#__PURE__*/ V.create({ button: {
	".": "epr-btn",
	cursor: "pointer",
	border: "0",
	background: "none",
	outline: "none"
} });
function Zo(e) {
	var t, n = e.emojiNames, r = e.unified, i = e.hidden, a = e.hiddenOnSearch, o = e.showVariations, s = o === void 0 || o, c = e.hasVariations, l = e.children, u = e.className, d = e.noBackground, f = d !== void 0 && d, p = e.style;
	return b(Yo, {
		className: L($o.emoji, i && En.hidden, a && On.hiddenOnSearch, (t = {}, t[z.visible] = !i && !a, t), !!(c && s) && $o.hasVariations, f && $o.noBackground, u),
		"data-unified": r,
		"aria-label": Qo(n),
		"data-full-name": n,
		style: p
	}, l);
}
function Qo(e) {
	return e[e.length - 1];
}
var $o = /*#__PURE__*/ V.create({
	emoji: {
		".": z.emoji,
		position: "relative",
		width: "var(--epr-emoji-fullsize)",
		height: "var(--epr-emoji-fullsize)",
		boxSizing: "border-box",
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		maxWidth: "var(--epr-emoji-fullsize)",
		maxHeight: "var(--epr-emoji-fullsize)",
		borderRadius: "8px",
		overflow: "hidden",
		transition: "background-color 0.2s",
		":hover": { backgroundColor: "var(--epr-emoji-hover-color)" },
		":focus": { backgroundColor: "var(--epr-focus-bg-color)" }
	},
	noBackground: {
		background: "none",
		":hover": {
			backgroundColor: "transparent",
			background: "none"
		},
		":focus": {
			backgroundColor: "transparent",
			background: "none"
		}
	},
	hasVariations: {
		".": z.emojiHasVariations,
		":after": {
			content: "",
			display: "block",
			width: "0",
			height: "0",
			right: "0px",
			bottom: "1px",
			position: "absolute",
			borderLeft: "4px solid transparent",
			borderRight: "4px solid transparent",
			transform: "rotate(135deg)",
			borderBottom: "4px solid var(--epr-emoji-variation-indicator-color)",
			zIndex: "var(--epr-emoji-variations-indictator-z-index)"
		},
		":hover:after": { borderBottom: "4px solid var(--epr-emoji-variation-indicator-color-hover)" }
	}
}), es = /*#__PURE__*/ V.create({
	external: {
		".": z.external,
		fontSize: "0"
	},
	common: {
		alignSelf: "center",
		justifySelf: "center",
		display: "block"
	}
});
function ts(e) {
	var t = e.emojiName, n = e.style, r = e.lazyLoad, i = r !== void 0 && r, a = e.imgUrl, o = e.onError, s = e.className;
	return b("img", {
		src: a,
		alt: t,
		className: L(ns.emojiImag, es.external, es.common, s),
		loading: i ? "lazy" : "eager",
		onError: o,
		style: n
	});
}
var ns = /*#__PURE__*/ V.create({ emojiImag: {
	".": "epr-emoji-img",
	maxWidth: "var(--epr-emoji-fullsize)",
	maxHeight: "var(--epr-emoji-fullsize)",
	minWidth: "var(--epr-emoji-fullsize)",
	minHeight: "var(--epr-emoji-fullsize)",
	padding: "var(--epr-emoji-padding)"
} });
function rs(e) {
	var t = e.unified, n = e.style, r = e.className;
	return b("span", {
		className: L(is.nativeEmoji, es.common, es.external, r),
		"data-unified": t,
		style: n
	}, Uo(t));
}
var is = /*#__PURE__*/ V.create({ nativeEmoji: {
	".": "epr-emoji-native",
	fontFamily: "\"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Segoe UI\", \"Apple Color Emoji\", \"Twemoji Mozilla\", \"Noto Color Emoji\", \"EmojiOne Color\", \"Android Emoji\"!important",
	position: "relative",
	lineHeight: "100%",
	fontSize: "var(--epr-emoji-size)",
	textAlign: "center",
	alignSelf: "center",
	justifySelf: "center",
	letterSpacing: "0",
	padding: "var(--epr-emoji-padding)"
} });
function as(e) {
	var t = e.emoji, n = e.unified, r = e.emojiStyle, i = e.size, a = e.lazyLoad, o = e.getEmojiUrl, s = o === void 0 ? Jn : o, c = e.className, l = ei()[1], u = zr().emojiByUnified, d = {};
	i && (d.width = d.height = d.fontSize = i + "px");
	var f = t || u(n);
	if (!f) return null;
	if (Go(f)) return b(ts, {
		style: d,
		emojiName: n,
		emojiStyle: H.NATIVE,
		lazyLoad: a,
		imgUrl: f.imgUrl,
		onError: p,
		className: c
	});
	return b(C, null, r === H.NATIVE ? b(rs, {
		unified: n,
		style: d,
		className: c
	}) : b(ts, {
		style: d,
		emojiName: Gn(f),
		emojiStyle: r,
		lazyLoad: a,
		imgUrl: s(n, r),
		onError: p,
		className: c
	}));
	function p() {
		l(function(e) {
			return new Set(e).add(n);
		});
	}
}
function os(e) {
	var t = e.emoji, n = e.unified, r = e.hidden, i = e.hiddenOnSearch, a = e.emojiStyle, o = e.showVariations, s = o === void 0 || o, c = e.size, l = e.lazyLoad, u = e.getEmojiUrl, d = e.className, f = e.noBackground, p = f !== void 0 && f, m = e.style;
	return b(Zo, {
		hasVariations: jr(t),
		showVariations: s,
		hidden: r,
		hiddenOnSearch: i,
		emojiNames: Er(t),
		unified: n,
		noBackground: p,
		style: m
	}, b(as, {
		unified: n,
		emoji: t,
		size: c,
		emojiStyle: a,
		lazyLoad: l,
		getEmojiUrl: u,
		className: d
	}));
}
var ss = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDI4LjEuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9IkxheWVyXzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHg9IjBweCIgeT0iMHB4IgoJIHdpZHRoPSIyMHB4IiBoZWlnaHQ9IjgwcHgiIHZpZXdCb3g9IjAgMCAyMCA4MCIgZW5hYmxlLWJhY2tncm91bmQ9Im5ldyAwIDAgMjAgODAiIHhtbDpzcGFjZT0icHJlc2VydmUiPgo8cGF0aCBmaWxsPSIjODY4Njg2IiBkPSJNNS43LDEwLjRjMCwwLjEsMC4xLDAuMywwLjIsMC40QzYsMTAuOSw2LjEsMTEsNi4zLDExaDMuNHYzLjRjMCwwLjEsMC4xLDAuMywwLjIsMC40CgljMC4xLDAuMSwwLjIsMC4yLDAuNCwwLjJjMC4zLDAsMC41LTAuMiwwLjUtMC41di0zLjRoMy40YzAuMywwLDAuNS0wLjIsMC41LTAuNXMtMC4yLTAuNS0wLjUtMC41aC0zLjRWNi43YzAtMC4zLTAuMi0wLjUtMC41LTAuNQoJQzkuOCw2LDkuNiw2LjIsOS42LDYuNXYzLjRINi4yQzUuOSw5LjksNS43LDEwLjEsNS43LDEwLjRMNS43LDEwLjR6Ii8+CjxwYXRoIGZpbGw9IiMzMzcxQjciIGQ9Ik01LjcsMzAuNGMwLDAuMSwwLjEsMC4zLDAuMiwwLjRTNi4xLDMxLDYuMywzMWgzLjR2My40YzAsMC4xLDAuMSwwLjMsMC4yLDAuNGMwLjEsMC4xLDAuMiwwLjIsMC40LDAuMgoJYzAuMywwLDAuNS0wLjIsMC41LTAuNXYtMy40aDMuNGMwLjMsMCwwLjUtMC4yLDAuNS0wLjVzLTAuMi0wLjUtMC41LTAuNWgtMy40di0zLjRjMC0wLjMtMC4yLTAuNS0wLjUtMC41cy0wLjUsMC4yLTAuNSwwLjV2My40SDYuMgoJQzUuOSwyOS45LDUuNywzMC4xLDUuNywzMC40TDUuNywzMC40eiIvPgo8cGF0aCBmaWxsPSIjQzBDMEJGIiBkPSJNNS43LDUwLjRjMCwwLjEsMC4xLDAuMywwLjIsMC40QzYsNTAuOSw2LjEsNTEsNi4zLDUxaDMuNHYzLjRjMCwwLjEsMC4xLDAuMywwLjIsMC40CgljMC4xLDAuMSwwLjIsMC4yLDAuNCwwLjJjMC4zLDAsMC41LTAuMiwwLjUtMC41di0zLjRoMy40YzAuMywwLDAuNS0wLjIsMC41LTAuNXMtMC4yLTAuNS0wLjUtMC41aC0zLjR2LTMuNGMwLTAuMy0wLjItMC41LTAuNS0wLjUKCXMtMC41LDAuMi0wLjUsMC41djMuNEg2LjJDNS45LDQ5LjksNS43LDUwLjEsNS43LDUwLjRMNS43LDUwLjR6Ii8+CjxwYXRoIGZpbGw9IiM2QUE5REQiIGQ9Ik01LjcsNzAuNGMwLDAuMSwwLjEsMC4zLDAuMiwwLjRTNi4xLDcxLDYuMyw3MWgzLjR2My40YzAsMC4xLDAuMSwwLjMsMC4yLDAuNGMwLjEsMC4xLDAuMiwwLjIsMC40LDAuMgoJYzAuMywwLDAuNS0wLjIsMC41LTAuNXYtMy40aDMuNGMwLjMsMCwwLjUtMC4yLDAuNS0wLjVzLTAuMi0wLjUtMC41LTAuNWgtMy40di0zLjRjMC0wLjMtMC4yLTAuNS0wLjUtMC41cy0wLjUsMC4yLTAuNSwwLjV2My40SDYuNAoJQzUuOSw2OS45LDUuNyw3MC4xLDUuNyw3MC40TDUuNyw3MC40eiIvPgo8L3N2Zz4=";
function cs() {
	var e = Zr()[1];
	return b(Yo, {
		"aria-label": "Show all Emojis",
		title: "Show all Emojis",
		tabIndex: 0,
		className: L(ls.plusSign),
		onClick: function() {
			return e(!1);
		}
	});
}
var ls = /*#__PURE__*/ V.create(/*#__PURE__*/ R({ plusSign: {
	fontSize: "20px",
	padding: "17px",
	color: "var(--epr-text-color)",
	borderRadius: "50%",
	textAlign: "center",
	lineHeight: "100%",
	width: "20px",
	height: "20px",
	display: "flex",
	justifyContent: "center",
	alignItems: "center",
	transition: "background-color 0.2s ease-in-out",
	":after": {
		content: "",
		minWidth: "20px",
		minHeight: "20px",
		backgroundImage: "url(" + ss + ")",
		backgroundColor: "transparent",
		backgroundRepeat: "no-repeat",
		backgroundSize: "20px",
		backgroundPositionY: "0"
	},
	":hover": {
		color: "var(--epr-highlight-color)",
		backgroundColor: "var(--epr-hover-bg-color-reduced-opacity)",
		":after": { backgroundPositionY: "-20px" }
	},
	":focus": {
		color: "var(--epr-highlight-color)",
		backgroundColor: "var(--epr-hover-bg-color-reduced-opacity)",
		":after": { backgroundPositionY: "-40px" }
	}
} }, /*#__PURE__*/ kn("plusSign", {
	":after": { backgroundPositionY: "-40px" },
	":hover:after": { backgroundPositionY: "-60px" }
})));
function us() {
	var e = Zr()[0], t = Zi(), n = Fi();
	Ko(t, ui.REACTIONS);
	var r = gi(), i = mi(), a = Ii();
	return e ? b("ul", {
		className: L(ds.list, !e && En.hidden),
		ref: t,
		"aria-label": "Reactions"
	}, n.map(function(e) {
		var t = Nr(e);
		return t ? b("li", { key: e }, b(os, {
			emoji: t,
			emojiStyle: r,
			unified: e,
			showVariations: !1,
			className: L(ds.emojiButton),
			noBackground: !0,
			getEmojiUrl: a
		})) : null;
	}), i ? b("li", null, b(cs, null)) : null) : null;
}
var ds = /*#__PURE__*/ V.create({
	list: {
		listStyle: "none",
		margin: "0",
		padding: "0 5px",
		display: "flex",
		justifyContent: "space-between",
		alignItems: "center",
		height: "100%"
	},
	emojiButton: {
		":hover": { transform: "scale(1.2)" },
		":focus": { transform: "scale(1.2)" },
		":active": { transform: "scale(1.1)" },
		transition: "transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.5)"
	}
});
function fs(e) {
	var t = ha(), n = A(0), r = n[0], i = n[1];
	return j(function() {
		var n = e.current;
		if (!n) return;
		n.addEventListener("scroll", r, { passive: !0 });
		function r() {
			i(n?.scrollTop ?? 0), t();
		}
		return function() {
			n?.removeEventListener("scroll", r);
		};
	}, [e, t]), r;
}
function ps(e) {
	var t = e.scrollTop, n = e.clientHeight, r = e.topOffset, i = e.style, a = e.dimensions;
	if (!i || !a) return !1;
	var o = r + i.top;
	return !(o + a.emojiSize + a.emojiSize * 2 >= t && o <= t + n + a.emojiSize);
}
function ms(e, t) {
	return e ? {
		top: Math.floor(t / e.emojisPerRow) * e.emojiSize,
		left: t % e.emojisPerRow * e.emojiSize
	} : void 0;
}
var hs = 40;
function gs(e) {
	var t = qi(), n = Zr()[0], r = Ji(), i = M(), a = ri()[0], o = ii()[0], s = A(), c = s[0], l = s[1], u = P(function() {
		var n = t.current;
		if (n) {
			var r = n.querySelector(po)?.clientHeight;
			r && (i.current = r);
			var a = o || r || i.current || hs, s = n.clientWidth;
			if (!(s === 0 || a === 0)) {
				var c = Math.max(1, Math.floor(s / a));
				l({
					categoryHeight: Math.ceil(e / c) * a,
					emojisPerRow: c,
					emojiSize: a
				});
			}
		}
	}, [
		t,
		e,
		o
	]);
	return j(function() {
		u();
	}, [
		e,
		n,
		u,
		a.length
	]), j(function() {
		var e = r.current;
		if (e) {
			var t = function(e) {
				var t = e.propertyName;
				(t === "width" || t === "max-width" || t === "min-width" || t === "height" || t === "max-height" || t === "min-height") && (typeof queueMicrotask == "function" ? queueMicrotask(function() {
					return u();
				}) : requestAnimationFrame(function() {
					return u();
				}));
			};
			return e.addEventListener("transitionend", t, { passive: !0 }), function() {
				e.removeEventListener("transitionend", t);
			};
		}
	}, [r, u]), c;
}
function _s() {
	var e = ei()[0], t = ja();
	return function(n) {
		var r = qn(n), i = e.has(r), a = t(r);
		return {
			failedToLoad: i,
			filteredOut: a,
			hidden: i || a
		};
	};
}
function vs(e) {
	var t = e.categoryEmojis, n = e.topOffset, r = e.onHeightReady, i = e.scrollTop, a = e.isCategoryVisible, o = _s(), s = Di(), c = gi(), l = $r()[0], u = Wr(), d = Ii(), f = !hi(), p = Z(), m = 0, h = t.filter(function(e) {
		var t = u(e), n = o(e), r = n.failedToLoad, i = n.filteredOut, a = n.hidden;
		return !r && !i && !a && !t;
	}), g = gs(h.length);
	j(function() {
		g && r(g.categoryHeight);
	}, [
		g,
		r,
		h.length
	]);
	var _ = function(e) {
		return g && p.current && ps({
			scrollTop: i,
			clientHeight: p.current?.clientHeight ?? 0,
			topOffset: n,
			style: e,
			dimensions: g
		});
	}, v = h.reduce(function(e, t, r) {
		var o = qn(t, l), u = ms(g, r);
		return _(u) ? (m++, Za(t, c, i, p.current?.clientHeight ?? 0, n, u, g, d), e) : a ? (e.push(b(os, {
			showVariations: f,
			key: o,
			emoji: t,
			unified: o,
			emojiStyle: c,
			lazyLoad: s,
			getEmojiUrl: d,
			style: R({}, u, { position: "absolute" })
		})), e) : (m++, e);
	}, []);
	return {
		virtualizedCounter: m,
		emojis: v,
		dimensions: g
	};
}
function ys(e) {
	var t = e.categoryConfig, n = e.children, r = e.hidden, i = e.hiddenOnSearch, a = e.height, o = rr(t), s = ir(t);
	return b("li", {
		className: L(bs.category, r && En.hidden, i && On.hiddenOnSearch),
		"data-name": o,
		"aria-label": s
	}, b("h2", { className: L(bs.label) }, s), b("div", {
		className: L(bs.categoryContent),
		style: { height: a }
	}, n));
}
var bs = /*#__PURE__*/ V.create({
	category: {
		".": z.category,
		minHeight: "calc(var(--epr-emoji-fullsize) + var(--epr-category-label-height))",
		position: "relative"
	},
	categoryContent: {
		".": z.categoryContent,
		display: "grid",
		gridGap: "0",
		gridTemplateColumns: "repeat(auto-fill, var(--epr-emoji-fullsize))",
		justifyContent: "space-between",
		margin: "var(--epr-category-padding)",
		position: "relative"
	},
	label: {
		".": z.label,
		alignItems: "center",
		backdropFilter: "blur(3px)",
		backgroundColor: "var(--epr-category-label-bg-color)",
		color: "var(--epr-category-label-text-color)",
		display: "flex",
		fontSize: "16px",
		fontWeight: "bold",
		height: "var(--epr-category-label-height)",
		margin: "0",
		padding: "var(--epr-category-label-padding)",
		position: "sticky",
		textTransform: "capitalize",
		top: "0",
		width: "100%",
		zIndex: "var(--epr-category-label-z-index)"
	}
});
function xs() {
	var e = vi(), t = kr(), n = gi(), r = Ii(), i = Di(), a = $r()[0], o = ii(), s = o[0], c = o[1], l = M(null);
	if (Ie(function() {
		l.current && c(l.current.clientHeight);
	}), s) return null;
	var u = e[0], d = t(rr(u))[0], f = d ? J(d, a) : "";
	return d ? b("div", { ref: l }, b(os, {
		emoji: d,
		unified: f,
		emojiStyle: n,
		getEmojiUrl: r,
		lazyLoad: i,
		showVariations: !1,
		hidden: !1,
		style: {
			opacity: 0,
			pointerEvents: "none",
			position: "absolute",
			top: 0,
			left: 0,
			zIndex: -1,
			height: "var(--epr-emoji-fullsize)",
			width: "var(--epr-emoji-fullsize)"
		}
	})) : null;
}
function Ss(e) {
	var t = e.scrollTop, n = vi(), r = A({}), i = r[0], a = r[1], o = qi(), s = Br(), c = fo(o.current), l = 0;
	return b("ul", {
		className: L(ws.emojiList),
		ref: o
	}, b(xs, null), n.map(function(e) {
		var n = rr(e), r = l, o = i[n];
		return o && (l += o + c), b(ft, { key: n }, b(Cs, {
			categoryEmojis: s(n),
			categoryConfig: e,
			topOffset: r,
			onHeightReady: function(e) {
				i[n] !== e && a(function(t) {
					var r;
					return R({}, t, (r = {}, r[n] = e, r));
				});
			},
			scrollTop: t
		}));
	}));
}
function Cs(e) {
	var t = e.categoryEmojis, n = e.categoryConfig, r = e.topOffset, i = e.onHeightReady, a = e.scrollTop, o = ri()[0], s = vs({
		categoryEmojis: t,
		topOffset: r,
		onHeightReady: i,
		scrollTop: a,
		isCategoryVisible: o.includes(n.category)
	}), c = s.virtualizedCounter, l = s.emojis, u = s.dimensions;
	return b(ys, {
		categoryConfig: n,
		height: u?.categoryHeight,
		hidden: !l.length && c === 0
	}, l);
}
var ws = /*#__PURE__*/ V.create({ emojiList: {
	".": z.emojiList,
	listStyle: "none",
	margin: "0",
	padding: "0"
} }), Ts = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDI2LjMuMSwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIgeD0iMHB4IiB5PSIwcHgiIHdpZHRoPSI1MHB4IgoJIGhlaWdodD0iMTVweCIgdmlld0JveD0iMCAwIDUwIDE1IiBlbmFibGUtYmFja2dyb3VuZD0ibmV3IDAgMCA1MCAxNSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+CjxnIGlkPSJMYXllcl8xIj4KPC9nPgo8ZyBpZD0iTGF5ZXJfMiI+Cgk8cGF0aCBmaWxsPSIjRkZGRkZGIiBzdHJva2U9IiNFOEU3RTciIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgZD0iTTEuODYtMC40M2w5LjgzLDExLjUzYzAuNTksMC42OSwxLjU2LDAuNjksMi4xNCwwbDkuODMtMTEuNTMiLz4KCTxwYXRoIGZpbGw9IiMwMTAyMDIiIHN0cm9rZT0iIzE1MTYxNyIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBkPSJNMjYuODYtMC40M2w5LjgzLDExLjUzYzAuNTksMC42OSwxLjU2LDAuNjksMi4xNCwwbDkuODMtMTEuNTMiLz4KPC9nPgo8L3N2Zz4=", Es;
(function(e) {
	e[e.Up = 0] = "Up", e[e.Down = 1] = "Down";
})(Es ||= {});
function Ds() {
	var e = Yi(), t = ta(), n = ti()[0], r = gi(), i = ks(t), a = i.getTop, o = i.getMenuDirection, s = Xi(), c = Os(t), l = Ii(), u = $(e.current), d = !!(n && u && jr(n) && u.classList.contains(z.emojiHasVariations));
	j(function() {
		d && oa(t.current);
	}, [
		t,
		d,
		e
	]);
	var f, p;
	return !d && e.current ? s(null) : (f = a(), p = c()), b("div", {
		ref: t,
		className: L(As.variationPicker, o() === Es.Down && As.pointingUp, d && As.visible),
		style: { top: f }
	}, d && n ? [J(n)].concat(Ar(n)).slice(0, 6).map(function(e) {
		return b(os, {
			key: e,
			emoji: n,
			unified: e,
			emojiStyle: r,
			showVariations: !1,
			getEmojiUrl: l
		});
	}) : null, b("div", {
		className: L(As.pointer),
		style: p
	}));
}
function Os(e) {
	var t = Yi();
	return function() {
		var n = {};
		if (!e.current) return n;
		if (t.current) {
			var r = $(t.current), i = wo(r);
			if (!r) return n;
			n.left = i + r?.clientWidth / 2;
		}
		return n;
	};
}
function ks(e) {
	var t = Yi(), n = Z(), r = Es.Up;
	return {
		getMenuDirection: i,
		getTop: a
	};
	function i() {
		return r;
	}
	function a() {
		r = Es.Up;
		var i = 0;
		if (!e.current) return 0;
		var a = _o(e.current);
		if (t.current) {
			var o = n.current, s = $(t.current), c = _o(s);
			i = vo(s), (o?.scrollTop ?? 0) > i - a && (r = Es.Down, i += c + a);
		}
		return i - a;
	}
}
var As = /*#__PURE__*/ V.create(/*#__PURE__*/ R({
	variationPicker: {
		".": z.variationPicker,
		position: "absolute",
		right: "15px",
		left: "15px",
		padding: "5px",
		boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.2)",
		borderRadius: "3px",
		display: "flex",
		alignItems: "center",
		justifyContent: "space-around",
		opacity: "0",
		visibility: "hidden",
		pointerEvents: "none",
		top: "-100%",
		border: "1px solid var(--epr-picker-border-color)",
		height: "var(--epr-emoji-variation-picker-height)",
		zIndex: "var(--epr-skin-variation-picker-z-index)",
		background: "var(--epr-emoji-variation-picker-bg-color)",
		transform: "scale(0.9)",
		transition: "transform 0.1s ease-out, opacity 0.2s ease-out"
	},
	visible: {
		opacity: "1",
		visibility: "visible",
		pointerEvents: "all",
		transform: "scale(1)"
	},
	pointingUp: {
		".": "pointing-up",
		transformOrigin: "center 0%",
		transform: "scale(0.9)"
	},
	".pointing-up": { pointer: {
		top: "0",
		transform: "rotate(180deg) translateY(100%) translateX(18px)"
	} },
	pointer: {
		".": "epr-emoji-pointer",
		content: "",
		position: "absolute",
		width: "25px",
		height: "15px",
		backgroundRepeat: "no-repeat",
		backgroundPosition: "0 0",
		backgroundSize: "50px 15px",
		top: "100%",
		transform: "translateX(-18px)",
		backgroundImage: "url(" + Ts + ")"
	}
}, /*#__PURE__*/ kn("pointer", { backgroundPosition: "-25px 0" })));
function js() {
	var e = Z(), t = fs(e);
	return Ko(e, ui.PICKER), ba(), b("div", {
		className: L(Ms.body, On.hiddenOnReactions),
		ref: e
	}, b(Ds, null), b(Ss, { scrollTop: t }));
}
var Ms = /*#__PURE__*/ V.create({ body: {
	".": z.scrollBody,
	flex: "1",
	overflowY: "scroll",
	overflowX: "hidden",
	position: "relative"
} });
function Ns(e, t) {
	if (!e || !t) return 0;
	var n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
	return r.height - (n.y - r.y);
}
function Ps(e, t) {
	var n = Z(), r = ya();
	j(function() {
		if (!e) return;
		var i = n.current;
		i?.addEventListener("keydown", s, { passive: !0 }), i?.addEventListener("mouseover", c, !0), i?.addEventListener("focus", a, !0), i?.addEventListener("mouseout", o, { passive: !0 }), i?.addEventListener("blur", o, !0);
		function a(e) {
			var n = $(e.target);
			if (!n) return o();
			var r = ko(n), i = r.unified, a = r.originalUnified;
			if (!i || !a) return o();
			t({
				unified: i,
				originalUnified: a
			});
		}
		function o(e) {
			if (e) {
				var n = e.relatedTarget;
				if (!$(n)) return t(null);
			}
			t(null);
		}
		function s(e) {
			e.key === "Escape" && t(null);
		}
		function c(e) {
			if (!r()) {
				var n = $(e.target);
				if (n) {
					if (Ns(n, i) < n.getBoundingClientRect().height) return Fs(n, t);
					X(n);
				}
			}
		}
		return function() {
			i?.removeEventListener("mouseover", c), i?.removeEventListener("mouseout", o), i?.removeEventListener("focus", a, !0), i?.removeEventListener("blur", o, !0), i?.removeEventListener("keydown", s);
		};
	}, [
		n,
		e,
		t,
		r,
		va()
	]);
}
function Fs(e, t) {
	var n, r = ko(e), i = r.unified, a = r.originalUnified;
	!i || !a || ((n = document.activeElement) == null || n.blur == null || n.blur(), t({
		unified: i,
		originalUnified: a
	}));
}
var Is, Ls;
(function(e) {
	e.ROW = "FlexRow", e.COLUMN = "FlexColumn";
})(Ls ||= {});
function Rs(e) {
	var t = e.children, n = e.className, r = e.style, i = r === void 0 ? {} : r, a = e.direction, o = a === void 0 ? Ls.ROW : a;
	return b("div", {
		style: R({}, i),
		className: L(zs.flex, n, zs[o])
	}, t);
}
var zs = /*#__PURE__*/ V.create((Is = { flex: { display: "flex" } }, Is[Ls.ROW] = { flexDirection: "row" }, Is[Ls.COLUMN] = { flexDirection: "column" }, Is));
function Bs(e) {
	var t = e.className, n = e.style;
	return b("div", {
		style: R({ flex: 1 }, n === void 0 ? {} : n),
		className: L(t)
	});
}
function Vs(e) {
	var t = e.children, n = e.className, r = e.style;
	return b("div", {
		style: R({}, r, { position: "absolute" }),
		className: n
	}, t);
}
function Hs(e) {
	var t = e.children, n = e.className, r = e.style;
	return b("div", {
		style: R({}, r, { position: "relative" }),
		className: n
	}, t);
}
function Us(e) {
	var t = e.isOpen, n = e.onClick, r = e.isActive, i = e.skinToneVariation, a = e.style;
	return b(Yo, {
		style: a,
		onClick: n,
		className: L("epr-tone-" + i, Ws.tone, !t && Ws.closedTone, r && Ws.active),
		"aria-pressed": r,
		"aria-label": "Skin tone " + Vn[i]
	});
}
var Ws = /*#__PURE__*/ V.create({
	closedTone: {
		opacity: "0",
		zIndex: "0"
	},
	active: {
		".": "epr-active",
		zIndex: "1",
		opacity: "1"
	},
	tone: {
		".": "epr-tone",
		width: "var(--epr-skin-tone-size)",
		display: "block",
		cursor: "pointer",
		borderRadius: "4px",
		height: "var(--epr-skin-tone-size)",
		position: "absolute",
		right: "0",
		transition: "transform 0.3s ease-in-out, opacity 0.35s ease-in-out",
		zIndex: "0",
		border: "1px solid var(--epr-skin-tone-outer-border-color)",
		boxShadow: "inset 0px 0px 0 1px var(--epr-skin-tone-inner-border-color)",
		":hover": { boxShadow: "0 0 0 3px var(--epr-active-skin-hover-color), inset 0px 0px 0 1px var(--epr-skin-tone-inner-border-color)" },
		":focus": { boxShadow: "0 0 0 3px var(--epr-focus-bg-color)" },
		"&.epr-tone-neutral": { backgroundColor: "#ffd225" },
		"&.epr-tone-1f3fb": { backgroundColor: "#ffdfbd" },
		"&.epr-tone-1f3fc": { backgroundColor: "#e9c197" },
		"&.epr-tone-1f3fd": { backgroundColor: "#c88e62" },
		"&.epr-tone-1f3fe": { backgroundColor: "#a86637" },
		"&.epr-tone-1f3ff": { backgroundColor: "#60463a" }
	}
}), Gs = 28;
function Ks() {
	return b(Hs, { style: { height: Gs } }, b(Vs, { style: {
		bottom: 0,
		right: 0
	} }, b(qs, { direction: Js.VERTICAL })));
}
function qs(e) {
	var t = e.direction, n = t === void 0 ? Js.HORIZONTAL : t, r = $i(), i = hi(), a = ni(), o = a[0], s = a[1], c = $r(), l = c[0], u = c[1], d = Ci(), f = ha(), p = xa();
	if (i) return null;
	var m = Gs * Bn.length + "px", h = o ? m : Gs + "px", g = n === Js.VERTICAL;
	return b(Hs, {
		className: L(Ys.skinTones, g && Ys.vertical, o && Ys.open, g && o && Ys.verticalShadow),
		style: g ? {
			flexBasis: h,
			height: h
		} : { flexBasis: h }
	}, b("div", {
		className: L(Ys.select),
		ref: r
	}, Bn.map(function(e, t) {
		var n = e === l;
		return b(Us, {
			key: e,
			skinToneVariation: e,
			isOpen: o,
			style: { transform: L(g ? "translateY(-" + t * (o ? Gs : 0) + "px)" : "translateX(-" + t * (o ? Gs : 0) + "px)", o && n && "scale(1.3)") },
			isActive: n,
			onClick: function() {
				o ? (u(e), d(e), p()) : s(!0), f();
			}
		});
	})));
}
var Js;
(function(e) {
	e.VERTICAL = "epr-vertical", e.HORIZONTAL = "epr-horizontal";
})(Js ||= {});
var Ys = /*#__PURE__*/ V.create({
	skinTones: {
		".": "epr-skin-tones",
		"--": { "--epr-skin-tone-size": "15px" },
		display: "flex",
		alignItems: "center",
		justifyContent: "flex-end",
		transition: "all 0.3s ease-in-out",
		padding: "10px 0"
	},
	vertical: {
		padding: "9px",
		alignItems: "flex-end",
		flexDirection: "column",
		borderRadius: "6px",
		border: "1px solid var(--epr-bg-color)"
	},
	verticalShadow: { boxShadow: "0px 0 7px var(--epr-picker-border-color)" },
	open: {
		backdropFilter: "blur(5px)",
		background: "var(--epr-skin-tone-picker-menu-color)",
		".epr-active": { border: "1px solid var(--epr-active-skin-tone-indicator-border-color)" }
	},
	select: {
		".": "epr-skin-tone-select",
		position: "relative",
		width: "var(--epr-skin-tone-size)",
		height: "var(--epr-skin-tone-size)"
	}
});
function Xs() {
	var e = wi(), t = Ra(), n = Zr()[0];
	return e.showPreview ? b(Rs, { className: L(Qs.preview, On.hiddenOnReactions, n && Qs.hideOnReactions) }, b(Zs, null), b(Bs, null), t ? b(Ks, null) : null) : null;
}
function Zs() {
	var e = wi(), t = A(null), n = t[0], r = t[1], i = gi(), a = ti()[0], o = Ii(), s = zr().emojiByUnified;
	Ps(e.showPreview, r);
	var c = s(n?.unified ?? n?.originalUnified), l = c != null && n != null;
	return b(u, null);
	function u() {
		var t = a ?? s(e.defaultEmoji);
		if (!t) return null;
		var r = a ? Dr(a) : e.defaultCaption;
		return b(C, null, b("div", null, l ? b(as, {
			unified: n?.unified,
			emoji: c,
			emojiStyle: i,
			size: 45,
			getEmojiUrl: o,
			className: L(Qs.emoji)
		}) : t ? b(as, {
			unified: J(t),
			emoji: t,
			emojiStyle: i,
			size: 45,
			getEmojiUrl: o,
			className: L(Qs.emoji)
		}) : null), b("div", { className: L(Qs.label) }, l ? Dr(c) : r));
	}
}
var Qs = /*#__PURE__*/ V.create({
	preview: {
		alignItems: "center",
		borderTop: "1px solid var(--epr-preview-border-color)",
		height: "var(--epr-preview-height)",
		padding: "0 var(--epr-horizontal-padding)",
		position: "relative",
		zIndex: "var(--epr-preview-z-index)"
	},
	label: {
		color: "var(--epr-preview-text-color)",
		fontSize: "var(--epr-preview-text-size)",
		padding: "var(--epr-preview-text-padding)",
		textTransform: "capitalize"
	},
	emoji: { padding: "0" },
	hideOnReactions: {
		opacity: "0",
		transition: "opacity 0.5s ease-in-out"
	}
});
function $s(e) {
	return e?.getAttribute("data-name") ?? null;
}
function ec(e) {
	var t = e.setActiveCategory, n = e.setVisibleCategories, r = Z();
	j(function() {
		var e = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = r.current, o = new IntersectionObserver(function(r) {
			if (a) {
				for (var o = bn(r), s; !(s = o()).done;) {
					var c = s.value, l = $s(c.target);
					l && (e.set(l, c.intersectionRatio), i.set(l, c.isIntersecting));
				}
				var u = Array.from(e);
				n(u.filter(function(e) {
					var t = e[0];
					return e[1] > 0 || i.get(t);
				}).map(function(e) {
					return e[0];
				}));
				var d = u[u.length - 1];
				if (d?.[1] == 1) return t(d[0]);
				for (var f = 0, p = u; f < p.length; f++) {
					var m = p[f], h = m[0];
					if (m[1]) {
						t(h);
						break;
					}
				}
			}
		}, {
			root: a,
			threshold: [0, 1]
		});
		return a?.querySelectorAll(B(z.category)).forEach(function(e) {
			o.observe(e);
		}), function() {
			o.disconnect();
		};
	}, [
		r,
		t,
		n
	]);
}
function tc() {
	var e = Z(), t = Ji();
	return function(n) {
		if (e.current) {
			var r = e.current?.querySelector("[data-name=\"" + n + "\"]");
			if (r) {
				var i = r.offsetTop || 0;
				na(t.current, i);
			}
		}
	};
}
function nc() {
	var e = bi();
	return e ? e.length === 0 : !1;
}
var rc = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDI2LjMuMSwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9IkxheWVyXzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHg9IjBweCIgeT0iMHB4IgoJIHdpZHRoPSIyMDBweCIgaGVpZ2h0PSI4MHB4IiB2aWV3Qm94PSIwIDAgMjAwIDgwIiBlbmFibGUtYmFja2dyb3VuZD0ibmV3IDAgMCAyMDAgODAiIHhtbDpzcGFjZT0icHJlc2VydmUiPgo8ZyBpZD0iTGF5ZXJfMTEiPgoJPGc+CgkJPHBhdGggZmlsbD0iIzMzNzFCNyIgc3Ryb2tlPSIjMzM3MUI3IiBzdHJva2Utd2lkdGg9IjAuMSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBkPSJNMTIuOCwyOS41YzAuNiwwLDEuMS0wLjUsMS4xLTEuMQoJCQljMC0wLjYtMC41LTEuMi0xLjEtMS4yYy0wLjYsMC0xLjIsMC41LTEuMiwxLjJDMTEuNiwyOSwxMi4yLDI5LjUsMTIuOCwyOS41eiBNMTIuOCwyOGMwLjIsMCwwLjQsMC4yLDAuNCwwLjQKCQkJYzAsMC4yLTAuMiwwLjQtMC40LDAuNGMtMC4yLDAtMC40LTAuMi0wLjQtMC40QzEyLjQsMjguMSwxMi42LDI4LDEyLjgsMjh6Ii8+CgkJPHBhdGggZmlsbD0iIzMzNzFCNyIgc3Ryb2tlPSIjMzM3MUI3IiBzdHJva2Utd2lkdGg9IjAuMSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBkPSJNMTAsMjNjLTMuOCwwLTcsMy4xLTcsN2MwLDMuOCwzLjEsNyw3LDcKCQkJczctMy4xLDctN0MxNywyNi4yLDEzLjgsMjMsMTAsMjN6IE0xMCwzNi4yYy0zLjQsMC02LjItMi44LTYuMi02LjJjMC0zLjQsMi44LTYuMiw2LjItNi4yczYuMiwyLjgsNi4yLDYuMgoJCQlDMTYuMiwzMy40LDEzLjQsMzYuMiwxMCwzNi4yeiIvPgoJCTxwYXRoIGZpbGw9IiMzMzcxQjciIHN0cm9rZT0iIzMzNzFCNyIgc3Ryb2tlLXdpZHRoPSIwLjEiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgZD0iTTE0LjYsMzEuMmMtMC4xLTAuMS0wLjItMC4yLTAuMy0wLjJINS43CgkJCWMtMC4xLDAtMC4yLDAuMS0wLjMsMC4yYy0wLjEsMC4xLTAuMSwwLjIsMCwwLjRjMC43LDIsMi41LDMuMyw0LjYsMy4zczMuOS0xLjMsNC42LTMuM0MxNC43LDMxLjUsMTQuNywzMS4zLDE0LjYsMzEuMnogTTEwLDM0LjEKCQkJYy0xLjYsMC0zLTAuOS0zLjctMi4yaDcuM0MxMywzMy4yLDExLjYsMzQuMSwxMCwzNC4xeiIvPgoJCTxwYXRoIGZpbGw9IiMzMzcxQjciIHN0cm9rZT0iIzMzNzFCNyIgc3Ryb2tlLXdpZHRoPSIwLjEiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgZD0iTTcuMiwyOS41YzAuNiwwLDEuMi0wLjUsMS4yLTEuMQoJCQljMC0wLjYtMC41LTEuMi0xLjItMS4yYy0wLjYsMC0xLjEsMC41LTEuMSwxLjJDNi4xLDI5LDYuNiwyOS41LDcuMiwyOS41eiBNNy4yLDI4YzAuMiwwLDAuNCwwLjIsMC40LDAuNGMwLDAuMi0wLjIsMC40LTAuNCwwLjQKCQkJYy0wLjIsMC0wLjQtMC4yLTAuNC0wLjRDNi44LDI4LjEsNywyOCw3LjIsMjh6Ii8+Cgk8L2c+Cgk8Zz4KCQk8Zz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzM3MUI3IiBkPSJNNjQuMSwzMy40bDIuMywwYzAuMiwwLDAuNCwwLjIsMC40LDAuNHYyLjFjMCwwLjItMC4yLDAuNC0wLjQsMC40aC0yLjMKCQkJCWMtMC4yLDAtMC40LTAuMi0wLjQtMC40di0yLjFDNjMuNywzMy42LDYzLjgsMzMuNCw2NC4xLDMzLjR6Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNzFCNyIgZD0iTTczLjUsMzMuNWgyLjRjMC4yLDAsMC40LDAuMiwwLjQsMC40djJjMCwwLjItMC4yLDAuNC0wLjQsMC40aC0yLjQKCQkJCWMtMC4yLDAtMC40LTAuMi0wLjQtMC40bDAtMkM3My4xLDMzLjYsNzMuMywzMy41LDczLjUsMzMuNXoiLz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzM3MUI3IiBkPSJNNjMuNywyOC40aDEyLjZ2NUg2My43VjI4LjR6Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNzFCNyIgZD0iTTY1LjUsMjMuNmg4LjljMSwwLDEuOSwwLjgsMS45LDEuOXYzLjFINjMuN3YtMy4xQzYzLjcsMjQuNSw2NC41LDIzLjYsNjUuNSwyMy42eiIvPgoJCQk8ZWxsaXBzZSBmaWxsPSIjMzM3MUI3IiBjeD0iNjYuMiIgY3k9IjMwLjkiIHJ4PSIwLjkiIHJ5PSIxIi8+CgkJCTxlbGxpcHNlIGZpbGw9IiMzMzcxQjciIGN4PSI3My44IiBjeT0iMzAuOSIgcng9IjAuOSIgcnk9IjEiLz4KCQk8L2c+Cgk8L2c+Cgk8Zz4KCQk8Zz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzM3MUI3IiBkPSJNOTYuNCwzMGMwLDMuNi0yLjksNi41LTYuNCw2LjVzLTYuNC0yLjktNi40LTYuNXMyLjktNi41LDYuNC02LjVTOTYuNCwyNi40LDk2LjQsMzB6Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNzFCNyIgZD0iTTk2LjMsMjguNmMwLDAsMCwwLjEsMCwwLjFjLTAuOSwwLjEtMi45LDAuMS00LjYtMS4xYy0xLjEtMC44LTItMS43LTIuNi0yLjUKCQkJCWMtMC4zLTAuNC0wLjYtMC44LTAuNy0xYy0wLjEtMC4xLTAuMS0wLjEtMC4xLTAuMmMwLjUtMC4xLDEuMi0wLjIsMi0wLjFjMS4yLDAsMi41LDAuMywzLjUsMS4xYzEsMC44LDEuNywxLjgsMi4xLDIuOAoJCQkJQzk2LjEsMjcuOSw5Ni4yLDI4LjMsOTYuMywyOC42eiIvPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzMzcxQjciIGQ9Ik04NCwzMi4yYzAsMCwwLTAuMSwwLTAuMWMwLjktMC4yLDIuOS0wLjQsNC43LDAuNmMxLjEsMC43LDEuOSwxLjUsMi40LDIuMwoJCQkJYzAuNCwwLjUsMC42LDEsMC43LDEuM2MtMC40LDAuMS0xLDAuMi0xLjcsMC4zYy0xLDAtMi4xLTAuMS0zLjItMC44cy0xLjktMS42LTIuNC0yLjVDODQuMiwzMi44LDg0LjEsMzIuNSw4NCwzMi4yeiIvPgoJCTwvZz4KCTwvZz4KCTxnPgoJCTxnPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzMzcxQjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgZD0iTTExNi4zLDI2LjhsLTEuNCwybC0wLjgtMC44bC0wLjYtMC42bDAsMC45bC0wLjEsOC4yaC02LjgKCQkJCWwtMC4xLTguMmwwLTAuOWwtMC42LDAuNmwtMC44LDAuOGwtMS40LTJsMi42LTIuOWMwLjEtMC4xLDAuMi0wLjEsMC4zLTAuMWgxLjNsMC40LDAuN2MwLjcsMS4zLDIuNiwxLjMsMy4zLTAuMWwwLjMtMC42aDEuMgoJCQkJYzAuMSwwLDAuMiwwLDAuMywwLjFsMC4zLTAuM2wtMC4zLDAuM0wxMTYuMywyNi44eiIvPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzMzcxQjciIGQ9Ik0xMTAuMSwyNy43aDJ2MC45YzAsMC40LTAuNCwwLjctMSwwLjdjLTAuNiwwLTEtMC4zLTEtMC43TDExMC4xLDI3LjdMMTEwLjEsMjcuN3oiLz4KCQk8L2c+Cgk8L2c+Cgk8Zz4KCQk8Zz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzM3MUI3IiBkPSJNMTI2LjgsMzQuM2MwLDEuMi0xLDIuMi0yLjIsMi4ycy0yLjItMS0yLjItMi4yczEtMi4yLDIuMi0yLjJTMTI2LjgsMzMuMSwxMjYuOCwzNC4zeiIvPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzMzcxQjciIGQ9Ik0xMzcuNiwzNC4zYzAsMS4yLTEsMi4yLTIuMiwyLjJjLTEuMiwwLTIuMi0xLTIuMi0yLjJzMS0yLjIsMi4yLTIuMgoJCQkJQzEzNi42LDMyLjEsMTM3LjYsMzMuMSwxMzcuNiwzNC4zeiIvPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzMzcxQjciIGQ9Ik0xMjYuOCwyNC40djkuOSIvPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzMzcxQjciIGQ9Ik0xMzcuNywyNC40djkuOSIvPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzMzcxQjciIGQ9Ik0xMjYuOCwyMy41aDEwLjh2Mi43aC0xMC44QzEyNi44LDI2LjIsMTI2LjgsMjMuNSwxMjYuOCwyMy41eiIvPgoJCTwvZz4KCTwvZz4KCTxnPgoJCTxnPgoJCQk8cGF0aCBmaWxsPSIjMzM3MUI3IiBkPSJNMTcwLjgsMjMuMUwxNzAuOCwyMy4xYy0wLjMsMC0wLjUsMC0wLjgsMGMtMi4xLDAtNCwxLTUuMywyLjVsLTAuMSwwbC0wLjEtMC4xbC0xLTEuMmwtMC4zLDMuNGwzLjQsMC4zCgkJCQlsLTEuMS0xLjNsLTAuMS0wLjFsMC4xLTAuMWMxLjEtMS41LDMtMi4zLDUtMi4xbDAsMGMzLjIsMC4zLDUuNSwzLjEsNS4yLDYuM2MtMC4zLDMtMy4xLDUuMy02LjEsNS4xYy0zLjEtMC4yLTUuNC0yLjktNS4zLTYKCQkJCWwtMS4zLTAuMWMtMC4yLDMuOCwyLjYsNy4xLDYuMyw3LjRjMy45LDAuMyw3LjMtMi42LDcuNi02LjVDMTc3LjIsMjYuOCwxNzQuNCwyMy41LDE3MC44LDIzLjF6Ii8+CgkJCTxwYXRoIGZpbGw9IiMzMzcxQjciIGQ9Ik0xNzAuMywyNy40YzAtMC4zLTAuMy0wLjYtMC42LTAuNnMtMC42LDAuMy0wLjYsMC42djMuMmMwLDAuMiwwLjEsMC4zLDAuMiwwLjRjMC4xLDAuMSwwLjMsMC4yLDAuNCwwLjIKCQkJCWgyLjRjMC40LDAsMC42LTAuMywwLjYtMC42YzAtMC40LTAuMy0wLjYtMC42LTAuNmgtMS42aC0wLjJ2LTAuMkwxNzAuMywyNy40TDE3MC4zLDI3LjR6Ii8+CgkJPC9nPgoJPC9nPgoJPGc+CgkJPGc+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNzFCNyIgZD0iTTE4Ni4yLDIzLjRoNy43YzEuNSwwLDIuNywxLjIsMi43LDIuN3Y3LjdjMCwxLjUtMS4yLDIuNy0yLjcsMi43aC03LjcKCQkJCWMtMS41LDAtMi43LTEuMi0yLjctMi43di03LjdDMTgzLjQsMjQuNiwxODQuNywyMy40LDE4Ni4yLDIzLjR6Ii8+CgkJCTxlbGxpcHNlIGZpbGw9IiMzMzcxQjciIGN4PSIxODYiIGN5PSIyOC45IiByeD0iMC43IiByeT0iMC43Ii8+CgkJCTxlbGxpcHNlIGZpbGw9IiMzMzcxQjciIGN4PSIxOTQiIGN5PSIyNi43IiByeD0iMC43IiByeT0iMC43Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNzFCNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNMTg2LDMzLjNsMC40LTAuM2MwLjQtMC4zLDEtMC4zLDEuNS0wLjFsMSwwLjQKCQkJCWMwLjUsMC4yLDEsMC4yLDEuNS0wLjFsMC44LTAuNWMwLjQtMC4zLDEtMC4zLDEuNS0wLjFsMS44LDAuOCIvPgoJCTwvZz4KCTwvZz4KCTxwYXRoIGZpbGw9IiMzMzcxQjciIHN0cm9rZT0iIzMzNzFCNyIgc3Ryb2tlLXdpZHRoPSIwLjI1IiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIGQ9Ik0xNTYsMjQuM2MtMC4yLTAuMS0wLjQtMC4xLTAuNSwwCgkJYzAsMC0wLjIsMC4xLTAuOSwwLjJjLTAuNywwLTIuNC0wLjEtMy44LTAuNmMtMC44LTAuMy0xLjctMC41LTIuNS0wLjVjLTAuMiwwLTAuNCwwLTAuNSwwYy0xLjMsMC0yLjUsMC4zLTMuNiwxCgkJYy0wLjIsMC4xLTAuMiwwLjItMC4yLDAuNHYxMS42YzAsMC4zLDAuMSwwLjUsMC4zLDAuNWMwLjYsMCwwLjUtMC40LDAuNS0wLjZ2LTUuN2MwLjctMC4zLDMuMi0xLjEsNS44LTAuMQoJCWMxLjYsMC42LDMuNSwwLjcsNC4zLDAuN2MwLjgsMCwxLjMtMC4zLDEuMy0wLjNjMC4yLTAuMSwwLjMtMC4yLDAuMy0wLjR2LTUuN0MxNTYuMiwyNC42LDE1Ni4xLDI0LjQsMTU2LDI0LjN6IE0xNTUuNiwzMC4yCgkJYy0wLjEsMC0wLjcsMC4xLTEsMC4xYy0wLjcsMC0yLjQtMC4xLTMuOC0wLjZjLTIuNS0xLTUtMC41LTYuMi0wLjF2LTQuOWMwLjktMC41LDIuMi0wLjcsMy4yLTAuN2MwLjEsMCwwLjMsMCwwLjQsMAoJCWMwLjcsMCwxLjUsMC4yLDIuMiwwLjRjMS42LDAuNiwzLjUsMC43LDQuMywwLjdjMC4yLDAsMC44LDAsMS0wLjFWMzAuMnoiLz4KCTxnPgoJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNzFCNyIgZD0iTTQ4LjEsMjMuNWgzLjdjMi41LDAsNC41LDIsNC41LDQuNWMwLDAuNS0wLjQsMC45LTAuOSwwLjlINDQuNWMtMC41LDAtMC45LTAuNC0wLjktMC45CgkJCUM0My42LDI1LjUsNDUuNiwyMy41LDQ4LjEsMjMuNXoiLz4KCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzMzcxQjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgZD0iTTQzLjUsMjguOGMtMC4yLDAuMS0wLjUsMS4yLDAsMS41YzEuNCwxLDguNSwwLjgsMTEuMywwLjYKCQkJYzAuOC0wLjEsMS42LTAuNCwxLjctMS4yYzAtMC4zLTAuMS0wLjYtMC42LTAuOSIvPgoJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNzFCNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNNDMuNSwzMC42TDQzLjMsMzFjLTAuMiwwLjUsMC4yLDEsMC43LDAuOWMwLjMtMC4xLDAuNSwwLDAuNywwLjMKCQkJbDAuMSwwLjJjMC4zLDAuNSwxLDAuNiwxLjUsMC4ybDAsMGMwLjMtMC4yLDAuNy0wLjMsMS0wLjJsMC44LDAuM2MwLjQsMC4yLDAuOCwwLjEsMS4yLDBsMC41LTAuMmMwLjQtMC4yLDAuOS0wLjIsMS4zLDBsMC41LDAuMgoJCQljMC40LDAuMiwwLjgsMC4yLDEuMiwwbDAuMi0wLjFjMC4zLTAuMiwwLjgtMC4yLDEuMSwwLjFsMC4yLDAuMmMwLjMsMC4zLDAuOCwwLjIsMS0wLjJsMC4xLTAuMmMwLjEtMC4yLDAtMC4zLDAuMi0wLjMKCQkJYzAuNSwwLDEuMi0wLjMsMS4xLTAuN2wtMC40LTEuMSIvPgoJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNzFCNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNNDMuNSwzMi4yYy0wLjEsMC4yLTAuMywwLjgsMCwxLjFjMC4zLDAuNCwzLDEuMSw2LjQsMS4xCgkJCWMyLjIsMCw0LjYtMC4zLDYtMC42YzAuNS0wLjEsMC45LTAuNSwwLjgtMC45YzAtMC4yLTAuMi0wLjUtMC40LTAuNyIvPgoJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNzFCNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNNDMuNSwzMy4zYzAsMC41LDAuNiwyLjMsMS4zLDIuN2MxLjgsMC44LDUuNywwLjcsOC4xLDAuNQoJCQljMS4zLTAuMSwyLjUtMC43LDMuMi0xLjhjMC4zLTAuNSwwLjUtMSwwLjUtMS40Ii8+CgkJPGVsbGlwc2UgZmlsbD0iIzMzNzFCNyIgY3g9IjUxLjYiIGN5PSIyNi41IiByeD0iMC4zIiByeT0iMC40Ii8+CgkJPGVsbGlwc2UgZmlsbD0iIzMzNzFCNyIgY3g9IjUzIiBjeT0iMjUiIHJ4PSIwLjMiIHJ5PSIwLjQiLz4KCQk8ZWxsaXBzZSBmaWxsPSIjMzM3MUI3IiBjeD0iNTMiIGN5PSIyNy4yIiByeD0iMC4zIiByeT0iMC40Ii8+CgkJPGVsbGlwc2UgZmlsbD0iIzMzNzFCNyIgY3g9IjU0LjMiIGN5PSIyNi41IiByeD0iMC4zIiByeT0iMC40Ii8+CgkJPGVsbGlwc2UgZmlsbD0iIzMzNzFCNyIgY3g9IjUwLjkiIGN5PSIyNSIgcng9IjAuMyIgcnk9IjAuNCIvPgoJPC9nPgoJPGc+CgkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzM3MUI3IiBkPSJNMjQuMiwzMXYtNy42YzAuMSwwLjEsMC44LDAuOSwyLjgsMy4xYzIuNS0xLjYsNS42LTAuNyw2LjksMGwyLjQtMy4xdjcuMQoJCQljMCwxLjItMC4xLDIuNS0wLjksMy40Yy0xLDEuMi0yLjcsMi41LTUuMywyLjVjLTIuOSwwLTQuNS0xLjUtNS4zLTIuOUMyNC4yLDMyLjksMjQuMiwzMiwyNC4yLDMxeiIvPgoJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNzFCNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNMjEuMiwzMGw1LjQsMS4yIi8+CgkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzM3MUI3IiBzdHJva2UtbGluZWNhcD0icm91bmQiIGQ9Ik0yMS4yLDM0LjFsNS40LTEuMiIvPgoJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNzFCNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNMzguOCwzMGwtNS40LDEuMiIvPgoJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzNzFCNyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNMzguOCwzNC4xbC01LjQtMS4yIi8+CgkJPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiMzMzcxQjciIGQ9Ik0yOS41LDMyLjRMMjksMzEuN2MtMC4yLTAuMywwLTAuNiwwLjMtMC42aDEuNAoJCQljMC4zLDAsMC41LDAuNCwwLjMsMC42bC0wLjcsMWwwLDBjLTAuNywxLjItMi42LDEuMS0zLjEtMC4zbC0wLjEtMC4yYy0wLjEtMC4yLDAtMC40LDAuMi0wLjVzMC40LDAsMC41LDAuMmwwLjEsMC4yCgkJCUMyOC4zLDMyLjgsMjkuMSwzMi45LDI5LjUsMzIuNHoiLz4KCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMzMzcxQjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgZD0iTTMyLjQsMzIuMWwtMC4xLDAuMmMtMC40LDEtMS44LDEuMS0yLjMsMC4yIi8+CgkJPGVsbGlwc2UgZmlsbD0iIzMzNzFCNyIgY3g9IjI3LjYiIGN5PSIyOS43IiByeD0iMC43IiByeT0iMC43Ii8+CgkJPGVsbGlwc2UgZmlsbD0iIzMzNzFCNyIgY3g9IjMyLjQiIGN5PSIyOS43IiByeD0iMC43IiByeT0iMC43Ii8+Cgk8L2c+Cgk8Zz4KCQk8cGF0aCBmaWxsPSIjQzBDMEJGIiBzdHJva2U9IiNDMEMwQkYiIHN0cm9rZS13aWR0aD0iMC4xIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIGQ9Ik0xMi44LDQ5LjVjMC42LDAsMS4xLTAuNSwxLjEtMS4xCgkJCWMwLTAuNi0wLjUtMS4yLTEuMS0xLjJjLTAuNiwwLTEuMiwwLjUtMS4yLDEuMkMxMS42LDQ5LDEyLjIsNDkuNSwxMi44LDQ5LjV6IE0xMi44LDQ4YzAuMiwwLDAuNCwwLjIsMC40LDAuNAoJCQljMCwwLjItMC4yLDAuNC0wLjQsMC40Yy0wLjIsMC0wLjQtMC4yLTAuNC0wLjRDMTIuNCw0OC4xLDEyLjYsNDgsMTIuOCw0OHoiLz4KCQk8cGF0aCBmaWxsPSIjQzBDMEJGIiBzdHJva2U9IiNDMEMwQkYiIHN0cm9rZS13aWR0aD0iMC4xIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIGQ9Ik0xNC42LDUxLjJjLTAuMS0wLjEtMC4yLTAuMi0wLjMtMC4ySDUuNwoJCQljLTAuMSwwLTAuMiwwLjEtMC4zLDAuMmMtMC4xLDAuMS0wLjEsMC4yLDAsMC40YzAuNywyLDIuNSwzLjMsNC42LDMuM3MzLjktMS4zLDQuNi0zLjNDMTQuNyw1MS41LDE0LjcsNTEuMywxNC42LDUxLjJ6IE0xMCw1NC4xCgkJCWMtMS42LDAtMy0wLjktMy43LTIuMmg3LjNDMTMsNTMuMiwxMS42LDU0LjEsMTAsNTQuMXoiLz4KCQk8cGF0aCBmaWxsPSIjQzBDMEJGIiBzdHJva2U9IiNDMEMwQkYiIHN0cm9rZS13aWR0aD0iMC4xIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIGQ9Ik03LjIsNDkuNWMwLjYsMCwxLjItMC41LDEuMi0xLjEKCQkJYzAtMC42LTAuNS0xLjItMS4yLTEuMmMtMC42LDAtMS4xLDAuNS0xLjEsMS4yQzYuMSw0OSw2LjYsNDkuNSw3LjIsNDkuNXogTTcuMiw0OGMwLjIsMCwwLjQsMC4yLDAuNCwwLjRjMCwwLjItMC4yLDAuNC0wLjQsMC40CgkJCWMtMC4yLDAtMC40LTAuMi0wLjQtMC40QzYuOCw0OC4xLDcsNDgsNy4yLDQ4eiIvPgoJCTxwYXRoIGZpbGw9IiNDMEMwQkYiIHN0cm9rZT0iI0MwQzBCRiIgc3Ryb2tlLXdpZHRoPSIwLjEiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgZD0iTTEwLDQzYy0zLjgsMC03LDMuMS03LDdjMCwzLjgsMy4xLDcsNyw3CgkJCXM3LTMuMSw3LTdDMTcsNDYuMiwxMy44LDQzLDEwLDQzeiBNMTAsNTYuMmMtMy40LDAtNi4yLTIuOC02LjItNi4yYzAtMy40LDIuOC02LjIsNi4yLTYuMnM2LjIsMi44LDYuMiw2LjIKCQkJQzE2LjIsNTMuNCwxMy40LDU2LjIsMTAsNTYuMnoiLz4KCTwvZz4KCTxnPgoJCTxnPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiNDMEMwQkYiIGQ9Ik02NC4xLDUzLjRsMi4zLDBjMC4yLDAsMC40LDAuMiwwLjQsMC40djIuMWMwLDAuMi0wLjIsMC40LTAuNCwwLjRoLTIuMwoJCQkJYy0wLjIsMC0wLjQtMC4yLTAuNC0wLjR2LTIuMUM2My43LDUzLjYsNjMuOCw1My40LDY0LjEsNTMuNHoiLz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjQzBDMEJGIiBkPSJNNzMuNSw1My41aDIuNGMwLjIsMCwwLjQsMC4yLDAuNCwwLjR2MmMwLDAuMi0wLjIsMC40LTAuNCwwLjRoLTIuNAoJCQkJYy0wLjIsMC0wLjQtMC4yLTAuNC0wLjRsMC0yQzczLjEsNTMuNiw3My4zLDUzLjUsNzMuNSw1My41eiIvPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiNDMEMwQkYiIGQ9Ik02My43LDQ4LjRoMTIuNnY1SDYzLjdWNDguNHoiLz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjQzBDMEJGIiBkPSJNNjUuNSw0My42aDguOWMxLDAsMS45LDAuOCwxLjksMS45djMuMUg2My43di0zLjFDNjMuNyw0NC41LDY0LjUsNDMuNiw2NS41LDQzLjZ6Ii8+CgkJCTxlbGxpcHNlIGZpbGw9IiNDMEMwQkYiIGN4PSI2Ni4yIiBjeT0iNTAuOSIgcng9IjAuOSIgcnk9IjEiLz4KCQkJPGVsbGlwc2UgZmlsbD0iI0MwQzBCRiIgY3g9IjczLjgiIGN5PSI1MC45IiByeD0iMC45IiByeT0iMSIvPgoJCTwvZz4KCTwvZz4KCTxnPgoJCTxnPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiNDMEMwQkYiIGQ9Ik05Ni40LDUwYzAsMy42LTIuOSw2LjUtNi40LDYuNXMtNi40LTIuOS02LjQtNi41czIuOS02LjUsNi40LTYuNVM5Ni40LDQ2LjQsOTYuNCw1MHoiLz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjQzBDMEJGIiBkPSJNOTYuMyw0OC42YzAsMCwwLDAuMSwwLDAuMWMtMC45LDAuMS0yLjksMC4xLTQuNi0xLjJjLTEuMS0wLjgtMi0xLjctMi42LTIuNQoJCQkJYy0wLjMtMC40LTAuNi0wLjgtMC43LTFjLTAuMS0wLjEtMC4xLTAuMi0wLjEtMC4yYzAuNS0wLjEsMS4yLTAuMiwyLTAuMmMxLjIsMCwyLjUsMC4zLDMuNSwxLjFjMSwwLjgsMS43LDEuOCwyLjEsMi44CgkJCQlDOTYuMSw0Ny45LDk2LjIsNDguMyw5Ni4zLDQ4LjZ6Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0MwQzBCRiIgZD0iTTg0LDUyLjJjMCwwLDAtMC4xLDAtMC4xYzAuOS0wLjIsMi45LTAuNCw0LjcsMC42YzEuMSwwLjcsMS45LDEuNSwyLjQsMi4zCgkJCQljMC40LDAuNSwwLjYsMSwwLjcsMS4zYy0wLjQsMC4xLTEsMC4yLTEuNywwLjNjLTEsMC0yLjEtMC4xLTMuMi0wLjhzLTEuOS0xLjYtMi40LTIuNUM4NC4yLDUyLjgsODQuMSw1Mi41LDg0LDUyLjJ6Ii8+CgkJPC9nPgoJPC9nPgoJPGc+CgkJPGc+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0MwQzBCRiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNMTE2LjMsNDYuOGwtMS40LDJsLTAuOC0wLjhsLTAuNi0wLjdsMCwwLjlsLTAuMSw4LjJoLTYuOAoJCQkJbC0wLjEtOC4ybDAtMC45bC0wLjYsMC43bC0wLjgsMC44bC0xLjQtMmwyLjYtMi45YzAuMS0wLjEsMC4yLTAuMSwwLjMtMC4xaDEuM2wwLjQsMC43YzAuNywxLjMsMi42LDEuMywzLjMtMC4xbDAuMy0wLjZoMS4yCgkJCQljMC4xLDAsMC4yLDAsMC4zLDAuMWwwLjMtMC4zbC0wLjMsMC4zTDExNi4zLDQ2Ljh6Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0MwQzBCRiIgZD0iTTExMC4xLDQ3LjdoMnYwLjljMCwwLjQtMC40LDAuNy0xLDAuN2MtMC42LDAtMS0wLjMtMS0wLjdMMTEwLjEsNDcuN0wxMTAuMSw0Ny43eiIvPgoJCTwvZz4KCTwvZz4KCTxnPgoJCTxnPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiNDMEMwQkYiIGQ9Ik0xMjYuOCw1NC4zYzAsMS4yLTEsMi4yLTIuMiwyLjJzLTIuMi0xLTIuMi0yLjJzMS0yLjIsMi4yLTIuMlMxMjYuOCw1My4xLDEyNi44LDU0LjN6Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0MwQzBCRiIgZD0iTTEzNy42LDU0LjNjMCwxLjItMSwyLjItMi4yLDIuMmMtMS4yLDAtMi4yLTEtMi4yLTIuMnMxLTIuMiwyLjItMi4yCgkJCQlDMTM2LjYsNTIuMSwxMzcuNiw1My4xLDEzNy42LDU0LjN6Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0MwQzBCRiIgZD0iTTEyNi44LDQ0LjR2OS45Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0MwQzBCRiIgZD0iTTEzNy43LDQ0LjR2OS45Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0MwQzBCRiIgZD0iTTEyNi44LDQzLjVoMTAuOHYyLjdoLTEwLjhDMTI2LjgsNDYuMiwxMjYuOCw0My41LDEyNi44LDQzLjV6Ii8+CgkJPC9nPgoJPC9nPgoJPGc+CgkJPGc+CgkJCTxwYXRoIGZpbGw9IiNDMEMwQkYiIGQ9Ik0xNzAuOCw0My4xTDE3MC44LDQzLjFjLTAuMywwLTAuNSwwLTAuOCwwYy0yLjEsMC00LDEtNS4zLDIuNWwtMC4xLDBsLTAuMS0wLjFsLTEtMS4ybC0wLjMsMy40bDMuNCwwLjMKCQkJCWwtMS4xLTEuM2wtMC4xLTAuMWwwLjEtMC4xYzEuMS0xLjUsMy0yLjMsNS0yLjFsMCwwYzMuMiwwLjMsNS41LDMuMSw1LjIsNi4zYy0wLjMsMy0zLjEsNS4zLTYuMSw1LjFjLTMuMS0wLjItNS40LTIuOS01LjMtNgoJCQkJbC0xLjMtMC4xYy0wLjIsMy44LDIuNiw3LjEsNi4zLDcuNGMzLjksMC4zLDcuMy0yLjYsNy42LTYuNUMxNzcuMiw0Ni44LDE3NC40LDQzLjUsMTcwLjgsNDMuMXoiLz4KCQkJPHBhdGggZmlsbD0iI0MwQzBCRiIgZD0iTTE3MC4zLDQ3LjRjMC0wLjMtMC4zLTAuNi0wLjYtMC42cy0wLjYsMC4zLTAuNiwwLjZ2My4yYzAsMC4yLDAuMSwwLjMsMC4yLDAuNGMwLjEsMC4xLDAuMywwLjIsMC40LDAuMgoJCQkJaDIuNGMwLjQsMCwwLjYtMC4zLDAuNi0wLjZjMC0wLjMtMC4zLTAuNi0wLjYtMC42aC0xLjZoLTAuMnYtMC4yTDE3MC4zLDQ3LjRMMTcwLjMsNDcuNHoiLz4KCQk8L2c+Cgk8L2c+Cgk8Zz4KCQk8Zz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjQzBDMEJGIiBkPSJNMTg2LjIsNDMuNGg3LjdjMS41LDAsMi43LDEuMiwyLjcsMi43djcuN2MwLDEuNS0xLjIsMi43LTIuNywyLjdoLTcuNwoJCQkJYy0xLjUsMC0yLjctMS4yLTIuNy0yLjd2LTcuN0MxODMuNCw0NC43LDE4NC43LDQzLjQsMTg2LjIsNDMuNHoiLz4KCQkJPGVsbGlwc2UgZmlsbD0iI0MwQzBCRiIgY3g9IjE4NiIgY3k9IjQ4LjkiIHJ4PSIwLjciIHJ5PSIwLjciLz4KCQkJPGVsbGlwc2UgZmlsbD0iI0MwQzBCRiIgY3g9IjE5NCIgY3k9IjQ2LjciIHJ4PSIwLjciIHJ5PSIwLjciLz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjQzBDMEJGIiBzdHJva2UtbGluZWNhcD0icm91bmQiIGQ9Ik0xODYsNTMuM2wwLjQtMC4zYzAuNC0wLjMsMS0wLjMsMS41LTAuMWwxLDAuNAoJCQkJYzAuNSwwLjIsMSwwLjIsMS41LTAuMWwwLjgtMC41YzAuNC0wLjMsMS0wLjMsMS41LTAuMWwxLjgsMC44Ii8+CgkJPC9nPgoJPC9nPgoJPHBhdGggZmlsbD0iI0MwQzBCRiIgc3Ryb2tlPSIjQzBDMEJGIiBzdHJva2Utd2lkdGg9IjAuMjUiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgZD0iTTE1Niw0NC4zYy0wLjItMC4xLTAuNC0wLjEtMC41LDAKCQljMCwwLTAuMiwwLjEtMC45LDAuMmMtMC43LDAtMi40LTAuMS0zLjgtMC42Yy0wLjgtMC4zLTEuNy0wLjUtMi41LTAuNWMtMC4yLDAtMC40LDAtMC41LDBjLTEuMywwLTIuNSwwLjMtMy42LDEKCQljLTAuMiwwLjEtMC4yLDAuMi0wLjIsMC40djExLjZjMCwwLjMsMC4xLDAuNSwwLjMsMC41YzAuNiwwLDAuNS0wLjQsMC41LTAuNnYtNS43YzAuNy0wLjMsMy4yLTEuMSw1LjgtMC4xCgkJYzEuNiwwLjYsMy41LDAuNyw0LjMsMC43YzAuOCwwLDEuMy0wLjMsMS4zLTAuM2MwLjItMC4xLDAuMy0wLjIsMC4zLTAuNHYtNS43QzE1Ni4yLDQ0LjYsMTU2LjEsNDQuNCwxNTYsNDQuM3ogTTE1NS42LDUwLjIKCQljLTAuMSwwLTAuNywwLjEtMSwwLjFjLTAuNywwLTIuNC0wLjEtMy44LTAuNmMtMi41LTEtNS0wLjUtNi4yLTAuMXYtNC45YzAuOS0wLjUsMi4yLTAuNywzLjItMC43YzAuMSwwLDAuMywwLDAuNCwwCgkJYzAuNywwLDEuNSwwLjIsMi4yLDAuNGMxLjYsMC42LDMuNSwwLjcsNC4zLDAuN2MwLjIsMCwwLjgsMCwxLTAuMVY1MC4yeiIvPgoJPGc+CgkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjQzBDMEJGIiBkPSJNNDguMSw0My41aDMuN2MyLjUsMCw0LjUsMiw0LjUsNC41YzAsMC41LTAuNCwwLjktMC45LDAuOUg0NC41Yy0wLjUsMC0wLjktMC40LTAuOS0wLjkKCQkJQzQzLjYsNDUuNSw0NS42LDQzLjUsNDguMSw0My41eiIvPgoJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0MwQzBCRiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNNDMuNSw0OC44Yy0wLjIsMC4xLTAuNSwxLjIsMCwxLjVjMS40LDEsOC41LDAuOCwxMS4zLDAuNgoJCQljMC44LTAuMSwxLjYtMC40LDEuNy0xLjJjMC0wLjMtMC4xLTAuNi0wLjYtMC45Ii8+CgkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjQzBDMEJGIiBzdHJva2UtbGluZWNhcD0icm91bmQiIGQ9Ik00My41LDUwLjZMNDMuMyw1MWMtMC4yLDAuNSwwLjIsMSwwLjcsMC45YzAuMy0wLjEsMC41LDAsMC43LDAuMwoJCQlsMC4xLDAuMmMwLjMsMC41LDEsMC42LDEuNSwwLjJsMCwwYzAuMy0wLjIsMC43LTAuMywxLTAuMmwwLjgsMC4zYzAuNCwwLjIsMC44LDAuMSwxLjIsMGwwLjUtMC4yYzAuNC0wLjIsMC45LTAuMiwxLjMsMGwwLjUsMC4yCgkJCWMwLjQsMC4yLDAuOCwwLjIsMS4yLDBsMC4yLTAuMWMwLjMtMC4yLDAuOC0wLjIsMS4xLDAuMWwwLjIsMC4yYzAuMywwLjMsMC44LDAuMiwxLTAuMmwwLjEtMC4yYzAuMS0wLjIsMC0wLjMsMC4yLTAuMwoJCQljMC41LDAsMS4yLTAuMywxLjEtMC43bC0wLjQtMS4xIi8+CgkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjQzBDMEJGIiBzdHJva2UtbGluZWNhcD0icm91bmQiIGQ9Ik00My41LDUyLjJjLTAuMSwwLjItMC4zLDAuOCwwLDEuMWMwLjMsMC40LDMsMS4xLDYuNCwxLjEKCQkJYzIuMiwwLDQuNi0wLjMsNi0wLjZjMC41LTAuMSwwLjktMC41LDAuOC0wLjljMC0wLjItMC4yLTAuNS0wLjQtMC43Ii8+CgkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjQzBDMEJGIiBzdHJva2UtbGluZWNhcD0icm91bmQiIGQ9Ik00My41LDUzLjNjMCwwLjUsMC42LDIuMywxLjMsMi43YzEuOCwwLjgsNS43LDAuNyw4LjEsMC41CgkJCWMxLjMtMC4xLDIuNS0wLjcsMy4yLTEuOGMwLjMtMC41LDAuNS0xLDAuNS0xLjQiLz4KCQk8ZWxsaXBzZSBmaWxsPSIjQzBDMEJGIiBjeD0iNTEuNiIgY3k9IjQ2LjUiIHJ4PSIwLjMiIHJ5PSIwLjQiLz4KCQk8ZWxsaXBzZSBmaWxsPSIjQzBDMEJGIiBjeD0iNTMiIGN5PSI0NSIgcng9IjAuMyIgcnk9IjAuNCIvPgoJCTxlbGxpcHNlIGZpbGw9IiNDMEMwQkYiIGN4PSI1MyIgY3k9IjQ3LjIiIHJ4PSIwLjMiIHJ5PSIwLjQiLz4KCQk8ZWxsaXBzZSBmaWxsPSIjQzBDMEJGIiBjeD0iNTQuMyIgY3k9IjQ2LjUiIHJ4PSIwLjMiIHJ5PSIwLjQiLz4KCQk8ZWxsaXBzZSBmaWxsPSIjQzBDMEJGIiBjeD0iNTAuOSIgY3k9IjQ1IiByeD0iMC4zIiByeT0iMC40Ii8+Cgk8L2c+Cgk8Zz4KCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiNDMEMwQkYiIGQ9Ik0yNC4yLDUxdi03LjZjMC4xLDAuMSwwLjgsMC45LDIuOCwzLjFjMi41LTEuNyw1LjYtMC43LDYuOSwwbDIuNC0zLjF2Ny4xCgkJCWMwLDEuMi0wLjEsMi41LTAuOSwzLjRjLTEsMS4yLTIuNywyLjUtNS4zLDIuNWMtMi45LDAtNC41LTEuNS01LjMtMi45QzI0LjIsNTIuOSwyNC4yLDUyLDI0LjIsNTF6Ii8+CgkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjQzBDMEJGIiBzdHJva2UtbGluZWNhcD0icm91bmQiIGQ9Ik0yMS4yLDUwbDUuNCwxLjIiLz4KCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiNDMEMwQkYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgZD0iTTIxLjIsNTQuMWw1LjQtMS4yIi8+CgkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjQzBDMEJGIiBzdHJva2UtbGluZWNhcD0icm91bmQiIGQ9Ik0zOC44LDUwbC01LjQsMS4yIi8+CgkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjQzBDMEJGIiBzdHJva2UtbGluZWNhcD0icm91bmQiIGQ9Ik0zOC44LDU0LjFsLTUuNC0xLjIiLz4KCQk8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iI0MwQzBCRiIgZD0iTTI5LjUsNTIuNEwyOSw1MS43Yy0wLjItMC4zLDAtMC42LDAuMy0wLjZoMS40CgkJCWMwLjMsMCwwLjUsMC40LDAuMywwLjZsLTAuNywxbDAsMGMtMC43LDEuMi0yLjYsMS4xLTMuMS0wLjNsLTAuMS0wLjJjLTAuMS0wLjIsMC0wLjQsMC4yLTAuNXMwLjQsMCwwLjUsMC4ybDAuMSwwLjIKCQkJQzI4LjMsNTIuOCwyOS4xLDUyLjksMjkuNSw1Mi40eiIvPgoJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0MwQzBCRiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNMzIuNCw1Mi4xbC0wLjEsMC4yYy0wLjQsMS0xLjgsMS4xLTIuMywwLjIiLz4KCQk8ZWxsaXBzZSBmaWxsPSIjQzBDMEJGIiBjeD0iMjcuNiIgY3k9IjQ5LjciIHJ4PSIwLjciIHJ5PSIwLjciLz4KCQk8ZWxsaXBzZSBmaWxsPSIjQzBDMEJGIiBjeD0iMzIuNCIgY3k9IjQ5LjciIHJ4PSIwLjciIHJ5PSIwLjciLz4KCTwvZz4KCTxnPgoJCTxwYXRoIGZpbGw9IiM2QUE5REQiIHN0cm9rZT0iIzZBQTlERCIgc3Ryb2tlLXdpZHRoPSIwLjEiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgZD0iTTE0LjYsNzEuMmMtMC4xLTAuMS0wLjItMC4yLTAuMy0wLjJINS43CgkJCWMtMC4xLDAtMC4yLDAuMS0wLjMsMC4yYy0wLjEsMC4xLTAuMSwwLjIsMCwwLjRjMC43LDIsMi41LDMuMyw0LjYsMy4zczMuOS0xLjMsNC42LTMuM0MxNC43LDcxLjUsMTQuNyw3MS4zLDE0LjYsNzEuMnogTTEwLDc0LjEKCQkJYy0xLjYsMC0zLTAuOS0zLjctMi4yaDcuM0MxMyw3My4yLDExLjYsNzQuMSwxMCw3NC4xeiIvPgoJCTxwYXRoIGZpbGw9IiM2QUE5REQiIHN0cm9rZT0iIzZBQTlERCIgc3Ryb2tlLXdpZHRoPSIwLjEiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgZD0iTTEyLjgsNjkuNWMwLjYsMCwxLjEtMC41LDEuMS0xLjEKCQkJYzAtMC42LTAuNS0xLjItMS4xLTEuMmMtMC42LDAtMS4yLDAuNS0xLjIsMS4yQzExLjYsNjksMTIuMiw2OS41LDEyLjgsNjkuNXogTTEyLjgsNjhjMC4yLDAsMC40LDAuMiwwLjQsMC40CgkJCWMwLDAuMi0wLjIsMC40LTAuNCwwLjRjLTAuMiwwLTAuNC0wLjItMC40LTAuNEMxMi40LDY4LjEsMTIuNiw2OCwxMi44LDY4eiIvPgoJCTxwYXRoIGZpbGw9IiM2QUE5REQiIHN0cm9rZT0iIzZBQTlERCIgc3Ryb2tlLXdpZHRoPSIwLjEiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgZD0iTTcuMiw2OS41YzAuNiwwLDEuMi0wLjUsMS4yLTEuMQoJCQljMC0wLjYtMC41LTEuMi0xLjItMS4yYy0wLjYsMC0xLjEsMC41LTEuMSwxLjJDNi4xLDY5LDYuNiw2OS41LDcuMiw2OS41eiBNNy4yLDY4YzAuMiwwLDAuNCwwLjIsMC40LDAuNGMwLDAuMi0wLjIsMC40LTAuNCwwLjQKCQkJYy0wLjIsMC0wLjQtMC4yLTAuNC0wLjRDNi44LDY4LjEsNyw2OCw3LjIsNjh6Ii8+CgkJPHBhdGggZmlsbD0iIzZBQTlERCIgc3Ryb2tlPSIjNkFBOUREIiBzdHJva2Utd2lkdGg9IjAuMSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBkPSJNMTAsNjNjLTMuOCwwLTcsMy4xLTcsN2MwLDMuOCwzLjEsNyw3LDcKCQkJczctMy4xLDctN0MxNyw2Ni4yLDEzLjgsNjMsMTAsNjN6IE0xMCw3Ni4yYy0zLjQsMC02LjItMi44LTYuMi02LjJjMC0zLjQsMi44LTYuMiw2LjItNi4yczYuMiwyLjgsNi4yLDYuMgoJCQlDMTYuMiw3My40LDEzLjQsNzYuMiwxMCw3Ni4yeiIvPgoJPC9nPgoJPGc+CgkJPGc+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZBQTlERCIgZD0iTTY0LjEsNzMuNGwyLjMsMGMwLjIsMCwwLjQsMC4yLDAuNCwwLjR2Mi4xYzAsMC4yLTAuMiwwLjQtMC40LDAuNGgtMi4zCgkJCQljLTAuMiwwLTAuNC0wLjItMC40LTAuNHYtMi4xQzYzLjcsNzMuNiw2My44LDczLjQsNjQuMSw3My40eiIvPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2QUE5REQiIGQ9Ik03My41LDczLjVoMi40YzAuMiwwLDAuNCwwLjIsMC40LDAuNHYyLjFjMCwwLjItMC4yLDAuNC0wLjQsMC40aC0yLjQKCQkJCWMtMC4yLDAtMC40LTAuMi0wLjQtMC40bDAtMi4xQzczLjEsNzMuNiw3My4zLDczLjUsNzMuNSw3My41eiIvPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2QUE5REQiIGQ9Ik02My43LDY4LjRoMTIuNnY1SDYzLjdWNjguNHoiLz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNkFBOUREIiBkPSJNNjUuNSw2My42aDguOWMxLDAsMS45LDAuOCwxLjksMS45djMuMUg2My43di0zLjFDNjMuNyw2NC41LDY0LjUsNjMuNiw2NS41LDYzLjZ6Ii8+CgkJCTxlbGxpcHNlIGZpbGw9IiM2QUE5REQiIGN4PSI2Ni4yIiBjeT0iNzAuOSIgcng9IjAuOSIgcnk9IjAuOSIvPgoJCQk8ZWxsaXBzZSBmaWxsPSIjNkFBOUREIiBjeD0iNzMuOCIgY3k9IjcwLjkiIHJ4PSIwLjkiIHJ5PSIwLjkiLz4KCQk8L2c+Cgk8L2c+Cgk8Zz4KCQk8Zz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNkFBOUREIiBkPSJNOTYuNCw3MGMwLDMuNi0yLjksNi41LTYuNCw2LjVzLTYuNC0yLjktNi40LTYuNXMyLjktNi41LDYuNC02LjVTOTYuNCw2Ni40LDk2LjQsNzB6Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZBQTlERCIgZD0iTTk2LjMsNjguNmMwLDAsMCwwLjEsMCwwLjFjLTAuOSwwLjEtMi45LDAuMS00LjYtMS4yYy0xLjEtMC44LTItMS43LTIuNi0yLjUKCQkJCWMtMC4zLTAuNC0wLjYtMC44LTAuNy0xLjFjLTAuMS0wLjEtMC4xLTAuMi0wLjEtMC4yYzAuNS0wLjEsMS4yLTAuMiwyLTAuMmMxLjIsMCwyLjUsMC4zLDMuNSwxLjFjMSwwLjgsMS43LDEuOCwyLjEsMi44CgkJCQlDOTYuMSw2Ny45LDk2LjIsNjguMyw5Ni4zLDY4LjZ6Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZBQTlERCIgZD0iTTg0LDcyLjJjMCwwLDAtMC4xLDAtMC4xYzAuOS0wLjIsMi45LTAuNCw0LjcsMC42YzEuMSwwLjcsMS45LDEuNSwyLjQsMi4zCgkJCQljMC40LDAuNSwwLjYsMSwwLjcsMS4zYy0wLjQsMC4xLTEsMC4yLTEuNywwLjNjLTEsMC0yLjEtMC4xLTMuMi0wLjhzLTEuOS0xLjYtMi40LTIuNUM4NC4yLDcyLjgsODQuMSw3Mi40LDg0LDcyLjJ6Ii8+CgkJPC9nPgoJPC9nPgoJPGc+CgkJPGc+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZBQTlERCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNMTE2LjMsNjYuOGwtMS40LDJsLTAuOC0wLjhsLTAuNi0wLjdsMCwwLjlsLTAuMSw4LjJoLTYuOAoJCQkJbC0wLjEtOC4ybDAtMC45bC0wLjYsMC43bC0wLjgsMC44bC0xLjQtMmwyLjYtMi45YzAuMS0wLjEsMC4yLTAuMSwwLjMtMC4xaDEuM2wwLjQsMC43YzAuNywxLjMsMi42LDEuMywzLjMtMC4xbDAuMy0wLjZoMS4yCgkJCQljMC4xLDAsMC4yLDAsMC4zLDAuMWwwLjMtMC4zbC0wLjMsMC4zTDExNi4zLDY2Ljh6Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZBQTlERCIgZD0iTTExMC4xLDY3LjdoMnYwLjljMCwwLjQtMC40LDAuNy0xLDAuN2MtMC42LDAtMS0wLjMtMS0wLjdMMTEwLjEsNjcuN0wxMTAuMSw2Ny43eiIvPgoJCTwvZz4KCTwvZz4KCTxnPgoJCTxnPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2QUE5REQiIGQ9Ik0xMjYuOCw3NC4zYzAsMS4yLTEsMi4yLTIuMiwyLjJzLTIuMi0xLTIuMi0yLjJzMS0yLjIsMi4yLTIuMlMxMjYuOCw3My4xLDEyNi44LDc0LjN6Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZBQTlERCIgZD0iTTEzNy42LDc0LjNjMCwxLjItMSwyLjItMi4yLDIuMmMtMS4yLDAtMi4yLTEtMi4yLTIuMnMxLTIuMiwyLjItMi4yCgkJCQlDMTM2LjYsNzIuMSwxMzcuNiw3My4xLDEzNy42LDc0LjN6Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZBQTlERCIgZD0iTTEyNi44LDY0LjR2OS45Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZBQTlERCIgZD0iTTEzNy43LDY0LjR2OS45Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZBQTlERCIgZD0iTTEyNi44LDYzLjVoMTAuOHYyLjdoLTEwLjhDMTI2LjgsNjYuMiwxMjYuOCw2My41LDEyNi44LDYzLjV6Ii8+CgkJPC9nPgoJPC9nPgoJPGc+CgkJPGc+CgkJCTxwYXRoIGZpbGw9IiM2QUE5REQiIGQ9Ik0xNzAuOCw2My4xTDE3MC44LDYzLjFjLTAuMywwLTAuNSwwLTAuOCwwYy0yLjEsMC00LDEtNS4zLDIuNWwtMC4xLDBsLTAuMS0wLjFsLTEtMS4ybC0wLjMsMy40bDMuNCwwLjMKCQkJCWwtMS4xLTEuM2wtMC4xLTAuMWwwLjEtMC4xYzEuMS0xLjQsMy0yLjMsNS0yLjFsMCwwYzMuMiwwLjMsNS41LDMuMSw1LjIsNi4zYy0wLjMsMy0zLjEsNS4zLTYuMSw1LjFjLTMuMS0wLjItNS40LTIuOS01LjMtNgoJCQkJbC0xLjMtMC4xYy0wLjIsMy44LDIuNiw3LjEsNi4zLDcuNGMzLjksMC4zLDcuMy0yLjYsNy42LTYuNUMxNzcuMiw2Ni44LDE3NC40LDYzLjUsMTcwLjgsNjMuMXoiLz4KCQkJPHBhdGggZmlsbD0iIzZBQTlERCIgZD0iTTE3MC4zLDY3LjRjMC0wLjMtMC4zLTAuNi0wLjYtMC42cy0wLjYsMC4zLTAuNiwwLjZ2My4yYzAsMC4yLDAuMSwwLjMsMC4yLDAuNGMwLjEsMC4xLDAuMywwLjIsMC40LDAuMgoJCQkJaDIuNGMwLjQsMCwwLjYtMC4zLDAuNi0wLjZTMTcyLjQsNzAsMTcyLDcwaC0xLjZoLTAuMnYtMC4yTDE3MC4zLDY3LjRMMTcwLjMsNjcuNHoiLz4KCQk8L2c+Cgk8L2c+Cgk8Zz4KCQk8Zz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNkFBOUREIiBkPSJNMTg2LjIsNjMuNGg3LjdjMS41LDAsMi43LDEuMiwyLjcsMi43djcuN2MwLDEuNS0xLjIsMi43LTIuNywyLjdoLTcuNwoJCQkJYy0xLjUsMC0yLjctMS4yLTIuNy0yLjd2LTcuN0MxODMuNCw2NC43LDE4NC43LDYzLjQsMTg2LjIsNjMuNHoiLz4KCQkJPGVsbGlwc2UgZmlsbD0iIzZBQTlERCIgY3g9IjE4NiIgY3k9IjY4LjkiIHJ4PSIwLjciIHJ5PSIwLjciLz4KCQkJPGVsbGlwc2UgZmlsbD0iIzZBQTlERCIgY3g9IjE5NCIgY3k9IjY2LjciIHJ4PSIwLjciIHJ5PSIwLjciLz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNkFBOUREIiBzdHJva2UtbGluZWNhcD0icm91bmQiIGQ9Ik0xODYsNzMuM2wwLjQtMC4zYzAuNC0wLjMsMS0wLjMsMS41LTAuMWwxLDAuNAoJCQkJYzAuNSwwLjIsMSwwLjIsMS41LTAuMWwwLjgtMC41YzAuNC0wLjMsMS0wLjMsMS41LTAuMWwxLjgsMC44Ii8+CgkJPC9nPgoJPC9nPgoJPHBhdGggZmlsbD0iIzZBQTlERCIgc3Ryb2tlPSIjNkFBOUREIiBzdHJva2Utd2lkdGg9IjAuMjUiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgZD0iTTE1Niw2NC4zYy0wLjItMC4xLTAuNC0wLjEtMC41LDAKCQljMCwwLTAuMiwwLjEtMC45LDAuMmMtMC43LDAtMi40LTAuMS0zLjgtMC42Yy0wLjgtMC4zLTEuNy0wLjUtMi41LTAuNWMtMC4yLDAtMC40LDAtMC41LDBjLTEuMywwLTIuNSwwLjMtMy42LDEKCQljLTAuMiwwLjEtMC4yLDAuMi0wLjIsMC40djExLjZjMCwwLjMsMC4xLDAuNSwwLjMsMC41YzAuNiwwLDAuNS0wLjQsMC41LTAuNnYtNS43YzAuNy0wLjMsMy4yLTEuMSw1LjgtMC4xCgkJYzEuNiwwLjYsMy41LDAuNyw0LjMsMC43YzAuOCwwLDEuMy0wLjMsMS4zLTAuM2MwLjItMC4xLDAuMy0wLjIsMC4zLTAuNHYtNS43QzE1Ni4yLDY0LjYsMTU2LjEsNjQuNCwxNTYsNjQuM3ogTTE1NS42LDcwLjIKCQljLTAuMSwwLTAuNywwLjEtMSwwLjFjLTAuNywwLTIuNC0wLjEtMy44LTAuNmMtMi41LTEtNS0wLjUtNi4yLTAuMXYtNC45YzAuOS0wLjUsMi4yLTAuNywzLjItMC43YzAuMSwwLDAuMywwLDAuNCwwCgkJYzAuNywwLDEuNSwwLjIsMi4yLDAuNGMxLjYsMC42LDMuNSwwLjcsNC4zLDAuN2MwLjIsMCwwLjgsMCwxLTAuMVY3MC4yeiIvPgoJPGc+CgkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNkFBOUREIiBkPSJNNDguMSw2My41aDMuN2MyLjUsMCw0LjUsMiw0LjUsNC41YzAsMC41LTAuNCwwLjktMC45LDAuOUg0NC41Yy0wLjUsMC0wLjktMC40LTAuOS0wLjkKCQkJQzQzLjYsNjUuNSw0NS42LDYzLjUsNDguMSw2My41eiIvPgoJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZBQTlERCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNNDMuNSw2OC44Yy0wLjIsMC4xLTAuNSwxLjIsMCwxLjVjMS40LDAuOSw4LjUsMC44LDExLjMsMC42CgkJCWMwLjgtMC4xLDEuNi0wLjQsMS43LTEuMmMwLTAuMy0wLjEtMC42LTAuNi0wLjkiLz4KCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2QUE5REQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgZD0iTTQzLjUsNzAuNkw0My4zLDcxYy0wLjIsMC41LDAuMiwxLDAuNywwLjljMC4zLTAuMSwwLjUsMC4xLDAuNywwLjMKCQkJbDAuMSwwLjJjMC4zLDAuNSwxLDAuNiwxLjUsMC4ybDAsMGMwLjMtMC4yLDAuNy0wLjMsMS0wLjJsMC44LDAuM2MwLjQsMC4yLDAuOCwwLjEsMS4yLDBsMC41LTAuMmMwLjQtMC4yLDAuOS0wLjIsMS4zLDBsMC41LDAuMgoJCQljMC40LDAuMiwwLjgsMC4yLDEuMi0wLjFsMC4yLTAuMWMwLjMtMC4yLDAuOC0wLjIsMS4xLDAuMWwwLjIsMC4yYzAuMywwLjMsMC44LDAuMiwxLTAuMmwwLjEtMC4yYzAuMS0wLjIsMC0wLjMsMC4yLTAuMwoJCQljMC41LDAsMS4yLTAuMywxLjEtMC43bC0wLjQtMS4xIi8+CgkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNkFBOUREIiBzdHJva2UtbGluZWNhcD0icm91bmQiIGQ9Ik00My41LDcyLjJjLTAuMSwwLjItMC4zLDAuOCwwLDEuMWMwLjMsMC40LDMsMS4xLDYuNCwxLjEKCQkJYzIuMiwwLDQuNi0wLjMsNi0wLjZjMC41LTAuMSwwLjktMC40LDAuOC0wLjljMC0wLjItMC4yLTAuNS0wLjQtMC43Ii8+CgkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNkFBOUREIiBzdHJva2UtbGluZWNhcD0icm91bmQiIGQ9Ik00My41LDczLjNjMCwwLjUsMC42LDIuMywxLjMsMi43YzEuOCwwLjgsNS43LDAuNyw4LjEsMC41CgkJCWMxLjMtMC4xLDIuNS0wLjcsMy4yLTEuOGMwLjMtMC41LDAuNS0xLDAuNS0xLjQiLz4KCQk8ZWxsaXBzZSBmaWxsPSIjNkFBOUREIiBjeD0iNTEuNiIgY3k9IjY2LjUiIHJ4PSIwLjMiIHJ5PSIwLjQiLz4KCQk8ZWxsaXBzZSBmaWxsPSIjNkFBOUREIiBjeD0iNTMiIGN5PSI2NSIgcng9IjAuMyIgcnk9IjAuNCIvPgoJCTxlbGxpcHNlIGZpbGw9IiM2QUE5REQiIGN4PSI1MyIgY3k9IjY3LjIiIHJ4PSIwLjMiIHJ5PSIwLjQiLz4KCQk8ZWxsaXBzZSBmaWxsPSIjNkFBOUREIiBjeD0iNTQuMyIgY3k9IjY2LjUiIHJ4PSIwLjMiIHJ5PSIwLjQiLz4KCQk8ZWxsaXBzZSBmaWxsPSIjNkFBOUREIiBjeD0iNTAuOSIgY3k9IjY1IiByeD0iMC4zIiByeT0iMC40Ii8+Cgk8L2c+Cgk8Zz4KCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2QUE5REQiIGQ9Ik0yNC4yLDcxdi03LjZjMC4xLDAuMSwwLjgsMC45LDIuOCwzLjFjMi41LTEuNyw1LjYtMC43LDYuOSwwbDIuNC0zLjF2Ny4xCgkJCWMwLDEuMi0wLjEsMi41LTAuOSwzLjRjLTEsMS4yLTIuNywyLjUtNS4zLDIuNWMtMi45LDAtNC41LTEuNS01LjMtMi45QzI0LjIsNzIuOSwyNC4yLDcyLDI0LjIsNzF6Ii8+CgkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNkFBOUREIiBzdHJva2UtbGluZWNhcD0icm91bmQiIGQ9Ik0yMS4yLDcwLjFsNS40LDEuMiIvPgoJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZBQTlERCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNMjEuMiw3NC4xbDUuNC0xLjIiLz4KCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM2QUE5REQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgZD0iTTM4LjgsNzAuMWwtNS40LDEuMiIvPgoJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZBQTlERCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNMzguOCw3NC4xbC01LjQtMS4yIi8+CgkJPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiM2QUE5REQiIGQ9Ik0yOS41LDcyLjRMMjksNzEuN2MtMC4yLTAuMywwLTAuNiwwLjMtMC42aDEuNAoJCQljMC4zLDAsMC41LDAuNCwwLjMsMC42bC0wLjcsMWwwLDBjLTAuNywxLjItMi42LDEuMS0zLjEtMC4zbC0wLjEtMC4yYy0wLjEtMC4yLDAtMC40LDAuMi0wLjVjMC4yLTAuMSwwLjQsMCwwLjUsMC4ybDAuMSwwLjIKCQkJQzI4LjMsNzIuOCwyOS4xLDcyLjksMjkuNSw3Mi40eiIvPgoJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZBQTlERCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNMzIuNCw3Mi4xbC0wLjEsMC4yYy0wLjQsMS0xLjgsMS4xLTIuMywwLjIiLz4KCQk8ZWxsaXBzZSBmaWxsPSIjNkFBOUREIiBjeD0iMjcuNiIgY3k9IjY5LjciIHJ4PSIwLjciIHJ5PSIwLjciLz4KCQk8ZWxsaXBzZSBmaWxsPSIjNkFBOUREIiBjeD0iMzIuNCIgY3k9IjY5LjciIHJ4PSIwLjciIHJ5PSIwLjciLz4KCTwvZz4KPC9nPgo8Zz4KCTxwYXRoIGZpbGw9IiM4Njg2ODYiIHN0cm9rZT0iIzg2ODY4NiIgc3Ryb2tlLXdpZHRoPSIwLjEiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgZD0iTTEyLjgsOS41YzAuNiwwLDEuMS0wLjUsMS4xLTEuMgoJCWMwLTAuNi0wLjUtMS4xLTEuMS0xLjFjLTAuNiwwLTEuMiwwLjUtMS4yLDEuMVMxMi4yLDkuNSwxMi44LDkuNXogTTEyLjgsNy45YzAuMiwwLDAuNCwwLjIsMC40LDAuNGMwLDAuMi0wLjIsMC40LTAuNCwwLjQKCQljLTAuMiwwLTAuNC0wLjItMC40LTAuNEMxMi40LDguMSwxMi42LDcuOSwxMi44LDcuOXoiLz4KCTxwYXRoIGZpbGw9IiM4Njg2ODYiIHN0cm9rZT0iIzg2ODY4NiIgc3Ryb2tlLXdpZHRoPSIwLjEiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgZD0iTTcuMiw5LjVjMC42LDAsMS4yLTAuNSwxLjItMS4yCgkJYzAtMC42LTAuNS0xLjEtMS4yLTEuMWMtMC42LDAtMS4xLDAuNS0xLjEsMS4xUzYuNiw5LjUsNy4yLDkuNXogTTcuMiw3LjljMC4yLDAsMC40LDAuMiwwLjQsMC40YzAsMC4yLTAuMiwwLjQtMC40LDAuNAoJCUM3LDguNyw2LjgsOC41LDYuOCw4LjNDNi44LDguMSw3LDcuOSw3LjIsNy45eiIvPgoJPHBhdGggZmlsbD0iIzg2ODY4NiIgc3Ryb2tlPSIjODY4Njg2IiBzdHJva2Utd2lkdGg9IjAuMSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBkPSJNMTQuNiwxMS4yYy0wLjEtMC4xLTAuMi0wLjItMC4zLTAuMkg1LjcKCQljLTAuMSwwLTAuMiwwLjEtMC4zLDAuMmMtMC4xLDAuMS0wLjEsMC4yLDAsMC40YzAuNywyLDIuNSwzLjMsNC42LDMuM3MzLjktMS4zLDQuNi0zLjNDMTQuNywxMS40LDE0LjcsMTEuMywxNC42LDExLjJ6IE0xMCwxNC4xCgkJYy0xLjYsMC0zLTAuOS0zLjctMi4yaDcuM0MxMywxMy4yLDExLjYsMTQuMSwxMCwxNC4xeiIvPgoJPHBhdGggZmlsbD0iIzg2ODY4NiIgc3Ryb2tlPSIjODY4Njg2IiBzdHJva2Utd2lkdGg9IjAuMSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBkPSJNMTAsM2MtMy44LDAtNywzLjEtNyw3czMuMSw3LDcsN3M3LTMuMSw3LTcKCQlTMTMuOCwzLDEwLDN6IE0xMCwxNi4yYy0zLjQsMC02LjItMi44LTYuMi02LjJTNi42LDMuOCwxMCwzLjhzNi4yLDIuOCw2LjIsNi4yUzEzLjQsMTYuMiwxMCwxNi4yeiIvPgo8L2c+CjxnIGlkPSJDYXJfMDAwMDAwMTg5MzUzOTUwODU0MTM0MTM3NTAwMDAwMDA4MjUyNzM4Nzc4NDI3NzU3MTVfIj4KCTxnPgoJCTxnPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM4Njg2ODYiIGQ9Ik02NC4xLDEzLjRsMi4zLDBjMC4yLDAsMC40LDAuMiwwLjQsMC40djIuMWMwLDAuMi0wLjIsMC40LTAuNCwwLjRoLTIuMwoJCQkJYy0wLjIsMC0wLjQtMC4yLTAuNC0wLjR2LTIuMUM2My43LDEzLjYsNjMuOCwxMy40LDY0LjEsMTMuNHoiLz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjODY4Njg2IiBkPSJNNzMuNSwxMy40aDIuNGMwLjIsMCwwLjQsMC4yLDAuNCwwLjR2Mi4xYzAsMC4yLTAuMiwwLjQtMC40LDAuNGgtMi40CgkJCQljLTAuMiwwLTAuNC0wLjItMC40LTAuNGwwLTIuMUM3My4xLDEzLjYsNzMuMywxMy40LDczLjUsMTMuNHoiLz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjODY4Njg2IiBkPSJNNjMuNyw4LjRoMTIuNnY1SDYzLjdWOC40eiIvPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM4Njg2ODYiIGQ9Ik02NS41LDMuNmg4LjljMSwwLDEuOSwwLjgsMS45LDEuOXYzLjFINjMuN1Y1LjVDNjMuNyw0LjQsNjQuNSwzLjYsNjUuNSwzLjZ6Ii8+CgkJCTxlbGxpcHNlIGZpbGw9IiM4Njg2ODYiIGN4PSI2Ni4yIiBjeT0iMTAuOSIgcng9IjAuOSIgcnk9IjAuOSIvPgoJCQk8ZWxsaXBzZSBmaWxsPSIjODY4Njg2IiBjeD0iNzMuOCIgY3k9IjEwLjkiIHJ4PSIwLjkiIHJ5PSIwLjkiLz4KCQk8L2c+Cgk8L2c+CjwvZz4KPGcgaWQ9IkFjdGl2aXRpZXMiPgoJPGc+CgkJPGc+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzg2ODY4NiIgZD0iTTk2LjQsMTBjMCwzLjYtMi45LDYuNS02LjQsNi41cy02LjQtMi45LTYuNC02LjVzMi45LTYuNSw2LjQtNi41Uzk2LjQsNi40LDk2LjQsMTB6Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzg2ODY4NiIgZD0iTTk2LjMsOC42YzAsMCwwLDAuMSwwLDAuMWMtMC45LDAuMS0yLjksMC4xLTQuNi0xLjJjLTEuMS0wLjgtMi0xLjctMi42LTIuNQoJCQkJYy0wLjMtMC40LTAuNi0wLjgtMC43LTEuMWMtMC4xLTAuMS0wLjEtMC4yLTAuMS0wLjJjMC41LTAuMSwxLjItMC4yLDItMC4yYzEuMiwwLDIuNSwwLjMsMy41LDEuMWMxLDAuOCwxLjcsMS44LDIuMSwyLjgKCQkJCUM5Ni4xLDcuOSw5Ni4yLDguMyw5Ni4zLDguNnoiLz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjODY4Njg2IiBkPSJNODQsMTIuMWMwLDAsMC0wLjEsMC0wLjFjMC45LTAuMiwyLjktMC40LDQuNywwLjZjMS4xLDAuNiwxLjksMS41LDIuNCwyLjMKCQkJCWMwLjQsMC41LDAuNiwxLDAuNywxLjNjLTAuNCwwLjEtMSwwLjItMS43LDAuM2MtMSwwLTIuMS0wLjEtMy4yLTAuOGMtMS4xLTAuNi0xLjktMS42LTIuNC0yLjVDODQuMiwxMi44LDg0LjEsMTIuNCw4NCwxMi4xeiIvPgoJCTwvZz4KCTwvZz4KPC9nPgo8ZyBpZD0iT2JqZWN0c18wMDAwMDA2NDMxMjM3MTczOTEzMDMxNTI1MDAwMDAxMDIyNTg4OTAzMjIyODYzMjk3NV8iPgoJPGc+CgkJPGc+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzg2ODY4NiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNMTE2LjMsNi44bC0xLjQsMkwxMTQuMSw4bC0wLjYtMC43bDAsMC45bC0wLjEsOC4yaC02LjhsLTAuMS04LjIKCQkJCWwwLTAuOUwxMDUuOSw4bC0wLjgsMC44bC0xLjQtMmwyLjYtMi45YzAuMS0wLjEsMC4yLTAuMSwwLjMtMC4xaDEuM2wwLjQsMC43YzAuNywxLjMsMi42LDEuMywzLjMtMC4xbDAuMy0wLjZoMS4yCgkJCQljMC4xLDAsMC4yLDAsMC4zLDAuMWwwLjMtMC4zbC0wLjMsMC4zTDExNi4zLDYuOHoiLz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjODY4Njg2IiBkPSJNMTEwLjEsNy43aDJ2MC45YzAsMC40LTAuNCwwLjctMSwwLjdjLTAuNiwwLTEtMC4zLTEtMC43TDExMC4xLDcuN0wxMTAuMSw3Ljd6Ii8+CgkJPC9nPgoJPC9nPgo8L2c+CjxnIGlkPSJTeW1ib2xzXzAwMDAwMDk2NzQ2OTA3ODY5OTI5OTIxMTgwMDAwMDA2NDg0ODEyODMwMjgyNTgyNDE2XyI+Cgk8Zz4KCQk8Zz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjODY4Njg2IiBkPSJNMTI2LjgsMTQuM2MwLDEuMi0xLDIuMi0yLjIsMi4ycy0yLjItMS0yLjItMi4yczEtMi4yLDIuMi0yLjJTMTI2LjgsMTMuMSwxMjYuOCwxNC4zeiIvPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM4Njg2ODYiIGQ9Ik0xMzcuNiwxNC4zYzAsMS4yLTEsMi4yLTIuMiwyLjJjLTEuMiwwLTIuMi0xLTIuMi0yLjJzMS0yLjIsMi4yLTIuMgoJCQkJQzEzNi42LDEyLjEsMTM3LjYsMTMuMSwxMzcuNiwxNC4zeiIvPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM4Njg2ODYiIGQ9Ik0xMjYuOCw0LjR2OS45Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzg2ODY4NiIgZD0iTTEzNy43LDQuNHY5LjkiLz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjODY4Njg2IiBkPSJNMTI2LjgsMy41aDEwLjh2Mi43aC0xMC44QzEyNi44LDYuMiwxMjYuOCwzLjUsMTI2LjgsMy41eiIvPgoJCTwvZz4KCTwvZz4KPC9nPgo8ZyBpZD0iUmVjZW50cyI+Cgk8Zz4KCQk8Zz4KCQkJPHBhdGggZmlsbD0iIzg2ODY4NiIgZD0iTTE3MC44LDMuMUwxNzAuOCwzLjFjLTAuMywwLTAuNSwwLTAuOCwwYy0yLjEsMC00LDEtNS4zLDIuNWwtMC4xLDBsLTAuMS0wLjFsLTEtMS4ybC0wLjMsMy40bDMuNCwwLjMKCQkJCWwtMS4xLTEuM2wtMC4xLTAuMWwwLjEtMC4xYzEuMS0xLjQsMy0yLjMsNS0yLjFsMCwwYzMuMiwwLjMsNS41LDMuMSw1LjIsNi4zYy0wLjMsMy0zLjEsNS4zLTYuMSw1LjFjLTMuMS0wLjItNS40LTIuOS01LjMtNgoJCQkJTDE2Myw5LjVjLTAuMiwzLjgsMi42LDcuMSw2LjMsNy40YzMuOSwwLjQsNy4zLTIuNiw3LjYtNi41QzE3Ny4yLDYuOCwxNzQuNCwzLjUsMTcwLjgsMy4xeiIvPgoJCQk8cGF0aCBmaWxsPSIjODY4Njg2IiBkPSJNMTcwLjMsNy40YzAtMC4zLTAuMy0wLjYtMC42LTAuNlMxNjksNy4xLDE2OSw3LjR2My4yYzAsMC4yLDAuMSwwLjMsMC4yLDAuNGMwLjEsMC4xLDAuMywwLjIsMC40LDAuMgoJCQkJaDIuNGMwLjQsMCwwLjYtMC4zLDAuNi0wLjZzLTAuMy0wLjYtMC42LTAuNmgtMS42aC0wLjJWOS44TDE3MC4zLDcuNEwxNzAuMyw3LjR6Ii8+CgkJPC9nPgoJPC9nPgo8L2c+CjxnIGlkPSJDdXN0b21fMDAwMDAxODEwODcyMjk0MzQzMDIzMzY3ODAwMDAwMDUxNTIyNzc5NDU5NDA2NzQ0ODhfIj4KCTxnPgoJCTxnPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM4Njg2ODYiIGQ9Ik0xODYuMiwzLjRoNy43YzEuNSwwLDIuNywxLjIsMi43LDIuN3Y3LjdjMCwxLjUtMS4yLDIuNy0yLjcsMi43aC03LjcKCQkJCWMtMS41LDAtMi43LTEuMi0yLjctMi43VjYuMUMxODMuNCw0LjYsMTg0LjcsMy40LDE4Ni4yLDMuNHoiLz4KCQkJPGVsbGlwc2UgZmlsbD0iIzg2ODY4NiIgY3g9IjE4NiIgY3k9IjguOSIgcng9IjAuNyIgcnk9IjAuNyIvPgoJCQk8ZWxsaXBzZSBmaWxsPSIjODY4Njg2IiBjeD0iMTk0IiBjeT0iNi43IiByeD0iMC43IiByeT0iMC43Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzg2ODY4NiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNMTg2LDEzLjNsMC40LTAuM2MwLjQtMC4zLDEtMC4zLDEuNS0wLjFsMSwwLjQKCQkJCWMwLjUsMC4yLDEsMC4yLDEuNS0wLjFsMC44LTAuNWMwLjQtMC4zLDEtMC4zLDEuNS0wLjFsMS44LDAuOCIvPgoJCTwvZz4KCTwvZz4KPC9nPgo8cGF0aCBmaWxsPSIjODY4Njg2IiBzdHJva2U9IiM4Njg2ODYiIHN0cm9rZS13aWR0aD0iMC4yNSIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBkPSJNMTU2LDQuM2MtMC4yLTAuMS0wLjQtMC4xLTAuNSwwCgljMCwwLTAuMiwwLjEtMC45LDAuMWMtMC43LDAtMi40LTAuMS0zLjgtMC42Yy0wLjgtMC4zLTEuNy0wLjUtMi41LTAuNWMtMC4yLDAtMC40LDAtMC41LDBjLTEuMywwLTIuNSwwLjMtMy42LDEKCWMtMC4yLDAuMS0wLjIsMC4yLTAuMiwwLjR2MTEuNmMwLDAuMywwLjEsMC41LDAuMywwLjVjMC42LDAsMC41LTAuNCwwLjUtMC42di01LjdjMC43LTAuMywzLjItMS4xLDUuOC0wLjFjMS42LDAuNiwzLjUsMC43LDQuMywwLjcKCWMwLjgsMCwxLjMtMC4zLDEuMy0wLjNjMC4yLTAuMSwwLjMtMC4yLDAuMy0wLjRWNC43QzE1Ni4yLDQuNSwxNTYuMSw0LjQsMTU2LDQuM3ogTTE1NS42LDEwLjJjLTAuMSwwLTAuNywwLjEtMSwwLjEKCWMtMC43LDAtMi40LTAuMS0zLjgtMC42Yy0yLjUtMS01LTAuNS02LjItMC4xVjQuN2MwLjktMC41LDIuMi0wLjcsMy4yLTAuN2MwLjEsMCwwLjMsMCwwLjQsMGMwLjcsMCwxLjUsMC4yLDIuMiwwLjQKCWMxLjYsMC42LDMuNSwwLjcsNC4zLDAuN2MwLjIsMCwwLjgsMCwxLTAuMVYxMC4yeiIvPgo8ZyBpZD0iRm9vZCI+Cgk8ZyBpZD0iTGF5ZXJfMTIiPgoJCTxnPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM4Njg2ODYiIGQ9Ik00OC4xLDMuNWgzLjdjMi41LDAsNC41LDIsNC41LDQuNWMwLDAuNS0wLjQsMC45LTAuOSwwLjlINDQuNWMtMC41LDAtMC45LTAuNC0wLjktMC45CgkJCQlDNDMuNiw1LjUsNDUuNiwzLjUsNDguMSwzLjV6Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzg2ODY4NiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNNDMuNSw4LjdjLTAuMiwwLjEtMC41LDEuMiwwLDEuNWMxLjQsMC45LDguNSwwLjgsMTEuMywwLjYKCQkJCWMwLjgtMC4xLDEuNi0wLjQsMS43LTEuMmMwLTAuMy0wLjEtMC42LTAuNi0wLjkiLz4KCQkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjODY4Njg2IiBzdHJva2UtbGluZWNhcD0icm91bmQiIGQ9Ik00My41LDEwLjZMNDMuMywxMWMtMC4yLDAuNSwwLjIsMSwwLjcsMC45CgkJCQljMC4zLTAuMSwwLjUsMC4xLDAuNywwLjNsMC4xLDAuMmMwLjMsMC41LDEsMC42LDEuNSwwLjJsMCwwYzAuMy0wLjIsMC43LTAuMywxLTAuMmwwLjgsMC4zYzAuNCwwLjEsMC44LDAuMSwxLjIsMGwwLjUtMC4yCgkJCQljMC40LTAuMiwwLjktMC4yLDEuMywwbDAuNSwwLjJjMC40LDAuMiwwLjgsMC4xLDEuMi0wLjFsMC4yLTAuMWMwLjMtMC4yLDAuOC0wLjEsMS4xLDAuMWwwLjIsMC4yYzAuMywwLjMsMC44LDAuMiwxLTAuMmwwLjEtMC4yCgkJCQljMC4xLTAuMiwwLTAuMywwLjItMC40YzAuNSwwLDEuMi0wLjMsMS4xLTAuN2wtMC40LTEuMSIvPgoJCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM4Njg2ODYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgZD0iTTQzLjUsMTIuMWMtMC4xLDAuMi0wLjMsMC44LDAsMS4xYzAuMywwLjQsMywxLjEsNi40LDEuMQoJCQkJYzIuMiwwLDQuNi0wLjMsNi0wLjZjMC41LTAuMSwwLjktMC40LDAuOC0wLjljMC0wLjItMC4yLTAuNS0wLjQtMC43Ii8+CgkJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzg2ODY4NiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNNDMuNSwxMy4zYzAsMC41LDAuNiwyLjQsMS4zLDIuNmMxLjgsMC44LDUuNywwLjcsOC4xLDAuNQoJCQkJYzEuMy0wLjEsMi41LTAuNywzLjItMS44YzAuMy0wLjUsMC41LTEsMC41LTEuNCIvPgoJCQk8ZWxsaXBzZSBmaWxsPSIjODY4Njg2IiBjeD0iNTEuNiIgY3k9IjYuNSIgcng9IjAuMyIgcnk9IjAuNCIvPgoJCQk8ZWxsaXBzZSBmaWxsPSIjODY4Njg2IiBjeD0iNTMiIGN5PSI0LjkiIHJ4PSIwLjMiIHJ5PSIwLjQiLz4KCQkJPGVsbGlwc2UgZmlsbD0iIzg2ODY4NiIgY3g9IjUzIiBjeT0iNy4yIiByeD0iMC4zIiByeT0iMC40Ii8+CgkJCTxlbGxpcHNlIGZpbGw9IiM4Njg2ODYiIGN4PSI1NC4zIiBjeT0iNi41IiByeD0iMC4zIiByeT0iMC40Ii8+CgkJCTxlbGxpcHNlIGZpbGw9IiM4Njg2ODYiIGN4PSI1MC45IiBjeT0iNC45IiByeD0iMC4zIiByeT0iMC40Ii8+CgkJPC9nPgoJPC9nPgo8L2c+CjxnIGlkPSJBbmltYWxzIj4KCTxnPgoJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzg2ODY4NiIgZD0iTTI0LjIsMTFWMy41YzAuMSwwLjEsMC44LDAuOSwyLjgsMy4xYzIuNS0xLjcsNS42LTAuNyw2LjksMGwyLjQtMy4xdjcuMQoJCQljMCwxLjItMC4xLDIuNS0wLjksMy40Yy0xLDEuMi0yLjcsMi41LTUuMywyLjVjLTIuOSwwLTQuNS0xLjUtNS4zLTIuOUMyNC4yLDEyLjksMjQuMiwxMS45LDI0LjIsMTF6Ii8+CgkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjODY4Njg2IiBzdHJva2UtbGluZWNhcD0icm91bmQiIGQ9Ik0yMS4yLDEwbDUuNCwxLjIiLz4KCQk8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM4Njg2ODYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgZD0iTTIxLjIsMTQuMWw1LjQtMS4yIi8+CgkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjODY4Njg2IiBzdHJva2UtbGluZWNhcD0icm91bmQiIGQ9Ik0zOC44LDEwbC01LjQsMS4yIi8+CgkJPHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjODY4Njg2IiBzdHJva2UtbGluZWNhcD0icm91bmQiIGQ9Ik0zOC44LDE0LjFsLTUuNC0xLjIiLz4KCQk8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iIzg2ODY4NiIgZD0iTTI5LjUsMTIuNEwyOSwxMS43Yy0wLjItMC4zLDAtMC42LDAuMy0wLjZoMS40CgkJCWMwLjMsMCwwLjUsMC40LDAuMywwLjZsLTAuNywxbDAsMGMtMC43LDEuMi0yLjYsMS4xLTMuMS0wLjNsLTAuMS0wLjJjLTAuMS0wLjIsMC0wLjQsMC4yLTAuNXMwLjQsMCwwLjUsMC4ybDAuMSwwLjIKCQkJQzI4LjMsMTIuNywyOS4xLDEyLjksMjkuNSwxMi40eiIvPgoJCTxwYXRoIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzg2ODY4NiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBkPSJNMzIuNCwxMi4xbC0wLjEsMC4yYy0wLjQsMS0xLjgsMS4xLTIuMywwLjIiLz4KCQk8ZWxsaXBzZSBmaWxsPSIjODY4Njg2IiBjeD0iMjcuNiIgY3k9IjkuNyIgcng9IjAuNyIgcnk9IjAuNyIvPgoJCTxlbGxpcHNlIGZpbGw9IiM4Njg2ODYiIGN4PSIzMi40IiBjeT0iOS43IiByeD0iMC43IiByeT0iMC43Ii8+Cgk8L2c+CjwvZz4KPC9zdmc+";
function ic(e) {
	var t, n = e.isActiveCategory, r = e.category, i = e.allowNavigation, a = e.categoryConfig, o = e.onClick, s = e.customIcon, c = a.icon ?? s, l = c != null;
	return b(Yo, {
		tabIndex: i ? 0 : -1,
		className: L(cc.catBtn, On.categoryBtn, l ? cc.customIcon : "epr-icn-" + r, (t = {}, t[z.active] = n, t)),
		onClick: o,
		"aria-label": ir(a),
		"aria-selected": n,
		role: "tab",
		"aria-controls": "epr-category-nav-id"
	}, l ? c : null);
}
var ac = { backgroundPositionY: "calc(var(--epr-category-navigation-button-size) * 3)" }, oc = { backgroundPositionY: "calc(var(--epr-category-navigation-button-size) * 2)" }, sc = { ":not(.epr-search-active)": { catBtn: {
	":hover": ac,
	"&.epr-active": ac
} } }, cc = /*#__PURE__*/ V.create(/*#__PURE__*/ R({
	catBtn: {
		".": "epr-cat-btn",
		display: "inline-block",
		transition: "opacity 0.2s ease-in-out",
		position: "relative",
		height: "var(--epr-category-navigation-button-size)",
		width: "var(--epr-category-navigation-button-size)",
		backgroundSize: "calc(var(--epr-category-navigation-button-size) * 10)",
		outline: "none",
		backgroundPosition: "0 0",
		backgroundImage: "url(" + rc + ")",
		":focus:before": {
			content: "",
			position: "absolute",
			top: "-2px",
			left: "-2px",
			right: "-2px",
			bottom: "-2px",
			border: "2px solid var(--epr-category-icon-active-color)",
			borderRadius: "50%"
		},
		"&.epr-icn-suggested": { backgroundPositionX: "calc(var(--epr-category-navigation-button-size) * -8)" },
		"&.epr-icn-custom": { backgroundPositionX: "calc(var(--epr-category-navigation-button-size) * -9)" },
		"&.epr-icn-activities": { backgroundPositionX: "calc(var(--epr-category-navigation-button-size) * -4)" },
		"&.epr-icn-animals_nature": { backgroundPositionX: "calc(var(--epr-category-navigation-button-size) * -1)" },
		"&.epr-icn-flags": { backgroundPositionX: "calc(var(--epr-category-navigation-button-size) * -7)" },
		"&.epr-icn-food_drink": { backgroundPositionX: "calc(var(--epr-category-navigation-button-size) * -2)" },
		"&.epr-icn-objects": { backgroundPositionX: "calc(var(--epr-category-navigation-button-size) * -5)" },
		"&.epr-icn-smileys_people": { backgroundPositionX: "0px" },
		"&.epr-icn-symbols": { backgroundPositionX: "calc(var(--epr-category-navigation-button-size) * -6)" },
		"&.epr-icn-travel_places": { backgroundPositionX: "calc(var(--epr-category-navigation-button-size) * -3)" }
	},
	customIcon: {
		".": "epr-cat-btn-custom-icon",
		backgroundImage: "none",
		display: "flex",
		alignItems: "center",
		justifyContent: "center"
	}
}, /*#__PURE__*/ kn("catBtn", oc), {
	".epr-dark-theme": /*#__PURE__*/ R({}, sc),
	".epr-auto-theme": /*#__PURE__*/ R({}, sc)
}));
function lc() {
	var e = A(null), t = e[0], n = e[1], r = ri()[1], i = tc();
	ec({
		setActiveCategory: n,
		setVisibleCategories: r
	});
	var a = zi(), o = vi(), s = yi(), c = ea(), l = nc();
	return b("div", {
		className: L(uc.nav),
		role: "tablist",
		"aria-label": "Category navigation",
		id: "epr-category-nav-id",
		ref: c
	}, o.map(function(e) {
		var r = rr(e), o = r === t;
		return Wo(e) && l ? null : b(ic, {
			key: r,
			category: r,
			isActiveCategory: o,
			allowNavigation: !a && !o,
			categoryConfig: e,
			customIcon: s[r],
			onClick: function() {
				i(r), setTimeout(function() {
					n(r);
				}, 10);
			}
		});
	}));
}
var uc = /*#__PURE__*/ V.create({
	nav: {
		".": "epr-category-nav",
		display: "flex",
		flexDirection: "row",
		justifyContent: "space-around",
		padding: "var(--epr-header-padding)"
	},
	".epr-search-active": { nav: {
		opacity: "0.3",
		cursor: "default",
		pointerEvents: "none"
	} },
	".epr-main:has(input:not(:placeholder-shown))": { nav: {
		opacity: "0.3",
		cursor: "default",
		pointerEvents: "none"
	} }
}), dc = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDI2LjMuMSwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9IkxheWVyXzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHg9IjBweCIgeT0iMHB4IgoJIHdpZHRoPSIyMHB4IiBoZWlnaHQ9IjgwcHgiIHZpZXdCb3g9IjAgMCAyMCA4MCIgZW5hYmxlLWJhY2tncm91bmQ9Im5ldyAwIDAgMjAgODAiIHhtbDpzcGFjZT0icHJlc2VydmUiPgo8cGF0aCBmaWxsPSIjODY4Njg2IiBkPSJNNi45OCwxMy41OWMwLjEsMC4xLDAuMjQsMC4xNSwwLjM3LDAuMTVzMC4yNy0wLjA1LDAuMzctMC4xNWwyLjQyLTIuNDJsMi40MywyLjQzCgljMC4xLDAuMSwwLjI0LDAuMTUsMC4zNywwLjE1YzAuMTQsMCwwLjI3LTAuMDUsMC4zNy0wLjE1YzAuMjEtMC4yMSwwLjIxLTAuNTQsMC0wLjc1bC0yLjQzLTIuNDNMMTMuMzIsOAoJYzAuMjEtMC4yMSwwLjIxLTAuNTQsMC0wLjc1Yy0wLjIxLTAuMjEtMC41NC0wLjIxLTAuNzUsMGwtMi40MiwyLjQyTDcuNzQsNy4yN2MtMC4yMS0wLjIxLTAuNTQtMC4yMS0wLjc1LDAKCWMtMC4yMSwwLjIxLTAuMjEsMC41NCwwLDAuNzVsMi40MSwyLjQxbC0yLjQyLDIuNDJDNi43NywxMy4wNSw2Ljc3LDEzLjM5LDYuOTgsMTMuNTlMNi45OCwxMy41OXoiLz4KPHBhdGggZmlsbD0iIzg2ODY4NiIgZD0iTTEwLjE1LDE4LjQzYzQuNDEsMCw4LTMuNTksOC04YzAtNC40MS0zLjU5LTgtOC04Yy00LjQxLDAtOCwzLjU5LTgsOEMyLjE1LDE0Ljg0LDUuNzQsMTguNDMsMTAuMTUsMTguNDN6CgkgTTEwLjE1LDMuNDljMy44MywwLDYuOTQsMy4xMSw2Ljk0LDYuOTRjMCwzLjgzLTMuMTEsNi45NC02Ljk0LDYuOTRjLTMuODMsMC02Ljk0LTMuMTEtNi45NC02Ljk0QzMuMjEsNi42LDYuMzMsMy40OSwxMC4xNSwzLjQ5CglMMTAuMTUsMy40OXoiLz4KPHBhdGggZmlsbD0iIzMzNzFCNyIgZD0iTTYuOTgsMzMuNTljMC4xLDAuMSwwLjI0LDAuMTUsMC4zNywwLjE1czAuMjctMC4wNSwwLjM3LTAuMTVsMi40Mi0yLjQybDIuNDMsMi40MwoJYzAuMSwwLjEsMC4yNCwwLjE1LDAuMzcsMC4xNWMwLjE0LDAsMC4yNy0wLjA1LDAuMzctMC4xNWMwLjIxLTAuMjEsMC4yMS0wLjU0LDAtMC43NWwtMi40My0yLjQzTDEzLjMyLDI4CgljMC4yMS0wLjIxLDAuMjEtMC41NCwwLTAuNzVjLTAuMjEtMC4yMS0wLjU0LTAuMjEtMC43NSwwbC0yLjQyLDIuNDJsLTIuNDEtMi40MWMtMC4yMS0wLjIxLTAuNTQtMC4yMS0wLjc1LDAKCWMtMC4yMSwwLjIxLTAuMjEsMC41NCwwLDAuNzVsMi40MSwyLjQxbC0yLjQyLDIuNDJDNi43NywzMy4wNSw2Ljc3LDMzLjM5LDYuOTgsMzMuNTlMNi45OCwzMy41OXoiLz4KPHBhdGggZmlsbD0iIzMzNzFCNyIgZD0iTTEwLjE1LDM4LjQzYzQuNDEsMCw4LTMuNTksOC04YzAtNC40MS0zLjU5LTgtOC04Yy00LjQxLDAtOCwzLjU5LTgsOEMyLjE1LDM0Ljg0LDUuNzQsMzguNDMsMTAuMTUsMzguNDN6CgkgTTEwLjE1LDIzLjQ5YzMuODMsMCw2Ljk0LDMuMTEsNi45NCw2Ljk0YzAsMy44My0zLjExLDYuOTQtNi45NCw2Ljk0Yy0zLjgzLDAtNi45NC0zLjExLTYuOTQtNi45NAoJQzMuMjEsMjYuNiw2LjMzLDIzLjQ5LDEwLjE1LDIzLjQ5TDEwLjE1LDIzLjQ5eiIvPgo8cGF0aCBmaWxsPSIjQzBDMEJGIiBkPSJNNi45OCw1My41OWMwLjEsMC4xLDAuMjQsMC4xNSwwLjM3LDAuMTVzMC4yNy0wLjA1LDAuMzctMC4xNWwyLjQyLTIuNDJsMi40MywyLjQzCgljMC4xLDAuMSwwLjI0LDAuMTUsMC4zNywwLjE1YzAuMTQsMCwwLjI3LTAuMDUsMC4zNy0wLjE1YzAuMjEtMC4yMSwwLjIxLTAuNTQsMC0wLjc1bC0yLjQzLTIuNDNMMTMuMzIsNDgKCWMwLjIxLTAuMjEsMC4yMS0wLjU0LDAtMC43NWMtMC4yMS0wLjIxLTAuNTQtMC4yMS0wLjc1LDBsLTIuNDIsMi40MmwtMi40MS0yLjQxYy0wLjIxLTAuMjEtMC41NC0wLjIxLTAuNzUsMAoJYy0wLjIxLDAuMjEtMC4yMSwwLjU0LDAsMC43NWwyLjQxLDIuNDFsLTIuNDIsMi40MkM2Ljc3LDUzLjA1LDYuNzcsNTMuMzksNi45OCw1My41OUw2Ljk4LDUzLjU5eiIvPgo8cGF0aCBmaWxsPSIjQzBDMEJGIiBkPSJNMTAuMTUsNTguNDNjNC40MSwwLDgtMy41OSw4LThjMC00LjQxLTMuNTktOC04LThjLTQuNDEsMC04LDMuNTktOCw4QzIuMTUsNTQuODQsNS43NCw1OC40MywxMC4xNSw1OC40M3oKCSBNMTAuMTUsNDMuNDljMy44MywwLDYuOTQsMy4xMSw2Ljk0LDYuOTRjMCwzLjgzLTMuMTEsNi45NC02Ljk0LDYuOTRjLTMuODMsMC02Ljk0LTMuMTEtNi45NC02Ljk0CglDMy4yMSw0Ni42LDYuMzMsNDMuNDksMTAuMTUsNDMuNDlMMTAuMTUsNDMuNDl6Ii8+CjxwYXRoIGZpbGw9IiM2QUE5REQiIGQ9Ik02Ljk4LDczLjU5YzAuMSwwLjEsMC4yNCwwLjE1LDAuMzcsMC4xNXMwLjI3LTAuMDUsMC4zNy0wLjE1bDIuNDItMi40MmwyLjQzLDIuNDMKCWMwLjEsMC4xLDAuMjQsMC4xNSwwLjM3LDAuMTVjMC4xNCwwLDAuMjctMC4wNSwwLjM3LTAuMTVjMC4yMS0wLjIxLDAuMjEtMC41NCwwLTAuNzVsLTIuNDMtMi40M0wxMy4zMiw2OAoJYzAuMjEtMC4yMSwwLjIxLTAuNTQsMC0wLjc1Yy0wLjIxLTAuMjEtMC41NC0wLjIxLTAuNzUsMGwtMi40MiwyLjQybC0yLjQxLTIuNDFjLTAuMjEtMC4yMS0wLjU0LTAuMjEtMC43NSwwCgljLTAuMjEsMC4yMS0wLjIxLDAuNTQsMCwwLjc1bDIuNDEsMi40MWwtMi40MiwyLjQyQzYuNzcsNzMuMDUsNi43Nyw3My4zOSw2Ljk4LDczLjU5TDYuOTgsNzMuNTl6Ii8+CjxwYXRoIGZpbGw9IiM2QUE5REQiIGQ9Ik0xMC4xNSw3OC40M2M0LjQxLDAsOC0zLjU5LDgtOGMwLTQuNDEtMy41OS04LTgtOGMtNC40MSwwLTgsMy41OS04LDhDMi4xNSw3NC44NCw1Ljc0LDc4LjQzLDEwLjE1LDc4LjQzegoJIE0xMC4xNSw2My40OWMzLjgzLDAsNi45NCwzLjExLDYuOTQsNi45NGMwLDMuODMtMy4xMSw2Ljk0LTYuOTQsNi45NGMtMy44MywwLTYuOTQtMy4xMS02Ljk0LTYuOTQKCUMzLjIxLDY2LjYsNi4zMyw2My40OSwxMC4xNSw2My40OUwxMC4xNSw2My40OXoiLz4KPC9zdmc+";
function fc() {
	var e = Ta(), t = fi();
	return b(Yo, {
		className: L(pc.btnClearSearch, On.visibleOnSearchOnly),
		onClick: e,
		"aria-label": t,
		title: t
	}, b("div", { className: L(pc.icnClearnSearch) }));
}
var pc = /*#__PURE__*/ V.create(/*#__PURE__*/ R({
	btnClearSearch: {
		".": "epr-btn-clear-search",
		position: "absolute",
		right: "var(--epr-search-bar-inner-padding)",
		height: "30px",
		width: "30px",
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		top: "50%",
		transform: "translateY(-50%)",
		padding: "0",
		borderRadius: "50%",
		":hover": { background: "var(--epr-hover-bg-color)" },
		":focus": { background: "var(--epr-hover-bg-color)" }
	},
	icnClearnSearch: {
		".": "epr-icn-clear-search",
		backgroundColor: "transparent",
		backgroundRepeat: "no-repeat",
		backgroundSize: "20px",
		height: "20px",
		width: "20px",
		backgroundImage: "url(" + dc + ")",
		":hover": { backgroundPositionY: "-20px" },
		":focus": { backgroundPositionY: "-20px" }
	}
}, /*#__PURE__*/ kn("icnClearnSearch", { backgroundPositionY: "-40px" }), /*#__PURE__*/ kn("btnClearSearch", { ":hover": { "> .epr-icn-clear-search": { backgroundPositionY: "-60px" } } }))), mc = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDI2LjMuMSwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9IkxheWVyXzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHg9IjBweCIgeT0iMHB4IgoJIHdpZHRoPSIyMHB4IiBoZWlnaHQ9IjQwcHgiIHZpZXdCb3g9IjAgMCAyMCA0MCIgZW5hYmxlLWJhY2tncm91bmQ9Im5ldyAwIDAgMjAgNDAiIHhtbDpzcGFjZT0icHJlc2VydmUiPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iIzg2ODY4NiIgZD0iTTEyLDguODFjMCwyLjA4LTEuNjgsMy43Ni0zLjc2LDMuNzZjLTIuMDgsMC0zLjc2LTEuNjgtMy43Ni0zLjc2CgljMC0yLjA4LDEuNjgtMy43NiwzLjc2LTMuNzZDMTAuMzIsNS4wNSwxMiw2LjczLDEyLDguODF6IE0xMS4yMywxMi43MmMtMC44MywwLjY0LTEuODcsMS4wMS0yLjk5LDEuMDFjLTIuNzIsMC00LjkyLTIuMi00LjkyLTQuOTIKCWMwLTIuNzIsMi4yLTQuOTIsNC45Mi00LjkyYzIuNzIsMCw0LjkyLDIuMiw0LjkyLDQuOTJjMCwxLjEzLTAuMzgsMi4xNi0xLjAxLDIuOTlsMy45NCwzLjkzYzAuMjUsMC4yNSwwLjI1LDAuNjYsMCwwLjkyCgljLTAuMjUsMC4yNS0wLjY2LDAuMjUtMC45MiwwTDExLjIzLDEyLjcyeiIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iI0MwQzBCRiIgZD0iTTEyLDI4LjgxYzAsMi4wOC0xLjY4LDMuNzYtMy43NiwzLjc2Yy0yLjA4LDAtMy43Ni0xLjY4LTMuNzYtMy43NgoJYzAtMi4wOCwxLjY4LTMuNzYsMy43Ni0zLjc2QzEwLjMyLDI1LjA1LDEyLDI2LjczLDEyLDI4LjgxeiBNMTEuMjMsMzIuNzJjLTAuODMsMC42NC0xLjg3LDEuMDEtMi45OSwxLjAxCgljLTIuNzIsMC00LjkyLTIuMi00LjkyLTQuOTJjMC0yLjcyLDIuMi00LjkyLDQuOTItNC45MmMyLjcyLDAsNC45MiwyLjIsNC45Miw0LjkyYzAsMS4xMy0wLjM4LDIuMTYtMS4wMSwyLjk5bDMuOTQsMy45MwoJYzAuMjUsMC4yNSwwLjI1LDAuNjYsMCwwLjkyYy0wLjI1LDAuMjUtMC42NiwwLjI1LTAuOTIsMEwxMS4yMywzMi43MnoiLz4KPC9zdmc+";
function hc() {
	return b("div", { className: L(gc.icnSearch) });
}
var gc = /*#__PURE__*/ V.create(/*#__PURE__*/ R({ icnSearch: {
	".": "epr-icn-search",
	content: "",
	position: "absolute",
	top: "50%",
	left: "var(--epr-search-bar-inner-padding)",
	transform: "translateY(-50%)",
	width: "20px",
	height: "20px",
	backgroundRepeat: "no-repeat",
	backgroundPosition: "0 0",
	backgroundSize: "20px",
	backgroundImage: "url(" + mc + ")"
} }, /*#__PURE__*/ kn("icnSearch", { backgroundPositionY: "-20px" })));
function _c() {
	var e = Mi(), t = La();
	return e ? null : b(Rs, { className: L(yc.overlay) }, b(vc, null), t ? b(qs, null) : null);
}
function vc() {
	var e = ha(), t = Qi(), n = di(), r = _i(), i = Da(), a = i.statusSearchResults, o = i.searchTerm, s = i.onChange, c = t?.current?.value;
	return b(Hs, { className: L(yc.searchContainer) }, b("input", {
		autoFocus: r,
		"aria-label": "Type to search for an emoji",
		onFocus: e,
		className: L(yc.search),
		type: "text",
		"aria-controls": "epr-search-id",
		placeholder: n,
		onChange: function(e) {
			s(e?.target?.value ?? c);
		},
		ref: t
	}), o ? b("div", {
		role: "status",
		className: L("epr-status-search-results", yc.visuallyHidden),
		"aria-live": "polite",
		id: "epr-search-id",
		"aria-atomic": "true"
	}, a) : null, b(hc, null), b(fc, null));
}
var yc = /*#__PURE__*/ V.create(/*#__PURE__*/ R({
	overlay: {
		padding: "var(--epr-header-padding)",
		zIndex: "var(--epr-header-overlay-z-index)"
	},
	searchContainer: {
		".": "epr-search-container",
		flex: "1",
		display: "block",
		minWidth: "0"
	},
	visuallyHidden: {
		clip: "rect(0 0 0 0)",
		clipPath: "inset(50%)",
		height: "1px",
		overflow: "hidden",
		position: "absolute",
		whiteSpace: "nowrap",
		width: "1px"
	},
	search: {
		outline: "none",
		transition: "all 0.2s ease-in-out",
		color: "var(--epr-search-input-text-color)",
		borderRadius: "var(--epr-search-input-border-radius)",
		padding: "var(--epr-search-input-padding)",
		height: "var(--epr-search-input-height)",
		backgroundColor: "var(--epr-search-input-bg-color)",
		border: "1px solid var(--epr-search-border-color)",
		width: "100%",
		":focus": {
			backgroundColor: "var(--epr-search-input-bg-color-active)",
			border: "1px solid var(--epr-search-border-color-active)"
		},
		"::placeholder": { color: "var(--epr-search-input-placeholder-color)" }
	},
	btnClearSearch: {
		".": "epr-btn-clear-search",
		position: "absolute",
		right: "var(--epr-search-bar-inner-padding)",
		height: "30px",
		width: "30px",
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		top: "50%",
		transform: "translateY(-50%)",
		padding: "0",
		borderRadius: "50%",
		":hover": { background: "var(--epr-hover-bg-color)" },
		":focus": { background: "var(--epr-hover-bg-color)" }
	},
	icnClearnSearch: {
		".": "epr-icn-clear-search",
		backgroundColor: "transparent",
		backgroundRepeat: "no-repeat",
		backgroundSize: "20px",
		height: "20px",
		width: "20px",
		backgroundImage: "url(" + dc + ")",
		":hover": { backgroundPositionY: "-20px" },
		":focus": { backgroundPositionY: "-20px" }
	}
}, /*#__PURE__*/ kn("icnClearnSearch", { backgroundPositionY: "-40px" }), /*#__PURE__*/ kn("btnClearSearch", { ":hover > .epr-icn-clear-search": { backgroundPositionY: "-60px" } })));
function bc() {
	return b(Hs, { className: L("epr-header", On.hiddenOnReactions) }, b(_c, null), b(lc, null));
}
function xc(e) {
	return b(Wi, null, b(Dn, { nonce: e.nonce }), b(yr, Object.assign({}, e), b(Rr, null, b(Sc, null))));
}
function Sc() {
	var e = Zr()[0], t = mi(), n = A(!e), r = n[0], i = n[1], a = xi();
	return j(function() {
		e && !t || r || i(!0);
	}, [
		r,
		t,
		e
	]), a ? b(io, null, b(us, null), b(Cc, { renderAll: r })) : null;
}
function Cc(e) {
	return e.renderAll ? b(C, null, b(bc, null), b(js, null), b(Xs, null)) : null;
}
var wc = /*#__PURE__*/ nt(xc, An), Tc = /*#__PURE__*/ function(e) {
	xn(t, e);
	function t(t) {
		var n = e.call(this, t) || this;
		return n.state = { hasError: !1 }, n;
	}
	t.getDerivedStateFromError = function() {
		return { hasError: !0 };
	};
	var n = t.prototype;
	return n.componentDidCatch = function(e, t) {
		console.error("Emoji Picker React failed to render:", e, t);
	}, n.render = function() {
		return this.state.hasError ? null : this.props.children;
	}, t;
}(w);
function Ec(e) {
	var t = e.unified, n = e.size, r = n === void 0 ? 32 : n, i = e.emojiStyle, a = i === void 0 ? H.APPLE : i, o = e.lazyLoad, s = o !== void 0 && o, c = e.getEmojiUrl, l = e.emojiUrl;
	return !t && !l && !c ? null : b(as, {
		unified: t,
		size: r,
		emojiStyle: a,
		lazyLoad: s,
		getEmojiUrl: l ? function() {
			return l;
		} : c
	});
}
function Dc(e) {
	var t = ci({
		onEmojiClick: e.onEmojiClick,
		onReactionClick: e.onReactionClick,
		onSkinToneChange: e.onSkinToneChange
	});
	return b(Tc, null, b(oi.Provider, { value: t }, b(wc, Object.assign({}, e))));
}
//#endregion
//#region src/utils.ts
var Oc = {
	open: (e, t, n) => ({
		...e,
		open: !!n
	}),
	"auto-focus-search": (e, t, n) => ({
		...e,
		autoFocusSearch: !!n
	}),
	theme: (e, t, n) => ({
		...e,
		theme: n
	}),
	"emoji-style": (e, t, n) => ({
		...e,
		emojiStyle: n
	}),
	"default-skin-tone": (e, t, n) => ({
		...e,
		defaultSkinTone: n
	}),
	"lazy-load-emojis": (e, t, n) => ({
		...e,
		lazyLoadEmojis: !!n
	}),
	"search-placeholder": (e, t, n) => ({
		...e,
		searchPlaceHolder: n
	}),
	"suggested-emojis-mode": (e, t, n) => ({
		...e,
		suggestedEmojisMode: n
	}),
	"skin-tones-disabled": (e, t, n) => ({
		...e,
		skinTonesDisabled: !!n
	}),
	"search-disabled": (e, t, n) => ({
		...e,
		searchDisabled: !!n
	}),
	"skin-tone-picker-location": (e, t, n) => ({
		...e,
		skinTonePickerLocation: n
	}),
	"emoji-version": (e, t, n) => ({
		...e,
		emojiVersion: n
	}),
	width: (e, t, n) => ({
		...e,
		width: isNaN(parseFloat(n)) ? n : parseFloat(n)
	}),
	height: (e, t, n) => ({
		...e,
		height: isNaN(parseFloat(n)) ? n : parseFloat(n)
	}),
	"reactions-default-open": (e, t, n) => ({
		...e,
		reactionsDefaultOpen: !!n
	}),
	"allow-expand-reactions": (e, t, n) => ({
		...e,
		allowExpandReactions: !!n
	}),
	"preview-config--default-emoji": (e, t, n) => ({
		...e,
		previewConfig: {
			...e.previewConfig ?? {},
			defaultEmoji: n
		}
	}),
	"preview-config--default-caption": (e, t, n) => ({
		...e,
		previewConfig: {
			...e.previewConfig ?? {},
			defaultCaption: n
		}
	}),
	"preview-config--show-preview": (e, t, n) => ({
		...e,
		previewConfig: {
			...e.previewConfig ?? {},
			showPreview: !!n
		}
	})
}, kc = {
	unified: (e, t, n) => ({
		...e,
		unified: n
	}),
	size: (e, t, n) => ({
		...e,
		size: parseFloat(n)
	}),
	"emoji-style": (e, t, n) => ({
		...e,
		emojiStyle: n
	}),
	"lazy-load": (e, t, n) => ({
		...e,
		lazyLoad: !!n
	}),
	"emoji-url": (e, t, n) => ({
		...e,
		emojiUrl: n
	})
}, Ac = 0;
Array.isArray;
function jc(e, n, r, i, a, o) {
	n ||= {};
	var s, c, l = n;
	if ("ref" in l) for (c in l = {}, n) c == "ref" ? s = n[c] : l[c] = n[c];
	var u = {
		type: e,
		props: l,
		key: r,
		ref: s,
		__k: null,
		__: null,
		__b: 0,
		__e: null,
		__c: null,
		constructor: void 0,
		__v: --Ac,
		__i: -1,
		__u: 0,
		__source: a,
		__self: o
	};
	if (typeof e == "function" && (s = e.defaultProps)) for (c in s) l[c] === void 0 && (l[c] = s[c]);
	return t.vnode && t.vnode(u), u;
}
//#endregion
export { Ec as a, A as c, Dc as i, j as l, kc as n, Wt as o, Oc as r, I as s, jc as t, P as u };

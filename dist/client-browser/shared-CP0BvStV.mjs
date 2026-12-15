// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (let c of r(i)) !a.call(e, c) && c !== o && (s = n(i, c), t(e, c, {
		get: s && s.get && !s.configurable ? s.get : () => i[c],
		enumerable: !s || s.enumerable
	}));
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), l = typeof global == "object" && global && global.Object === Object && global, u = typeof self == "object" && self && self.Object === Object && self, d = l || u || Function("return this")(), f = d.Symbol, ee = Object.prototype, te = ee.hasOwnProperty, ne = ee.toString, p = f ? f.toStringTag : void 0;
function m(e) {
	var t = te.call(e, p), n = e[p];
	try {
		e[p] = void 0;
		var r = !0;
	} catch {}
	var i = ne.call(e);
	return r && (t ? e[p] = n : delete e[p]), i;
}
// node_modules/lodash-es/_objectToString.js
var re = Object.prototype.toString;
function ie(e) {
	return re.call(e);
}
// node_modules/lodash-es/_baseGetTag.js
var ae = "[object Null]", oe = "[object Undefined]", se = f ? f.toStringTag : void 0;
function ce(e) {
	return e == null ? e === void 0 ? oe : ae : se && se in Object(e) ? m(e) : ie(e);
}
// node_modules/lodash-es/isObject.js
function h(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
// node_modules/lodash-es/isFunction.js
var le = "[object AsyncFunction]", ue = "[object Function]", de = "[object GeneratorFunction]", fe = "[object Proxy]";
function pe(e) {
	if (!h(e)) return !1;
	var t = ce(e);
	return t == ue || t == de || t == le || t == fe;
}
// node_modules/lodash-es/_coreJsData.js
var me = d["__core-js_shared__"], he = function() {
	var e = /[^.]+$/.exec(me && me.keys && me.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function ge(e) {
	return !!he && he in e;
}
// node_modules/lodash-es/_toSource.js
var _e = Function.prototype.toString;
function ve(e) {
	if (e != null) {
		try {
			return _e.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
// node_modules/lodash-es/_baseIsNative.js
var ye = /[\\^$.*+?()[\]{}|]/g, be = /^\[object .+?Constructor\]$/, xe = Function.prototype, Se = Object.prototype, Ce = xe.toString, we = Se.hasOwnProperty, Te = RegExp("^" + Ce.call(we).replace(ye, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function Ee(e) {
	return !h(e) || ge(e) ? !1 : (pe(e) ? Te : be).test(ve(e));
}
// node_modules/lodash-es/_getValue.js
function De(e, t) {
	return e?.[t];
}
// node_modules/lodash-es/_getNative.js
function Oe(e, t) {
	var n = De(e, t);
	return Ee(n) ? n : void 0;
}
// node_modules/lodash-es/_defineProperty.js
var ke = function() {
	try {
		var e = Oe(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}();
// node_modules/lodash-es/_baseAssignValue.js
function Ae(e, t, n) {
	t == "__proto__" && ke ? ke(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
// node_modules/lodash-es/eq.js
function je(e, t) {
	return e === t || e !== e && t !== t;
}
// node_modules/lodash-es/_assignValue.js
var Me = Object.prototype.hasOwnProperty;
function Ne(e, t, n) {
	var r = e[t];
	(!(Me.call(e, t) && je(r, n)) || n === void 0 && !(t in e)) && Ae(e, t, n);
}
// node_modules/lodash-es/isArray.js
var Pe = Array.isArray;
// node_modules/lodash-es/isObjectLike.js
function Fe(e) {
	return typeof e == "object" && !!e;
}
// node_modules/lodash-es/isSymbol.js
var Ie = "[object Symbol]";
function Le(e) {
	return typeof e == "symbol" || Fe(e) && ce(e) == Ie;
}
// node_modules/lodash-es/_isKey.js
var Re = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, ze = /^\w*$/;
function Be(e, t) {
	if (Pe(e)) return !1;
	var n = typeof e;
	return n == "number" || n == "symbol" || n == "boolean" || e == null || Le(e) ? !0 : ze.test(e) || !Re.test(e) || t != null && e in Object(t);
}
// node_modules/lodash-es/_nativeCreate.js
var g = Oe(Object, "create"), Ve = "__lodash_hash_undefined__", He = Object.prototype.hasOwnProperty, Ue = Object.prototype.hasOwnProperty, We = "__lodash_hash_undefined__";
// node_modules/lodash-es/_Hash.js
function _(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
_.prototype.clear = function() {
	this.__data__ = g ? g(null) : {}, this.size = 0;
}, _.prototype.delete = function(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}, _.prototype.get = function(e) {
	var t = this.__data__;
	if (g) {
		var n = t[e];
		return n === Ve ? void 0 : n;
	}
	return He.call(t, e) ? t[e] : void 0;
}, _.prototype.has = function(e) {
	var t = this.__data__;
	return g ? t[e] !== void 0 : Ue.call(t, e);
}, _.prototype.set = function(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = g && t === void 0 ? We : t, this;
};
// node_modules/lodash-es/_assocIndexOf.js
function Ge(e, t) {
	for (var n = e.length; n--;) if (je(e[n][0], t)) return n;
	return -1;
}
// node_modules/lodash-es/_listCacheDelete.js
var Ke = Array.prototype.splice;
// node_modules/lodash-es/_ListCache.js
function v(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
v.prototype.clear = function() {
	this.__data__ = [], this.size = 0;
}, v.prototype.delete = function(e) {
	var t = this.__data__, n = Ge(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : Ke.call(t, n, 1), --this.size, !0);
}, v.prototype.get = function(e) {
	var t = this.__data__, n = Ge(t, e);
	return n < 0 ? void 0 : t[n][1];
}, v.prototype.has = function(e) {
	return Ge(this.__data__, e) > -1;
}, v.prototype.set = function(e, t) {
	var n = this.__data__, r = Ge(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
};
// node_modules/lodash-es/_Map.js
var qe = Oe(d, "Map");
// node_modules/lodash-es/_isKeyable.js
function Je(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
// node_modules/lodash-es/_getMapData.js
function Ye(e, t) {
	var n = e.__data__;
	return Je(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
// node_modules/lodash-es/_MapCache.js
function y(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
y.prototype.clear = function() {
	this.size = 0, this.__data__ = {
		hash: new _(),
		map: new (qe || v)(),
		string: new _()
	};
}, y.prototype.delete = function(e) {
	var t = Ye(this, e).delete(e);
	return this.size -= +!!t, t;
}, y.prototype.get = function(e) {
	return Ye(this, e).get(e);
}, y.prototype.has = function(e) {
	return Ye(this, e).has(e);
}, y.prototype.set = function(e, t) {
	var n = Ye(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
};
// node_modules/lodash-es/memoize.js
var Xe = "Expected a function";
function Ze(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(Xe);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (Ze.Cache || y)(), n;
}
Ze.Cache = y;
// node_modules/lodash-es/_memoizeCapped.js
var Qe = 500;
function $e(e) {
	var t = Ze(e, function(e) {
		return n.size === Qe && n.clear(), e;
	}), n = t.cache;
	return t;
}
// node_modules/lodash-es/_stringToPath.js
var et = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, tt = /\\(\\)?/g, nt = $e(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(et, function(e, n, r, i) {
		t.push(r ? i.replace(tt, "$1") : n || e);
	}), t;
});
// node_modules/lodash-es/_arrayMap.js
function rt(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
// node_modules/lodash-es/_baseToString.js
var it = 1 / 0, at = f ? f.prototype : void 0, ot = at ? at.toString : void 0;
function st(e) {
	if (typeof e == "string") return e;
	if (Pe(e)) return rt(e, st) + "";
	if (Le(e)) return ot ? ot.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -it ? "-0" : t;
}
// node_modules/lodash-es/toString.js
function ct(e) {
	return e == null ? "" : st(e);
}
// node_modules/lodash-es/_castPath.js
function lt(e, t) {
	return Pe(e) ? e : Be(e, t) ? [e] : nt(ct(e));
}
// node_modules/lodash-es/_isIndex.js
var ut = 0x1fffffffffffff, dt = /^(?:0|[1-9]\d*)$/;
function ft(e, t) {
	var n = typeof e;
	return t ??= ut, !!t && (n == "number" || n != "symbol" && dt.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
// node_modules/lodash-es/_toKey.js
var pt = 1 / 0;
function mt(e) {
	if (typeof e == "string" || Le(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -pt ? "-0" : t;
}
// node_modules/lodash-es/_baseSet.js
function ht(e, t, n, r) {
	if (!h(e)) return e;
	t = lt(t, e);
	for (var i = -1, a = t.length, o = a - 1, s = e; s != null && ++i < a;) {
		var c = mt(t[i]), l = n;
		if (c === "__proto__" || c === "constructor" || c === "prototype") return e;
		if (i != o) {
			var u = s[c];
			l = r ? r(u, c, s) : void 0, l === void 0 && (l = h(u) ? u : ft(t[i + 1]) ? [] : {});
		}
		Ne(s, c, l), s = s[c];
	}
	return e;
}
// node_modules/lodash-es/set.js
function gt(e, t, n) {
	return e == null ? e : ht(e, t, n);
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/exceptions/BaseException.mjs
var _t = class e extends Error {
	status = 500;
	constructor(e, t = 500) {
		super(e), this.name = "BaseException", this.status = t;
	}
	static fromError(t) {
		return new e(t.message, 500);
	}
};
// node_modules/lodash-es/_baseGet.js
function vt(e, t) {
	t = lt(t, e);
	for (var n = 0, r = t.length; e != null && n < r;) e = e[mt(t[n++])];
	return n && n == r ? e : void 0;
}
// node_modules/lodash-es/get.js
function yt(e, t, n) {
	var r = e == null ? void 0 : vt(e, t);
	return r === void 0 ? n : r;
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/createId.mjs
function bt() {
	return typeof crypto < "u" && crypto.randomUUID ? crypto.randomUUID() : typeof self < "u" && self.crypto && self.crypto.randomUUID ? self.crypto.randomUUID() : typeof window < "u" && window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e) {
		let t = Math.random() * 16 | 0;
		return (e === "x" ? t : t & 3 | 8).toString(16);
	});
}
function xt(e = "") {
	return e + bt();
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/tryCatch.mjs
async function St(e) {
	try {
		return [null, await e()];
	} catch (e) {
		return [e, null];
	}
}
St.sync = function(e) {
	try {
		return [null, e()];
	} catch (e) {
		return [e, null];
	}
};
// node_modules/@sidekick-coder/zenith-kit/dist/shared/services/LoggerService.mjs
var Ct = class e {
	static __container_entry_key = "LoggerService";
	level = "info";
	meta = {};
	setMeta(e) {
		return this.meta = e, this;
	}
	setLevel(e) {
		return this.level = e, this;
	}
	isEnabled(e) {
		let t = {
			error: 0,
			warn: 1,
			info: 2,
			verbose: 3,
			debug: 4,
			silly: 5
		};
		return t[e] <= t[this.level];
	}
	log(e, t, n) {
		console.log({
			level: e,
			message: t,
			meta: {
				...this.meta,
				...n
			}
		});
	}
	child(t) {
		let n = new e();
		return n.setLevel(t.level || this.level), n.setMeta({
			...this.meta,
			...t.meta
		}), n;
	}
	info(e, t) {
		if (this.isEnabled("info")) return this.log("info", e, t);
	}
	debug(e, t) {
		if (this.isEnabled("debug")) return this.log("debug", e, t);
	}
	verbose(e, t) {
		if (this.isEnabled("verbose")) return this.log("verbose", e, t);
	}
	warn(e, t) {
		if (this.isEnabled("warn")) return this.log("warn", e, t);
	}
	error(e, t) {
		if (this.isEnabled("error")) return this.log("error", e instanceof Error ? e.message : e, t);
	}
	silly(e, t) {
		if (this.isEnabled("silly")) return this.log("silly", e, t);
	}
}, wt = function() {
	return d.Date.now();
}, Tt = /\s/;
function Et(e) {
	for (var t = e.length; t-- && Tt.test(e.charAt(t)););
	return t;
}
// node_modules/lodash-es/_baseTrim.js
var Dt = /^\s+/;
function Ot(e) {
	return e && e.slice(0, Et(e) + 1).replace(Dt, "");
}
// node_modules/lodash-es/toNumber.js
var kt = NaN, At = /^[-+]0x[0-9a-f]+$/i, jt = /^0b[01]+$/i, Mt = /^0o[0-7]+$/i, Nt = parseInt;
function Pt(e) {
	if (typeof e == "number") return e;
	if (Le(e)) return kt;
	if (h(e)) {
		var t = typeof e.valueOf == "function" ? e.valueOf() : e;
		e = h(t) ? t + "" : t;
	}
	if (typeof e != "string") return e === 0 ? e : +e;
	e = Ot(e);
	var n = jt.test(e);
	return n || Mt.test(e) ? Nt(e.slice(2), n ? 2 : 8) : At.test(e) ? kt : +e;
}
// node_modules/lodash-es/debounce.js
var Ft = "Expected a function", It = Math.max, Lt = Math.min;
function Rt(e, t, n) {
	var r, i, a, o, s, c, l = 0, u = !1, d = !1, f = !0;
	if (typeof e != "function") throw TypeError(Ft);
	t = Pt(t) || 0, h(n) && (u = !!n.leading, d = "maxWait" in n, a = d ? It(Pt(n.maxWait) || 0, t) : a, f = "trailing" in n ? !!n.trailing : f);
	function ee(t) {
		var n = r, a = i;
		return r = i = void 0, l = t, o = e.apply(a, n), o;
	}
	function te(e) {
		return l = e, s = setTimeout(m, t), u ? ee(e) : o;
	}
	function ne(e) {
		var n = e - c, r = e - l, i = t - n;
		return d ? Lt(i, a - r) : i;
	}
	function p(e) {
		var n = e - c, r = e - l;
		return c === void 0 || n >= t || n < 0 || d && r >= a;
	}
	function m() {
		var e = wt();
		if (p(e)) return re(e);
		s = setTimeout(m, ne(e));
	}
	function re(e) {
		return s = void 0, f && r ? ee(e) : (r = i = void 0, o);
	}
	function ie() {
		var e = wt(), n = p(e);
		if (r = arguments, i = this, c = e, n) {
			if (s === void 0) return te(c);
			if (d) return clearTimeout(s), s = setTimeout(m, t), ee(c);
		}
		return s === void 0 && (s = setTimeout(m, t)), o;
	}
	return ie.cancel = function() {
		s !== void 0 && clearTimeout(s), l = 0, r = c = i = s = void 0;
	}, ie.flush = function() {
		return s === void 0 ? o : re(wt());
	}, ie;
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/services/EmmitterService.mjs
var zt = class e {
	static __container_entry_key = "EmmitterService";
	handlers = [];
	debug;
	logger;
	constructor(e) {
		this.debug = e?.debug || !1, this.logger = e?.logger || new Ct(), this.debug && this.logger.debug("emmitter loaded with debug mode enabled");
	}
	static create(t) {
		return new e(t);
	}
	setDebug(e) {
		this.debug = e, this.debug && this.logger.debug("debug mode enabled");
	}
	setLogger(e) {
		this.logger = e;
	}
	on(e, t, n) {
		let r = n?.id || xt();
		if (n?.unique && this.handlers.some((n) => n.event === e && n.listener === t || n.id === r)) return;
		let i = {
			id: r,
			event: e,
			listener: t
		};
		return this.handlers.push(i), this.debug && this.logger.debug("handler added", i), i;
	}
	once(e, t, n) {
		let r = (n, i) => {
			t(n, i), this.off(e, r);
		};
		return this.on(e, r, n);
	}
	onDebounce(e, t, n) {
		let r = Rt(t, n?.debounce || 300), i = this.on(e, r, n);
		return i && (i.originalListener = t), i;
	}
	onAnyOf(e, t, n) {
		let r = [];
		for (let i of e) {
			let e = this.on(i, t, n);
			e && r.push(e);
		}
		return r;
	}
	off(e, t) {
		this.handlers = this.handlers.filter((n) => n.event !== e || n.listener !== t && n.originalListener !== t), this.debug && this.logger.debug("handler removed", { event: e });
	}
	emit(e, t) {
		this.debug && this.logger.debug("emitting event", {
			event: e,
			args: t
		});
		let n = this.handlers.filter((t) => t.event === e);
		for (let r of n) St.sync(() => r.listener(t, { event: e }));
	}
	async emitAndWait(e, t) {
		let n = this.handlers.filter((t) => t.event === e);
		this.debug && this.logger.debug("emitting event and wait", {
			handlers: n.length,
			event: e,
			args: t
		});
		for await (let r of n) await r.listener(t, { event: e });
	}
	list() {
		return this.handlers;
	}
	listByEvent(e) {
		return this.handlers.filter((t) => t.event === e);
	}
	remove(e) {
		let t = Array.isArray(e) ? e : [e];
		this.handlers = this.handlers.filter((e) => !t.includes(e.id)), this.debug && this.logger.debug("handlers removed", { ids: t });
	}
	clear() {
		this.handlers = [], this.debug && this.logger.debug("all handlers cleared");
	}
	hasHandlers() {
		return this.handlers.length > 0;
	}
}, Bt = Object.prototype.hasOwnProperty, b = Array.isArray, Vt = /* @__PURE__ */ new WeakMap(), Ht = function(e, t) {
	return Vt.set(e, t), e;
};
function x(e) {
	return Vt.has(e);
}
var Ut = function(e) {
	return Vt.get(e);
}, Wt = function(e, t) {
	Vt.set(e, t);
};
(function() {
	let e = [];
	for (let t = 0; t < 256; ++t) e.push("%" + ((t < 16 ? "0" : "") + t.toString(16)).toUpperCase());
	return e;
})();
var Gt = function(e) {
	for (; e.length > 1;) {
		let t = e.pop(), n = t.obj[t.prop];
		if (b(n)) {
			let e = [];
			for (let t = 0; t < n.length; ++t) n[t] !== void 0 && e.push(n[t]);
			t.obj[t.prop] = e;
		}
	}
}, Kt = function(e, t) {
	let n = t && t.plainObjects ? Object.create(null) : {};
	for (let t = 0; t < e.length; ++t) e[t] !== void 0 && (n[t] = e[t]);
	return n;
}, qt = function e(t, n, r) {
	if (!n) return t;
	if (typeof n != "object") {
		if (b(t)) t.push(n);
		else if (t && typeof t == "object") {
			if (x(t)) {
				var i = Ut(t) + 1;
				t[i] = n, Wt(t, i);
			} else (r && (r.plainObjects || r.allowPrototypes) || !Bt.call(Object.prototype, n)) && (t[n] = !0);
		} else return [t, n];
		return t;
	}
	if (!t || typeof t != "object") {
		if (x(n)) {
			for (var a = Object.keys(n), o = r && r.plainObjects ? {
				__proto__: null,
				0: t
			} : { 0: t }, s = 0; s < a.length; s++) {
				var c = parseInt(a[s], 10);
				o[c + 1] = n[a[s]];
			}
			return Ht(o, Ut(n) + 1);
		}
		return [t].concat(n);
	}
	let l = t;
	return b(t) && !b(n) && (l = Kt(t, r)), b(t) && b(n) ? (n.forEach(function(n, i) {
		if (Bt.call(t, i)) {
			let a = t[i];
			a && typeof a == "object" && n && typeof n == "object" ? t[i] = e(a, n, r) : t.push(n);
		} else t[i] = n;
	}), t) : Object.keys(n).reduce(function(t, i) {
		let a = n[i];
		if (Bt.call(t, i) && (a = e(t[i], a, r)), i === "__proto__" ? Object.defineProperty(t, i, {
			configurable: !0,
			enumerable: !0,
			value: a,
			writable: !0
		}) : t[i] = a, x(n) && !x(t) && Ht(t, Ut(n)), x(t)) {
			let e = parseInt(i, 10);
			String(e) === i && e >= 0 && e > Ut(t) && Wt(t, e);
		}
		return t;
	}, l);
}, Jt = function(e) {
	let t = e.replace(/\+/g, " ");
	try {
		return decodeURIComponent(t);
	} catch {
		return t;
	}
}, Yt = function(e) {
	let t = [{
		obj: { o: e },
		prop: "o"
	}], n = /* @__PURE__ */ new WeakMap();
	for (let e = 0; e < t.length; ++e) {
		let r = t[e], i = r.obj[r.prop], a = Object.keys(i);
		for (let e = 0; e < a.length; ++e) {
			let r = a[e], o = i[r];
			typeof o == "object" && o && !n.has(o) && (t.push({
				obj: i,
				prop: r
			}), n.set(o, !0));
		}
	}
	return Gt(t), e;
}, Xt = function(e) {
	return Object.prototype.toString.call(e) === "[object RegExp]";
}, Zt = function(e, t, n, r) {
	if (x(e)) {
		var i = Ut(e) + 1;
		return e[i] = t, Wt(e, i), e;
	}
	var a = [].concat(e, t);
	return a.length > n ? Ht(Kt(a, { plainObjects: r }), a.length - 1) : a;
}, Qt = function(e, t) {
	if (b(e)) {
		let n = [];
		for (let r = 0; r < e.length; r += 1) n.push(t(e[r]));
		return n;
	}
	return t(e);
}, $t = Object.prototype.hasOwnProperty, en = Array.isArray, S = {
	allowDots: !1,
	allowEmptyArrays: !1,
	allowPrototypes: !1,
	allowSparse: !1,
	arrayLimit: 20,
	comma: !1,
	decodeDotInKeys: !1,
	decoder: Jt,
	delimiter: "&",
	depth: 5,
	duplicates: "combine",
	ignoreQueryPrefix: !1,
	parameterLimit: 1e3,
	parseArrays: !0,
	plainObjects: !1,
	strictNullHandling: !1
}, tn = function(e, t) {
	return e && typeof e == "string" && t.comma && e.indexOf(",") > -1 ? e.split(",") : e;
}, nn = function(e, t) {
	let n = { __proto__: null }, r = t.ignoreQueryPrefix ? e.replace(/^\?/, "") : e, i = t.parameterLimit === 1e400 ? void 0 : t.parameterLimit, a = r.split(t.delimiter, i), o = 0;
	for (; o < a.length; ++o) {
		let e = a[o], r = e.indexOf("]="), i = r === -1 ? e.indexOf("=") : r + 1, s, c;
		i === -1 ? (s = t.decoder(e, S.decoder, "key"), c = t.strictNullHandling ? null : "") : (s = t.decoder(e.slice(0, i), S.decoder, "key"), c = Qt(tn(e.slice(i + 1), t), function(e) {
			return t.decoder(e, S.decoder, "value");
		})), e.indexOf("[]=") > -1 && (c = en(c) ? [c] : c), t.comma && en(c) && c.length > t.arrayLimit && (c = Zt([], c, t.arrayLimit, t.plainObjects));
		let l = $t.call(n, s);
		l && t.duplicates === "combine" ? n[s] = Zt(n[s], c, t.arrayLimit, t.plainObjects) : l && t.duplicates !== "last" || (n[s] = c);
	}
	return n;
}, rn = function(e, t, n, r) {
	let i = r ? t : tn(t, n);
	for (let t = e.length - 1; t >= 0; --t) {
		let r, a = e[t];
		if (a === "[]" && n.parseArrays) r = x(i) ? i : n.allowEmptyArrays && (i === "" || n.strictNullHandling && i === null) ? [] : Zt([], i, n.arrayLimit, n.plainObjects);
		else {
			r = n.plainObjects ? Object.create(null) : {};
			let e = a.charAt(0) === "[" && a.charAt(a.length - 1) === "]" ? a.slice(1, -1) : a, t = n.decodeDotInKeys ? e.replace(/%2E/g, ".") : e, o = parseInt(t, 10), s = !isNaN(o) && a !== t && String(o) === t && o >= 0 && n.parseArrays;
			!n.parseArrays && t === "" ? r = { 0: i } : s && o <= n.arrayLimit ? (r = [], r[o] = i) : s ? (r[o] = i, Ht(r, o)) : t !== "__proto__" && (r[t] = i);
		}
		i = r;
	}
	return i;
}, an = function(e, t, n, r) {
	if (!e) return;
	let i = n.allowDots ? e.replace(/\.([^.[]+)/g, "[$1]") : e, a = /(\[[^[\]]*])/, o = /(\[[^[\]]*])/g, s = n.depth > 0 && a.exec(i), c = s ? i.slice(0, s.index) : i, l = [];
	if (c) {
		if (!n.plainObjects && $t.call(Object.prototype, c) && !n.allowPrototypes) return;
		l.push(c);
	}
	let u = 0;
	for (; n.depth > 0 && (s = o.exec(i)) !== null && u < n.depth;) {
		if (u += 1, !n.plainObjects && $t.call(Object.prototype, s[1].slice(1, -1)) && !n.allowPrototypes) return;
		l.push(s[1]);
	}
	return s && l.push("[" + i.slice(s.index) + "]"), rn(l, t, n, r);
}, on = function(e) {
	if (!e) return S;
	if (e.allowEmptyArrays !== void 0 && typeof e.allowEmptyArrays != "boolean") throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
	if (e.decodeDotInKeys !== void 0 && typeof e.decodeDotInKeys != "boolean") throw TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
	if (e.decoder !== null && e.decoder !== void 0 && typeof e.decoder != "function") throw TypeError("Decoder has to be a function.");
	let t = e.duplicates === void 0 ? S.duplicates : e.duplicates;
	if (t !== "combine" && t !== "first" && t !== "last") throw TypeError("The duplicates option must be either combine, first, or last");
	return {
		allowDots: e.allowDots === void 0 ? e.decodeDotInKeys === !0 || S.allowDots : !!e.allowDots,
		allowEmptyArrays: typeof e.allowEmptyArrays == "boolean" ? !!e.allowEmptyArrays : S.allowEmptyArrays,
		allowPrototypes: typeof e.allowPrototypes == "boolean" ? e.allowPrototypes : S.allowPrototypes,
		allowSparse: typeof e.allowSparse == "boolean" ? e.allowSparse : S.allowSparse,
		arrayLimit: typeof e.arrayLimit == "number" ? e.arrayLimit : S.arrayLimit,
		comma: typeof e.comma == "boolean" ? e.comma : S.comma,
		decodeDotInKeys: typeof e.decodeDotInKeys == "boolean" ? e.decodeDotInKeys : S.decodeDotInKeys,
		decoder: typeof e.decoder == "function" ? e.decoder : S.decoder,
		delimiter: typeof e.delimiter == "string" || Xt(e.delimiter) ? e.delimiter : S.delimiter,
		depth: typeof e.depth == "number" || e.depth === !1 ? +e.depth : S.depth,
		duplicates: t,
		ignoreQueryPrefix: e.ignoreQueryPrefix === !0,
		parameterLimit: typeof e.parameterLimit == "number" ? e.parameterLimit : S.parameterLimit,
		parseArrays: e.parseArrays !== !1,
		plainObjects: typeof e.plainObjects == "boolean" ? e.plainObjects : S.plainObjects,
		strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : S.strictNullHandling
	};
};
function sn(e, t) {
	let n = on(t);
	if (e === "" || e == null) return n.plainObjects ? Object.create(null) : {};
	let r = typeof e == "string" ? nn(e, n) : e, i = n.plainObjects ? Object.create(null) : {}, a = Object.keys(r);
	for (let t = 0; t < a.length; ++t) {
		let o = a[t], s = an(o, r[o], n, typeof e == "string");
		i = qt(i, s, n);
	}
	return n.allowSparse === !0 ? i : Yt(i);
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/rolldown-runtime-P3Pd_6ND.mjs
var cn = Object.defineProperty, ln = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) cn(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || cn(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, un = /* @__PURE__ */ ln({
	BASE64_REGEX: () => Wn,
	BIC_REGEX: () => Gn,
	CUID2_REGEX: () => Kn,
	DECIMAL_REGEX: () => qn,
	DIGITS_REGEX: () => Jn,
	DOMAIN_REGEX: () => Yn,
	EMAIL_REGEX: () => Xn,
	EMOJI_REGEX: () => Zn,
	HEXADECIMAL_REGEX: () => Qn,
	HEX_COLOR_REGEX: () => $n,
	IMEI_REGEX: () => er,
	IPV4_REGEX: () => tr,
	IPV6_REGEX: () => nr,
	IP_REGEX: () => rr,
	ISO_DATE_REGEX: () => ir,
	ISO_DATE_TIME_REGEX: () => ar,
	ISO_DATE_TIME_SECOND_REGEX: () => or,
	ISO_TIMESTAMP_REGEX: () => lr,
	ISO_TIME_REGEX: () => sr,
	ISO_TIME_SECOND_REGEX: () => cr,
	ISO_WEEK_REGEX: () => ur,
	ISRC_REGEX: () => fr,
	JWS_COMPACT_REGEX: () => dr,
	KSUID_REGEX: () => pr,
	MAC48_REGEX: () => mr,
	MAC64_REGEX: () => hr,
	MAC_REGEX: () => gr,
	NANO_ID_REGEX: () => _r,
	OCTAL_REGEX: () => vr,
	RFC_EMAIL_REGEX: () => yr,
	SLUG_REGEX: () => br,
	ULID_REGEX: () => xr,
	UUID_REGEX: () => Sr,
	ValiError: () => F,
	_addIssue: () => D,
	_cloneDataset: () => Tn,
	_formatCase: () => O,
	_getByteCount: () => k,
	_getCodePointCount: () => A,
	_getGraphemeCount: () => j,
	_getLastMetadata: () => On,
	_getWordCount: () => An,
	_isLuhnAlgo: () => Mn,
	_isSameValueZero: () => Nn,
	_isValidObjectKey: () => M,
	_isValueMatch: () => Pn,
	_joinExpects: () => N,
	_standardSchema: () => P,
	_stringify: () => E,
	any: () => z,
	args: () => Vn,
	argsAsync: () => Hn,
	array: () => B,
	arrayAsync: () => Do,
	assert: () => so,
	awaitAsync: () => Un,
	base64: () => Cr,
	bic: () => wr,
	bigint: () => Oo,
	blob: () => ko,
	boolean: () => Ao,
	brand: () => Tr,
	bytes: () => Er,
	cache: () => lo,
	cacheAsync: () => uo,
	check: () => Dr,
	checkAsync: () => Or,
	checkItems: () => kr,
	checkItemsAsync: () => Ar,
	codePoints: () => jr,
	config: () => fo,
	creditCard: () => Fr,
	cuid2: () => Ir,
	custom: () => jo,
	customAsync: () => Mo,
	date: () => No,
	decimal: () => Lr,
	deleteGlobalConfig: () => pn,
	deleteGlobalMessage: () => _n,
	deleteSchemaMessage: () => xn,
	deleteSpecificMessage: () => wn,
	description: () => Rr,
	digits: () => zr,
	domain: () => Br,
	email: () => Vr,
	emoji: () => Hr,
	empty: () => Ur,
	endsWith: () => Wr,
	entries: () => Gr,
	entriesFromList: () => Fn,
	entriesFromObjects: () => In,
	enum: () => Po,
	enum_: () => Po,
	everyItem: () => Kr,
	exactOptional: () => Fo,
	exactOptionalAsync: () => Io,
	examples: () => qr,
	excludes: () => Jr,
	fallback: () => po,
	fallbackAsync: () => mo,
	file: () => Lo,
	filterItems: () => Yr,
	findItem: () => Xr,
	finite: () => Zr,
	flatten: () => ho,
	flavor: () => Qr,
	forward: () => go,
	forwardAsync: () => _o,
	function: () => Ro,
	function_: () => Ro,
	getDefault: () => R,
	getDefaults: () => vo,
	getDefaultsAsync: () => yo,
	getDescription: () => bo,
	getDotPath: () => Ln,
	getExamples: () => xo,
	getFallback: () => L,
	getFallbacks: () => So,
	getFallbacksAsync: () => Co,
	getGlobalConfig: () => w,
	getGlobalMessage: () => gn,
	getMetadata: () => wo,
	getSchemaMessage: () => bn,
	getSpecificMessage: () => Cn,
	getTitle: () => To,
	graphemes: () => $r,
	gtValue: () => ei,
	guard: () => ti,
	hash: () => ri,
	hexColor: () => ai,
	hexadecimal: () => ii,
	imei: () => oi,
	includes: () => si,
	instance: () => zo,
	integer: () => ci,
	intersect: () => Vo,
	intersectAsync: () => Ho,
	ip: () => li,
	ipv4: () => ui,
	ipv6: () => di,
	is: () => Eo,
	isOfKind: () => Rn,
	isOfType: () => zn,
	isValiError: () => Bn,
	isbn: () => _i,
	isoDate: () => yi,
	isoDateTime: () => bi,
	isoDateTimeSecond: () => xi,
	isoTime: () => Si,
	isoTimeSecond: () => Ci,
	isoTimestamp: () => wi,
	isoWeek: () => Ti,
	isrc: () => vi,
	jwsCompact: () => Ei,
	keyof: () => Vs,
	ksuid: () => Di,
	lazy: () => Uo,
	lazyAsync: () => Wo,
	length: () => Oi,
	literal: () => Go,
	looseObject: () => Ko,
	looseObjectAsync: () => qo,
	looseTuple: () => Jo,
	looseTupleAsync: () => Yo,
	ltValue: () => ki,
	mac: () => Ai,
	mac48: () => ji,
	mac64: () => Mi,
	map: () => Xo,
	mapAsync: () => Zo,
	mapItems: () => Ni,
	maxBytes: () => Pi,
	maxCodePoints: () => Fi,
	maxEntries: () => Ii,
	maxGraphemes: () => Li,
	maxLength: () => Ri,
	maxSize: () => zi,
	maxValue: () => Bi,
	maxWords: () => Vi,
	message: () => Hs,
	metadata: () => Hi,
	mimeType: () => Ui,
	minBytes: () => Wi,
	minCodePoints: () => Gi,
	minEntries: () => Ki,
	minGraphemes: () => qi,
	minLength: () => Ji,
	minSize: () => Yi,
	minValue: () => Xi,
	minWords: () => Zi,
	multipleOf: () => Qi,
	nan: () => Qo,
	nanoid: () => $i,
	never: () => $o,
	nonEmpty: () => ea,
	nonNullable: () => es,
	nonNullableAsync: () => ts,
	nonNullish: () => ns,
	nonNullishAsync: () => rs,
	nonOptional: () => is,
	nonOptionalAsync: () => as,
	normalize: () => ta,
	notBytes: () => na,
	notCodePoints: () => ra,
	notEntries: () => ia,
	notGraphemes: () => aa,
	notLength: () => oa,
	notSize: () => sa,
	notValue: () => ca,
	notValues: () => la,
	notWords: () => ua,
	null: () => os,
	null_: () => os,
	nullable: () => ss,
	nullableAsync: () => cs,
	nullish: () => ls,
	nullishAsync: () => us,
	number: () => V,
	object: () => ds,
	objectAsync: () => fs,
	objectWithRest: () => ps,
	objectWithRestAsync: () => ms,
	octal: () => da,
	omit: () => Us,
	optional: () => hs,
	optionalAsync: () => gs,
	parse: () => Ws,
	parseAsync: () => Gs,
	parseBoolean: () => ma,
	parseJson: () => ha,
	parser: () => Ks,
	parserAsync: () => qs,
	partial: () => Js,
	partialAsync: () => Ys,
	partialCheck: () => _a,
	partialCheckAsync: () => va,
	pick: () => Xs,
	picklist: () => _s,
	pipe: () => W,
	pipeAsync: () => Zs,
	promise: () => vs,
	rawCheck: () => ya,
	rawCheckAsync: () => ba,
	rawTransform: () => xa,
	rawTransformAsync: () => Sa,
	readonly: () => Ca,
	record: () => ys,
	recordAsync: () => bs,
	reduceItems: () => wa,
	regex: () => Ta,
	required: () => Qs,
	requiredAsync: () => $s,
	returns: () => Ea,
	returnsAsync: () => Da,
	rfcEmail: () => Oa,
	safeInteger: () => ka,
	safeParse: () => ec,
	safeParseAsync: () => tc,
	safeParser: () => nc,
	safeParserAsync: () => rc,
	set: () => xs,
	setAsync: () => Ss,
	setGlobalConfig: () => fn,
	setGlobalMessage: () => hn,
	setSchemaMessage: () => yn,
	setSpecificMessage: () => Sn,
	size: () => Aa,
	slug: () => ja,
	someItem: () => Ma,
	sortItems: () => Na,
	startsWith: () => Pa,
	strictObject: () => Cs,
	strictObjectAsync: () => ws,
	strictTuple: () => Ts,
	strictTupleAsync: () => Es,
	string: () => H,
	stringifyJson: () => Fa,
	summarize: () => ic,
	symbol: () => Ds,
	title: () => Ia,
	toBigint: () => La,
	toBoolean: () => Ra,
	toCamelCase: () => za,
	toDate: () => Ba,
	toKebabCase: () => Va,
	toLowerCase: () => Ha,
	toMaxValue: () => Ua,
	toMinValue: () => Wa,
	toNumber: () => Ga,
	toPascalCase: () => Ka,
	toSnakeCase: () => qa,
	toString: () => Ja,
	toUpperCase: () => Ya,
	transform: () => I,
	transformAsync: () => Xa,
	trim: () => Za,
	trimEnd: () => Qa,
	trimStart: () => $a,
	tuple: () => Os,
	tupleAsync: () => ks,
	tupleWithRest: () => As,
	tupleWithRestAsync: () => js,
	ulid: () => eo,
	undefined: () => Ms,
	undefined_: () => Ms,
	undefinedable: () => Ns,
	undefinedableAsync: () => Ps,
	union: () => U,
	unionAsync: () => Is,
	unknown: () => Ls,
	unwrap: () => ac,
	url: () => to,
	uuid: () => no,
	value: () => ro,
	values: () => io,
	variant: () => Rs,
	variantAsync: () => zs,
	void: () => Bs,
	void_: () => Bs,
	words: () => ao
}), C, dn = {
	lang: void 0,
	message: void 0,
	abortEarly: void 0,
	abortPipeEarly: void 0
};
function fn(e) {
	C = {
		...C,
		...e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function w(e) {
	return !e && !C ? dn : {
		lang: e?.lang ?? C?.lang,
		message: e?.message,
		abortEarly: e?.abortEarly ?? C?.abortEarly,
		abortPipeEarly: e?.abortPipeEarly ?? C?.abortPipeEarly
	};
}
function pn() {
	C = void 0;
}
var mn;
function hn(e, t) {
	mn ||= /* @__PURE__ */ new Map(), mn.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function gn(e) {
	return mn?.get(e);
}
function _n(e) {
	mn?.delete(e);
}
var vn;
function yn(e, t) {
	vn ||= /* @__PURE__ */ new Map(), vn.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function bn(e) {
	return vn?.get(e);
}
function xn(e) {
	vn?.delete(e);
}
var T;
function Sn(e, t, n) {
	T ||= /* @__PURE__ */ new Map(), T.get(e) || T.set(e, /* @__PURE__ */ new Map()), T.get(e).set(n, t);
}
/* @__NO_SIDE_EFFECTS__ */
function Cn(e, t) {
	return T?.get(e)?.get(t);
}
function wn(e, t) {
	T?.get(e)?.delete(t);
}
/* @__NO_SIDE_EFFECTS__ */
function E(e) {
	let t = typeof e;
	return t === "string" ? `"${e}"` : t === "number" || t === "bigint" || t === "boolean" ? `${e}` : t === "object" || t === "function" ? (e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null" : t;
}
function D(e, t, n, r, i) {
	let a = i && "input" in i ? i.input : n.value, o = i?.expected ?? e.expects ?? null, s = i?.received ?? /* @__PURE__ */ E(a), c = {
		kind: e.kind,
		type: e.type,
		input: a,
		expected: o,
		received: s,
		message: `Invalid ${t}: ${o ? `Expected ${o} but r` : "R"}eceived ${s}`,
		requirement: e.requirement,
		path: i?.path,
		issues: i?.issues,
		lang: r.lang,
		abortEarly: r.abortEarly,
		abortPipeEarly: r.abortPipeEarly
	}, l = e.kind === "schema", u = i?.message ?? e.message ?? /* @__PURE__ */ Cn(e.reference, c.lang) ?? (l ? /* @__PURE__ */ bn(c.lang) : null) ?? r.message ?? /* @__PURE__ */ gn(c.lang);
	u !== void 0 && (c.message = typeof u == "function" ? u(c) : u), l && (n.typed = !1), n.issues ? n.issues.push(c) : n.issues = [c];
}
/* @__NO_SIDE_EFFECTS__ */
function Tn(e) {
	return {
		typed: e.typed,
		value: e.value,
		issues: e.issues?.map((e) => ({
			...e,
			path: e.path && [...e.path]
		}))
	};
}
/* @__NO_SIDE_EFFECTS__ */
function O(e, t, n, r) {
	let i = "", a = !0, o = 0, s = 0, c = 0, l = (s) => {
		if (s > o) {
			let c = e.slice(o, s).toLowerCase();
			if (a ? n : r) {
				let e = c.charCodeAt(0);
				if (e >= 97 && e <= 122) c = String.fromCharCode(e - 32) + c.slice(1);
				else {
					let t = e >= 55296 && e <= 56319 ? 2 : 1;
					c = c.slice(0, t).toUpperCase() + c.slice(t);
				}
			}
			i += a ? c : t + c, a = !1;
		}
	};
	for (let t = 0; t < e.length; t++) {
		let n = e.charCodeAt(t), r;
		if (n === 32 || n === 9 || n === 10 || n === 11 || n === 12 || n === 13 || n === 45 || n === 95) l(t), o = t + 1, r = 0;
		else if (n < 128) r = n >= 65 && n <= 90 ? 1 : n >= 97 && n <= 122 ? 2 : 3;
		else {
			let n = e[t], i = n.toLowerCase();
			r = i === n.toUpperCase() ? 3 : n === i ? 2 : 1;
		}
		r === 1 && (s === 2 || s === 3) && t > o ? (l(t), o = t) : r === 2 && s === 1 && c === 1 && t - 1 > o && (l(t - 1), o = t - 1), c = s, s = r;
	}
	return l(e.length), i;
}
var En;
/* @__NO_SIDE_EFFECTS__ */
function k(e) {
	return En ||= new TextEncoder(), En.encode(e).length;
}
/* @__NO_SIDE_EFFECTS__ */
function A(e) {
	let t = e.length, n = e.length - 1;
	for (let r = 0; r < n;) e.codePointAt(r) <= 65535 ? r++ : (r += 2, t--);
	return t;
}
var Dn;
/* @__NO_SIDE_EFFECTS__ */
function j(e) {
	Dn ||= new Intl.Segmenter();
	let t = Dn.segment(e), n = 0;
	for (let e of t) n++;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function On(e, t) {
	if ("pipe" in e) {
		let n = [];
		for (let r = e.pipe.length - 1; r >= 0; r--) {
			let i = e.pipe[r];
			if (i.kind === "schema" && "pipe" in i) n.push(i);
			else if (i.kind === "metadata" && i.type === t) return i[t];
		}
		for (let e of n) {
			let n = /* @__PURE__ */ On(e, t);
			if (n !== void 0) return n;
		}
	}
}
var kn;
/* @__NO_SIDE_EFFECTS__ */
function An(e, t) {
	kn ||= /* @__PURE__ */ new Map();
	let n = String(e), r = kn.get(n);
	r || (r = new Intl.Segmenter(e, { granularity: "word" }), kn.set(n, r));
	let i = r.segment(t), a = 0;
	for (let e of i) e.isWordLike && a++;
	return a;
}
var jn = /\D/gu;
/* @__NO_SIDE_EFFECTS__ */
function Mn(e) {
	let t = e.replace(jn, ""), n = t.length, r = 1, i = 0;
	for (; n;) {
		let e = +t[--n];
		r ^= 1, i += r ? [
			0,
			2,
			4,
			6,
			8,
			1,
			3,
			5,
			7,
			9
		][e] : e;
	}
	return i % 10 == 0;
}
/* @__NO_SIDE_EFFECTS__ */
function Nn(e, t) {
	return e === t || Number.isNaN(e) && Number.isNaN(t);
}
/* @__NO_SIDE_EFFECTS__ */
function M(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) && t !== "__proto__" && t !== "prototype" && t !== "constructor";
}
/* @__NO_SIDE_EFFECTS__ */
function Pn(e, t) {
	return Number.isNaN(e) && Number.isNaN(t) || e <= t && e >= t;
}
/* @__NO_SIDE_EFFECTS__ */
function N(e, t) {
	let n = [...new Set(e)];
	return n.length > 1 ? `(${n.join(` ${t} `)})` : n[0] ?? "never";
}
function P(e) {
	return e["~standard"] = {
		version: 1,
		vendor: "valibot",
		validate: (t) => e["~run"]({ value: t }, /* @__PURE__ */ w())
	}, e;
}
/* @__NO_SIDE_EFFECTS__ */
function Fn(e, t) {
	let n = {};
	for (let r of e) n[r] = t;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function In(e) {
	let t = {};
	for (let n of e) Object.assign(t, n.entries);
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function Ln(e) {
	if (e.path) {
		let t = "";
		for (let n of e.path) if (typeof n.key == "string" || typeof n.key == "number") t += t ? `.${n.key}` : n.key;
		else return null;
		return t;
	}
	return null;
}
/* @__NO_SIDE_EFFECTS__ */
function Rn(e, t) {
	return t.kind === e;
}
/* @__NO_SIDE_EFFECTS__ */
function zn(e, t) {
	return t.type === e;
}
var F = class extends Error {
	constructor(e) {
		super(e[0].message), this.name = "ValiError", this.issues = e;
	}
};
/* @__NO_SIDE_EFFECTS__ */
function Bn(e) {
	return e instanceof F;
}
/* @__NO_SIDE_EFFECTS__ */
function Vn(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: Vn,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: e }, t);
				if (r.issues) throw new F(r.issues);
				return n(...r.value);
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hn(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: Hn,
		async: !1,
		schema: e,
		"~run"(t, n) {
			let r = t.value;
			return t.value = async (...t) => {
				let i = await e["~run"]({ value: t }, n);
				if (i.issues) throw new F(i.issues);
				return r(...i.value);
			}, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Un() {
	return {
		kind: "transformation",
		type: "await",
		reference: Un,
		async: !0,
		async "~run"(e) {
			return e.value = await e.value, e;
		}
	};
}
var Wn = /^(?:[\da-z+/]{4})*(?:[\da-z+/]{2}==|[\da-z+/]{3}=)?$/iu, Gn = /^[A-Z]{6}(?!00)[\dA-Z]{2}(?:[\dA-Z]{3})?$/u, Kn = /^[a-z][\da-z]*$/u, qn = /^[+-]?(?:\d*\.)?\d+$/u, Jn = /^\d+$/u, Yn = /^(?=.{1,253}$)(?:(?![Xx][Nn]--)[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/u, Xn = /^[\w+-]+(?:\.[\w+-]+)*@[\da-zA-Z]+(?:[.-][\da-zA-Z]+)*\.[a-zA-Z]{2,}$/u, Zn = /^(?:[\u{1F1E6}-\u{1F1FF}]{2}|\u{1F3F4}[\u{E0061}-\u{E007A}]{2}[\u{E0030}-\u{E0039}\u{E0061}-\u{E007A}]{1,3}\u{E007F}|(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation})(?:\u200D(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation}))*)+$/u, Qn = /^(?:0[hx])?[\da-fA-F]+$/u, $n = /^#(?:[\da-fA-F]{3,4}|[\da-fA-F]{6}|[\da-fA-F]{8})$/u, er = /^\d{15}$|^\d{2}-\d{6}-\d{6}-\d$/u, tr = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$/u, nr = /^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, rr = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$|^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, ir = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])$/u, ar = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3]):[0-5]\d$/u, or = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, sr = /^(?:0\d|1\d|2[0-3]):[0-5]\d$/u, cr = /^(?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, lr = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}(?:\.\d{1,9})?(?:Z| ?[+-](?:0\d|1\d|2[0-3])(?::?[0-5]\d)?)$/u, ur = /^\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])$/u, dr = /^(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?$/u, fr = /^(?:[A-Z]{2}[A-Z\d]{3}\d{7}|[A-Z]{2}-[A-Z\d]{3}-\d{2}-\d{5})$/u, pr = /^[a-zA-Z0-9]{27}$/u, mr = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$/u, hr = /^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, gr = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$|^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, _r = /^[\w-]+$/u, vr = /^(?:0o)?[0-7]+$/u, yr = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, br = /^[\da-z]+(?:[-_][\da-z]+)*$/u, xr = /^[0-7][\da-hjkmnp-tv-zA-HJKMNP-TV-Z]{25}$/u, Sr = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;
/* @__NO_SIDE_EFFECTS__ */
function Cr(e) {
	return {
		kind: "validation",
		type: "base64",
		reference: Cr,
		async: !1,
		expects: null,
		requirement: Wn,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "Base64", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wr(e) {
	return {
		kind: "validation",
		type: "bic",
		reference: wr,
		async: !1,
		expects: null,
		requirement: Gn,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "BIC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Tr(e) {
	return {
		kind: "transformation",
		type: "brand",
		reference: Tr,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Er(e, t) {
	return {
		kind: "validation",
		type: "bytes",
		reference: Er,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ k(e.value);
				n !== this.requirement && D(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Dr(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: Dr,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && D(this, "input", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Or(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: Or,
		async: !0,
		expects: null,
		requirement: e,
		message: t,
		async "~run"(e, t) {
			return e.typed && !await this.requirement(e.value) && D(this, "input", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function kr(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: kr,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) for (let n = 0; n < e.value.length; n++) {
				let r = e.value[n];
				this.requirement(r, n, e.value) || D(this, "item", e, t, {
					input: r,
					path: [{
						type: "array",
						origin: "value",
						input: e.value,
						key: n,
						value: r
					}]
				});
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ar(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: Ar,
		async: !0,
		expects: null,
		requirement: e,
		message: t,
		async "~run"(e, t) {
			if (e.typed) {
				let n = await Promise.all(e.value.map(this.requirement));
				for (let r = 0; r < e.value.length; r++) if (!n[r]) {
					let n = e.value[r];
					D(this, "item", e, t, {
						input: n,
						path: [{
							type: "array",
							origin: "value",
							input: e.value,
							key: r,
							value: n
						}]
					});
				}
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function jr(e, t) {
	return {
		kind: "validation",
		type: "code_points",
		reference: jr,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ A(e.value);
				n !== this.requirement && D(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var Mr = /^(?:\d{13,19}|\d{4}(?: \d{3,6}){2,4}|\d{4}(?:-\d{3,6}){2,4})$/u, Nr = /[- ]/gu, Pr = [
	/^3[47]\d{13}$/u,
	/^3(?:0[0-5]|[68]\d)\d{11,13}$/u,
	/^6(?:011|5\d{2})\d{12,15}$/u,
	/^(?:2131|1800|35\d{3})\d{11}$/u,
	/^(?:5[1-5]\d{2}|222\d|22[3-9]\d|2[3-6]\d{2}|27[01]\d|2720)\d{12}$/u,
	/^(?:6[27]\d{14,17}|81\d{14,17})$/u,
	/^4\d{12}(?:\d{3,6})?$/u
];
/* @__NO_SIDE_EFFECTS__ */
function Fr(e) {
	return {
		kind: "validation",
		type: "credit_card",
		reference: Fr,
		async: !1,
		expects: null,
		requirement(e) {
			let t;
			return Mr.test(e) && (t = e.replace(Nr, "")) && Pr.some((e) => e.test(t)) && /* @__PURE__ */ Mn(t);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && D(this, "credit card", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ir(e) {
	return {
		kind: "validation",
		type: "cuid2",
		reference: Ir,
		async: !1,
		expects: null,
		requirement: Kn,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "Cuid2", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Lr(e) {
	return {
		kind: "validation",
		type: "decimal",
		reference: Lr,
		async: !1,
		expects: null,
		requirement: qn,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "decimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Rr(e) {
	return {
		kind: "metadata",
		type: "description",
		reference: Rr,
		description: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zr(e) {
	return {
		kind: "validation",
		type: "digits",
		reference: zr,
		async: !1,
		expects: null,
		requirement: Jn,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "digits", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Br(e) {
	return {
		kind: "validation",
		type: "domain",
		reference: Br,
		expects: null,
		async: !1,
		requirement: Yn,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "domain", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vr(e) {
	return {
		kind: "validation",
		type: "email",
		reference: Vr,
		expects: null,
		async: !1,
		requirement: Xn,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hr(e) {
	return {
		kind: "validation",
		type: "emoji",
		reference: Hr,
		async: !1,
		expects: null,
		requirement: Zn,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "emoji", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ur(e) {
	return {
		kind: "validation",
		type: "empty",
		reference: Ur,
		async: !1,
		expects: "0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length > 0 && D(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wr(e, t) {
	return {
		kind: "validation",
		type: "ends_with",
		reference: Wr,
		async: !1,
		expects: `"${e}"`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.endsWith(this.requirement) && D(this, "end", e, t, { received: `"${e.value.slice(-this.requirement.length)}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Gr(e, t) {
	return {
		kind: "validation",
		type: "entries",
		reference: Gr,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n !== this.requirement && D(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Kr(e, t) {
	return {
		kind: "validation",
		type: "every_item",
		reference: Kr,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.every(this.requirement) && D(this, "item", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qr(e) {
	return {
		kind: "metadata",
		type: "examples",
		reference: qr,
		examples: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Jr(e, t) {
	let n = /* @__PURE__ */ E(e);
	return {
		kind: "validation",
		type: "excludes",
		reference: Jr,
		async: !1,
		expects: `!${n}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.includes(this.requirement) && D(this, "content", e, t, { received: n }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yr(e) {
	return {
		kind: "transformation",
		type: "filter_items",
		reference: Yr,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.filter(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xr(e) {
	return {
		kind: "transformation",
		type: "find_item",
		reference: Xr,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.find(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zr(e) {
	return {
		kind: "validation",
		type: "finite",
		reference: Zr,
		async: !1,
		expects: null,
		requirement: Number.isFinite,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && D(this, "finite", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qr(e) {
	return {
		kind: "transformation",
		type: "flavor",
		reference: Qr,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $r(e, t) {
	return {
		kind: "validation",
		type: "graphemes",
		reference: $r,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ j(e.value);
				n !== this.requirement && D(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ei(e, t) {
	return {
		kind: "validation",
		type: "gt_value",
		reference: ei,
		async: !1,
		expects: `>${e instanceof Date ? e.toJSON() : /* @__PURE__ */ E(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value > this.requirement) && D(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ E(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ti(e, t) {
	return {
		kind: "transformation",
		type: "guard",
		reference: ti,
		async: !1,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && (D(this, "input", e, t), e.typed = !1), e;
		}
	};
}
var ni = {
	md4: 32,
	md5: 32,
	sha1: 40,
	sha256: 64,
	sha384: 96,
	sha512: 128,
	ripemd128: 32,
	ripemd160: 40,
	tiger128: 32,
	tiger160: 40,
	tiger192: 48,
	crc32: 8,
	crc32b: 8,
	adler32: 8
};
/* @__NO_SIDE_EFFECTS__ */
function ri(e, t) {
	return {
		kind: "validation",
		type: "hash",
		reference: ri,
		expects: null,
		async: !1,
		requirement: RegExp(e.map((e) => `^[a-fA-F0-9]{${ni[e]}}$`).join("|"), "u"),
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "hash", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ii(e) {
	return {
		kind: "validation",
		type: "hexadecimal",
		reference: ii,
		async: !1,
		expects: null,
		requirement: Qn,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "hexadecimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ai(e) {
	return {
		kind: "validation",
		type: "hex_color",
		reference: ai,
		async: !1,
		expects: null,
		requirement: $n,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "hex color", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function oi(e) {
	return {
		kind: "validation",
		type: "imei",
		reference: oi,
		async: !1,
		expects: null,
		requirement(e) {
			return er.test(e) && /* @__PURE__ */ Mn(e);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && D(this, "IMEI", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function si(e, t) {
	let n = /* @__PURE__ */ E(e);
	return {
		kind: "validation",
		type: "includes",
		reference: si,
		async: !1,
		expects: n,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.includes(this.requirement) && D(this, "content", e, t, { received: `!${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ci(e) {
	return {
		kind: "validation",
		type: "integer",
		reference: ci,
		async: !1,
		expects: null,
		requirement: Number.isInteger,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && D(this, "integer", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function li(e) {
	return {
		kind: "validation",
		type: "ip",
		reference: li,
		async: !1,
		expects: null,
		requirement: rr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "IP", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ui(e) {
	return {
		kind: "validation",
		type: "ipv4",
		reference: ui,
		async: !1,
		expects: null,
		requirement: tr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "IPv4", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function di(e) {
	return {
		kind: "validation",
		type: "ipv6",
		reference: di,
		async: !1,
		expects: null,
		requirement: nr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "IPv6", e, t), e;
		}
	};
}
function fi(e) {
	let t = e.split("").map((e) => e === "X" ? 10 : parseInt(e)), n = 0;
	for (let e = 0; e < 10; e++) n += t[e] * (10 - e);
	return n % 11 == 0;
}
function pi(e) {
	let t = e.split("").map((e) => parseInt(e)), n = 0;
	for (let e = 0; e < 13; e++) n += t[e] * (e % 2 == 0 ? 1 : 3);
	return n % 10 == 0;
}
var mi = /[- ]/gu, hi = /^\d{9}[\dX]$/u, gi = /^\d{13}$/u;
/* @__NO_SIDE_EFFECTS__ */
function _i(e) {
	return {
		kind: "validation",
		type: "isbn",
		reference: _i,
		async: !1,
		expects: null,
		requirement(e) {
			let t = e.replace(mi, "");
			return hi.test(t) ? fi(t) : gi.test(t) ? pi(t) : !1;
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && D(this, "ISBN", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function vi(e) {
	return {
		kind: "validation",
		type: "isrc",
		reference: vi,
		async: !1,
		expects: null,
		requirement: fr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "ISRC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function yi(e) {
	return {
		kind: "validation",
		type: "iso_date",
		reference: yi,
		async: !1,
		expects: null,
		requirement: ir,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "date", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function bi(e) {
	return {
		kind: "validation",
		type: "iso_date_time",
		reference: bi,
		async: !1,
		expects: null,
		requirement: ar,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "date-time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xi(e) {
	return {
		kind: "validation",
		type: "iso_date_time_second",
		reference: xi,
		async: !1,
		expects: null,
		requirement: or,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "date-time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Si(e) {
	return {
		kind: "validation",
		type: "iso_time",
		reference: Si,
		async: !1,
		expects: null,
		requirement: sr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ci(e) {
	return {
		kind: "validation",
		type: "iso_time_second",
		reference: Ci,
		async: !1,
		expects: null,
		requirement: cr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wi(e) {
	return {
		kind: "validation",
		type: "iso_timestamp",
		reference: wi,
		async: !1,
		expects: null,
		requirement: lr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "timestamp", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ti(e) {
	return {
		kind: "validation",
		type: "iso_week",
		reference: Ti,
		async: !1,
		expects: null,
		requirement: ur,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "week", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ei(e) {
	return {
		kind: "validation",
		type: "jws_compact",
		reference: Ei,
		async: !1,
		expects: null,
		requirement: dr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "JWS compact", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Di(e) {
	return {
		kind: "validation",
		type: "ksuid",
		reference: Di,
		async: !1,
		expects: null,
		requirement: pr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "KSUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Oi(e, t) {
	return {
		kind: "validation",
		type: "length",
		reference: Oi,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length !== this.requirement && D(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ki(e, t) {
	return {
		kind: "validation",
		type: "lt_value",
		reference: ki,
		async: !1,
		expects: `<${e instanceof Date ? e.toJSON() : /* @__PURE__ */ E(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value < this.requirement) && D(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ E(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ai(e) {
	return {
		kind: "validation",
		type: "mac",
		reference: Ai,
		async: !1,
		expects: null,
		requirement: gr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ji(e) {
	return {
		kind: "validation",
		type: "mac48",
		reference: ji,
		async: !1,
		expects: null,
		requirement: mr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "48-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Mi(e) {
	return {
		kind: "validation",
		type: "mac64",
		reference: Mi,
		async: !1,
		expects: null,
		requirement: hr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "64-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ni(e) {
	return {
		kind: "transformation",
		type: "map_items",
		reference: Ni,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.map(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Pi(e, t) {
	return {
		kind: "validation",
		type: "max_bytes",
		reference: Pi,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ k(e.value);
				n > this.requirement && D(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Fi(e, t) {
	return {
		kind: "validation",
		type: "max_code_points",
		reference: Fi,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ A(e.value);
				n > this.requirement && D(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ii(e, t) {
	return {
		kind: "validation",
		type: "max_entries",
		reference: Ii,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n > this.requirement && D(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Li(e, t) {
	return {
		kind: "validation",
		type: "max_graphemes",
		reference: Li,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ j(e.value);
				n > this.requirement && D(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ri(e, t) {
	return {
		kind: "validation",
		type: "max_length",
		reference: Ri,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length > this.requirement && D(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zi(e, t) {
	return {
		kind: "validation",
		type: "max_size",
		reference: zi,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size > this.requirement && D(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bi(e, t) {
	return {
		kind: "validation",
		type: "max_value",
		reference: Bi,
		async: !1,
		expects: `<=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ E(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value <= this.requirement) && D(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ E(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vi(e, t, n) {
	return {
		kind: "validation",
		type: "max_words",
		reference: Vi,
		async: !1,
		expects: `<=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ An(this.locales, e.value);
				n > this.requirement && D(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hi(e) {
	return {
		kind: "metadata",
		type: "metadata",
		reference: Hi,
		metadata: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ui(e, t) {
	return {
		kind: "validation",
		type: "mime_type",
		reference: Ui,
		async: !1,
		expects: /* @__PURE__ */ N(e.map((e) => `"${e}"`), "|"),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.includes(e.value.type) && D(this, "MIME type", e, t, { received: `"${e.value.type}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wi(e, t) {
	return {
		kind: "validation",
		type: "min_bytes",
		reference: Wi,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ k(e.value);
				n < this.requirement && D(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Gi(e, t) {
	return {
		kind: "validation",
		type: "min_code_points",
		reference: Gi,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ A(e.value);
				n < this.requirement && D(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ki(e, t) {
	return {
		kind: "validation",
		type: "min_entries",
		reference: Ki,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n < this.requirement && D(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qi(e, t) {
	return {
		kind: "validation",
		type: "min_graphemes",
		reference: qi,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ j(e.value);
				n < this.requirement && D(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ji(e, t) {
	return {
		kind: "validation",
		type: "min_length",
		reference: Ji,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length < this.requirement && D(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yi(e, t) {
	return {
		kind: "validation",
		type: "min_size",
		reference: Yi,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size < this.requirement && D(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xi(e, t) {
	return {
		kind: "validation",
		type: "min_value",
		reference: Xi,
		async: !1,
		expects: `>=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ E(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value >= this.requirement) && D(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ E(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zi(e, t, n) {
	return {
		kind: "validation",
		type: "min_words",
		reference: Zi,
		async: !1,
		expects: `>=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ An(this.locales, e.value);
				n < this.requirement && D(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qi(e, t) {
	return {
		kind: "validation",
		type: "multiple_of",
		reference: Qi,
		async: !1,
		expects: `%${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value % this.requirement != 0 && D(this, "multiple", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $i(e) {
	return {
		kind: "validation",
		type: "nanoid",
		reference: $i,
		async: !1,
		expects: null,
		requirement: _r,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "Nano ID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ea(e) {
	return {
		kind: "validation",
		type: "non_empty",
		reference: ea,
		async: !1,
		expects: "!0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length === 0 && D(this, "length", e, t, { received: "0" }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ta(e) {
	return {
		kind: "transformation",
		type: "normalize",
		reference: ta,
		async: !1,
		form: e,
		"~run"(e) {
			return e.value = e.value.normalize(this.form), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function na(e, t) {
	return {
		kind: "validation",
		type: "not_bytes",
		reference: na,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ k(e.value);
				n === this.requirement && D(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ra(e, t) {
	return {
		kind: "validation",
		type: "not_code_points",
		reference: ra,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ A(e.value);
				n === this.requirement && D(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ia(e, t) {
	return {
		kind: "validation",
		type: "not_entries",
		reference: ia,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n === this.requirement && D(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function aa(e, t) {
	return {
		kind: "validation",
		type: "not_graphemes",
		reference: aa,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ j(e.value);
				n === this.requirement && D(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function oa(e, t) {
	return {
		kind: "validation",
		type: "not_length",
		reference: oa,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length === this.requirement && D(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function sa(e, t) {
	return {
		kind: "validation",
		type: "not_size",
		reference: sa,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size === this.requirement && D(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ca(e, t) {
	return {
		kind: "validation",
		type: "not_value",
		reference: ca,
		async: !1,
		expects: e instanceof Date ? `!${e.toJSON()}` : `!${/* @__PURE__ */ E(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && /* @__PURE__ */ Pn(this.requirement, e.value) && D(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ E(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function la(e, t) {
	return {
		kind: "validation",
		type: "not_values",
		reference: la,
		async: !1,
		expects: `!${/* @__PURE__ */ N(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ E(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && this.requirement.some((t) => /* @__PURE__ */ Pn(t, e.value)) && D(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ E(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ua(e, t, n) {
	return {
		kind: "validation",
		type: "not_words",
		reference: ua,
		async: !1,
		expects: `!${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ An(this.locales, e.value);
				n === this.requirement && D(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function da(e) {
	return {
		kind: "validation",
		type: "octal",
		reference: da,
		async: !1,
		expects: null,
		requirement: vr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "octal", e, t), e;
		}
	};
}
var fa = [
	!0,
	1,
	"true",
	"1",
	"yes",
	"y",
	"on",
	"enabled"
], pa = [
	!1,
	0,
	"false",
	"0",
	"no",
	"n",
	"off",
	"disabled"
];
/* @__NO_SIDE_EFFECTS__ */
function ma(e, t) {
	let n = (e) => typeof e == "string" ? e.toLowerCase() : e, r = e?.truthy ?? fa, i = e?.falsy ?? pa, a = e?.truthy ? e.truthy.map(n) : fa, o = e?.falsy ? e.falsy.map(n) : pa;
	return {
		kind: "transformation",
		type: "parse_boolean",
		reference: ma,
		expects: /* @__PURE__ */ N([...r, ...i].map(E), "|"),
		config: e,
		message: t,
		async: !1,
		"~run"(e, t) {
			let r = n(e.value);
			return a.includes(r) ? e.value = !0 : o.includes(r) ? e.value = !1 : (D(this, "boolean", e, t), e.typed = !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ha(e, t) {
	return {
		kind: "transformation",
		type: "parse_json",
		reference: ha,
		config: e,
		message: t,
		async: !1,
		"~run"(e, t) {
			try {
				e.value = JSON.parse(e.value, this.config?.reviver);
			} catch (n) {
				if (n instanceof Error) D(this, "JSON", e, t, { received: `"${n.message}"` }), e.typed = !1;
				else throw n;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ga(e, t) {
	if (e.issues) for (let n of t) for (let t of e.issues) {
		let e = !1, r = Math.min(n.length, t.path?.length ?? 0);
		for (let i = 0; i < r; i++) if (n[i] !== t.path[i].key && (n[i] !== "$" || t.path[i].type !== "array")) {
			e = !0;
			break;
		}
		if (!e) return !1;
	}
	return !0;
}
/* @__NO_SIDE_EFFECTS__ */
function _a(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: _a,
		async: !1,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		"~run"(t, n) {
			return (t.typed || /* @__PURE__ */ ga(t, e)) && !this.requirement(t.value) && D(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function va(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: va,
		async: !0,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		async "~run"(t, n) {
			return (t.typed || /* @__PURE__ */ ga(t, e)) && !await this.requirement(t.value) && D(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ya(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: ya,
		async: !1,
		expects: null,
		"~run"(t, n) {
			return e({
				dataset: t,
				config: n,
				addIssue: (e) => D(this, e?.label ?? "input", t, n, e)
			}), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ba(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: ba,
		async: !0,
		expects: null,
		async "~run"(t, n) {
			return await e({
				dataset: t,
				config: n,
				addIssue: (e) => D(this, e?.label ?? "input", t, n, e)
			}), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xa(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: xa,
		async: !1,
		"~run"(t, n) {
			let r = e({
				dataset: t,
				config: n,
				addIssue: (e) => D(this, e?.label ?? "input", t, n, e),
				NEVER: null
			});
			return t.issues ? t.typed = !1 : t.value = r, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Sa(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: Sa,
		async: !0,
		async "~run"(t, n) {
			let r = await e({
				dataset: t,
				config: n,
				addIssue: (e) => D(this, e?.label ?? "input", t, n, e),
				NEVER: null
			});
			return t.issues ? t.typed = !1 : t.value = r, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ca() {
	return {
		kind: "transformation",
		type: "readonly",
		reference: Ca,
		async: !1,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wa(e, t) {
	return {
		kind: "transformation",
		type: "reduce_items",
		reference: wa,
		async: !1,
		operation: e,
		initial: t,
		"~run"(e) {
			return e.value = e.value.reduce(this.operation, this.initial), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ta(e, t) {
	return {
		kind: "validation",
		type: "regex",
		reference: Ta,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "format", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ea(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: Ea,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: n(...e) }, t);
				if (r.issues) throw new F(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Da(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: Da,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = async (...e) => {
				let r = await this.schema["~run"]({ value: await n(...e) }, t);
				if (r.issues) throw new F(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Oa(e) {
	return {
		kind: "validation",
		type: "rfc_email",
		reference: Oa,
		expects: null,
		async: !1,
		requirement: yr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ka(e) {
	return {
		kind: "validation",
		type: "safe_integer",
		reference: ka,
		async: !1,
		expects: null,
		requirement: Number.isSafeInteger,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && D(this, "safe integer", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Aa(e, t) {
	return {
		kind: "validation",
		type: "size",
		reference: Aa,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size !== this.requirement && D(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ja(e) {
	return {
		kind: "validation",
		type: "slug",
		reference: ja,
		async: !1,
		expects: null,
		requirement: br,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "slug", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ma(e, t) {
	return {
		kind: "validation",
		type: "some_item",
		reference: Ma,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.some(this.requirement) && D(this, "item", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Na(e) {
	return {
		kind: "transformation",
		type: "sort_items",
		reference: Na,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.sort(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Pa(e, t) {
	return {
		kind: "validation",
		type: "starts_with",
		reference: Pa,
		async: !1,
		expects: `"${e}"`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.startsWith(this.requirement) && D(this, "start", e, t, { received: `"${e.value.slice(0, this.requirement.length)}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Fa(e, t) {
	return {
		kind: "transformation",
		type: "stringify_json",
		reference: Fa,
		message: t,
		config: e,
		async: !1,
		"~run"(e, t) {
			try {
				let n = JSON.stringify(e.value, this.config?.replacer, this.config?.space);
				n === void 0 ? (D(this, "JSON", e, t), e.typed = !1) : e.value = n;
			} catch (n) {
				if (n instanceof Error) D(this, "JSON", e, t, { received: `"${n.message}"` }), e.typed = !1;
				else throw n;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ia(e) {
	return {
		kind: "metadata",
		type: "title",
		reference: Ia,
		title: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function La(e) {
	return {
		kind: "transformation",
		type: "to_bigint",
		reference: La,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = BigInt(e.value);
			} catch {
				D(this, "bigint", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ra() {
	return {
		kind: "transformation",
		type: "to_boolean",
		reference: Ra,
		async: !1,
		"~run"(e) {
			return e.value = !!e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function za() {
	return {
		kind: "transformation",
		type: "to_camel_case",
		reference: za,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ O(e.value, "", !1, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ba(e) {
	return {
		kind: "transformation",
		type: "to_date",
		reference: Ba,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = new Date(e.value), isNaN(e.value) && (D(this, "date", e, t, { received: "\"Invalid Date\"" }), e.typed = !1);
			} catch {
				D(this, "date", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Va() {
	return {
		kind: "transformation",
		type: "to_kebab_case",
		reference: Va,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ O(e.value, "-", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ha() {
	return {
		kind: "transformation",
		type: "to_lower_case",
		reference: Ha,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toLowerCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ua(e) {
	return {
		kind: "transformation",
		type: "to_max_value",
		reference: Ua,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value > this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wa(e) {
	return {
		kind: "transformation",
		type: "to_min_value",
		reference: Wa,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value < this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ga(e) {
	return {
		kind: "transformation",
		type: "to_number",
		reference: Ga,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = Number(e.value), isNaN(e.value) && (D(this, "number", e, t), e.typed = !1);
			} catch {
				D(this, "number", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ka() {
	return {
		kind: "transformation",
		type: "to_pascal_case",
		reference: Ka,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ O(e.value, "", !0, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qa() {
	return {
		kind: "transformation",
		type: "to_snake_case",
		reference: qa,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ O(e.value, "_", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ja(e) {
	return {
		kind: "transformation",
		type: "to_string",
		reference: Ja,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = String(e.value);
			} catch {
				D(this, "string", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ya() {
	return {
		kind: "transformation",
		type: "to_upper_case",
		reference: Ya,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toUpperCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function I(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: I,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xa(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: Xa,
		async: !0,
		operation: e,
		async "~run"(e) {
			return e.value = await this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Za() {
	return {
		kind: "transformation",
		type: "trim",
		reference: Za,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trim(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qa() {
	return {
		kind: "transformation",
		type: "trim_end",
		reference: Qa,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimEnd(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $a() {
	return {
		kind: "transformation",
		type: "trim_start",
		reference: $a,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimStart(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function eo(e) {
	return {
		kind: "validation",
		type: "ulid",
		reference: eo,
		async: !1,
		expects: null,
		requirement: xr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "ULID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function to(e) {
	return {
		kind: "validation",
		type: "url",
		reference: to,
		async: !1,
		expects: null,
		requirement(e) {
			try {
				return URL.canParse ? URL.canParse(e) : (new URL(e), !0);
			} catch {
				return !1;
			}
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && D(this, "URL", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function no(e) {
	return {
		kind: "validation",
		type: "uuid",
		reference: no,
		async: !1,
		expects: null,
		requirement: Sr,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && D(this, "UUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ro(e, t) {
	return {
		kind: "validation",
		type: "value",
		reference: ro,
		async: !1,
		expects: e instanceof Date ? e.toJSON() : /* @__PURE__ */ E(e),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !/* @__PURE__ */ Pn(this.requirement, e.value) && D(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ E(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function io(e, t) {
	return {
		kind: "validation",
		type: "values",
		reference: io,
		async: !1,
		expects: `${/* @__PURE__ */ N(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ E(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.some((t) => /* @__PURE__ */ Pn(t, e.value)) && D(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ E(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ao(e, t, n) {
	return {
		kind: "validation",
		type: "words",
		reference: ao,
		async: !1,
		expects: `${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ An(this.locales, e.value);
				n !== this.requirement && D(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var oo = { abortEarly: !0 };
function so(e, t) {
	let n = e["~run"]({ value: t }, oo).issues;
	if (n) throw new F(n);
}
var co = class {
	constructor(e) {
		this.refCount = 0, this.maxSize = e?.maxSize ?? 1e3, this.maxAge = e?.maxAge ?? 1 / 0, this.hasMaxAge = isFinite(this.maxAge);
	}
	stringify(e) {
		let t = typeof e;
		if (t === "string") return `"${e}"`;
		if (t === "number" || t === "boolean") return `${e}`;
		if (t === "bigint") return `${e}n`;
		if (t === "object" || t === "function") {
			if (e) {
				this.refIds ??= /* @__PURE__ */ new WeakMap();
				let t = this.refIds.get(e);
				return t || (t = ++this.refCount, this.refIds.set(e, t)), `#${t}`;
			}
			return "null";
		}
		return t;
	}
	key(e, t = {}) {
		return `${this.stringify(e)}|${this.stringify(t.lang)}|${this.stringify(t.message)}|${this.stringify(t.abortEarly)}|${this.stringify(t.abortPipeEarly)}`;
	}
	get(e) {
		if (!this.store) return;
		let t = this.store.get(e);
		if (t) {
			if (this.hasMaxAge && Date.now() - t[1] > this.maxAge) this.store.delete(e);
			else return this.store.delete(e), this.store.set(e, t), t[0];
		}
	}
	set(e, t) {
		this.store ??= /* @__PURE__ */ new Map(), this.store.delete(e);
		let n = this.hasMaxAge ? Date.now() : 0;
		this.store.set(e, [t, n]), this.store.size > this.maxSize && this.store.delete(this.store.keys().next().value);
	}
	clear() {
		this.store?.clear();
	}
};
/* @__NO_SIDE_EFFECTS__ */
function lo(e, t) {
	return P({
		...e,
		cacheConfig: t,
		cache: new co(t),
		"~run"(t, n) {
			let r = this.cache.key(t.value, n), i = this.cache.get(r);
			return i || this.cache.set(r, i = e["~run"](t, n)), /* @__PURE__ */ Tn(i);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function uo(e, t) {
	let n;
	return P({
		...e,
		async: !0,
		cacheConfig: t,
		cache: new co(t),
		async "~run"(t, r) {
			let i = this.cache.key(t.value, r), a = this.cache.get(i);
			if (a) return /* @__PURE__ */ Tn(a);
			let o = n?.get(i);
			o || (n ??= /* @__PURE__ */ new Map(), o = Promise.resolve(e["~run"](t, r)), n.set(i, o));
			try {
				let e = await o;
				return this.cache.set(i, e), /* @__PURE__ */ Tn(e);
			} finally {
				n?.delete(i);
			}
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function fo(e, t) {
	return P({
		...e,
		"~run"(n, r) {
			return e["~run"](n, {
				...r,
				...t
			});
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function L(e, t, n) {
	return typeof e.fallback == "function" ? e.fallback(t, n) : e.fallback;
}
/* @__NO_SIDE_EFFECTS__ */
function po(e, t) {
	return P({
		...e,
		fallback: t,
		"~run"(t, n) {
			let r = e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: /* @__PURE__ */ L(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function mo(e, t) {
	return P({
		...e,
		fallback: t,
		async: !0,
		async "~run"(t, n) {
			let r = await e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: await /* @__PURE__ */ L(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ho(e) {
	let t = {};
	for (let n of e) if (n.path) {
		let e = /* @__PURE__ */ Ln(n);
		e ? (t.nested ||= {}, Object.prototype.hasOwnProperty.call(t.nested, e) ? t.nested[e].push(n.message) : t.nested[e] = [n.message]) : t.other ? t.other.push(n.message) : t.other = [n.message];
	} else t.root ? t.root.push(n.message) : t.root = [n.message];
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function go(e, t) {
	return {
		...e,
		"~run"(n, r) {
			let i = n.issues && [...n.issues];
			if (n = e["~run"](n, r), n.issues) {
				for (let e of n.issues) if (!i?.includes(e)) {
					let r = n.value;
					for (let n of t) {
						let t = r[n], i = {
							type: "unknown",
							origin: "value",
							input: r,
							key: n,
							value: t
						};
						if (e.path ? e.path.push(i) : e.path = [i], !t) break;
						r = t;
					}
				}
			}
			return n;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _o(e, t) {
	return {
		...e,
		async: !0,
		async "~run"(n, r) {
			let i = n.issues && [...n.issues];
			if (n = await e["~run"](n, r), n.issues) {
				for (let e of n.issues) if (!i?.includes(e)) {
					let r = n.value;
					for (let n of t) {
						let t = r[n], i = {
							type: "unknown",
							origin: "value",
							input: r,
							key: n,
							value: t
						};
						if (e.path ? e.path.push(i) : e.path = [i], !t) break;
						r = t;
					}
				}
			}
			return n;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function R(e, t, n) {
	return typeof e.default == "function" ? e.default(t, n) : e.default;
}
/* @__NO_SIDE_EFFECTS__ */
function vo(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ vo(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(vo) : /* @__PURE__ */ R(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function yo(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ yo(t)]))) : "items" in e ? Promise.all(e.items.map(yo)) : /* @__PURE__ */ R(e);
}
/* @__NO_SIDE_EFFECTS__ */
function bo(e) {
	return /* @__PURE__ */ On(e, "description");
}
/* @__NO_SIDE_EFFECTS__ */
function xo(e) {
	let t = [];
	function n(e) {
		if ("pipe" in e) {
			for (let r of e.pipe) if (r.kind === "schema" && "pipe" in r) n(r);
			else if (r.kind === "metadata" && r.type === "examples") for (let e of r.examples) t.push(e);
		}
	}
	return n(e), t;
}
/* @__NO_SIDE_EFFECTS__ */
function So(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ So(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(So) : /* @__PURE__ */ L(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function Co(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ Co(t)]))) : "items" in e ? Promise.all(e.items.map(Co)) : /* @__PURE__ */ L(e);
}
/* @__NO_SIDE_EFFECTS__ */
function wo(e) {
	let t = {};
	function n(e) {
		if ("pipe" in e) for (let r of e.pipe) r.kind === "schema" && "pipe" in r ? n(r) : r.kind === "metadata" && r.type === "metadata" && Object.assign(t, r.metadata);
	}
	return n(e), t;
}
/* @__NO_SIDE_EFFECTS__ */
function To(e) {
	return /* @__PURE__ */ On(e, "title");
}
/* @__NO_SIDE_EFFECTS__ */
function Eo(e, t) {
	return !e["~run"]({ value: t }, oo).issues;
}
/* @__NO_SIDE_EFFECTS__ */
function z() {
	return P({
		kind: "schema",
		type: "any",
		reference: z,
		expects: "any",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function B(e, t) {
	return P({
		kind: "schema",
		type: "array",
		reference: B,
		expects: "Array",
		async: !1,
		item: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				for (let r = 0; r < n.length; r++) {
					let i = n[r], a = this.item["~run"]({ value: i }, t);
					if (a.issues) {
						let o = {
							type: "array",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(o) : t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.push(a.value);
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Do(e, t) {
	return P({
		kind: "schema",
		type: "array",
		reference: Do,
		expects: "Array",
		async: !0,
		item: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				let r = await Promise.all(n.map((e) => this.item["~run"]({ value: e }, t)));
				for (let i = 0; i < r.length; i++) {
					let a = r[i];
					if (a.issues) {
						let r = {
							type: "array",
							origin: "value",
							input: n,
							key: i,
							value: n[i]
						};
						for (let t of a.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.push(a.value);
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Oo(e) {
	return P({
		kind: "schema",
		type: "bigint",
		reference: Oo,
		expects: "bigint",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "bigint" ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ko(e) {
	return P({
		kind: "schema",
		type: "blob",
		reference: ko,
		expects: "Blob",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Blob ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ao(e) {
	return P({
		kind: "schema",
		type: "boolean",
		reference: Ao,
		expects: "boolean",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "boolean" ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function jo(e, t) {
	return P({
		kind: "schema",
		type: "custom",
		reference: jo,
		expects: "unknown",
		async: !1,
		check: e,
		message: t,
		"~run"(e, t) {
			return this.check(e.value) ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Mo(e, t) {
	return P({
		kind: "schema",
		type: "custom",
		reference: Mo,
		expects: "unknown",
		async: !0,
		check: e,
		message: t,
		async "~run"(e, t) {
			return await this.check(e.value) ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function No(e) {
	return P({
		kind: "schema",
		type: "date",
		reference: No,
		expects: "Date",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Date ? isNaN(e.value) ? D(this, "type", e, t, { received: "\"Invalid Date\"" }) : e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Po(e, t) {
	let n = [];
	for (let t in e) `${+t}` === t && typeof e[t] == "string" && Object.is(e[e[t]], +t) || n.push(e[t]);
	return P({
		kind: "schema",
		type: "enum",
		reference: Po,
		expects: /* @__PURE__ */ N(n.map(E), "|"),
		async: !1,
		enum: e,
		options: n,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Fo(e, t) {
	return P({
		kind: "schema",
		type: "exact_optional",
		reference: Fo,
		expects: e.expects,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Io(e, t) {
	return P({
		kind: "schema",
		type: "exact_optional",
		reference: Io,
		expects: e.expects,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Lo(e) {
	return P({
		kind: "schema",
		type: "file",
		reference: Lo,
		expects: "File",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof File ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ro(e) {
	return P({
		kind: "schema",
		type: "function",
		reference: Ro,
		expects: "Function",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "function" ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function zo(e, t) {
	return P({
		kind: "schema",
		type: "instance",
		reference: zo,
		expects: e.name,
		async: !1,
		class: e,
		message: t,
		"~run"(e, t) {
			return e.value instanceof this.class ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Bo(e, t) {
	if (typeof e == typeof t) {
		if (/* @__PURE__ */ Nn(e, t) || e instanceof Date && t instanceof Date && /* @__PURE__ */ Nn(+e, +t)) return { value: e };
		if (e && t && e.constructor === Object && t.constructor === Object) {
			let n = {
				...e,
				...t
			};
			for (let r in t) if (Object.prototype.hasOwnProperty.call(e, r) && Object.prototype.hasOwnProperty.call(t, r)) {
				let i = /* @__PURE__ */ Bo(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
		if (Array.isArray(e) && Array.isArray(t) && e.length === t.length) {
			let n = [...e];
			for (let r = 0; r < e.length; r++) {
				let i = /* @__PURE__ */ Bo(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
	}
	return { issue: !0 };
}
/* @__NO_SIDE_EFFECTS__ */
function Vo(e, t) {
	return P({
		kind: "schema",
		type: "intersect",
		reference: Vo,
		expects: /* @__PURE__ */ N(e.map((e) => e.expects), "&"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			if (this.options.length) {
				let n = e.value, r;
				e.typed = !0;
				for (let i of this.options) {
					let a = i["~run"]({ value: n }, t);
					if (a.issues) {
						if (e.issues) for (let t of a.issues) e.issues.push(t);
						else e.issues = a.issues;
						if (t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.typed && (r ? r.push(a.value) : r = [a.value]);
				}
				if (e.typed) {
					e.value = r[0];
					for (let n = 1; n < r.length; n++) {
						let i = /* @__PURE__ */ Bo(e.value, r[n]);
						if (i.issue) {
							D(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = i.value;
					}
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ho(e, t) {
	return P({
		kind: "schema",
		type: "intersect",
		reference: Ho,
		expects: /* @__PURE__ */ N(e.map((e) => e.expects), "&"),
		async: !0,
		options: e,
		message: t,
		async "~run"(e, t) {
			if (this.options.length) {
				let n = e.value, r;
				e.typed = !0;
				let i = await Promise.all(this.options.map((e) => e["~run"]({ value: n }, t)));
				for (let n of i) {
					if (n.issues) {
						if (e.issues) for (let t of n.issues) e.issues.push(t);
						else e.issues = n.issues;
						if (t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					n.typed || (e.typed = !1), e.typed && (r ? r.push(n.value) : r = [n.value]);
				}
				if (e.typed) {
					e.value = r[0];
					for (let n = 1; n < r.length; n++) {
						let i = /* @__PURE__ */ Bo(e.value, r[n]);
						if (i.issue) {
							D(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = i.value;
					}
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Uo(e) {
	return P({
		kind: "schema",
		type: "lazy",
		reference: Uo,
		expects: "unknown",
		async: !1,
		getter: e,
		"~run"(e, t) {
			return this.getter(e.value)["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Wo(e) {
	return P({
		kind: "schema",
		type: "lazy",
		reference: Wo,
		expects: "unknown",
		async: !0,
		getter: e,
		async "~run"(e, t) {
			return (await this.getter(e.value))["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Go(e, t) {
	return P({
		kind: "schema",
		type: "literal",
		reference: Go,
		expects: /* @__PURE__ */ E(e),
		async: !1,
		literal: e,
		message: t,
		"~run"(e, t) {
			return /* @__PURE__ */ Nn(e.value, this.literal) ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ko(e, t) {
	return P({
		kind: "schema",
		type: "loose_object",
		reference: Ko,
		expects: "Object",
		async: !1,
		entries: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in this.entries) {
					let i = this.entries[r];
					if (r in n || (i.type === "exact_optional" || i.type === "optional" || i.type === "nullish") && i.default !== void 0) {
						let a = r in n ? n[r] : /* @__PURE__ */ R(i), o = i["~run"]({ value: a }, t);
						if (o.issues) {
							let i = {
								type: "object",
								origin: "value",
								input: n,
								key: r,
								value: a
							};
							for (let t of o.issues) t.path ? t.path.unshift(i) : t.path = [i], e.issues?.push(t);
							if (e.issues ||= o.issues, t.abortEarly) {
								e.typed = !1;
								break;
							}
						}
						o.typed || (e.typed = !1), e.value[r] = o.value;
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ L(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (D(this, "key", e, t, {
						input: void 0,
						expected: `"${r}"`,
						path: [{
							type: "object",
							origin: "key",
							input: n,
							key: r,
							value: n[r]
						}]
					}), t.abortEarly)) break;
				}
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ M(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function qo(e, t) {
	return P({
		kind: "schema",
		type: "loose_object",
		reference: qo,
		expects: "Object",
		async: !0,
		entries: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let r = await Promise.all(Object.entries(this.entries).map(async ([e, r]) => {
					if (e in n || (r.type === "exact_optional" || r.type === "optional" || r.type === "nullish") && r.default !== void 0) {
						let i = e in n ? n[e] : await /* @__PURE__ */ R(r);
						return [
							e,
							i,
							r,
							await r["~run"]({ value: i }, t)
						];
					}
					return [
						e,
						n[e],
						r,
						null
					];
				}));
				for (let [i, a, o, s] of r) if (s) {
					if (s.issues) {
						let r = {
							type: "object",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of s.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= s.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					s.typed || (e.typed = !1), e.value[i] = s.value;
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ L(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (D(this, "key", e, t, {
					input: void 0,
					expected: `"${i}"`,
					path: [{
						type: "object",
						origin: "key",
						input: n,
						key: i,
						value: a
					}]
				}), t.abortEarly)) break;
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ M(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Jo(e, t) {
	return P({
		kind: "schema",
		type: "loose_tuple",
		reference: Jo,
		expects: "Array",
		async: !1,
		items: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				for (let r = 0; r < this.items.length; r++) {
					let i = n[r], a = this.items[r]["~run"]({ value: i }, t);
					if (a.issues) {
						let o = {
							type: "array",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(o) : t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.push(a.value);
				}
				if (!e.issues || !t.abortEarly) for (let t = this.items.length; t < n.length; t++) e.value.push(n[t]);
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Yo(e, t) {
	return P({
		kind: "schema",
		type: "loose_tuple",
		reference: Yo,
		expects: "Array",
		async: !0,
		items: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				let r = await Promise.all(this.items.map(async (e, r) => {
					let i = n[r];
					return [
						r,
						i,
						await e["~run"]({ value: i }, t)
					];
				}));
				for (let [i, a, o] of r) {
					if (o.issues) {
						let r = {
							type: "array",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of o.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					o.typed || (e.typed = !1), e.value.push(o.value);
				}
				if (!e.issues || !t.abortEarly) for (let t = this.items.length; t < n.length; t++) e.value.push(n[t]);
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Xo(e, t, n) {
	return P({
		kind: "schema",
		type: "map",
		reference: Xo,
		expects: "Map",
		async: !1,
		key: e,
		value: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n instanceof Map) {
				e.typed = !0, e.value = /* @__PURE__ */ new Map();
				for (let [r, i] of n) {
					let a = this.key["~run"]({ value: r }, t);
					if (a.issues) {
						let o = {
							type: "map",
							origin: "key",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(o) : t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					let o = this.value["~run"]({ value: i }, t);
					if (o.issues) {
						let a = {
							type: "map",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of o.issues) t.path ? t.path.unshift(a) : t.path = [a], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed && o.typed || (e.typed = !1), e.value.set(a.value, o.value);
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Zo(e, t, n) {
	return P({
		kind: "schema",
		type: "map",
		reference: Zo,
		expects: "Map",
		async: !0,
		key: e,
		value: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n instanceof Map) {
				e.typed = !0, e.value = /* @__PURE__ */ new Map();
				let r = await Promise.all([...n].map(([e, n]) => Promise.all([
					e,
					n,
					this.key["~run"]({ value: e }, t),
					this.value["~run"]({ value: n }, t)
				])));
				for (let [i, a, o, s] of r) {
					if (o.issues) {
						let r = {
							type: "map",
							origin: "key",
							input: n,
							key: i,
							value: a
						};
						for (let t of o.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					if (s.issues) {
						let r = {
							type: "map",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of s.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= s.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					o.typed && s.typed || (e.typed = !1), e.value.set(o.value, s.value);
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Qo(e) {
	return P({
		kind: "schema",
		type: "nan",
		reference: Qo,
		expects: "NaN",
		async: !1,
		message: e,
		"~run"(e, t) {
			return Number.isNaN(e.value) ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function $o(e) {
	return P({
		kind: "schema",
		type: "never",
		reference: $o,
		expects: "never",
		async: !1,
		message: e,
		"~run"(e, t) {
			return D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function es(e, t) {
	return P({
		kind: "schema",
		type: "non_nullable",
		reference: es,
		expects: "!null",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== null && (e = this.wrapped["~run"](e, t)), e.value === null && D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ts(e, t) {
	return P({
		kind: "schema",
		type: "non_nullable",
		reference: ts,
		expects: "!null",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== null && (e = await this.wrapped["~run"](e, t)), e.value === null && D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ns(e, t) {
	return P({
		kind: "schema",
		type: "non_nullish",
		reference: ns,
		expects: "(!null & !undefined)",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== null && e.value !== void 0 && (e = this.wrapped["~run"](e, t)), (e.value === null || e.value === void 0) && D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function rs(e, t) {
	return P({
		kind: "schema",
		type: "non_nullish",
		reference: rs,
		expects: "(!null & !undefined)",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== null && e.value !== void 0 && (e = await this.wrapped["~run"](e, t)), (e.value === null || e.value === void 0) && D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function is(e, t) {
	return P({
		kind: "schema",
		type: "non_optional",
		reference: is,
		expects: "!undefined",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== void 0 && (e = this.wrapped["~run"](e, t)), e.value === void 0 && D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function as(e, t) {
	return P({
		kind: "schema",
		type: "non_optional",
		reference: as,
		expects: "!undefined",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== void 0 && (e = await this.wrapped["~run"](e, t)), e.value === void 0 && D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function os(e) {
	return P({
		kind: "schema",
		type: "null",
		reference: os,
		expects: "null",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === null ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ss(e, t) {
	return P({
		kind: "schema",
		type: "nullable",
		reference: ss,
		expects: `(${e.expects} | null)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = /* @__PURE__ */ R(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function cs(e, t) {
	return P({
		kind: "schema",
		type: "nullable",
		reference: cs,
		expects: `(${e.expects} | null)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = await /* @__PURE__ */ R(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ls(e, t) {
	return P({
		kind: "schema",
		type: "nullish",
		reference: ls,
		expects: `(${e.expects} | null | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = /* @__PURE__ */ R(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function us(e, t) {
	return P({
		kind: "schema",
		type: "nullish",
		reference: us,
		expects: `(${e.expects} | null | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = await /* @__PURE__ */ R(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function V(e) {
	return P({
		kind: "schema",
		type: "number",
		reference: V,
		expects: "number",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "number" && !isNaN(e.value) ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ds(e, t) {
	return P({
		kind: "schema",
		type: "object",
		reference: ds,
		expects: "Object",
		async: !1,
		entries: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in this.entries) {
					let i = this.entries[r];
					if (r in n || (i.type === "exact_optional" || i.type === "optional" || i.type === "nullish") && i.default !== void 0) {
						let a = r in n ? n[r] : /* @__PURE__ */ R(i), o = i["~run"]({ value: a }, t);
						if (o.issues) {
							let i = {
								type: "object",
								origin: "value",
								input: n,
								key: r,
								value: a
							};
							for (let t of o.issues) t.path ? t.path.unshift(i) : t.path = [i], e.issues?.push(t);
							if (e.issues ||= o.issues, t.abortEarly) {
								e.typed = !1;
								break;
							}
						}
						o.typed || (e.typed = !1), e.value[r] = o.value;
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ L(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (D(this, "key", e, t, {
						input: void 0,
						expected: `"${r}"`,
						path: [{
							type: "object",
							origin: "key",
							input: n,
							key: r,
							value: n[r]
						}]
					}), t.abortEarly)) break;
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function fs(e, t) {
	return P({
		kind: "schema",
		type: "object",
		reference: fs,
		expects: "Object",
		async: !0,
		entries: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let r = await Promise.all(Object.entries(this.entries).map(async ([e, r]) => {
					if (e in n || (r.type === "exact_optional" || r.type === "optional" || r.type === "nullish") && r.default !== void 0) {
						let i = e in n ? n[e] : await /* @__PURE__ */ R(r);
						return [
							e,
							i,
							r,
							await r["~run"]({ value: i }, t)
						];
					}
					return [
						e,
						n[e],
						r,
						null
					];
				}));
				for (let [i, a, o, s] of r) if (s) {
					if (s.issues) {
						let r = {
							type: "object",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of s.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= s.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					s.typed || (e.typed = !1), e.value[i] = s.value;
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ L(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (D(this, "key", e, t, {
					input: void 0,
					expected: `"${i}"`,
					path: [{
						type: "object",
						origin: "key",
						input: n,
						key: i,
						value: a
					}]
				}), t.abortEarly)) break;
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ps(e, t, n) {
	return P({
		kind: "schema",
		type: "object_with_rest",
		reference: ps,
		expects: "Object",
		async: !1,
		entries: e,
		rest: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in this.entries) {
					let i = this.entries[r];
					if (r in n || (i.type === "exact_optional" || i.type === "optional" || i.type === "nullish") && i.default !== void 0) {
						let a = r in n ? n[r] : /* @__PURE__ */ R(i), o = i["~run"]({ value: a }, t);
						if (o.issues) {
							let i = {
								type: "object",
								origin: "value",
								input: n,
								key: r,
								value: a
							};
							for (let t of o.issues) t.path ? t.path.unshift(i) : t.path = [i], e.issues?.push(t);
							if (e.issues ||= o.issues, t.abortEarly) {
								e.typed = !1;
								break;
							}
						}
						o.typed || (e.typed = !1), e.value[r] = o.value;
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ L(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (D(this, "key", e, t, {
						input: void 0,
						expected: `"${r}"`,
						path: [{
							type: "object",
							origin: "key",
							input: n,
							key: r,
							value: n[r]
						}]
					}), t.abortEarly)) break;
				}
				if (!e.issues || !t.abortEarly) {
					for (let r in n) if (/* @__PURE__ */ M(n, r) && !Object.prototype.hasOwnProperty.call(this.entries, r)) {
						let i = this.rest["~run"]({ value: n[r] }, t);
						if (i.issues) {
							let a = {
								type: "object",
								origin: "value",
								input: n,
								key: r,
								value: n[r]
							};
							for (let t of i.issues) t.path ? t.path.unshift(a) : t.path = [a], e.issues?.push(t);
							if (e.issues ||= i.issues, t.abortEarly) {
								e.typed = !1;
								break;
							}
						}
						i.typed || (e.typed = !1), e.value[r] = i.value;
					}
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ms(e, t, n) {
	return P({
		kind: "schema",
		type: "object_with_rest",
		reference: ms,
		expects: "Object",
		async: !0,
		entries: e,
		rest: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let [r, i] = await Promise.all([Promise.all(Object.entries(this.entries).map(async ([e, r]) => {
					if (e in n || (r.type === "exact_optional" || r.type === "optional" || r.type === "nullish") && r.default !== void 0) {
						let i = e in n ? n[e] : await /* @__PURE__ */ R(r);
						return [
							e,
							i,
							r,
							await r["~run"]({ value: i }, t)
						];
					}
					return [
						e,
						n[e],
						r,
						null
					];
				})), Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ M(n, e) && !Object.prototype.hasOwnProperty.call(this.entries, e)).map(async ([e, n]) => [
					e,
					n,
					await this.rest["~run"]({ value: n }, t)
				]))]);
				for (let [i, a, o, s] of r) if (s) {
					if (s.issues) {
						let r = {
							type: "object",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of s.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= s.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					s.typed || (e.typed = !1), e.value[i] = s.value;
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ L(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (D(this, "key", e, t, {
					input: void 0,
					expected: `"${i}"`,
					path: [{
						type: "object",
						origin: "key",
						input: n,
						key: i,
						value: a
					}]
				}), t.abortEarly)) break;
				if (!e.issues || !t.abortEarly) for (let [r, a, o] of i) {
					if (o.issues) {
						let i = {
							type: "object",
							origin: "value",
							input: n,
							key: r,
							value: a
						};
						for (let t of o.issues) t.path ? t.path.unshift(i) : t.path = [i], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					o.typed || (e.typed = !1), e.value[r] = o.value;
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function hs(e, t) {
	return P({
		kind: "schema",
		type: "optional",
		reference: hs,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ R(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function gs(e, t) {
	return P({
		kind: "schema",
		type: "optional",
		reference: gs,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ R(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function _s(e, t) {
	return P({
		kind: "schema",
		type: "picklist",
		reference: _s,
		expects: /* @__PURE__ */ N(e.map(E), "|"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function vs(e) {
	return P({
		kind: "schema",
		type: "promise",
		reference: vs,
		expects: "Promise",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Promise ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ys(e, t, n) {
	return P({
		kind: "schema",
		type: "record",
		reference: ys,
		expects: "Object",
		async: !1,
		key: e,
		value: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in n) if (/* @__PURE__ */ M(n, r)) {
					let i = n[r], a = this.key["~run"]({ value: r }, t);
					if (a.issues) {
						let o = {
							type: "object",
							origin: "key",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					let o = this.value["~run"]({ value: i }, t);
					if (o.issues) {
						let a = {
							type: "object",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of o.issues) t.path ? t.path.unshift(a) : t.path = [a], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed && o.typed || (e.typed = !1), a.typed && (e.value[a.value] = o.value);
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function bs(e, t, n) {
	return P({
		kind: "schema",
		type: "record",
		reference: bs,
		expects: "Object",
		async: !0,
		key: e,
		value: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let r = await Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ M(n, e)).map(([e, n]) => Promise.all([
					e,
					n,
					this.key["~run"]({ value: e }, t),
					this.value["~run"]({ value: n }, t)
				])));
				for (let [i, a, o, s] of r) {
					if (o.issues) {
						let r = {
							type: "object",
							origin: "key",
							input: n,
							key: i,
							value: a
						};
						for (let t of o.issues) t.path = [r], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					if (s.issues) {
						let r = {
							type: "object",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of s.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= s.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					o.typed && s.typed || (e.typed = !1), o.typed && (e.value[o.value] = s.value);
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function xs(e, t) {
	return P({
		kind: "schema",
		type: "set",
		reference: xs,
		expects: "Set",
		async: !1,
		value: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (n instanceof Set) {
				e.typed = !0, e.value = /* @__PURE__ */ new Set();
				for (let r of n) {
					let i = this.value["~run"]({ value: r }, t);
					if (i.issues) {
						let a = {
							type: "set",
							origin: "value",
							input: n,
							key: null,
							value: r
						};
						for (let t of i.issues) t.path ? t.path.unshift(a) : t.path = [a], e.issues?.push(t);
						if (e.issues ||= i.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					i.typed || (e.typed = !1), e.value.add(i.value);
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ss(e, t) {
	return P({
		kind: "schema",
		type: "set",
		reference: Ss,
		expects: "Set",
		async: !0,
		value: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (n instanceof Set) {
				e.typed = !0, e.value = /* @__PURE__ */ new Set();
				let r = await Promise.all([...n].map(async (e) => [e, await this.value["~run"]({ value: e }, t)]));
				for (let [i, a] of r) {
					if (a.issues) {
						let r = {
							type: "set",
							origin: "value",
							input: n,
							key: null,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.add(a.value);
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Cs(e, t) {
	return P({
		kind: "schema",
		type: "strict_object",
		reference: Cs,
		expects: "Object",
		async: !1,
		entries: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in this.entries) {
					let i = this.entries[r];
					if (r in n || (i.type === "exact_optional" || i.type === "optional" || i.type === "nullish") && i.default !== void 0) {
						let a = r in n ? n[r] : /* @__PURE__ */ R(i), o = i["~run"]({ value: a }, t);
						if (o.issues) {
							let i = {
								type: "object",
								origin: "value",
								input: n,
								key: r,
								value: a
							};
							for (let t of o.issues) t.path ? t.path.unshift(i) : t.path = [i], e.issues?.push(t);
							if (e.issues ||= o.issues, t.abortEarly) {
								e.typed = !1;
								break;
							}
						}
						o.typed || (e.typed = !1), e.value[r] = o.value;
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ L(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (D(this, "key", e, t, {
						input: void 0,
						expected: `"${r}"`,
						path: [{
							type: "object",
							origin: "key",
							input: n,
							key: r,
							value: n[r]
						}]
					}), t.abortEarly)) break;
				}
				if (!e.issues || !t.abortEarly) {
					for (let r in n) if (!Object.prototype.hasOwnProperty.call(this.entries, r)) {
						D(this, "key", e, t, {
							input: r,
							expected: "never",
							path: [{
								type: "object",
								origin: "key",
								input: n,
								key: r,
								value: n[r]
							}]
						});
						break;
					}
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ws(e, t) {
	return P({
		kind: "schema",
		type: "strict_object",
		reference: ws,
		expects: "Object",
		async: !0,
		entries: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let r = await Promise.all(Object.entries(this.entries).map(async ([e, r]) => {
					if (e in n || (r.type === "exact_optional" || r.type === "optional" || r.type === "nullish") && r.default !== void 0) {
						let i = e in n ? n[e] : await /* @__PURE__ */ R(r);
						return [
							e,
							i,
							r,
							await r["~run"]({ value: i }, t)
						];
					}
					return [
						e,
						n[e],
						r,
						null
					];
				}));
				for (let [i, a, o, s] of r) if (s) {
					if (s.issues) {
						let r = {
							type: "object",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of s.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= s.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					s.typed || (e.typed = !1), e.value[i] = s.value;
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ L(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (D(this, "key", e, t, {
					input: void 0,
					expected: `"${i}"`,
					path: [{
						type: "object",
						origin: "key",
						input: n,
						key: i,
						value: a
					}]
				}), t.abortEarly)) break;
				if (!e.issues || !t.abortEarly) {
					for (let r in n) if (!Object.prototype.hasOwnProperty.call(this.entries, r)) {
						D(this, "key", e, t, {
							input: r,
							expected: "never",
							path: [{
								type: "object",
								origin: "key",
								input: n,
								key: r,
								value: n[r]
							}]
						});
						break;
					}
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ts(e, t) {
	return P({
		kind: "schema",
		type: "strict_tuple",
		reference: Ts,
		expects: "Array",
		async: !1,
		items: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				for (let r = 0; r < this.items.length; r++) {
					let i = n[r], a = this.items[r]["~run"]({ value: i }, t);
					if (a.issues) {
						let o = {
							type: "array",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(o) : t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.push(a.value);
				}
				!(e.issues && t.abortEarly) && this.items.length < n.length && D(this, "type", e, t, {
					input: n[this.items.length],
					expected: "never",
					path: [{
						type: "array",
						origin: "value",
						input: n,
						key: this.items.length,
						value: n[this.items.length]
					}]
				});
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Es(e, t) {
	return P({
		kind: "schema",
		type: "strict_tuple",
		reference: Es,
		expects: "Array",
		async: !0,
		items: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				let r = await Promise.all(this.items.map(async (e, r) => {
					let i = n[r];
					return [
						r,
						i,
						await e["~run"]({ value: i }, t)
					];
				}));
				for (let [i, a, o] of r) {
					if (o.issues) {
						let r = {
							type: "array",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of o.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					o.typed || (e.typed = !1), e.value.push(o.value);
				}
				!(e.issues && t.abortEarly) && this.items.length < n.length && D(this, "type", e, t, {
					input: n[this.items.length],
					expected: "never",
					path: [{
						type: "array",
						origin: "value",
						input: n,
						key: this.items.length,
						value: n[this.items.length]
					}]
				});
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function H(e) {
	return P({
		kind: "schema",
		type: "string",
		reference: H,
		expects: "string",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "string" ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ds(e) {
	return P({
		kind: "schema",
		type: "symbol",
		reference: Ds,
		expects: "symbol",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "symbol" ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Os(e, t) {
	return P({
		kind: "schema",
		type: "tuple",
		reference: Os,
		expects: "Array",
		async: !1,
		items: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				for (let r = 0; r < this.items.length; r++) {
					let i = n[r], a = this.items[r]["~run"]({ value: i }, t);
					if (a.issues) {
						let o = {
							type: "array",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(o) : t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.push(a.value);
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ks(e, t) {
	return P({
		kind: "schema",
		type: "tuple",
		reference: ks,
		expects: "Array",
		async: !0,
		items: e,
		message: t,
		async "~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				let r = await Promise.all(this.items.map(async (e, r) => {
					let i = n[r];
					return [
						r,
						i,
						await e["~run"]({ value: i }, t)
					];
				}));
				for (let [i, a, o] of r) {
					if (o.issues) {
						let r = {
							type: "array",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of o.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					o.typed || (e.typed = !1), e.value.push(o.value);
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function As(e, t, n) {
	return P({
		kind: "schema",
		type: "tuple_with_rest",
		reference: As,
		expects: "Array",
		async: !1,
		items: e,
		rest: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				for (let r = 0; r < this.items.length; r++) {
					let i = n[r], a = this.items[r]["~run"]({ value: i }, t);
					if (a.issues) {
						let o = {
							type: "array",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(o) : t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.push(a.value);
				}
				if (!e.issues || !t.abortEarly) for (let r = this.items.length; r < n.length; r++) {
					let i = n[r], a = this.rest["~run"]({ value: i }, t);
					if (a.issues) {
						let o = {
							type: "array",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(o) : t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.push(a.value);
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function js(e, t, n) {
	return P({
		kind: "schema",
		type: "tuple_with_rest",
		reference: js,
		expects: "Array",
		async: !0,
		items: e,
		rest: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				let [r, i] = await Promise.all([Promise.all(this.items.map(async (e, r) => {
					let i = n[r];
					return [
						r,
						i,
						await e["~run"]({ value: i }, t)
					];
				})), Promise.all(n.slice(this.items.length).map(async (e, n) => [
					n + this.items.length,
					e,
					await this.rest["~run"]({ value: e }, t)
				]))]);
				for (let [i, a, o] of r) {
					if (o.issues) {
						let r = {
							type: "array",
							origin: "value",
							input: n,
							key: i,
							value: a
						};
						for (let t of o.issues) t.path ? t.path.unshift(r) : t.path = [r], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					o.typed || (e.typed = !1), e.value.push(o.value);
				}
				if (!e.issues || !t.abortEarly) for (let [r, a, o] of i) {
					if (o.issues) {
						let i = {
							type: "array",
							origin: "value",
							input: n,
							key: r,
							value: a
						};
						for (let t of o.issues) t.path ? t.path.unshift(i) : t.path = [i], e.issues?.push(t);
						if (e.issues ||= o.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					o.typed || (e.typed = !1), e.value.push(o.value);
				}
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ms(e) {
	return P({
		kind: "schema",
		type: "undefined",
		reference: Ms,
		expects: "undefined",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ns(e, t) {
	return P({
		kind: "schema",
		type: "undefinedable",
		reference: Ns,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ R(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ps(e, t) {
	return P({
		kind: "schema",
		type: "undefinedable",
		reference: Ps,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ R(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Fs(e) {
	let t;
	if (e) for (let n of e) if (t) for (let e of n.issues) t.push(e);
	else t = n.issues;
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function U(e, t) {
	return P({
		kind: "schema",
		type: "union",
		reference: U,
		expects: /* @__PURE__ */ N(e.map((e) => e.expects), "|"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			let n, r, i;
			for (let a of this.options) {
				let o = a["~run"]({ value: e.value }, t);
				if (o.typed) {
					if (o.issues) r ? r.push(o) : r = [o];
					else {
						n = o;
						break;
					}
				} else i ? i.push(o) : i = [o];
			}
			if (n) return n;
			if (r) {
				if (r.length === 1) return r[0];
				D(this, "type", e, t, { issues: /* @__PURE__ */ Fs(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else D(this, "type", e, t, { issues: /* @__PURE__ */ Fs(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Is(e, t) {
	return P({
		kind: "schema",
		type: "union",
		reference: Is,
		expects: /* @__PURE__ */ N(e.map((e) => e.expects), "|"),
		async: !0,
		options: e,
		message: t,
		async "~run"(e, t) {
			let n, r, i;
			for (let a of this.options) {
				let o = await a["~run"]({ value: e.value }, t);
				if (o.typed) {
					if (o.issues) r ? r.push(o) : r = [o];
					else {
						n = o;
						break;
					}
				} else i ? i.push(o) : i = [o];
			}
			if (n) return n;
			if (r) {
				if (r.length === 1) return r[0];
				D(this, "type", e, t, { issues: /* @__PURE__ */ Fs(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else D(this, "type", e, t, { issues: /* @__PURE__ */ Fs(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ls() {
	return P({
		kind: "schema",
		type: "unknown",
		reference: Ls,
		expects: "unknown",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Rs(e, t, n) {
	return P({
		kind: "schema",
		type: "variant",
		reference: Rs,
		expects: "Object",
		async: !1,
		key: e,
		options: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				let r, i = 0, a = this.key, o = [], s = (e, c) => {
					for (let l of e.options) {
						if (l.type === "variant") s(l, new Set(c).add(l.key));
						else {
							let e = !0, s = 0;
							for (let t of c) {
								let r = l.entries[t];
								if (t in n ? r["~run"]({
									typed: !1,
									value: n[t]
								}, oo).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
									e = !1, a !== t && (i < s || i === s && t in n && !(a in n)) && (i = s, a = t, o = []), a === t && o.push(l.entries[t].expects);
									break;
								}
								s++;
							}
							if (e) {
								let e = l["~run"]({ value: n }, t);
								(!r || !r.typed && e.typed) && (r = e);
							}
						}
						if (r && !r.issues) break;
					}
				};
				if (s(this, /* @__PURE__ */ new Set([this.key])), r) return r;
				D(this, "type", e, t, {
					input: n[a],
					expected: /* @__PURE__ */ N(o, "|"),
					path: [{
						type: "object",
						origin: "value",
						input: n,
						key: a,
						value: n[a]
					}]
				});
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function zs(e, t, n) {
	return P({
		kind: "schema",
		type: "variant",
		reference: zs,
		expects: "Object",
		async: !0,
		key: e,
		options: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				let r, i = 0, a = this.key, o = [], s = async (e, c) => {
					for (let l of e.options) {
						if (l.type === "variant") await s(l, new Set(c).add(l.key));
						else {
							let e = !0, s = 0;
							for (let t of c) {
								let r = l.entries[t];
								if (t in n ? (await r["~run"]({
									typed: !1,
									value: n[t]
								}, oo)).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
									e = !1, a !== t && (i < s || i === s && t in n && !(a in n)) && (i = s, a = t, o = []), a === t && o.push(l.entries[t].expects);
									break;
								}
								s++;
							}
							if (e) {
								let e = await l["~run"]({ value: n }, t);
								(!r || !r.typed && e.typed) && (r = e);
							}
						}
						if (r && !r.issues) break;
					}
				};
				if (await s(this, /* @__PURE__ */ new Set([this.key])), r) return r;
				D(this, "type", e, t, {
					input: n[a],
					expected: /* @__PURE__ */ N(o, "|"),
					path: [{
						type: "object",
						origin: "value",
						input: n,
						key: a,
						value: n[a]
					}]
				});
			} else D(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Bs(e) {
	return P({
		kind: "schema",
		type: "void",
		reference: Bs,
		expects: "void",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : D(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Vs(e, t) {
	return /* @__PURE__ */ _s(Object.keys(e.entries), t);
}
/* @__NO_SIDE_EFFECTS__ */
function Hs(e, t) {
	return P({
		...e,
		"~run"(n, r) {
			return e["~run"](n, {
				...r,
				message: t
			});
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Us(e, t) {
	let n = { ...e.entries };
	for (let e of t) delete n[e];
	return P({
		...e,
		entries: n
	});
}
function Ws(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ w(n));
	if (r.issues) throw new F(r.issues);
	return r.value;
}
async function Gs(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ w(n));
	if (r.issues) throw new F(r.issues);
	return r.value;
}
/* @__NO_SIDE_EFFECTS__ */
function Ks(e, t) {
	let n = (n) => Ws(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function qs(e, t) {
	let n = (n) => Gs(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function Js(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ hs(e.entries[r]) : e.entries[r];
	return P({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ys(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ gs(e.entries[r]) : e.entries[r];
	return P({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Xs(e, t) {
	let n = {};
	for (let r of t) n[r] = e.entries[r];
	return P({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function W(...e) {
	return P({
		...e[0],
		pipe: e,
		"~run"(t, n) {
			for (let r of e) if (r.kind !== "metadata") {
				if (t.issues && (r.kind === "schema" || r.kind === "transformation")) {
					t.typed = !1;
					break;
				}
				t.issues && (n.abortEarly || n.abortPipeEarly) || (t = r["~run"](t, n));
			}
			return t;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Zs(...e) {
	return P({
		...e[0],
		pipe: e,
		async: !0,
		async "~run"(t, n) {
			for (let r of e) if (r.kind !== "metadata") {
				if (t.issues && (r.kind === "schema" || r.kind === "transformation")) {
					t.typed = !1;
					break;
				}
				t.issues && (n.abortEarly || n.abortPipeEarly) || (t = await r["~run"](t, n));
			}
			return t;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Qs(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ is(e.entries[t], i) : e.entries[t];
	return P({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function $s(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ as(e.entries[t], i) : e.entries[t];
	return P({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ec(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ w(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
async function tc(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ w(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
function nc(e, t) {
	let n = (n) => /* @__PURE__ */ ec(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function rc(e, t) {
	let n = (n) => /* @__PURE__ */ tc(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function ic(e) {
	let t = "";
	for (let n of e) {
		t && (t += "\n"), t += `× ${n.message}`;
		let e = /* @__PURE__ */ Ln(n);
		e && (t += `\n  → at ${e}`);
	}
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function ac(e) {
	return e.wrapped;
}
var oc = (/* @__PURE__ */ c((/* @__PURE__ */ o(((e, t) => {
	var n = 1e3, r = n * 60, i = r * 60, a = i * 24, o = a * 7, s = a * 365.25;
	t.exports = function(e, t) {
		t ||= {};
		var n = typeof e;
		if (n === "string" && e.length > 0) return c(e);
		if (n === "number" && isFinite(e)) return t.long ? u(e) : l(e);
		throw Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(e));
	};
	function c(e) {
		if (e = String(e), !(e.length > 100)) {
			var t = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(e);
			if (t) {
				var c = parseFloat(t[1]);
				switch ((t[2] || "ms").toLowerCase()) {
					case "years":
					case "year":
					case "yrs":
					case "yr":
					case "y": return c * s;
					case "weeks":
					case "week":
					case "w": return c * o;
					case "days":
					case "day":
					case "d": return c * a;
					case "hours":
					case "hour":
					case "hrs":
					case "hr":
					case "h": return c * i;
					case "minutes":
					case "minute":
					case "mins":
					case "min":
					case "m": return c * r;
					case "seconds":
					case "second":
					case "secs":
					case "sec":
					case "s": return c * n;
					case "milliseconds":
					case "millisecond":
					case "msecs":
					case "msec":
					case "ms": return c;
					default: return;
				}
			}
		}
	}
	function l(e) {
		var t = Math.abs(e);
		return t >= a ? Math.round(e / a) + "d" : t >= i ? Math.round(e / i) + "h" : t >= r ? Math.round(e / r) + "m" : t >= n ? Math.round(e / n) + "s" : e + "ms";
	}
	function u(e) {
		var t = Math.abs(e);
		return t >= a ? d(e, t, a, "day") : t >= i ? d(e, t, i, "hour") : t >= r ? d(e, t, r, "minute") : t >= n ? d(e, t, n, "second") : e + " ms";
	}
	function d(e, t, n, r) {
		var i = t >= n * 1.5;
		return Math.round(e / n) + " " + r + (i ? "s" : "");
	}
})))(), 1)).default, sc = 6048e5, cc = 864e5, lc = Symbol.for("constructDateFrom");
// node_modules/date-fns/constructFrom.js
function G(e, t) {
	return typeof e == "function" ? e(t) : e && typeof e == "object" && lc in e ? e[lc](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
// node_modules/date-fns/toDate.js
function K(e, t) {
	return G(t || e, e);
}
// node_modules/date-fns/_lib/defaultOptions.js
var uc = {};
function dc() {
	return uc;
}
// node_modules/date-fns/startOfWeek.js
function q(e, t) {
	let n = dc(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = K(e, t?.in), a = i.getDay(), o = (a < r ? 7 : 0) + a - r;
	return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
// node_modules/date-fns/startOfISOWeek.js
function fc(e, t) {
	return q(e, {
		...t,
		weekStartsOn: 1
	});
}
// node_modules/date-fns/getISOWeekYear.js
function pc(e, t) {
	let n = K(e, t?.in), r = n.getFullYear(), i = G(n, 0);
	i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
	let a = fc(i), o = G(n, 0);
	o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
	let s = fc(o);
	return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
// node_modules/date-fns/_lib/getTimezoneOffsetInMilliseconds.js
function mc(e) {
	let t = K(e), n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
	return n.setUTCFullYear(t.getFullYear()), +e - n;
}
// node_modules/date-fns/_lib/normalizeDates.js
function hc(e, ...t) {
	let n = G.bind(null, e || t.find((e) => typeof e == "object"));
	return t.map(n);
}
// node_modules/date-fns/startOfDay.js
function gc(e, t) {
	let n = K(e, t?.in);
	return n.setHours(0, 0, 0, 0), n;
}
// node_modules/date-fns/differenceInCalendarDays.js
function _c(e, t, n) {
	let [r, i] = hc(n?.in, e, t), a = gc(r), o = gc(i), s = +a - mc(a), c = +o - mc(o);
	return Math.round((s - c) / cc);
}
// node_modules/date-fns/startOfISOWeekYear.js
function vc(e, t) {
	let n = pc(e, t), r = G(t?.in || e, 0);
	return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), fc(r);
}
// node_modules/date-fns/isDate.js
function yc(e) {
	return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
// node_modules/date-fns/isValid.js
function bc(e) {
	return !(!yc(e) && typeof e != "number" || isNaN(+K(e)));
}
// node_modules/date-fns/startOfYear.js
function xc(e, t) {
	let n = K(e, t?.in);
	return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
// node_modules/date-fns/locale/en-US/_lib/formatDistance.js
var Sc = {
	lessThanXSeconds: {
		one: "less than a second",
		other: "less than {{count}} seconds"
	},
	xSeconds: {
		one: "1 second",
		other: "{{count}} seconds"
	},
	halfAMinute: "half a minute",
	lessThanXMinutes: {
		one: "less than a minute",
		other: "less than {{count}} minutes"
	},
	xMinutes: {
		one: "1 minute",
		other: "{{count}} minutes"
	},
	aboutXHours: {
		one: "about 1 hour",
		other: "about {{count}} hours"
	},
	xHours: {
		one: "1 hour",
		other: "{{count}} hours"
	},
	xDays: {
		one: "1 day",
		other: "{{count}} days"
	},
	aboutXWeeks: {
		one: "about 1 week",
		other: "about {{count}} weeks"
	},
	xWeeks: {
		one: "1 week",
		other: "{{count}} weeks"
	},
	aboutXMonths: {
		one: "about 1 month",
		other: "about {{count}} months"
	},
	xMonths: {
		one: "1 month",
		other: "{{count}} months"
	},
	aboutXYears: {
		one: "about 1 year",
		other: "about {{count}} years"
	},
	xYears: {
		one: "1 year",
		other: "{{count}} years"
	},
	overXYears: {
		one: "over 1 year",
		other: "over {{count}} years"
	},
	almostXYears: {
		one: "almost 1 year",
		other: "almost {{count}} years"
	}
}, Cc = (e, t, n) => {
	let r, i = Sc[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
// node_modules/date-fns/locale/_lib/buildFormatLongFn.js
function wc(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
var Tc = {
	date: wc({
		formats: {
			full: "EEEE, MMMM do, y",
			long: "MMMM do, y",
			medium: "MMM d, y",
			short: "MM/dd/yyyy"
		},
		defaultWidth: "full"
	}),
	time: wc({
		formats: {
			full: "h:mm:ss a zzzz",
			long: "h:mm:ss a z",
			medium: "h:mm:ss a",
			short: "h:mm a"
		},
		defaultWidth: "full"
	}),
	dateTime: wc({
		formats: {
			full: "{{date}} 'at' {{time}}",
			long: "{{date}} 'at' {{time}}",
			medium: "{{date}}, {{time}}",
			short: "{{date}}, {{time}}"
		},
		defaultWidth: "full"
	})
}, Ec = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
}, Dc = (e, t, n, r) => Ec[e];
// node_modules/date-fns/locale/_lib/buildLocalizeFn.js
function J(e) {
	return (t, n) => {
		let r = n?.context ? String(n.context) : "standalone", i;
		if (r === "formatting" && e.formattingValues) {
			let t = e.defaultFormattingWidth || e.defaultWidth, r = n?.width ? String(n.width) : t;
			i = e.formattingValues[r] || e.formattingValues[t];
		} else {
			let t = e.defaultWidth, r = n?.width ? String(n.width) : e.defaultWidth;
			i = e.values[r] || e.values[t];
		}
		let a = e.argumentCallback ? e.argumentCallback(t) : t;
		return i[a];
	};
}
var Oc = {
	ordinalNumber: (e, t) => {
		let n = Number(e), r = n % 100;
		if (r > 20 || r < 10) switch (r % 10) {
			case 1: return n + "st";
			case 2: return n + "nd";
			case 3: return n + "rd";
		}
		return n + "th";
	},
	era: J({
		values: {
			narrow: ["B", "A"],
			abbreviated: ["BC", "AD"],
			wide: ["Before Christ", "Anno Domini"]
		},
		defaultWidth: "wide"
	}),
	quarter: J({
		values: {
			narrow: [
				"1",
				"2",
				"3",
				"4"
			],
			abbreviated: [
				"Q1",
				"Q2",
				"Q3",
				"Q4"
			],
			wide: [
				"1st quarter",
				"2nd quarter",
				"3rd quarter",
				"4th quarter"
			]
		},
		defaultWidth: "wide",
		argumentCallback: (e) => e - 1
	}),
	month: J({
		values: {
			narrow: [
				"J",
				"F",
				"M",
				"A",
				"M",
				"J",
				"J",
				"A",
				"S",
				"O",
				"N",
				"D"
			],
			abbreviated: [
				"Jan",
				"Feb",
				"Mar",
				"Apr",
				"May",
				"Jun",
				"Jul",
				"Aug",
				"Sep",
				"Oct",
				"Nov",
				"Dec"
			],
			wide: [
				"January",
				"February",
				"March",
				"April",
				"May",
				"June",
				"July",
				"August",
				"September",
				"October",
				"November",
				"December"
			]
		},
		defaultWidth: "wide"
	}),
	day: J({
		values: {
			narrow: [
				"S",
				"M",
				"T",
				"W",
				"T",
				"F",
				"S"
			],
			short: [
				"Su",
				"Mo",
				"Tu",
				"We",
				"Th",
				"Fr",
				"Sa"
			],
			abbreviated: [
				"Sun",
				"Mon",
				"Tue",
				"Wed",
				"Thu",
				"Fri",
				"Sat"
			],
			wide: [
				"Sunday",
				"Monday",
				"Tuesday",
				"Wednesday",
				"Thursday",
				"Friday",
				"Saturday"
			]
		},
		defaultWidth: "wide"
	}),
	dayPeriod: J({
		values: {
			narrow: {
				am: "a",
				pm: "p",
				midnight: "mi",
				noon: "n",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			},
			abbreviated: {
				am: "AM",
				pm: "PM",
				midnight: "midnight",
				noon: "noon",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			},
			wide: {
				am: "a.m.",
				pm: "p.m.",
				midnight: "midnight",
				noon: "noon",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			}
		},
		defaultWidth: "wide",
		formattingValues: {
			narrow: {
				am: "a",
				pm: "p",
				midnight: "mi",
				noon: "n",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			},
			abbreviated: {
				am: "AM",
				pm: "PM",
				midnight: "midnight",
				noon: "noon",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			},
			wide: {
				am: "a.m.",
				pm: "p.m.",
				midnight: "midnight",
				noon: "noon",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			}
		},
		defaultFormattingWidth: "wide"
	})
};
// node_modules/date-fns/locale/_lib/buildMatchFn.js
function kc(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? jc(s, (e) => e.test(o)) : Ac(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
function Ac(e, t) {
	for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function jc(e, t) {
	for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
// node_modules/date-fns/locale/_lib/buildMatchPatternFn.js
function Mc(e) {
	return (t, n = {}) => {
		let r = t.match(e.matchPattern);
		if (!r) return null;
		let i = r[0], a = t.match(e.parsePattern);
		if (!a) return null;
		let o = e.valueCallback ? e.valueCallback(a[0]) : a[0];
		o = n.valueCallback ? n.valueCallback(o) : o;
		let s = t.slice(i.length);
		return {
			value: o,
			rest: s
		};
	};
}
// node_modules/date-fns/locale/en-US.js
var Nc = {
	code: "en-US",
	formatDistance: Cc,
	formatLong: Tc,
	formatRelative: Dc,
	localize: Oc,
	match: {
		ordinalNumber: Mc({
			matchPattern: /^(\d+)(th|st|nd|rd)?/i,
			parsePattern: /\d+/i,
			valueCallback: (e) => parseInt(e, 10)
		}),
		era: kc({
			matchPatterns: {
				narrow: /^(b|a)/i,
				abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
				wide: /^(before christ|before common era|anno domini|common era)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [/^b/i, /^(a|c)/i] },
			defaultParseWidth: "any"
		}),
		quarter: kc({
			matchPatterns: {
				narrow: /^[1234]/i,
				abbreviated: /^q[1234]/i,
				wide: /^[1234](th|st|nd|rd)? quarter/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [
				/1/i,
				/2/i,
				/3/i,
				/4/i
			] },
			defaultParseWidth: "any",
			valueCallback: (e) => e + 1
		}),
		month: kc({
			matchPatterns: {
				narrow: /^[jfmasond]/i,
				abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
				wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: {
				narrow: [
					/^j/i,
					/^f/i,
					/^m/i,
					/^a/i,
					/^m/i,
					/^j/i,
					/^j/i,
					/^a/i,
					/^s/i,
					/^o/i,
					/^n/i,
					/^d/i
				],
				any: [
					/^ja/i,
					/^f/i,
					/^mar/i,
					/^ap/i,
					/^may/i,
					/^jun/i,
					/^jul/i,
					/^au/i,
					/^s/i,
					/^o/i,
					/^n/i,
					/^d/i
				]
			},
			defaultParseWidth: "any"
		}),
		day: kc({
			matchPatterns: {
				narrow: /^[smtwf]/i,
				short: /^(su|mo|tu|we|th|fr|sa)/i,
				abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
				wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: {
				narrow: [
					/^s/i,
					/^m/i,
					/^t/i,
					/^w/i,
					/^t/i,
					/^f/i,
					/^s/i
				],
				any: [
					/^su/i,
					/^m/i,
					/^tu/i,
					/^w/i,
					/^th/i,
					/^f/i,
					/^sa/i
				]
			},
			defaultParseWidth: "any"
		}),
		dayPeriod: kc({
			matchPatterns: {
				narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
				any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
			},
			defaultMatchWidth: "any",
			parsePatterns: { any: {
				am: /^a/i,
				pm: /^p/i,
				midnight: /^mi/i,
				noon: /^no/i,
				morning: /morning/i,
				afternoon: /afternoon/i,
				evening: /evening/i,
				night: /night/i
			} },
			defaultParseWidth: "any"
		})
	},
	options: {
		weekStartsOn: 0,
		firstWeekContainsDate: 1
	}
};
// node_modules/date-fns/getDayOfYear.js
function Pc(e, t) {
	let n = K(e, t?.in);
	return _c(n, xc(n)) + 1;
}
// node_modules/date-fns/getISOWeek.js
function Fc(e, t) {
	let n = K(e, t?.in), r = +fc(n) - vc(n);
	return Math.round(r / sc) + 1;
}
// node_modules/date-fns/getWeekYear.js
function Ic(e, t) {
	let n = K(e, t?.in), r = n.getFullYear(), i = dc(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1, o = G(t?.in || e, 0);
	o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
	let s = q(o, t), c = G(t?.in || e, 0);
	c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
	let l = q(c, t);
	return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
// node_modules/date-fns/startOfWeekYear.js
function Lc(e, t) {
	let n = dc(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, i = Ic(e, t), a = G(t?.in || e, 0);
	return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), q(a, t);
}
// node_modules/date-fns/getWeek.js
function Rc(e, t) {
	let n = K(e, t?.in), r = +q(n, t) - Lc(n, t);
	return Math.round(r / sc) + 1;
}
// node_modules/date-fns/_lib/addLeadingZeros.js
function Y(e, t) {
	return (e < 0 ? "-" : "") + Math.abs(e).toString().padStart(t, "0");
}
// node_modules/date-fns/_lib/format/lightFormatters.js
var X = {
	y(e, t) {
		let n = e.getFullYear(), r = n > 0 ? n : 1 - n;
		return Y(t === "yy" ? r % 100 : r, t.length);
	},
	M(e, t) {
		let n = e.getMonth();
		return t === "M" ? String(n + 1) : Y(n + 1, 2);
	},
	d(e, t) {
		return Y(e.getDate(), t.length);
	},
	a(e, t) {
		let n = e.getHours() / 12 >= 1 ? "pm" : "am";
		switch (t) {
			case "a":
			case "aa": return n.toUpperCase();
			case "aaa": return n;
			case "aaaaa": return n[0];
			default: return n === "am" ? "a.m." : "p.m.";
		}
	},
	h(e, t) {
		return Y(e.getHours() % 12 || 12, t.length);
	},
	H(e, t) {
		return Y(e.getHours(), t.length);
	},
	m(e, t) {
		return Y(e.getMinutes(), t.length);
	},
	s(e, t) {
		return Y(e.getSeconds(), t.length);
	},
	S(e, t) {
		let n = t.length, r = e.getMilliseconds();
		return Y(Math.trunc(r * 10 ** (n - 3)), t.length);
	}
}, Z = {
	am: "am",
	pm: "pm",
	midnight: "midnight",
	noon: "noon",
	morning: "morning",
	afternoon: "afternoon",
	evening: "evening",
	night: "night"
}, zc = {
	G: function(e, t, n) {
		let r = +(e.getFullYear() > 0);
		switch (t) {
			case "G":
			case "GG":
			case "GGG": return n.era(r, { width: "abbreviated" });
			case "GGGGG": return n.era(r, { width: "narrow" });
			default: return n.era(r, { width: "wide" });
		}
	},
	y: function(e, t, n) {
		if (t === "yo") {
			let t = e.getFullYear(), r = t > 0 ? t : 1 - t;
			return n.ordinalNumber(r, { unit: "year" });
		}
		return X.y(e, t);
	},
	Y: function(e, t, n, r) {
		let i = Ic(e, r), a = i > 0 ? i : 1 - i;
		return t === "YY" ? Y(a % 100, 2) : t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : Y(a, t.length);
	},
	R: function(e, t) {
		return Y(pc(e), t.length);
	},
	u: function(e, t) {
		return Y(e.getFullYear(), t.length);
	},
	Q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "Q": return String(r);
			case "QQ": return Y(r, 2);
			case "Qo": return n.ordinalNumber(r, { unit: "quarter" });
			case "QQQ": return n.quarter(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "QQQQQ": return n.quarter(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.quarter(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "q": return String(r);
			case "qq": return Y(r, 2);
			case "qo": return n.ordinalNumber(r, { unit: "quarter" });
			case "qqq": return n.quarter(r, {
				width: "abbreviated",
				context: "standalone"
			});
			case "qqqqq": return n.quarter(r, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.quarter(r, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	M: function(e, t, n) {
		let r = e.getMonth();
		switch (t) {
			case "M":
			case "MM": return X.M(e, t);
			case "Mo": return n.ordinalNumber(r + 1, { unit: "month" });
			case "MMM": return n.month(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "MMMMM": return n.month(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.month(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	L: function(e, t, n) {
		let r = e.getMonth();
		switch (t) {
			case "L": return String(r + 1);
			case "LL": return Y(r + 1, 2);
			case "Lo": return n.ordinalNumber(r + 1, { unit: "month" });
			case "LLL": return n.month(r, {
				width: "abbreviated",
				context: "standalone"
			});
			case "LLLLL": return n.month(r, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.month(r, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	w: function(e, t, n, r) {
		let i = Rc(e, r);
		return t === "wo" ? n.ordinalNumber(i, { unit: "week" }) : Y(i, t.length);
	},
	I: function(e, t, n) {
		let r = Fc(e);
		return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : Y(r, t.length);
	},
	d: function(e, t, n) {
		return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : X.d(e, t);
	},
	D: function(e, t, n) {
		let r = Pc(e);
		return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : Y(r, t.length);
	},
	E: function(e, t, n) {
		let r = e.getDay();
		switch (t) {
			case "E":
			case "EE":
			case "EEE": return n.day(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "EEEEE": return n.day(r, {
				width: "narrow",
				context: "formatting"
			});
			case "EEEEEE": return n.day(r, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	e: function(e, t, n, r) {
		let i = e.getDay(), a = (i - r.weekStartsOn + 8) % 7 || 7;
		switch (t) {
			case "e": return String(a);
			case "ee": return Y(a, 2);
			case "eo": return n.ordinalNumber(a, { unit: "day" });
			case "eee": return n.day(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "eeeee": return n.day(i, {
				width: "narrow",
				context: "formatting"
			});
			case "eeeeee": return n.day(i, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	c: function(e, t, n, r) {
		let i = e.getDay(), a = (i - r.weekStartsOn + 8) % 7 || 7;
		switch (t) {
			case "c": return String(a);
			case "cc": return Y(a, t.length);
			case "co": return n.ordinalNumber(a, { unit: "day" });
			case "ccc": return n.day(i, {
				width: "abbreviated",
				context: "standalone"
			});
			case "ccccc": return n.day(i, {
				width: "narrow",
				context: "standalone"
			});
			case "cccccc": return n.day(i, {
				width: "short",
				context: "standalone"
			});
			default: return n.day(i, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	i: function(e, t, n) {
		let r = e.getDay(), i = r === 0 ? 7 : r;
		switch (t) {
			case "i": return String(i);
			case "ii": return Y(i, t.length);
			case "io": return n.ordinalNumber(i, { unit: "day" });
			case "iii": return n.day(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "iiiii": return n.day(r, {
				width: "narrow",
				context: "formatting"
			});
			case "iiiiii": return n.day(r, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	a: function(e, t, n) {
		let r = e.getHours() / 12 >= 1 ? "pm" : "am";
		switch (t) {
			case "a":
			case "aa": return n.dayPeriod(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "aaa": return n.dayPeriod(r, {
				width: "abbreviated",
				context: "formatting"
			}).toLowerCase();
			case "aaaaa": return n.dayPeriod(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	b: function(e, t, n) {
		let r = e.getHours(), i;
		switch (i = r === 12 ? Z.noon : r === 0 ? Z.midnight : r / 12 >= 1 ? "pm" : "am", t) {
			case "b":
			case "bb": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "bbb": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			}).toLowerCase();
			case "bbbbb": return n.dayPeriod(i, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	B: function(e, t, n) {
		let r = e.getHours(), i;
		switch (i = r >= 17 ? Z.evening : r >= 12 ? Z.afternoon : r >= 4 ? Z.morning : Z.night, t) {
			case "B":
			case "BB":
			case "BBB": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "BBBBB": return n.dayPeriod(i, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	h: function(e, t, n) {
		if (t === "ho") {
			let t = e.getHours() % 12;
			return t === 0 && (t = 12), n.ordinalNumber(t, { unit: "hour" });
		}
		return X.h(e, t);
	},
	H: function(e, t, n) {
		return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : X.H(e, t);
	},
	K: function(e, t, n) {
		let r = e.getHours() % 12;
		return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : Y(r, t.length);
	},
	k: function(e, t, n) {
		let r = e.getHours();
		return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : Y(r, t.length);
	},
	m: function(e, t, n) {
		return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : X.m(e, t);
	},
	s: function(e, t, n) {
		return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : X.s(e, t);
	},
	S: function(e, t) {
		return X.S(e, t);
	},
	X: function(e, t, n) {
		let r = e.getTimezoneOffset();
		if (r === 0) return "Z";
		switch (t) {
			case "X": return Vc(r);
			case "XXXX":
			case "XX": return Q(r);
			default: return Q(r, ":");
		}
	},
	x: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "x": return Vc(r);
			case "xxxx":
			case "xx": return Q(r);
			default: return Q(r, ":");
		}
	},
	O: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "O":
			case "OO":
			case "OOO": return "GMT" + Bc(r, ":");
			default: return "GMT" + Q(r, ":");
		}
	},
	z: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "z":
			case "zz":
			case "zzz": return "GMT" + Bc(r, ":");
			default: return "GMT" + Q(r, ":");
		}
	},
	t: function(e, t, n) {
		return Y(Math.trunc(e / 1e3), t.length);
	},
	T: function(e, t, n) {
		return Y(+e, t.length);
	}
};
function Bc(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), a = r % 60;
	return a === 0 ? n + String(i) : n + String(i) + t + Y(a, 2);
}
function Vc(e, t) {
	return e % 60 == 0 ? (e > 0 ? "-" : "+") + Y(Math.abs(e) / 60, 2) : Q(e, t);
}
function Q(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Y(Math.trunc(r / 60), 2), a = Y(r % 60, 2);
	return n + i + t + a;
}
// node_modules/date-fns/_lib/format/longFormatters.js
var Hc = (e, t) => {
	switch (e) {
		case "P": return t.date({ width: "short" });
		case "PP": return t.date({ width: "medium" });
		case "PPP": return t.date({ width: "long" });
		default: return t.date({ width: "full" });
	}
}, Uc = (e, t) => {
	switch (e) {
		case "p": return t.time({ width: "short" });
		case "pp": return t.time({ width: "medium" });
		case "ppp": return t.time({ width: "long" });
		default: return t.time({ width: "full" });
	}
}, Wc = {
	p: Uc,
	P: (e, t) => {
		let n = e.match(/(P+)(p+)?/) || [], r = n[1], i = n[2];
		if (!i) return Hc(e, t);
		let a;
		switch (r) {
			case "P":
				a = t.dateTime({ width: "short" });
				break;
			case "PP":
				a = t.dateTime({ width: "medium" });
				break;
			case "PPP":
				a = t.dateTime({ width: "long" });
				break;
			default: a = t.dateTime({ width: "full" });
		}
		return a.replace("{{date}}", Hc(r, t)).replace("{{time}}", Uc(i, t));
	}
}, Gc = /^D+$/, Kc = /^Y+$/, qc = [
	"D",
	"DD",
	"YY",
	"YYYY"
];
function Jc(e) {
	return Gc.test(e);
}
function Yc(e) {
	return Kc.test(e);
}
function Xc(e, t, n) {
	let r = Zc(e, t, n);
	if (console.warn(r), qc.includes(e)) throw RangeError(r);
}
function Zc(e, t, n) {
	let r = e[0] === "Y" ? "years" : "days of the month";
	return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
// node_modules/date-fns/format.js
var Qc = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, $c = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, el = /^'([^]*?)'?$/, tl = /''/g, nl = /[a-zA-Z]/;
function rl(e, t, n) {
	let r = dc(), i = n?.locale ?? r.locale ?? Nc, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, o = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, s = K(e, n?.in);
	if (!bc(s)) throw RangeError("Invalid time value");
	let c = t.match($c).map((e) => {
		let t = e[0];
		return t === "p" || t === "P" ? (0, Wc[t])(e, i.formatLong) : e;
	}).join("").match(Qc).map((e) => {
		if (e === "''") return {
			isToken: !1,
			value: "'"
		};
		let t = e[0];
		if (t === "'") return {
			isToken: !1,
			value: il(e)
		};
		if (zc[t]) return {
			isToken: !0,
			value: e
		};
		if (t.match(nl)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
		return {
			isToken: !1,
			value: e
		};
	});
	i.localize.preprocessor && (c = i.localize.preprocessor(s, c));
	let l = {
		firstWeekContainsDate: a,
		weekStartsOn: o,
		locale: i
	};
	return c.map((r) => {
		if (!r.isToken) return r.value;
		let a = r.value;
		return (!n?.useAdditionalWeekYearTokens && Yc(a) || !n?.useAdditionalDayOfYearTokens && Jc(a)) && Xc(a, t, String(e)), (0, zc[a[0]])(s, a, i.localize, l);
	}).join("");
}
function il(e) {
	let t = e.match(el);
	return t ? t[1].replace(tl, "'") : e;
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/ValidatorService-lHzftwEi.mjs
function al(e = /* @__PURE__ */ z()) {
	return /* @__PURE__ */ W(/* @__PURE__ */ z(), /* @__PURE__ */ I((e) => Array.isArray(e) ? e : [e]), /* @__PURE__ */ B(e));
}
al.number = () => al(/* @__PURE__ */ V());
function ol() {
	return /* @__PURE__ */ W(/* @__PURE__ */ H(), /* @__PURE__ */ I((e) => e));
}
ol.milliseconds = () => /* @__PURE__ */ W(ol(), /* @__PURE__ */ I(oc)), ol.futureDate = () => /* @__PURE__ */ W(ol(), /* @__PURE__ */ I(oc), /* @__PURE__ */ I((e) => new Date(Date.now() + e)));
var sl = () => /* @__PURE__ */ W(/* @__PURE__ */ U([/* @__PURE__ */ H(), /* @__PURE__ */ V()]), /* @__PURE__ */ I(Number), /* @__PURE__ */ ci()), cl = () => /* @__PURE__ */ W(/* @__PURE__ */ U([/* @__PURE__ */ H(), /* @__PURE__ */ Ao()]), /* @__PURE__ */ I((e) => e === !0 || e === "true")), ll = () => /* @__PURE__ */ W(/* @__PURE__ */ U([/* @__PURE__ */ H(), /* @__PURE__ */ No()]), /* @__PURE__ */ I((e) => e instanceof Date ? e : new Date(e)), /* @__PURE__ */ I((e) => e && rl(e, "yyyy-MM-dd"))), ul = () => /* @__PURE__ */ W(/* @__PURE__ */ U([/* @__PURE__ */ H(), /* @__PURE__ */ No()]), /* @__PURE__ */ I((e) => e && (e === "null" ? null : (typeof e == "string" && (e = new Date(e)), rl(e, "yyyy-MM-dd HH:mm"))))), dl = (e = /* @__PURE__ */ z()) => /* @__PURE__ */ W(/* @__PURE__ */ U([/* @__PURE__ */ H(), /* @__PURE__ */ B(/* @__PURE__ */ H())]), /* @__PURE__ */ I((e) => Array.isArray(e) ? e : e.split(",")), /* @__PURE__ */ B(e)), fl = () => /* @__PURE__ */ W(/* @__PURE__ */ U([
	/* @__PURE__ */ H(),
	/* @__PURE__ */ V(),
	/* @__PURE__ */ B(/* @__PURE__ */ H()),
	/* @__PURE__ */ B(/* @__PURE__ */ V())
]), /* @__PURE__ */ I((e) => Array.isArray(e) ? e.map(Number) : typeof e == "string" ? e.split(",").map(Number) : [Number(e)]), /* @__PURE__ */ I((e) => e.map(Number))), pl = () => /* @__PURE__ */ W(/* @__PURE__ */ U([/* @__PURE__ */ H(), /* @__PURE__ */ ys(/* @__PURE__ */ H(), /* @__PURE__ */ z())]), /* @__PURE__ */ I((e) => typeof e == "string" ? sn(e) : e), /* @__PURE__ */ I((e) => {
	let t = {};
	for (let n in e) gt(t, n, yt(e, n));
	return t;
}));
function $() {
	return pl();
}
$.number = sl, $.boolean = cl, $.date = ll, $.datetime = ul, $.array = dl, $.arrayNumber = fl, $.object = pl;
var ml = () => /* @__PURE__ */ W(/* @__PURE__ */ H(), /* @__PURE__ */ I((e) => {
	let t = e.split(/[;\n]/).filter(Boolean).filter((e) => e.includes("=")).map((e) => e.trim().split("=")), n = Object.fromEntries(t), r = {};
	for (let [e, t] of Object.entries(n)) {
		let n = t;
		t.startsWith("bool:") && (n = t.replace("bool:", "").trim() === "true"), gt(r, e, n);
	}
	return r;
})), hl = (e = {}) => /* @__PURE__ */ ds({
	page: /* @__PURE__ */ hs($.number(), 1),
	limit: /* @__PURE__ */ hs($.number(), e.maxLimit || 100),
	orderBy: /* @__PURE__ */ ls(e.orderFields ? $.array(/* @__PURE__ */ _s(e.orderFields)) : $.array(/* @__PURE__ */ H()), []),
	orderDirection: /* @__PURE__ */ ls($.array(/* @__PURE__ */ U([/* @__PURE__ */ Go("asc"), /* @__PURE__ */ Go("desc")])), [])
});
function gl(e = {}) {
	return hl(e);
}
gl.base = hl;
var _l = /* @__PURE__ */ ln({
	array: () => al,
	arrayNumber: () => fl,
	base: () => hl,
	boolean: () => cl,
	date: () => ll,
	datetime: () => ul,
	keyValue: () => ml,
	ms: () => ol,
	number: () => sl,
	object: () => pl,
	pagination: () => gl,
	url: () => $
}), vl = class {
	static __container_entry_key = "ValidatorService";
	v = {
		...un,
		extras: _l
	};
	create(e) {
		return e(this.v);
	}
	validate(e, t) {
		let { output: n, issues: r, success: i } = /* @__PURE__ */ ec(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ ho(r), t = [];
			e.root && t.push(...e.root), e.nested && Object.entries(e.nested).forEach((e) => {
				let [n, r] = e;
				t.push(...r.map((e) => `${n}: ${e}`));
			});
			let n = new _t(t.length ? t.join(", ") : "Validation failed", 422);
			throw n.name = "ValidationError", Object.assign(n, { messages: t }), n;
		}
		return n;
	}
	async validateAsync(e, t) {
		let { output: n, issues: r, success: i } = await /* @__PURE__ */ tc(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ Error("Validation failed"), t = /* @__PURE__ */ ho(r), n = {
				...t.root,
				...t.nested
			};
			throw Object.assign(e, { details: n }), e;
		}
		return n;
	}
	isValid(e, t) {
		let { success: n } = /* @__PURE__ */ ec(typeof t == "function" ? t(this.v) : t, e);
		return n;
	}
};
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/compose.mjs
function yl(...e) {
	return e.reduce((e, t) => t(e), class {});
}
// node_modules/@sidekick-coder/zenith-kit/dist/shared/facades/validator.mjs
var bl = new vl();
bl.v;
// node_modules/@sidekick-coder/zenith-kit/dist/shared/mixins/BaseEntityMixin.mjs
function xl(e) {
	return class extends e {
		static from(t) {
			let n = typeof this == "function" ? this : e, r = new n(), i = { ...t };
			return typeof n?.parse == "function" && (i = n.parse(t)), typeof this?.parse == "function" && (i = this.parse(t)), Object.assign(r, i), r;
		}
		merge(e) {
			return Object.assign(this, e), this;
		}
	};
}
yl(xl);
export { xt as i, zt as n, Ct as r, bl as t };

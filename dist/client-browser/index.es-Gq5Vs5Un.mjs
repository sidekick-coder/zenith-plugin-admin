import { n as e } from "./shared-DaItbAM8.mjs";
import { computed as t, defineComponent as n, getCurrentInstance as r, getCurrentScope as i, h as a, hasInjectionContext as o, inject as s, isRef as c, nextTick as l, onActivated as u, onBeforeUnmount as d, onDeactivated as f, onMounted as p, onScopeDispose as m, onUnmounted as h, provide as g, ref as _, shallowRef as v, toValue as y, watch as b, watchEffect as x } from "vue";
import { createMemoryHistory as S, createRouter as C, createWebHistory as w, useRoute as T } from "vue-router";
import { cleanupNonNestedPath as E, isNotNestedPath as ee, useForm as D } from "vee-validate";
// node_modules/@sidekick-coder/zenith-kit/dist/client/index.es.js
var O = Object.create, k = Object.defineProperty, A = Object.getOwnPropertyDescriptor, j = Object.getOwnPropertyNames, te = Object.getPrototypeOf, ne = Object.prototype.hasOwnProperty, M = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), N = (e, t) => {
	let n = {};
	for (var r in e) k(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || k(n, Symbol.toStringTag, { value: "Module" }), n;
}, re = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = j(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !ne.call(e, s) && s !== n && k(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = A(t, s)) || r.enumerable
	});
	return e;
}, ie = (e, t, n) => (n = e == null ? {} : O(te(e)), re(t || !e || !e.__esModule || !ne.call(e, "default") ? k(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), ae = class extends e {
	async addSource(e) {
		for (let [t, n] of Object.entries(e.files)) {
			let r = n;
			typeof r == "function" && (r = await r()), r.default && (r = r.default), !r || typeof r != "object" || !r.event || !r.listener ? this.logger.warn("invalid emmitter listener", {
				name: t,
				source: e.id,
				module: n
			}) : this.on(r.event, r.listener, r.options);
		}
	}
}, oe = /* @__PURE__ */ M(((e, t) => {
	t.exports = TypeError;
})), P = /* @__PURE__ */ M(((e, t) => {
	t.exports = {};
})), F = /* @__PURE__ */ M(((e, t) => {
	var n = typeof Map == "function" && Map.prototype, r = Object.getOwnPropertyDescriptor && n ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null, i = n && r && typeof r.get == "function" ? r.get : null, a = n && Map.prototype.forEach, o = typeof Set == "function" && Set.prototype, s = Object.getOwnPropertyDescriptor && o ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null, c = o && s && typeof s.get == "function" ? s.get : null, l = o && Set.prototype.forEach, u = typeof WeakMap == "function" && WeakMap.prototype ? WeakMap.prototype.has : null, d = typeof WeakSet == "function" && WeakSet.prototype ? WeakSet.prototype.has : null, f = typeof WeakRef == "function" && WeakRef.prototype ? WeakRef.prototype.deref : null, p = Boolean.prototype.valueOf, m = Object.prototype.toString, h = Function.prototype.toString, g = String.prototype.match, _ = String.prototype.slice, v = String.prototype.replace, y = String.prototype.toUpperCase, b = String.prototype.toLowerCase, x = RegExp.prototype.test, S = Array.prototype.concat, C = Array.prototype.join, w = Array.prototype.slice, T = Math.floor, E = typeof BigInt == "function" ? BigInt.prototype.valueOf : null, ee = Object.getOwnPropertySymbols, D = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? Symbol.prototype.toString : null, O = typeof Symbol == "function" && typeof Symbol.iterator == "object", k = typeof Symbol == "function" && Symbol.toStringTag ? Symbol.toStringTag : null, A = Object.prototype.propertyIsEnumerable, j = (typeof Reflect == "function" ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function(e) {
		return e.__proto__;
	} : null);
	function te(e, t) {
		if (e === 1e400 || e === -1e400 || e !== e || e && e > -1e3 && e < 1e3 || x.call(/e/, t)) return t;
		var n = /[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;
		if (typeof e == "number") {
			var r = e < 0 ? -T(-e) : T(e);
			if (r !== e) {
				var i = String(r), a = _.call(t, i.length + 1);
				return v.call(i, n, "$&_") + "." + v.call(v.call(a, /([0-9]{3})/g, "$&_"), /_$/, "");
			}
		}
		return v.call(t, n, "$&_");
	}
	var ne = P(), M = ne.custom, N = pe(M) ? M : null, re = {
		__proto__: null,
		double: "\"",
		single: "'"
	}, ie = {
		__proto__: null,
		double: /(["\\])/g,
		single: /(['\\])/g
	};
	t.exports = function e(t, n, r, o) {
		var s = n || {};
		if (ge(s, "quoteStyle") && !ge(re, s.quoteStyle)) throw TypeError("option \"quoteStyle\" must be \"single\" or \"double\"");
		if (ge(s, "maxStringLength") && (typeof s.maxStringLength == "number" ? s.maxStringLength < 0 && s.maxStringLength !== 1e400 : s.maxStringLength !== null)) throw TypeError("option \"maxStringLength\", if provided, must be a positive integer, Infinity, or `null`");
		var u = !ge(s, "customInspect") || s.customInspect;
		if (typeof u != "boolean" && u !== "symbol") throw TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
		if (ge(s, "indent") && s.indent !== null && s.indent !== "	" && !(parseInt(s.indent, 10) === s.indent && s.indent > 0)) throw TypeError("option \"indent\" must be \"\\t\", an integer > 0, or `null`");
		if (ge(s, "numericSeparator") && typeof s.numericSeparator != "boolean") throw TypeError("option \"numericSeparator\", if provided, must be `true` or `false`");
		var d = s.numericSeparator;
		if (t === void 0) return "undefined";
		if (t === null) return "null";
		if (typeof t == "boolean") return t ? "true" : "false";
		if (typeof t == "string") return Ee(t, s);
		if (typeof t == "number") {
			if (t === 0) return 1e400 / t > 0 ? "0" : "-0";
			var f = String(t);
			return d ? te(t, f) : f;
		}
		if (typeof t == "bigint") {
			var m = String(t) + "n";
			return d ? te(t, m) : m;
		}
		var h = s.depth === void 0 ? 5 : s.depth;
		if (r === void 0 && (r = 0), r >= h && h > 0 && typeof t == "object") return se(t) ? "[Array]" : "[Object]";
		var g = Me(s, r);
		if (o === void 0) o = [];
		else if (ye(o, t) >= 0) return "[Circular]";
		function y(t, n, i) {
			if (n && (o = w.call(o), o.push(n)), i) {
				var a = { depth: s.depth };
				return ge(s, "quoteStyle") && (a.quoteStyle = s.quoteStyle), e(t, a, r + 1, o);
			}
			return e(t, s, r + 1, o);
		}
		if (typeof t == "function" && !I(t)) {
			var x = ve(t), T = Pe(t, y);
			return "[Function" + (x ? ": " + x : " (anonymous)") + "]" + (T.length > 0 ? " { " + C.call(T, ", ") + " }" : "");
		}
		if (pe(t)) {
			var ee = O ? v.call(String(t), /^(Symbol\(.*\))_[^)]*$/, "$1") : D.call(t);
			return typeof t == "object" && !O ? Oe(ee) : ee;
		}
		if (Te(t)) {
			for (var M = "<" + b.call(String(t.nodeName)), ie = t.attributes || [], P = 0; P < ie.length; P++) M += " " + ie[P].name + "=" + ae(oe(ie[P].value), "double", s);
			return M += ">", t.childNodes && t.childNodes.length && (M += "..."), M += "</" + b.call(String(t.nodeName)) + ">", M;
		}
		if (se(t)) {
			if (t.length === 0) return "[]";
			var F = Pe(t, y);
			return g && !je(F) ? "[" + Ne(F, g) + "]" : "[ " + C.call(F, ", ") + " ]";
		}
		if (le(t)) {
			var he = Pe(t, y);
			return !("cause" in Error.prototype) && "cause" in t && !A.call(t, "cause") ? "{ [" + String(t) + "] " + C.call(S.call("[cause]: " + y(t.cause), he), ", ") + " }" : he.length === 0 ? "[" + String(t) + "]" : "{ [" + String(t) + "] " + C.call(he, ", ") + " }";
		}
		if (typeof t == "object" && u) {
			if (N && typeof t[N] == "function" && ne) return ne(t, { depth: h - r });
			if (u !== "symbol" && typeof t.inspect == "function") return t.inspect();
		}
		if (be(t)) {
			var De = [];
			return a && a.call(t, function(e, n) {
				De.push(y(n, t, !0) + " => " + y(e, t));
			}), Ae("Map", i.call(t), De, g);
		}
		if (Ce(t)) {
			var Fe = [];
			return l && l.call(t, function(e) {
				Fe.push(y(e, t));
			}), Ae("Set", c.call(t), Fe, g);
		}
		if (xe(t)) return ke("WeakMap");
		if (we(t)) return ke("WeakSet");
		if (Se(t)) return ke("WeakRef");
		if (de(t)) return Oe(y(Number(t)));
		if (me(t)) return Oe(y(E.call(t)));
		if (fe(t)) return Oe(p.call(t));
		if (ue(t)) return Oe(y(String(t)));
		if (typeof window < "u" && t === window) return "{ [object Window] }";
		if (typeof globalThis < "u" && t === globalThis || typeof global < "u" && t === global) return "{ [object globalThis] }";
		if (!ce(t) && !I(t)) {
			var Ie = Pe(t, y), Le = j ? j(t) === Object.prototype : t instanceof Object || t.constructor === Object, Re = t instanceof Object ? "" : "null prototype", ze = !Le && k && Object(t) === t && k in t ? _.call(_e(t), 8, -1) : Re ? "Object" : "", Be = (Le || typeof t.constructor != "function" ? "" : t.constructor.name ? t.constructor.name + " " : "") + (ze || Re ? "[" + C.call(S.call([], ze || [], Re || []), ": ") + "] " : "");
			return Ie.length === 0 ? Be + "{}" : g ? Be + "{" + Ne(Ie, g) + "}" : Be + "{ " + C.call(Ie, ", ") + " }";
		}
		return String(t);
	};
	function ae(e, t, n) {
		var r = re[n.quoteStyle || t];
		return r + e + r;
	}
	function oe(e) {
		return v.call(String(e), /"/g, "&quot;");
	}
	function F(e) {
		return !k || !(typeof e == "object" && (k in e || e[k] !== void 0));
	}
	function se(e) {
		return _e(e) === "[object Array]" && F(e);
	}
	function ce(e) {
		return _e(e) === "[object Date]" && F(e);
	}
	function I(e) {
		return _e(e) === "[object RegExp]" && F(e);
	}
	function le(e) {
		return _e(e) === "[object Error]" && F(e);
	}
	function ue(e) {
		return _e(e) === "[object String]" && F(e);
	}
	function de(e) {
		return _e(e) === "[object Number]" && F(e);
	}
	function fe(e) {
		return _e(e) === "[object Boolean]" && F(e);
	}
	function pe(e) {
		if (O) return e && typeof e == "object" && e instanceof Symbol;
		if (typeof e == "symbol") return !0;
		if (!e || typeof e != "object" || !D) return !1;
		try {
			return D.call(e), !0;
		} catch {}
		return !1;
	}
	function me(e) {
		if (!e || typeof e != "object" || !E) return !1;
		try {
			return E.call(e), !0;
		} catch {}
		return !1;
	}
	var he = Object.prototype.hasOwnProperty || function(e) {
		return e in this;
	};
	function ge(e, t) {
		return he.call(e, t);
	}
	function _e(e) {
		return m.call(e);
	}
	function ve(e) {
		if (e.name) return e.name;
		var t = g.call(h.call(e), /^function\s*([\w$]+)/);
		return t ? t[1] : null;
	}
	function ye(e, t) {
		if (e.indexOf) return e.indexOf(t);
		for (var n = 0, r = e.length; n < r; n++) if (e[n] === t) return n;
		return -1;
	}
	function be(e) {
		if (!i || !e || typeof e != "object") return !1;
		try {
			i.call(e);
			try {
				c.call(e);
			} catch {
				return !0;
			}
			return e instanceof Map;
		} catch {}
		return !1;
	}
	function xe(e) {
		if (!u || !e || typeof e != "object") return !1;
		try {
			u.call(e, u);
			try {
				d.call(e, d);
			} catch {
				return !0;
			}
			return e instanceof WeakMap;
		} catch {}
		return !1;
	}
	function Se(e) {
		if (!f || !e || typeof e != "object") return !1;
		try {
			return f.call(e), !0;
		} catch {}
		return !1;
	}
	function Ce(e) {
		if (!c || !e || typeof e != "object") return !1;
		try {
			c.call(e);
			try {
				i.call(e);
			} catch {
				return !0;
			}
			return e instanceof Set;
		} catch {}
		return !1;
	}
	function we(e) {
		if (!d || !e || typeof e != "object") return !1;
		try {
			d.call(e, d);
			try {
				u.call(e, u);
			} catch {
				return !0;
			}
			return e instanceof WeakSet;
		} catch {}
		return !1;
	}
	function Te(e) {
		return !e || typeof e != "object" ? !1 : typeof HTMLElement < "u" && e instanceof HTMLElement || typeof e.nodeName == "string" && typeof e.getAttribute == "function";
	}
	function Ee(e, t) {
		if (e.length > t.maxStringLength) {
			var n = e.length - t.maxStringLength, r = "... " + n + " more character" + (n > 1 ? "s" : "");
			return Ee(_.call(e, 0, t.maxStringLength), t) + r;
		}
		var i = ie[t.quoteStyle || "single"];
		return i.lastIndex = 0, ae(v.call(v.call(e, i, "\\$1"), /[\x00-\x1f]/g, De), "single", t);
	}
	function De(e) {
		var t = e.charCodeAt(0), n = {
			8: "b",
			9: "t",
			10: "n",
			12: "f",
			13: "r"
		}[t];
		return n ? "\\" + n : "\\x" + (t < 16 ? "0" : "") + y.call(t.toString(16));
	}
	function Oe(e) {
		return "Object(" + e + ")";
	}
	function ke(e) {
		return e + " { ? }";
	}
	function Ae(e, t, n, r) {
		var i = r ? Ne(n, r) : C.call(n, ", ");
		return e + " (" + t + ") {" + i + "}";
	}
	function je(e) {
		for (var t = 0; t < e.length; t++) if (ye(e[t], "\n") >= 0) return !1;
		return !0;
	}
	function Me(e, t) {
		var n;
		if (e.indent === "	") n = "	";
		else if (typeof e.indent == "number" && e.indent > 0) n = C.call(Array(e.indent + 1), " ");
		else return null;
		return {
			base: n,
			prev: C.call(Array(t + 1), n)
		};
	}
	function Ne(e, t) {
		if (e.length === 0) return "";
		var n = "\n" + t.prev + t.base;
		return n + C.call(e, "," + n) + "\n" + t.prev;
	}
	function Pe(e, t) {
		var n = se(e), r = [];
		if (n) {
			r.length = e.length;
			for (var i = 0; i < e.length; i++) r[i] = ge(e, i) ? t(e[i], e) : "";
		}
		var a = typeof ee == "function" ? ee(e) : [], o;
		if (O) {
			o = {};
			for (var s = 0; s < a.length; s++) o["$" + a[s]] = a[s];
		}
		for (var c in e) ge(e, c) && (n && String(Number(c)) === c && c < e.length || O && o["$" + c] instanceof Symbol || (x.call(/[^\w$]/, c) ? r.push(t(c, e) + ": " + t(e[c], e)) : r.push(c + ": " + t(e[c], e))));
		if (typeof ee == "function") for (var l = 0; l < a.length; l++) A.call(e, a[l]) && r.push("[" + t(a[l]) + "]: " + t(e[a[l]], e));
		return r;
	}
})), se = /* @__PURE__ */ M(((e, t) => {
	var n = F(), r = oe(), i = function(e, t, n) {
		for (var r = e, i; (i = r.next) != null; r = i) if (i.key === t) return r.next = i.next, n || (i.next = e.next, e.next = i), i;
	}, a = function(e, t) {
		if (e) {
			var n = i(e, t);
			return n && n.value;
		}
	}, o = function(e, t, n) {
		var r = i(e, t);
		r ? r.value = n : e.next = {
			key: t,
			next: e.next,
			value: n
		};
	}, s = function(e, t) {
		return e ? !!i(e, t) : !1;
	}, c = function(e, t) {
		if (e) return i(e, t, !0);
	};
	t.exports = function() {
		var e, t = {
			assert: function(e) {
				if (!t.has(e)) throw new r("Side channel does not contain " + n(e));
			},
			delete: function(t) {
				var n = c(e, t);
				return n && e && !e.next && (e = void 0), !!n;
			},
			get: function(t) {
				return a(e, t);
			},
			has: function(t) {
				return s(e, t);
			},
			set: function(t, n) {
				e ||= { next: void 0 }, o(e, t, n);
			}
		};
		return t;
	};
})), ce = /* @__PURE__ */ M(((e, t) => {
	t.exports = Object;
})), I = /* @__PURE__ */ M(((e, t) => {
	t.exports = Error;
})), le = /* @__PURE__ */ M(((e, t) => {
	t.exports = EvalError;
})), ue = /* @__PURE__ */ M(((e, t) => {
	t.exports = RangeError;
})), de = /* @__PURE__ */ M(((e, t) => {
	t.exports = ReferenceError;
})), fe = /* @__PURE__ */ M(((e, t) => {
	t.exports = SyntaxError;
})), pe = /* @__PURE__ */ M(((e, t) => {
	t.exports = URIError;
})), me = /* @__PURE__ */ M(((e, t) => {
	t.exports = Math.abs;
})), he = /* @__PURE__ */ M(((e, t) => {
	t.exports = Math.floor;
})), ge = /* @__PURE__ */ M(((e, t) => {
	t.exports = Math.max;
})), _e = /* @__PURE__ */ M(((e, t) => {
	t.exports = Math.min;
})), ve = /* @__PURE__ */ M(((e, t) => {
	t.exports = Math.pow;
})), ye = /* @__PURE__ */ M(((e, t) => {
	t.exports = Math.round;
})), be = /* @__PURE__ */ M(((e, t) => {
	t.exports = Number.isNaN || function(e) {
		return e !== e;
	};
})), xe = /* @__PURE__ */ M(((e, t) => {
	var n = be();
	t.exports = function(e) {
		return n(e) || e === 0 ? e : e < 0 ? -1 : 1;
	};
})), Se = /* @__PURE__ */ M(((e, t) => {
	t.exports = Object.getOwnPropertyDescriptor;
})), Ce = /* @__PURE__ */ M(((e, t) => {
	var n = Se();
	if (n) try {
		n([], "length");
	} catch {
		n = null;
	}
	t.exports = n;
})), we = /* @__PURE__ */ M(((e, t) => {
	var n = Object.defineProperty || !1;
	if (n) try {
		n({}, "a", { value: 1 });
	} catch {
		n = !1;
	}
	t.exports = n;
})), Te = /* @__PURE__ */ M(((e, t) => {
	t.exports = function() {
		if (typeof Symbol != "function" || typeof Object.getOwnPropertySymbols != "function") return !1;
		if (typeof Symbol.iterator == "symbol") return !0;
		var e = {}, t = Symbol("test"), n = Object(t);
		if (typeof t == "string" || Object.prototype.toString.call(t) !== "[object Symbol]" || Object.prototype.toString.call(n) !== "[object Symbol]") return !1;
		var r = 42;
		for (var i in e[t] = r, e) return !1;
		if (typeof Object.keys == "function" && Object.keys(e).length !== 0 || typeof Object.getOwnPropertyNames == "function" && Object.getOwnPropertyNames(e).length !== 0) return !1;
		var a = Object.getOwnPropertySymbols(e);
		if (a.length !== 1 || a[0] !== t || !Object.prototype.propertyIsEnumerable.call(e, t)) return !1;
		if (typeof Object.getOwnPropertyDescriptor == "function") {
			var o = Object.getOwnPropertyDescriptor(e, t);
			if (o.value !== r || o.enumerable !== !0) return !1;
		}
		return !0;
	};
})), Ee = /* @__PURE__ */ M(((e, t) => {
	var n = typeof Symbol < "u" && Symbol, r = Te();
	t.exports = function() {
		return typeof n != "function" || typeof Symbol != "function" || typeof n("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : r();
	};
})), De = /* @__PURE__ */ M(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect.getPrototypeOf || null;
})), Oe = /* @__PURE__ */ M(((e, t) => {
	t.exports = ce().getPrototypeOf || null;
})), ke = /* @__PURE__ */ M(((e, t) => {
	var n = Object.prototype.toString, r = Math.max, i = "[object Function]", a = function(e, t) {
		for (var n = [], r = 0; r < e.length; r += 1) n[r] = e[r];
		for (var i = 0; i < t.length; i += 1) n[i + e.length] = t[i];
		return n;
	}, o = function(e, t) {
		for (var n = [], r = t || 0, i = 0; r < e.length; r += 1, i += 1) n[i] = e[r];
		return n;
	}, s = function(e, t) {
		for (var n = "", r = 0; r < e.length; r += 1) n += e[r], r + 1 < e.length && (n += t);
		return n;
	};
	t.exports = function(e) {
		var t = this;
		if (typeof t != "function" || n.apply(t) !== i) throw TypeError("Function.prototype.bind called on incompatible " + t);
		for (var c = o(arguments, 1), l, u = function() {
			if (this instanceof l) {
				var n = t.apply(this, a(c, arguments));
				return Object(n) === n ? n : this;
			}
			return t.apply(e, a(c, arguments));
		}, d = r(0, t.length - c.length), f = [], p = 0; p < d; p++) f[p] = "$" + p;
		if (l = Function("binder", "return function (" + s(f, ",") + "){ return binder.apply(this,arguments); }")(u), t.prototype) {
			var m = function() {};
			m.prototype = t.prototype, l.prototype = new m(), m.prototype = null;
		}
		return l;
	};
})), Ae = /* @__PURE__ */ M(((e, t) => {
	var n = ke();
	t.exports = Function.prototype.bind || n;
})), je = /* @__PURE__ */ M(((e, t) => {
	t.exports = Function.prototype.call;
})), Me = /* @__PURE__ */ M(((e, t) => {
	t.exports = Function.prototype.apply;
})), Ne = /* @__PURE__ */ M(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect && Reflect.apply;
})), Pe = /* @__PURE__ */ M(((e, t) => {
	var n = Ae(), r = Me(), i = je();
	t.exports = Ne() || n.call(i, r);
})), Fe = /* @__PURE__ */ M(((e, t) => {
	var n = Ae(), r = oe(), i = je(), a = Pe();
	t.exports = function(e) {
		if (e.length < 1 || typeof e[0] != "function") throw new r("a function is required");
		return a(n, i, e);
	};
})), Ie = /* @__PURE__ */ M(((e, t) => {
	var n = Fe(), r = Ce(), i;
	try {
		i = [].__proto__ === Array.prototype;
	} catch (e) {
		if (!e || typeof e != "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") throw e;
	}
	var a = !!i && r && r(Object.prototype, "__proto__"), o = Object, s = o.getPrototypeOf;
	t.exports = a && typeof a.get == "function" ? n([a.get]) : typeof s == "function" && function(e) {
		return s(e == null ? e : o(e));
	};
})), Le = /* @__PURE__ */ M(((e, t) => {
	var n = De(), r = Oe(), i = Ie();
	t.exports = n ? function(e) {
		return n(e);
	} : r ? function(e) {
		if (!e || typeof e != "object" && typeof e != "function") throw TypeError("getProto: not an object");
		return r(e);
	} : i ? function(e) {
		return i(e);
	} : null;
})), Re = /* @__PURE__ */ M(((e, t) => {
	var n = Function.prototype.call, r = Object.prototype.hasOwnProperty;
	t.exports = Ae().call(n, r);
})), ze = /* @__PURE__ */ M(((e, t) => {
	var n, r = ce(), i = I(), a = le(), o = ue(), s = de(), c = fe(), l = oe(), u = pe(), d = me(), f = he(), p = ge(), m = _e(), h = ve(), g = ye(), _ = xe(), v = Function, y = function(e) {
		try {
			return v("\"use strict\"; return (" + e + ").constructor;")();
		} catch {}
	}, b = Ce(), x = we(), S = function() {
		throw new l();
	}, C = b ? function() {
		try {
			return arguments.callee, S;
		} catch {
			try {
				return b(arguments, "callee").get;
			} catch {
				return S;
			}
		}
	}() : S, w = Ee()(), T = Le(), E = Oe(), ee = De(), D = Me(), O = je(), k = {}, A = typeof Uint8Array > "u" || !T ? n : T(Uint8Array), j = {
		__proto__: null,
		"%AggregateError%": typeof AggregateError > "u" ? n : AggregateError,
		"%Array%": Array,
		"%ArrayBuffer%": typeof ArrayBuffer > "u" ? n : ArrayBuffer,
		"%ArrayIteratorPrototype%": w && T ? T([][Symbol.iterator]()) : n,
		"%AsyncFromSyncIteratorPrototype%": n,
		"%AsyncFunction%": k,
		"%AsyncGenerator%": k,
		"%AsyncGeneratorFunction%": k,
		"%AsyncIteratorPrototype%": k,
		"%Atomics%": typeof Atomics > "u" ? n : Atomics,
		"%BigInt%": typeof BigInt > "u" ? n : BigInt,
		"%BigInt64Array%": typeof BigInt64Array > "u" ? n : BigInt64Array,
		"%BigUint64Array%": typeof BigUint64Array > "u" ? n : BigUint64Array,
		"%Boolean%": Boolean,
		"%DataView%": typeof DataView > "u" ? n : DataView,
		"%Date%": Date,
		"%decodeURI%": decodeURI,
		"%decodeURIComponent%": decodeURIComponent,
		"%encodeURI%": encodeURI,
		"%encodeURIComponent%": encodeURIComponent,
		"%Error%": i,
		"%eval%": eval,
		"%EvalError%": a,
		"%Float16Array%": typeof Float16Array > "u" ? n : Float16Array,
		"%Float32Array%": typeof Float32Array > "u" ? n : Float32Array,
		"%Float64Array%": typeof Float64Array > "u" ? n : Float64Array,
		"%FinalizationRegistry%": typeof FinalizationRegistry > "u" ? n : FinalizationRegistry,
		"%Function%": v,
		"%GeneratorFunction%": k,
		"%Int8Array%": typeof Int8Array > "u" ? n : Int8Array,
		"%Int16Array%": typeof Int16Array > "u" ? n : Int16Array,
		"%Int32Array%": typeof Int32Array > "u" ? n : Int32Array,
		"%isFinite%": isFinite,
		"%isNaN%": isNaN,
		"%IteratorPrototype%": w && T ? T(T([][Symbol.iterator]())) : n,
		"%JSON%": typeof JSON == "object" ? JSON : n,
		"%Map%": typeof Map > "u" ? n : Map,
		"%MapIteratorPrototype%": typeof Map > "u" || !w || !T ? n : T((/* @__PURE__ */ new Map())[Symbol.iterator]()),
		"%Math%": Math,
		"%Number%": Number,
		"%Object%": r,
		"%Object.getOwnPropertyDescriptor%": b,
		"%parseFloat%": parseFloat,
		"%parseInt%": parseInt,
		"%Promise%": typeof Promise > "u" ? n : Promise,
		"%Proxy%": typeof Proxy > "u" ? n : Proxy,
		"%RangeError%": o,
		"%ReferenceError%": s,
		"%Reflect%": typeof Reflect > "u" ? n : Reflect,
		"%RegExp%": RegExp,
		"%Set%": typeof Set > "u" ? n : Set,
		"%SetIteratorPrototype%": typeof Set > "u" || !w || !T ? n : T((/* @__PURE__ */ new Set())[Symbol.iterator]()),
		"%SharedArrayBuffer%": typeof SharedArrayBuffer > "u" ? n : SharedArrayBuffer,
		"%String%": String,
		"%StringIteratorPrototype%": w && T ? T(""[Symbol.iterator]()) : n,
		"%Symbol%": w ? Symbol : n,
		"%SyntaxError%": c,
		"%ThrowTypeError%": C,
		"%TypedArray%": A,
		"%TypeError%": l,
		"%Uint8Array%": typeof Uint8Array > "u" ? n : Uint8Array,
		"%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? n : Uint8ClampedArray,
		"%Uint16Array%": typeof Uint16Array > "u" ? n : Uint16Array,
		"%Uint32Array%": typeof Uint32Array > "u" ? n : Uint32Array,
		"%URIError%": u,
		"%WeakMap%": typeof WeakMap > "u" ? n : WeakMap,
		"%WeakRef%": typeof WeakRef > "u" ? n : WeakRef,
		"%WeakSet%": typeof WeakSet > "u" ? n : WeakSet,
		"%Function.prototype.call%": O,
		"%Function.prototype.apply%": D,
		"%Object.defineProperty%": x,
		"%Object.getPrototypeOf%": E,
		"%Math.abs%": d,
		"%Math.floor%": f,
		"%Math.max%": p,
		"%Math.min%": m,
		"%Math.pow%": h,
		"%Math.round%": g,
		"%Math.sign%": _,
		"%Reflect.getPrototypeOf%": ee
	};
	if (T) try {
		null.error;
	} catch (e) {
		j["%Error.prototype%"] = T(T(e));
	}
	var te = function e(t) {
		var n;
		if (t === "%AsyncFunction%") n = y("async function () {}");
		else if (t === "%GeneratorFunction%") n = y("function* () {}");
		else if (t === "%AsyncGeneratorFunction%") n = y("async function* () {}");
		else if (t === "%AsyncGenerator%") {
			var r = e("%AsyncGeneratorFunction%");
			r && (n = r.prototype);
		} else if (t === "%AsyncIteratorPrototype%") {
			var i = e("%AsyncGenerator%");
			i && T && (n = T(i.prototype));
		}
		return j[t] = n, n;
	}, ne = {
		__proto__: null,
		"%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
		"%ArrayPrototype%": ["Array", "prototype"],
		"%ArrayProto_entries%": [
			"Array",
			"prototype",
			"entries"
		],
		"%ArrayProto_forEach%": [
			"Array",
			"prototype",
			"forEach"
		],
		"%ArrayProto_keys%": [
			"Array",
			"prototype",
			"keys"
		],
		"%ArrayProto_values%": [
			"Array",
			"prototype",
			"values"
		],
		"%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
		"%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
		"%AsyncGeneratorPrototype%": [
			"AsyncGeneratorFunction",
			"prototype",
			"prototype"
		],
		"%BooleanPrototype%": ["Boolean", "prototype"],
		"%DataViewPrototype%": ["DataView", "prototype"],
		"%DatePrototype%": ["Date", "prototype"],
		"%ErrorPrototype%": ["Error", "prototype"],
		"%EvalErrorPrototype%": ["EvalError", "prototype"],
		"%Float32ArrayPrototype%": ["Float32Array", "prototype"],
		"%Float64ArrayPrototype%": ["Float64Array", "prototype"],
		"%FunctionPrototype%": ["Function", "prototype"],
		"%Generator%": ["GeneratorFunction", "prototype"],
		"%GeneratorPrototype%": [
			"GeneratorFunction",
			"prototype",
			"prototype"
		],
		"%Int8ArrayPrototype%": ["Int8Array", "prototype"],
		"%Int16ArrayPrototype%": ["Int16Array", "prototype"],
		"%Int32ArrayPrototype%": ["Int32Array", "prototype"],
		"%JSONParse%": ["JSON", "parse"],
		"%JSONStringify%": ["JSON", "stringify"],
		"%MapPrototype%": ["Map", "prototype"],
		"%NumberPrototype%": ["Number", "prototype"],
		"%ObjectPrototype%": ["Object", "prototype"],
		"%ObjProto_toString%": [
			"Object",
			"prototype",
			"toString"
		],
		"%ObjProto_valueOf%": [
			"Object",
			"prototype",
			"valueOf"
		],
		"%PromisePrototype%": ["Promise", "prototype"],
		"%PromiseProto_then%": [
			"Promise",
			"prototype",
			"then"
		],
		"%Promise_all%": ["Promise", "all"],
		"%Promise_reject%": ["Promise", "reject"],
		"%Promise_resolve%": ["Promise", "resolve"],
		"%RangeErrorPrototype%": ["RangeError", "prototype"],
		"%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
		"%RegExpPrototype%": ["RegExp", "prototype"],
		"%SetPrototype%": ["Set", "prototype"],
		"%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
		"%StringPrototype%": ["String", "prototype"],
		"%SymbolPrototype%": ["Symbol", "prototype"],
		"%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
		"%TypedArrayPrototype%": ["TypedArray", "prototype"],
		"%TypeErrorPrototype%": ["TypeError", "prototype"],
		"%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
		"%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
		"%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
		"%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
		"%URIErrorPrototype%": ["URIError", "prototype"],
		"%WeakMapPrototype%": ["WeakMap", "prototype"],
		"%WeakSetPrototype%": ["WeakSet", "prototype"]
	}, M = Ae(), N = Re(), re = M.call(O, Array.prototype.concat), ie = M.call(D, Array.prototype.splice), ae = M.call(O, String.prototype.replace), P = M.call(O, String.prototype.slice), F = M.call(O, RegExp.prototype.exec), se = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, be = /\\(\\)?/g, Se = function(e) {
		var t = P(e, 0, 1), n = P(e, -1);
		if (t === "%" && n !== "%") throw new c("invalid intrinsic syntax, expected closing `%`");
		if (n === "%" && t !== "%") throw new c("invalid intrinsic syntax, expected opening `%`");
		var r = [];
		return ae(e, se, function(e, t, n, i) {
			r[r.length] = n ? ae(i, be, "$1") : t || e;
		}), r;
	}, Te = function(e, t) {
		var n = e, r;
		if (N(ne, n) && (r = ne[n], n = "%" + r[0] + "%"), N(j, n)) {
			var i = j[n];
			if (i === k && (i = te(n)), i === void 0 && !t) throw new l("intrinsic " + e + " exists, but is not available. Please file an issue!");
			return {
				alias: r,
				name: n,
				value: i
			};
		}
		throw new c("intrinsic " + e + " does not exist!");
	};
	t.exports = function(e, t) {
		if (typeof e != "string" || e.length === 0) throw new l("intrinsic name must be a non-empty string");
		if (arguments.length > 1 && typeof t != "boolean") throw new l("\"allowMissing\" argument must be a boolean");
		if (F(/^%?[^%]*%?$/, e) === null) throw new c("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
		var n = Se(e), r = n.length > 0 ? n[0] : "", i = Te("%" + r + "%", t), a = i.name, o = i.value, s = !1, u = i.alias;
		u && (r = u[0], ie(n, re([0, 1], u)));
		for (var d = 1, f = !0; d < n.length; d += 1) {
			var p = n[d], m = P(p, 0, 1), h = P(p, -1);
			if ((m === "\"" || m === "'" || m === "`" || h === "\"" || h === "'" || h === "`") && m !== h) throw new c("property names with quotes must have matching quotes");
			if (p !== "constructor" && f || (s = !0), r += "." + p, a = "%" + r + "%", N(j, a)) o = j[a];
			else if (o != null) {
				if (!(p in o)) {
					if (!t) throw new l("base intrinsic for " + e + " exists, but the property is not available.");
					return;
				}
				if (b && d + 1 >= n.length) {
					var g = b(o, p);
					f = !!g, o = f && "get" in g && !("originalValue" in g.get) ? g.get : o[p];
				} else f = N(o, p), o = o[p];
				f && !s && (j[a] = o);
			}
		}
		return o;
	};
})), Be = /* @__PURE__ */ M(((e, t) => {
	var n = ze(), r = Fe(), i = r([n("%String.prototype.indexOf%")]);
	t.exports = function(e, t) {
		var a = n(e, !!t);
		return typeof a == "function" && i(e, ".prototype.") > -1 ? r([a]) : a;
	};
})), Ve = /* @__PURE__ */ M(((e, t) => {
	var n = ze(), r = Be(), i = F(), a = oe(), o = n("%Map%", !0), s = r("Map.prototype.get", !0), c = r("Map.prototype.set", !0), l = r("Map.prototype.has", !0), u = r("Map.prototype.delete", !0), d = r("Map.prototype.size", !0);
	t.exports = !!o && function() {
		var e, t = {
			assert: function(e) {
				if (!t.has(e)) throw new a("Side channel does not contain " + i(e));
			},
			delete: function(t) {
				if (e) {
					var n = u(e, t);
					return d(e) === 0 && (e = void 0), n;
				}
				return !1;
			},
			get: function(t) {
				if (e) return s(e, t);
			},
			has: function(t) {
				return e ? l(e, t) : !1;
			},
			set: function(t, n) {
				e ||= new o(), c(e, t, n);
			}
		};
		return t;
	};
})), He = /* @__PURE__ */ M(((e, t) => {
	var n = ze(), r = Be(), i = F(), a = Ve(), o = oe(), s = n("%WeakMap%", !0), c = r("WeakMap.prototype.get", !0), l = r("WeakMap.prototype.set", !0), u = r("WeakMap.prototype.has", !0), d = r("WeakMap.prototype.delete", !0);
	t.exports = s ? function() {
		var e, t, n = {
			assert: function(e) {
				if (!n.has(e)) throw new o("Side channel does not contain " + i(e));
			},
			delete: function(n) {
				if (s && n && (typeof n == "object" || typeof n == "function")) {
					if (e) return d(e, n);
				} else if (a && t) return t.delete(n);
				return !1;
			},
			get: function(n) {
				return s && n && (typeof n == "object" || typeof n == "function") && e ? c(e, n) : t && t.get(n);
			},
			has: function(n) {
				return s && n && (typeof n == "object" || typeof n == "function") && e ? u(e, n) : !!t && t.has(n);
			},
			set: function(n, r) {
				s && n && (typeof n == "object" || typeof n == "function") ? (e ||= new s(), l(e, n, r)) : a && (t ||= a(), t.set(n, r));
			}
		};
		return n;
	} : a;
})), Ue = /* @__PURE__ */ M(((e, t) => {
	var n = oe(), r = F(), i = se(), a = Ve(), o = He() || a || i;
	t.exports = function() {
		var e, t = {
			assert: function(e) {
				if (!t.has(e)) throw new n("Side channel does not contain " + (e && Object(e) === e ? "the given object key" : r(e)));
			},
			delete: function(t) {
				return !!e && e.delete(t);
			},
			get: function(t) {
				return e && e.get(t);
			},
			has: function(t) {
				return !!e && e.has(t);
			},
			set: function(t, n) {
				e ||= o(), e.set(t, n);
			}
		};
		return t;
	};
})), We = /* @__PURE__ */ M(((e, t) => {
	var n = String.prototype.replace, r = /%20/g, i = {
		RFC1738: "RFC1738",
		RFC3986: "RFC3986",
		WHATWG: "WHATWG"
	};
	t.exports = {
		default: i.RFC3986,
		formatters: {
			RFC1738: function(e) {
				return n.call(e, r, "+");
			},
			RFC3986: function(e) {
				return String(e);
			},
			WHATWG: function(e) {
				return n.call(e, r, "+");
			}
		},
		RFC1738: i.RFC1738,
		RFC3986: i.RFC3986,
		WHATWG: i.WHATWG
	};
})), Ge = /* @__PURE__ */ M(((e, t) => {
	var n = We(), r = Ue(), i = we(), a = Object.prototype.hasOwnProperty, o = Array.isArray, s = r(), c = function(e, t) {
		return s.set(e, t), e;
	}, l = function(e) {
		return s.has(e);
	}, u = function(e) {
		return s.get(e);
	}, d = function(e, t) {
		s.set(e, t);
	}, f = r(), p = function(e, t) {
		return f.set(e, t), e;
	}, m = function(e) {
		return f.has(e);
	}, h = function(e) {
		return f.get(e);
	}, g = function() {
		for (var e = [], t = 0; t < 256; ++t) e[e.length] = "%" + ((t < 16 ? "0" : "") + t.toString(16)).toUpperCase();
		return e;
	}(), _ = function(e) {
		for (; e.length > 1;) {
			var t = e.pop(), n = t.obj[t.prop];
			if (o(n)) {
				for (var r = [], i = 0; i < n.length; ++i) n[i] !== void 0 && (r[r.length] = n[i]);
				t.obj[t.prop] = r;
			}
		}
	}, v = function(e, t) {
		for (var n = t && t.plainObjects ? { __proto__: null } : {}, r = 0; r < e.length; ++r) e[r] !== void 0 && (n[r] = e[r]);
		return n;
	}, y = function(e, t, n) {
		t === "__proto__" && i ? i(e, t, {
			configurable: !0,
			enumerable: !0,
			value: n,
			writable: !0
		}) : e[t] = n;
	}, b = function(e, t) {
		for (var n = t, r = Object.keys(e), i = 0; i < r.length; ++i) {
			var a = parseInt(r[i], 10);
			String(a) === r[i] && a > n && (n = a);
		}
		return n;
	}, x = function(e) {
		for (var t = 0, n = 0; n < e.length; ++n) a.call(e, n) && (t += 1);
		return t;
	}, S = function(e, t, n) {
		var r = [e, t];
		if (n && typeof n.arrayLimit == "number" && r.length > n.arrayLimit) {
			if (n.throwOnLimitExceeded) throw RangeError("Array limit exceeded. Only " + n.arrayLimit + " element" + (n.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
			return c(v(r, n), 1);
		}
		return r;
	}, C = function e(t, n, r) {
		if (!n) return t;
		if (typeof n != "object" && typeof n != "function") {
			if (o(t)) {
				var i = t.length;
				if (r && typeof r.arrayLimit == "number" && x(t) >= r.arrayLimit) {
					if (r.throwOnLimitExceeded) throw RangeError("Array limit exceeded. Only " + r.arrayLimit + " element" + (r.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
					return c(v(t.concat(n), r), i);
				}
				t[i] = n;
			} else if (t && typeof t == "object") {
				if (l(t)) {
					var s = u(t) + 1;
					t[s] = n, d(t, s);
				} else if (r && r.strictMerge && m(t)) {
					var f = h(t) + 1;
					if (r.throwOnLimitExceeded && typeof r.arrayLimit == "number" && f >= r.arrayLimit) throw RangeError("Array limit exceeded. Only " + r.arrayLimit + " element" + (r.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
					t[f] = n, p(t, f);
				} else if (r && r.strictMerge) {
					var g = S(t, n, r);
					return o(g) ? p(g, 1) : g;
				} else (r && (r.plainObjects || r.allowPrototypes) || !a.call(Object.prototype, n)) && (t[n] = !0);
			} else return S(t, n, r);
			return t;
		}
		if (!t || typeof t != "object") {
			if (l(n)) {
				for (var _ = Object.keys(n), C = r && r.plainObjects ? {
					__proto__: null,
					0: t
				} : { 0: t }, w = 0; w < _.length; w++) {
					var T = parseInt(_[w], 10);
					C[T + 1] = n[_[w]];
				}
				return c(C, u(n) + 1);
			}
			var E = [t].concat(n);
			if (r && typeof r.arrayLimit == "number" && E.length > r.arrayLimit) {
				if (r.throwOnLimitExceeded) throw RangeError("Array limit exceeded. Only " + r.arrayLimit + " element" + (r.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
				return c(v(E, r), E.length - 1);
			}
			return E;
		}
		var ee = t;
		if (o(t) && !o(n) && (ee = v(t, r), m(t) && p(ee, t.length - 1)), o(t) && o(n)) {
			if (n.forEach(function(n, i) {
				if (a.call(t, i)) {
					var o = t[i];
					o && typeof o == "object" && n && typeof n == "object" ? t[i] = e(o, n, r) : t[t.length] = n;
				} else t[i] = n;
			}), r && typeof r.arrayLimit == "number" && x(t) > r.arrayLimit) {
				if (r.throwOnLimitExceeded) throw RangeError("Array limit exceeded. Only " + r.arrayLimit + " element" + (r.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
				return c(v(t, r), t.length - 1);
			}
			return t;
		}
		return Object.keys(n).reduce(function(t, i) {
			var o = n[i];
			if (a.call(t, i) ? y(t, i, e(t[i], o, r)) : y(t, i, o), l(n) && !l(t) && c(t, b(t, u(n))), l(t)) {
				var s = parseInt(i, 10);
				String(s) === i && s >= 0 && s > u(t) && d(t, s);
			}
			if (m(t)) {
				var f = parseInt(i, 10);
				String(f) === i && f > h(t) && p(t, f);
			}
			return t;
		}, ee);
	}, w = function(e, t) {
		return Object.keys(t).reduce(function(e, n) {
			return y(e, n, t[n]), e;
		}, e);
	}, T = function(e, t, n) {
		if (typeof e == "string" && e.indexOf("%") === -1) return e.indexOf("+") === -1 ? e : e.replace(/\+/g, " ");
		var r = e.replace(/\+/g, " ");
		if (n === "iso-8859-1") return r.replace(/%[0-9a-f]{2}/gi, unescape);
		try {
			return decodeURIComponent(r);
		} catch {
			return r;
		}
	}, E = typeof Symbol == "function" && typeof Symbol.toPrimitive == "symbol", ee = Array.prototype.join, D = Array.prototype.toString, O = Object.prototype.toString, k = function e(t, n) {
		if (!t || typeof t != "object" && typeof t != "function" || E && t[Symbol.toPrimitive] != null) return t;
		if (o(t) && t.toString === D && t.join === ee) {
			var i = n || r();
			if (i.has(t)) return "";
			i.set(t, !0);
			for (var a, s = 0; s < t.length; s += 1) {
				var c = t[s], l = e(c, i);
				if (!a && l !== c) {
					a = [];
					for (var u = 0; u < s; u += 1) a[u] = t[u];
				}
				a && (a[s] = l);
			}
			return i.delete(t), a || t;
		}
		if (typeof t.toString == "function") return t;
		var d = t.valueOf;
		if (typeof d == "function") {
			var f = d.call(t);
			if (!f || typeof f != "object" && typeof f != "function") return String(f);
		}
		return O.call(t);
	}, A = 1024;
	t.exports = {
		arrayToObject: v,
		assign: w,
		combine: function(e, t, n, r, i) {
			if (l(e)) {
				if (i) throw RangeError("Array limit exceeded. Only " + n + " element" + (n === 1 ? "" : "s") + " allowed in an array.");
				for (var a = o(t) ? t : [t], s = u(e), f = 0; f < a.length; ++f) s += 1, e[s] = a[f];
				return d(e, s), e;
			}
			var p = [].concat(e, t);
			if (p.length > n) {
				if (i) throw RangeError("Array limit exceeded. Only " + n + " element" + (n === 1 ? "" : "s") + " allowed in an array.");
				return c(v(p, { plainObjects: r }), p.length - 1);
			}
			return p;
		},
		compact: function(e) {
			for (var t = [{
				obj: { o: e },
				prop: "o"
			}], n = r(), i = 0; i < t.length; ++i) for (var a = t[i], o = a.obj[a.prop], s = Object.keys(o), c = 0; c < s.length; ++c) {
				var l = s[c], u = o[l];
				typeof u == "object" && u && !n.has(u) && (t[t.length] = {
					obj: o,
					prop: l
				}, n.set(u, !0));
			}
			return _(t), e;
		},
		decode: T,
		encode: function(e, t, r, i, a) {
			if (e.length === 0) return e;
			var o = e;
			if (typeof e == "symbol" ? o = Symbol.prototype.toString.call(e) : typeof e != "string" && (o = String(k(e))), r === "iso-8859-1") return escape(o).replace(/%u[0-9a-f]{4}/gi, function(e) {
				return "%26%23" + parseInt(e.slice(2), 16) + "%3B";
			}).replace(/\+/g, "%2B");
			for (var s = "", c = 0; c < o.length; c += A) {
				var l = o.length >= A ? o.slice(c, c + A) : o;
				if (c + A < o.length) {
					var u = l.charCodeAt(l.length - 1);
					u >= 55296 && u <= 56319 && (l = l.slice(0, -1), --c);
				}
				for (var d = [], f = 0; f < l.length; ++f) {
					var p = l.charCodeAt(f);
					if (p === 45 || p === 46 || p === 95 || p === 126 && a !== n.WHATWG || p >= 48 && p <= 57 || p >= 65 && p <= 90 || p >= 97 && p <= 122 || a === n.RFC1738 && (p === 40 || p === 41) || a === n.WHATWG && p === 42) d[d.length] = l.charAt(f);
					else if (p < 128) d[d.length] = g[p];
					else if (p < 2048) d[d.length] = g[192 | p >> 6] + g[128 | p & 63];
					else if (p < 55296 || p >= 57344) d[d.length] = g[224 | p >> 12] + g[128 | p >> 6 & 63] + g[128 | p & 63];
					else {
						var m = l.charCodeAt(f + 1);
						p <= 56319 && m >= 56320 && m <= 57343 ? (f += 1, p = 65536 + ((p & 1023) << 10 | m & 1023), d[d.length] = g[240 | p >> 18] + g[128 | p >> 12 & 63] + g[128 | p >> 6 & 63] + g[128 | p & 63]) : d[d.length] = "%EF%BF%BD";
					}
				}
				s += d.join("");
			}
			return s;
		},
		isBuffer: function(e) {
			return !e || typeof e != "object" ? !1 : !!(e.constructor && typeof e.constructor.isBuffer == "function" && e.constructor.isBuffer(e));
		},
		isOverflow: l,
		isRegExp: function(e) {
			return Object.prototype.toString.call(e) === "[object RegExp]";
		},
		markOverflow: c,
		maybeMap: function(e, t) {
			if (o(e)) {
				for (var n = [], r = 0; r < e.length; r += 1) n[n.length] = t(e[r]);
				return n;
			}
			return t(e);
		},
		merge: C,
		setProperty: y,
		toCoercible: k
	};
})), Ke = /* @__PURE__ */ M(((e, t) => {
	var n = Ue(), r = Ge(), i = We(), a = Object.prototype.hasOwnProperty, o = {
		brackets: function(e) {
			return e + "[]";
		},
		comma: "comma",
		indices: function(e, t) {
			return e + "[" + t + "]";
		},
		repeat: function(e) {
			return e;
		}
	}, s = Array.isArray, c = Array.prototype.push, l = function(e, t) {
		c.apply(e, s(t) ? t : [t]);
	}, u = Date.prototype.toISOString, d = i.default, f = {
		addQueryPrefix: !1,
		allowDots: !1,
		allowEmptyArrays: !1,
		arrayFormat: "indices",
		charset: "utf-8",
		charsetSentinel: !1,
		commaRoundTrip: !1,
		delimiter: "&",
		depth: 1e400,
		encode: !0,
		encodeDotInKeys: !1,
		encoder: r.encode,
		encodeValuesOnly: !1,
		filter: void 0,
		format: d,
		formatter: i.formatters[d],
		indices: !1,
		serializeDate: function(e) {
			return u.call(e);
		},
		skipNulls: !1,
		strictNullHandling: !1
	}, p = function(e) {
		return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "symbol" || typeof e == "bigint";
	}, m = {}, h = function e(t, i, a, o, c, u, d, h, g, _, v, y, b, x, S, C, w, T, E, ee) {
		var D = t;
		if (ee > E) throw RangeError("Input depth exceeded depth option of " + E);
		for (var O = T, k = 0, A = !1; (O = O.get(m)) !== void 0 && !A;) {
			var j = O.get(t);
			if (k += 1, j !== void 0) {
				if (j === k) throw RangeError("Cyclic object value");
				A = !0;
			}
			O.get(m) === void 0 && (k = 0);
		}
		if (D = typeof _ == "function" ? _(i, D) : D, D instanceof Date ? D = b(D) : a === "comma" && s(D) && (D = r.maybeMap(D, function(e) {
			return e instanceof Date ? b(e) : e;
		})), D === null) {
			if (u) return S(g && !C ? g(i, f.encoder, w, "key", x) : i);
			D = "";
		}
		if (p(D) || r.isBuffer(D)) return g ? [S(C ? i : g(i, f.encoder, w, "key", x)) + "=" + S(g(D, f.encoder, w, "value", x))] : [S(i) + "=" + S(String(D))];
		var te = [];
		if (D === void 0) return te;
		var ne;
		if (a === "comma" && s(D)) C && g && (D = r.maybeMap(D, function(e) {
			return e == null ? e : g(e, f.encoder, w, "value", x);
		})), ne = [{ value: D.length > 0 ? r.toCoercible(D).join(",") || null : void 0 }];
		else if (s(_)) ne = _;
		else {
			var M = Object.keys(D);
			ne = v ? M.sort(v) : M;
		}
		var N = String(i), re = o && s(D) && D.length === 1 ? N + "[]" : N;
		if (c && s(D) && D.length === 0 && Object.keys(D).length === 0) return S(g && !C ? g(re, f.encoder, w, "key", x) : re) + "[]";
		for (var ie = 0; ie < ne.length; ++ie) {
			var ae = ne[ie], oe = typeof ae == "object" && ae && ae.value !== void 0 ? ae.value : D[ae];
			if (!(d && oe === null)) {
				var P = y && h ? String(ae).replace(/\./g, "%2E") : String(ae), F = s(D) ? typeof a == "function" ? a(re, P) : re : re + (y ? "." + P : "[" + P + "]");
				T.set(t, k);
				var se = n();
				se.set(m, T), l(te, e(oe, F, a, o, c, u, d, h, a === "comma" && C && s(D) ? null : g, _, v, y, b, x, S, C, w, se, E, ee + 1));
			}
		}
		return te;
	}, g = function(e) {
		if (!e) return f;
		if (e.allowEmptyArrays !== void 0 && typeof e.allowEmptyArrays != "boolean") throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
		if (e.encodeDotInKeys !== void 0 && typeof e.encodeDotInKeys != "boolean") throw TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");
		if (e.encoder !== null && e.encoder !== void 0 && typeof e.encoder != "function") throw TypeError("Encoder has to be a function.");
		var t = e.charset || f.charset;
		if (e.charset !== void 0 && e.charset !== "utf-8" && e.charset !== "iso-8859-1") throw TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
		var n = i.default;
		if (e.format !== void 0) {
			if (!a.call(i.formatters, e.format)) throw TypeError("Unknown format option provided.");
			n = e.format;
		}
		var r = i.formatters[n], c = f.filter;
		(typeof e.filter == "function" || s(e.filter)) && (c = e.filter);
		var l = a.call(o, e.arrayFormat) ? e.arrayFormat : "indices" in e ? e.indices ? "indices" : "repeat" : f.arrayFormat;
		if ("commaRoundTrip" in e && typeof e.commaRoundTrip != "boolean") throw TypeError("`commaRoundTrip` must be a boolean, or absent");
		var u = e.allowDots === void 0 ? e.encodeDotInKeys === !0 || f.allowDots : !!e.allowDots;
		return {
			addQueryPrefix: typeof e.addQueryPrefix == "boolean" ? e.addQueryPrefix : f.addQueryPrefix,
			allowDots: u,
			allowEmptyArrays: typeof e.allowEmptyArrays == "boolean" ? !!e.allowEmptyArrays : f.allowEmptyArrays,
			arrayFormat: l,
			charset: t,
			charsetSentinel: typeof e.charsetSentinel == "boolean" ? e.charsetSentinel : f.charsetSentinel,
			commaRoundTrip: !!e.commaRoundTrip,
			delimiter: e.delimiter === void 0 ? f.delimiter : e.delimiter,
			depth: typeof e.depth == "number" ? e.depth : f.depth,
			encode: typeof e.encode == "boolean" ? e.encode : f.encode,
			encodeDotInKeys: typeof e.encodeDotInKeys == "boolean" ? e.encodeDotInKeys : f.encodeDotInKeys,
			encoder: typeof e.encoder == "function" ? e.encoder : f.encoder,
			encodeValuesOnly: typeof e.encodeValuesOnly == "boolean" ? e.encodeValuesOnly : f.encodeValuesOnly,
			filter: c,
			format: n,
			formatter: r,
			serializeDate: typeof e.serializeDate == "function" ? e.serializeDate : f.serializeDate,
			skipNulls: typeof e.skipNulls == "boolean" ? e.skipNulls : f.skipNulls,
			sort: typeof e.sort == "function" ? e.sort : null,
			strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : f.strictNullHandling
		};
	};
	t.exports = function(e, t) {
		var r = e, i = g(t), a, c;
		typeof i.filter == "function" ? (c = i.filter, r = c("", r)) : s(i.filter) && (c = i.filter.slice(), a = c);
		var u = [];
		if (typeof r != "object" || !r) return "";
		var d = o[i.arrayFormat], f = d === "comma" && i.commaRoundTrip;
		a ||= Object.keys(r), i.sort && a.sort(i.sort);
		for (var p = n(), m = 0; m < a.length; ++m) {
			var _ = a[m];
			if (_ != null) {
				var v = r[_];
				i.skipNulls && v === null || l(u, h(v, i.encodeDotInKeys ? String(_).replace(/\./g, "%2E") : String(_), d, f, i.allowEmptyArrays, i.strictNullHandling, i.skipNulls, i.encodeDotInKeys, i.encode ? i.encoder : null, c, i.sort, i.allowDots, i.serializeDate, i.format, i.formatter, i.encodeValuesOnly, i.charset, p, i.depth, 0));
			}
		}
		var y = u.join(i.delimiter), b = i.addQueryPrefix === !0 ? "?" : "";
		return i.charsetSentinel && (i.charset === "iso-8859-1" ? b += "utf8=%26%2310003%3B" + i.delimiter : b += "utf8=%E2%9C%93" + i.delimiter), y.length > 0 ? b + y : "";
	};
})), qe = /* @__PURE__ */ M(((e, t) => {
	var n = Ue(), r = Ge(), i = Object.prototype.hasOwnProperty, a = Array.isArray, o = Object.getPrototypeOf, s = String.fromCharCode, c = function(e) {
		if (!e || typeof e != "object") return !1;
		if (a(e)) return !0;
		var t = o(e);
		return t === Object.prototype || t === null;
	}, l = function(e) {
		if (a(e)) {
			var t = [];
			return t.length = e.length, t;
		}
		return o(e) === null ? { __proto__: null } : {};
	}, u = function(e) {
		for (var t = n(), i = {}, a = [{
			source: e,
			target: i
		}], o = 0; o < a.length; ++o) for (var s = a[o].source, u = a[o].target, d = Object.keys(s), f = 0; f < d.length; ++f) {
			var p = s[d[f]];
			if (c(p)) {
				if (!t.has(p)) {
					var m = l(p);
					t.set(p, m), a[a.length] = {
						source: p,
						target: m
					};
				}
				r.setProperty(u, d[f], t.get(p));
			} else r.setProperty(u, d[f], p);
		}
		return i;
	}, d = {
		allowDots: !1,
		allowEmptyArrays: !1,
		allowPrototypes: !1,
		allowSparse: !1,
		arrayLimit: 20,
		charset: "utf-8",
		charsetSentinel: !1,
		comma: !1,
		decodeDotInKeys: !1,
		decoder: r.decode,
		delimiter: "&",
		depth: 5,
		duplicates: "combine",
		ignoreQueryPrefix: !1,
		interpretNumericEntities: !1,
		parameterLimit: 1e3,
		parseArrays: !0,
		plainObjects: !1,
		strictDepth: !1,
		strictMerge: !0,
		strictNullHandling: !1,
		throwOnLimitExceeded: !1
	}, f = function(e) {
		return e.replace(/&#(\d+);/g, function(e, t) {
			var n = parseInt(t, 10);
			return n > 65535 && n <= 1114111 ? (n -= 65536, s(55296 | n >> 10, 56320 | n & 1023)) : s(n);
		});
	}, p = function(e, t, n) {
		if (e && typeof e == "string" && t.comma && e.indexOf(",") > -1) {
			if (t.throwOnLimitExceeded) for (var r = 0, i = e.indexOf(","); i > -1;) {
				if (r += 1, r >= t.arrayLimit) throw RangeError("Array limit exceeded. Only " + t.arrayLimit + " element" + (t.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
				i = e.indexOf(",", i + 1);
			}
			return e.split(",");
		}
		if (t.throwOnLimitExceeded && n >= t.arrayLimit && n > 0) throw RangeError("Array limit exceeded. Only " + t.arrayLimit + " element" + (t.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
		return e;
	}, m = "utf8=%26%2310003%3B", h = "utf8=%E2%9C%93", g = function(e, t) {
		var n = { __proto__: null }, o = t.ignoreQueryPrefix ? e.replace(/^\?/, "") : e;
		o = o.replace(/%5B/gi, "[").replace(/%5D/gi, "]");
		var s = t.parameterLimit === 1e400 ? void 0 : t.parameterLimit, c = o.split(t.delimiter, t.throwOnLimitExceeded && s !== void 0 ? s + 1 : s);
		if (t.throwOnLimitExceeded && s !== void 0 && c.length > s) throw RangeError("Parameter limit exceeded. Only " + s + " parameter" + (s === 1 ? "" : "s") + " allowed.");
		var l = -1, u, g = t.charset;
		if (t.charsetSentinel) for (u = 0; u < c.length; ++u) c[u].indexOf("utf8=") === 0 && (c[u] === h ? g = "utf-8" : c[u] === m && (g = "iso-8859-1"), l = u, u = c.length);
		for (u = 0; u < c.length; ++u) if (u !== l) {
			var _ = c[u], v = _.indexOf("]="), y = v === -1 ? _.indexOf("=") : v + 1, b = y > 1 && _.slice(y - 2, y) === "[]", x, S;
			if (y === -1 ? (x = t.decoder(_, d.decoder, g, "key"), S = t.strictNullHandling ? null : "") : (x = t.decoder(_.slice(0, y), d.decoder, g, "key"), x !== null && (S = r.maybeMap(p(_.slice(y + 1), t, a(n[x]) && (t.duplicates === "combine" || b) ? n[x].length : 0), function(e) {
				return t.decoder(e, d.decoder, g, "value");
			}))), S && t.interpretNumericEntities && g === "iso-8859-1" && (S = r.maybeMap(S, function(e) {
				return e && f(String(e));
			})), b && (S = a(S) ? [S] : S), t.comma && a(S) && S.length > t.arrayLimit && (S = r.combine([], S, t.arrayLimit, t.plainObjects, t.throwOnLimitExceeded)), x !== null) {
				var C = i.call(n, x);
				C && (t.duplicates === "combine" || b) ? n[x] = r.combine(n[x], S, t.arrayLimit, t.plainObjects, t.throwOnLimitExceeded) : C && t.duplicates !== "last" || (n[x] = S);
			}
		}
		return n;
	}, _ = function(e) {
		return e.charAt(0) === "[" && e.charAt(e.length - 1) === "]" ? e.slice(1, -1) : e;
	}, v = function(e, t, n, i) {
		var a = 0;
		if (e.length > 0 && e[e.length - 1] === "[]") {
			var o = e.slice(0, -1).join("");
			a = Array.isArray(t) && t[o] ? t[o].length : 0;
		}
		for (var s = i ? t : p(t, n, a), c = e.length - 1; c >= 0; --c) {
			var l, u = e[c];
			if (u === "[]" && n.parseArrays) l = r.isOverflow(s) ? s : n.allowEmptyArrays && (s === "" || n.strictNullHandling && s === null) ? [] : r.combine([], s, n.arrayLimit, n.plainObjects, n.throwOnLimitExceeded);
			else {
				l = n.plainObjects ? { __proto__: null } : {};
				var d = _(u), f = n.decodeDotInKeys ? d.replace(/%2E/gi, ".") : d, m = parseInt(f, 10), h = !isNaN(m) && u !== f && String(m) === f && m >= 0 && n.parseArrays;
				if (!n.parseArrays && f === "") l[0] = s;
				else if (h && m < n.arrayLimit) l = [], l[m] = s;
				else if (h && n.throwOnLimitExceeded) throw RangeError("Array limit exceeded. Only " + n.arrayLimit + " element" + (n.arrayLimit === 1 ? "" : "s") + " allowed in an array.");
				else h ? (l[m] = s, r.markOverflow(l, m)) : f !== "__proto__" && (l[f] = s);
			}
			s = l;
		}
		return s;
	}, y = function(e) {
		for (var t = "", n = 0, r = 0; r < e.length; r += 1) {
			var i = e.charCodeAt(r);
			if (i === 91) n += 1, t += "[";
			else if (i === 93) n > 0 && --n, t += "]";
			else if (i === 46 && n === 0 && r + 1 < e.length && e.charCodeAt(r + 1) !== 46 && e.charCodeAt(r + 1) !== 91) {
				for (var a = r + 1, o = a; o < e.length && e.charCodeAt(o) !== 46 && e.charCodeAt(o) !== 91;) o += 1;
				t += "[" + e.slice(a, o) + "]", r = o - 1;
			} else t += e.charAt(r);
		}
		return t;
	}, b = function(e, t) {
		var n = t.allowDots ? y(e) : e;
		if (t.depth <= 0) return !t.plainObjects && i.call(Object.prototype, _(n)) && !t.allowPrototypes ? void 0 : [n];
		var r = [], a = n.indexOf("["), o = a >= 0 ? n.slice(0, a) : n;
		if (o) {
			if (!t.plainObjects && i.call(Object.prototype, o) && !t.allowPrototypes) return;
			r[r.length] = o;
		}
		for (var s = n.length, c = a, l = 0; c >= 0 && l < t.depth;) {
			for (var u = 1, d = c + 1, f = -1; d < s && f < 0;) {
				var p = n.charCodeAt(d);
				p === 91 ? u += 1 : p === 93 && (--u, u === 0 && (f = d)), d += 1;
			}
			if (f < 0) return r[r.length] = "[" + n.slice(c) + "]", r;
			var m = n.slice(c, f + 1), h = m.slice(1, -1);
			if (!t.plainObjects && i.call(Object.prototype, h) && !t.allowPrototypes) return;
			r[r.length] = m, l += 1, c = n.indexOf("[", f + 1);
		}
		if (c >= 0) {
			if (t.strictDepth === !0) throw RangeError("Input depth exceeded depth option of " + t.depth + " and strictDepth is true");
			r[r.length] = "[" + n.slice(c) + "]";
		}
		return r;
	}, x = function(e, t, n, r) {
		if (e) {
			var i = b(e, n);
			if (i) return v(i, t, n, r);
		}
	}, S = function(e) {
		if (!e) return d;
		if (e.allowEmptyArrays !== void 0 && typeof e.allowEmptyArrays != "boolean") throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
		if (e.decodeDotInKeys !== void 0 && typeof e.decodeDotInKeys != "boolean") throw TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
		if (e.decoder !== null && e.decoder !== void 0 && typeof e.decoder != "function") throw TypeError("Decoder has to be a function.");
		if (e.charset !== void 0 && e.charset !== "utf-8" && e.charset !== "iso-8859-1") throw TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
		if (e.throwOnLimitExceeded !== void 0 && typeof e.throwOnLimitExceeded != "boolean") throw TypeError("`throwOnLimitExceeded` option must be a boolean");
		var t = e.charset === void 0 ? d.charset : e.charset, n = e.duplicates === void 0 ? d.duplicates : e.duplicates;
		if (n !== "combine" && n !== "first" && n !== "last") throw TypeError("The duplicates option must be either combine, first, or last");
		return {
			allowDots: e.allowDots === void 0 ? e.decodeDotInKeys === !0 || d.allowDots : !!e.allowDots,
			allowEmptyArrays: typeof e.allowEmptyArrays == "boolean" ? !!e.allowEmptyArrays : d.allowEmptyArrays,
			allowPrototypes: typeof e.allowPrototypes == "boolean" ? e.allowPrototypes : d.allowPrototypes,
			allowSparse: typeof e.allowSparse == "boolean" ? e.allowSparse : d.allowSparse,
			arrayLimit: typeof e.arrayLimit == "number" ? e.arrayLimit : d.arrayLimit,
			charset: t,
			charsetSentinel: typeof e.charsetSentinel == "boolean" ? e.charsetSentinel : d.charsetSentinel,
			comma: typeof e.comma == "boolean" ? e.comma : d.comma,
			decodeDotInKeys: typeof e.decodeDotInKeys == "boolean" ? e.decodeDotInKeys : d.decodeDotInKeys,
			decoder: typeof e.decoder == "function" ? e.decoder : d.decoder,
			delimiter: typeof e.delimiter == "string" || r.isRegExp(e.delimiter) ? e.delimiter : d.delimiter,
			depth: typeof e.depth == "number" || e.depth === !1 ? +e.depth : d.depth,
			duplicates: n,
			ignoreQueryPrefix: e.ignoreQueryPrefix === !0,
			interpretNumericEntities: typeof e.interpretNumericEntities == "boolean" ? e.interpretNumericEntities : d.interpretNumericEntities,
			parameterLimit: typeof e.parameterLimit == "number" ? e.parameterLimit : d.parameterLimit,
			parseArrays: e.parseArrays !== !1,
			plainObjects: typeof e.plainObjects == "boolean" ? e.plainObjects : d.plainObjects,
			strictDepth: typeof e.strictDepth == "boolean" ? !!e.strictDepth : d.strictDepth,
			strictMerge: typeof e.strictMerge == "boolean" ? !!e.strictMerge : d.strictMerge,
			strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : d.strictNullHandling,
			throwOnLimitExceeded: typeof e.throwOnLimitExceeded == "boolean" && e.throwOnLimitExceeded
		};
	};
	t.exports = function(e, t) {
		var n = S(t);
		if (e === "" || e == null) return n.plainObjects ? { __proto__: null } : {};
		for (var i = typeof e == "string" ? g(e, n) : u(e), a = n.plainObjects ? { __proto__: null } : {}, o = Object.keys(i), s = 0; s < o.length; ++s) {
			var c = o[s], l = x(c, i[c], n, typeof e == "string");
			a = r.merge(a, l, n);
		}
		return n.allowSparse === !0 ? a : r.compact(a);
	};
})), Je = /* @__PURE__ */ ie((/* @__PURE__ */ M(((e, t) => {
	var n = Ke(), r = qe();
	t.exports = {
		formats: We(),
		parse: r,
		stringify: n
	};
})))(), 1);
async function Ye(e) {
	try {
		return [null, await e()];
	} catch (e) {
		return [e, null];
	}
}
Ye.sync = function(e) {
	try {
		return [null, e()];
	} catch (e) {
		return [e, null];
	}
};
var Xe = class e extends Error {
	status = 500;
	constructor(e, t = 500) {
		super(e), this.name = "BaseException", this.status = t;
	}
	static fromError(t) {
		return new e(t.message, 500);
	}
}, Ze = class {
	entries = /* @__PURE__ */ new Map();
	loadFromRecord(e) {
		Object.entries(e).forEach(([e, t]) => {
			this.set(e, t);
		});
	}
	toRecord() {
		let e = {};
		for (let [t, n] of this.entries.entries()) e[String(t)] = n;
		return e;
	}
	getKey(e) {
		let t = e;
		(typeof e == "function" || typeof e == "object") && (t = e.name);
		let n = typeof e != "string" && typeof e != "symbol";
		return n && !e?.__container_entry_key && !e?.__container_key && console.warn(`warning: The constructor ${e?.name || e} does not have a unique identifier. Consider adding a static property __container_key to avoid potential conflicts.`), n && e?.__container_key && (t = e.__container_key), n && e?.__container_entry_key && (t = e.__container_entry_key), t;
	}
	set(e, t) {
		let n = this.getKey(e);
		return this.entries.set(n, t), this;
	}
	has(e) {
		let t = this.getKey(e);
		return this.entries.has(t);
	}
	get(e) {
		let t = this.getKey(e);
		if (!this.entries.has(t)) throw new Xe(`Entry with key "${String(t)}" not found in container.`);
		return this.entries.get(t);
	}
	unset(e) {
		let t = this.getKey(e);
		this.entries.delete(t);
	}
	singleton(e) {
		let t = e.name, n = this.entries.get(t);
		if (n) return n;
		let r = new e();
		return this.entries.set(t, r), r;
	}
	load(e) {
		Object.entries(e).forEach(([e, t]) => {
			this.set(e, t);
		});
	}
	proxy(e) {
		return new Proxy({}, {
			get: (t, n) => {
				let r = this.get(e), i = r[n];
				return typeof i == "function" ? i.bind(r) : r[n];
			},
			set: (t, n, r) => {
				let i = this.get(e);
				return i[n] = r, !0;
			}
		});
	}
	keys() {
		return Array.from(this.entries.keys());
	}
	clear() {
		this.entries.clear();
	}
}, L = globalThis.clientContainer || new Ze();
globalThis.clientContainer = L;
var Qe = class {
	static __container_entry_key = "ToastService";
	success(e, t) {
		console.log("Success:", e, t);
	}
	error(e, t) {
		console.error("Error:", e, t);
	}
}, $e = L.proxy(Qe), et = class {
	static __container_entry_key = "FetchService";
	async handleError(e) {
		if (e.headers.get("Content-Type")?.includes("json")) {
			let t = await e.json().catch(() => ({ message: $t("Internal Server Error") }));
			return t.message && $e.error(t.message), t;
		}
		return $e.error($t("Internal Server Error")), { message: $t("Internal Server Error") };
	}
	buildUrl(e, t) {
		if (!t) return e;
		let n = Je.default.stringify(t, { arrayFormat: "brackets" });
		return e + "?" + n;
	}
	buildRequestInit(e) {
		let t = { ...e };
		return e.data && (t.body = JSON.stringify(e.data), t.headers = {
			...t.headers,
			"Content-Type": "application/json"
		}), t;
	}
	async parseResponse(e) {
		return e.headers.get("Content-Type")?.includes("json") ? e.json() : e.text();
	}
	async fetch(e, t = {}) {
		throw Error("Method not implemented");
	}
	async try(e, t = {}) {
		return Ye(() => this.fetch(e, t));
	}
	async get(e, t = {}) {
		return this.fetch(e, {
			...t,
			method: "GET"
		});
	}
	async post(e, t = {}) {
		return this.fetch(e, {
			...t,
			method: "POST"
		});
	}
	async put(e, t = {}) {
		return this.fetch(e, {
			...t,
			method: "PUT"
		});
	}
	async delete(e, t = {}) {
		return this.fetch(e, {
			...t,
			method: "DELETE"
		});
	}
}, tt = String.prototype.replace, nt = /%20/g, rt = {
	RFC1738: "RFC1738",
	RFC3986: "RFC3986"
}, it = {
	RFC1738: function(e) {
		return tt.call(e, nt, "+");
	},
	RFC3986: function(e) {
		return String(e);
	}
}, at = rt.RFC1738;
rt.RFC3986;
var ot = rt.RFC3986, st = Object.prototype.hasOwnProperty, ct = Array.isArray, lt = /* @__PURE__ */ new WeakMap(), ut = function(e, t) {
	return lt.set(e, t), e;
};
function dt(e) {
	return lt.has(e);
}
var ft = function(e) {
	return lt.get(e);
}, pt = function(e, t) {
	lt.set(e, t);
}, mt = (function() {
	let e = [];
	for (let t = 0; t < 256; ++t) e.push("%" + ((t < 16 ? "0" : "") + t.toString(16)).toUpperCase());
	return e;
})(), ht = function(e) {
	for (; e.length > 1;) {
		let t = e.pop(), n = t.obj[t.prop];
		if (ct(n)) {
			let e = [];
			for (let t = 0; t < n.length; ++t) n[t] !== void 0 && e.push(n[t]);
			t.obj[t.prop] = e;
		}
	}
}, gt = function(e, t) {
	let n = t && t.plainObjects ? Object.create(null) : {};
	for (let t = 0; t < e.length; ++t) e[t] !== void 0 && (n[t] = e[t]);
	return n;
}, _t = function e(t, n, r) {
	if (!n) return t;
	if (typeof n != "object") {
		if (ct(t)) t.push(n);
		else if (t && typeof t == "object") {
			if (dt(t)) {
				var i = ft(t) + 1;
				t[i] = n, pt(t, i);
			} else (r && (r.plainObjects || r.allowPrototypes) || !st.call(Object.prototype, n)) && (t[n] = !0);
		} else return [t, n];
		return t;
	}
	if (!t || typeof t != "object") {
		if (dt(n)) {
			for (var a = Object.keys(n), o = r && r.plainObjects ? {
				__proto__: null,
				0: t
			} : { 0: t }, s = 0; s < a.length; s++) {
				var c = parseInt(a[s], 10);
				o[c + 1] = n[a[s]];
			}
			return ut(o, ft(n) + 1);
		}
		return [t].concat(n);
	}
	let l = t;
	return ct(t) && !ct(n) && (l = gt(t, r)), ct(t) && ct(n) ? (n.forEach(function(n, i) {
		if (st.call(t, i)) {
			let a = t[i];
			a && typeof a == "object" && n && typeof n == "object" ? t[i] = e(a, n, r) : t.push(n);
		} else t[i] = n;
	}), t) : Object.keys(n).reduce(function(t, i) {
		let a = n[i];
		if (st.call(t, i) && (a = e(t[i], a, r)), i === "__proto__" ? Object.defineProperty(t, i, {
			configurable: !0,
			enumerable: !0,
			value: a,
			writable: !0
		}) : t[i] = a, dt(n) && !dt(t) && ut(t, ft(n)), dt(t)) {
			let e = parseInt(i, 10);
			String(e) === i && e >= 0 && e > ft(t) && pt(t, e);
		}
		return t;
	}, l);
}, vt = function(e) {
	let t = e.replace(/\+/g, " ");
	try {
		return decodeURIComponent(t);
	} catch {
		return t;
	}
}, yt = 1024, bt = function(e, t, n, r) {
	if (e.length === 0) return e;
	let i = e;
	typeof e == "symbol" ? i = Symbol.prototype.toString.call(e) : typeof e != "string" && (i = String(e));
	let a = "";
	for (let e = 0; e < i.length; e += yt) {
		let t = i.length >= yt ? i.slice(e, e + yt) : i;
		if (e + yt < i.length) {
			let n = t.charCodeAt(t.length - 1);
			n >= 55296 && n <= 56319 && (t = t.slice(0, -1), --e);
		}
		let n = [];
		for (let e = 0; e < t.length; ++e) {
			let i = t.charCodeAt(e);
			i === 45 || i === 46 || i === 95 || i === 126 || i >= 48 && i <= 57 || i >= 65 && i <= 90 || i >= 97 && i <= 122 || r === at && (i === 40 || i === 41) ? n[n.length] = t.charAt(e) : i < 128 ? n[n.length] = mt[i] : i < 2048 ? n[n.length] = mt[192 | i >> 6] + mt[128 | i & 63] : i < 55296 || i >= 57344 ? n[n.length] = mt[224 | i >> 12] + mt[128 | i >> 6 & 63] + mt[128 | i & 63] : (e += 1, i = 65536 + ((i & 1023) << 10 | t.charCodeAt(e) & 1023), n[n.length] = mt[240 | i >> 18] + mt[128 | i >> 12 & 63] + mt[128 | i >> 6 & 63] + mt[128 | i & 63]);
		}
		a += n.join("");
	}
	return a;
}, xt = function(e) {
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
	return ht(t), e;
}, St = function(e) {
	return Object.prototype.toString.call(e) === "[object RegExp]";
}, Ct = function(e) {
	return !e || typeof e != "object" ? !1 : !!(e.constructor && typeof e.constructor.isBuffer == "function" && e.constructor.isBuffer(e));
}, wt = function(e, t, n, r) {
	if (dt(e)) {
		var i = ft(e) + 1;
		return e[i] = t, pt(e, i), e;
	}
	var a = [].concat(e, t);
	return a.length > n ? ut(gt(a, { plainObjects: r }), a.length - 1) : a;
}, Tt = function(e, t) {
	if (ct(e)) {
		let n = [];
		for (let r = 0; r < e.length; r += 1) n.push(t(e[r]));
		return n;
	}
	return t(e);
}, Et = Object.prototype.hasOwnProperty, Dt = {
	brackets: function(e) {
		return e + "[]";
	},
	comma: "comma",
	indices: function(e, t) {
		return e + "[" + t + "]";
	},
	repeat: function(e) {
		return e;
	}
}, Ot = Array.isArray, kt = Array.prototype.push, At = function(e, t) {
	kt.apply(e, Ot(t) ? t : [t]);
}, jt = Date.prototype.toISOString, Mt = ot, R = {
	addQueryPrefix: !1,
	allowDots: !1,
	allowEmptyArrays: !1,
	arrayFormat: "indices",
	delimiter: "&",
	encode: !0,
	encodeDotInKeys: !1,
	encoder: bt,
	encodeValuesOnly: !1,
	format: Mt,
	formatter: it[Mt],
	indices: !1,
	serializeDate: function(e) {
		return jt.call(e);
	},
	skipNulls: !1,
	strictNullHandling: !1
}, Nt = function(e) {
	return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "symbol" || typeof e == "bigint";
}, Pt = {}, Ft = function(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g) {
	let _ = e, v = g, y = 0, b = !1;
	for (; (v = v.get(Pt)) !== void 0 && !b;) {
		let t = v.get(e);
		if (y += 1, t !== void 0) {
			if (t === y) throw RangeError("Cyclic object value");
			b = !0;
		}
		v.get(Pt) === void 0 && (y = 0);
	}
	if (typeof l == "function" ? _ = l(t, _) : _ instanceof Date ? _ = f(_) : n === "comma" && Ot(_) && (_ = Tt(_, function(e) {
		return e instanceof Date ? f(e) : e;
	})), _ === null) {
		if (a) return c && !h ? c(t, R.encoder, "key", p) : t;
		_ = "";
	}
	if (Nt(_) || Ct(_)) return c ? [m(h ? t : c(t, R.encoder, "key", p)) + "=" + m(c(_, R.encoder, "value", p))] : [m(t) + "=" + m(String(_))];
	let x = [];
	if (_ === void 0) return x;
	let S;
	if (n === "comma" && Ot(_)) h && c && (_ = Tt(_, function(e) {
		return e == null ? e : c(e);
	})), S = [{ value: _.length > 0 ? _.join(",") || null : void 0 }];
	else if (Ot(l)) S = l;
	else {
		let e = Object.keys(_);
		S = u ? e.sort(u) : e;
	}
	let C = s ? t.replace(/\./g, "%2E") : t, w = r && Ot(_) && _.length === 1 ? C + "[]" : C;
	if (i && Ot(_) && _.length === 0) return w + "[]";
	for (let t = 0; t < S.length; ++t) {
		let v = S[t], b = typeof v == "object" && v.value !== void 0 ? v.value : _[v];
		if (o && b === null) continue;
		let C = d && s ? v.replace(/\./g, "%2E") : v, T = Ot(_) ? typeof n == "function" ? n(w, C) : w : w + (d ? "." + C : "[" + C + "]");
		g.set(e, y);
		let E = /* @__PURE__ */ new WeakMap();
		E.set(Pt, g), At(x, Ft(b, T, n, r, i, a, o, s, n === "comma" && h && Ot(_) ? null : c, l, u, d, f, p, m, h, E));
	}
	return x;
}, It = function(e) {
	if (!e) return R;
	if (e.allowEmptyArrays !== void 0 && typeof e.allowEmptyArrays != "boolean") throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
	if (e.encodeDotInKeys !== void 0 && typeof e.encodeDotInKeys != "boolean") throw TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");
	if (e.encoder !== null && e.encoder !== void 0 && typeof e.encoder != "function") throw TypeError("Encoder has to be a function.");
	let t = ot;
	if (e.format !== void 0) {
		if (!Et.call(it, e.format)) throw TypeError("Unknown format option provided.");
		t = e.format;
	}
	let n = it[t], r = R.filter;
	(typeof e.filter == "function" || Ot(e.filter)) && (r = e.filter);
	let i;
	if (i = e.arrayFormat in Dt ? e.arrayFormat : "indices" in e ? e.indices ? "indices" : "repeat" : R.arrayFormat, "commaRoundTrip" in e && typeof e.commaRoundTrip != "boolean") throw TypeError("`commaRoundTrip` must be a boolean, or absent");
	let a = e.allowDots === void 0 ? e.encodeDotInKeys === !0 || R.allowDots : !!e.allowDots;
	return {
		addQueryPrefix: typeof e.addQueryPrefix == "boolean" ? e.addQueryPrefix : R.addQueryPrefix,
		allowDots: a,
		allowEmptyArrays: typeof e.allowEmptyArrays == "boolean" ? !!e.allowEmptyArrays : R.allowEmptyArrays,
		arrayFormat: i,
		commaRoundTrip: e.commaRoundTrip,
		delimiter: e.delimiter === void 0 ? R.delimiter : e.delimiter,
		encode: typeof e.encode == "boolean" ? e.encode : R.encode,
		encodeDotInKeys: typeof e.encodeDotInKeys == "boolean" ? e.encodeDotInKeys : R.encodeDotInKeys,
		encoder: typeof e.encoder == "function" ? e.encoder : R.encoder,
		encodeValuesOnly: typeof e.encodeValuesOnly == "boolean" ? e.encodeValuesOnly : R.encodeValuesOnly,
		filter: r,
		format: t,
		formatter: n,
		serializeDate: typeof e.serializeDate == "function" ? e.serializeDate : R.serializeDate,
		skipNulls: typeof e.skipNulls == "boolean" ? e.skipNulls : R.skipNulls,
		sort: typeof e.sort == "function" ? e.sort : null,
		strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : R.strictNullHandling
	};
};
function Lt(e, t) {
	let n = e, r = It(t), i, a;
	typeof r.filter == "function" ? (a = r.filter, n = a("", n)) : Ot(r.filter) && (a = r.filter, i = a);
	let o = [];
	if (typeof n != "object" || !n) return "";
	let s = Dt[r.arrayFormat], c = s === "comma" && r.commaRoundTrip;
	i ||= Object.keys(n), r.sort && i.sort(r.sort);
	let l = /* @__PURE__ */ new WeakMap();
	for (let e = 0; e < i.length; ++e) {
		let t = i[e];
		r.skipNulls && n[t] === null || At(o, Ft(n[t], t, s, c, r.allowEmptyArrays, r.strictNullHandling, r.skipNulls, r.encodeDotInKeys, r.encode ? r.encoder : null, r.filter, r.sort, r.allowDots, r.serializeDate, r.format, r.formatter, r.encodeValuesOnly, l));
	}
	let u = o.join(r.delimiter), d = r.addQueryPrefix === !0 ? "?" : "";
	return u.length > 0 ? d + u : "";
}
var Rt = Object.prototype.hasOwnProperty, zt = Array.isArray, z = {
	allowDots: !1,
	allowEmptyArrays: !1,
	allowPrototypes: !1,
	allowSparse: !1,
	arrayLimit: 20,
	comma: !1,
	decodeDotInKeys: !1,
	decoder: vt,
	delimiter: "&",
	depth: 5,
	duplicates: "combine",
	ignoreQueryPrefix: !1,
	parameterLimit: 1e3,
	parseArrays: !0,
	plainObjects: !1,
	strictNullHandling: !1
}, Bt = function(e, t) {
	return e && typeof e == "string" && t.comma && e.indexOf(",") > -1 ? e.split(",") : e;
}, Vt = function(e, t) {
	let n = { __proto__: null }, r = t.ignoreQueryPrefix ? e.replace(/^\?/, "") : e, i = t.parameterLimit === 1e400 ? void 0 : t.parameterLimit, a = r.split(t.delimiter, i), o = 0;
	for (; o < a.length; ++o) {
		let e = a[o], r = e.indexOf("]="), i = r === -1 ? e.indexOf("=") : r + 1, s, c;
		i === -1 ? (s = t.decoder(e, z.decoder, "key"), c = t.strictNullHandling ? null : "") : (s = t.decoder(e.slice(0, i), z.decoder, "key"), c = Tt(Bt(e.slice(i + 1), t), function(e) {
			return t.decoder(e, z.decoder, "value");
		})), e.indexOf("[]=") > -1 && (c = zt(c) ? [c] : c), t.comma && zt(c) && c.length > t.arrayLimit && (c = wt([], c, t.arrayLimit, t.plainObjects));
		let l = Rt.call(n, s);
		l && t.duplicates === "combine" ? n[s] = wt(n[s], c, t.arrayLimit, t.plainObjects) : l && t.duplicates !== "last" || (n[s] = c);
	}
	return n;
}, Ht = function(e, t, n, r) {
	let i = r ? t : Bt(t, n);
	for (let t = e.length - 1; t >= 0; --t) {
		let r, a = e[t];
		if (a === "[]" && n.parseArrays) r = dt(i) ? i : n.allowEmptyArrays && (i === "" || n.strictNullHandling && i === null) ? [] : wt([], i, n.arrayLimit, n.plainObjects);
		else {
			r = n.plainObjects ? Object.create(null) : {};
			let e = a.charAt(0) === "[" && a.charAt(a.length - 1) === "]" ? a.slice(1, -1) : a, t = n.decodeDotInKeys ? e.replace(/%2E/g, ".") : e, o = parseInt(t, 10), s = !isNaN(o) && a !== t && String(o) === t && o >= 0 && n.parseArrays;
			!n.parseArrays && t === "" ? r = { 0: i } : s && o <= n.arrayLimit ? (r = [], r[o] = i) : s ? (r[o] = i, ut(r, o)) : t !== "__proto__" && (r[t] = i);
		}
		i = r;
	}
	return i;
}, Ut = function(e, t, n, r) {
	if (!e) return;
	let i = n.allowDots ? e.replace(/\.([^.[]+)/g, "[$1]") : e, a = /(\[[^[\]]*])/, o = /(\[[^[\]]*])/g, s = n.depth > 0 && a.exec(i), c = s ? i.slice(0, s.index) : i, l = [];
	if (c) {
		if (!n.plainObjects && Rt.call(Object.prototype, c) && !n.allowPrototypes) return;
		l.push(c);
	}
	let u = 0;
	for (; n.depth > 0 && (s = o.exec(i)) !== null && u < n.depth;) {
		if (u += 1, !n.plainObjects && Rt.call(Object.prototype, s[1].slice(1, -1)) && !n.allowPrototypes) return;
		l.push(s[1]);
	}
	return s && l.push("[" + i.slice(s.index) + "]"), Ht(l, t, n, r);
}, Wt = function(e) {
	if (!e) return z;
	if (e.allowEmptyArrays !== void 0 && typeof e.allowEmptyArrays != "boolean") throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
	if (e.decodeDotInKeys !== void 0 && typeof e.decodeDotInKeys != "boolean") throw TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
	if (e.decoder !== null && e.decoder !== void 0 && typeof e.decoder != "function") throw TypeError("Decoder has to be a function.");
	let t = e.duplicates === void 0 ? z.duplicates : e.duplicates;
	if (t !== "combine" && t !== "first" && t !== "last") throw TypeError("The duplicates option must be either combine, first, or last");
	return {
		allowDots: e.allowDots === void 0 ? e.decodeDotInKeys === !0 || z.allowDots : !!e.allowDots,
		allowEmptyArrays: typeof e.allowEmptyArrays == "boolean" ? !!e.allowEmptyArrays : z.allowEmptyArrays,
		allowPrototypes: typeof e.allowPrototypes == "boolean" ? e.allowPrototypes : z.allowPrototypes,
		allowSparse: typeof e.allowSparse == "boolean" ? e.allowSparse : z.allowSparse,
		arrayLimit: typeof e.arrayLimit == "number" ? e.arrayLimit : z.arrayLimit,
		comma: typeof e.comma == "boolean" ? e.comma : z.comma,
		decodeDotInKeys: typeof e.decodeDotInKeys == "boolean" ? e.decodeDotInKeys : z.decodeDotInKeys,
		decoder: typeof e.decoder == "function" ? e.decoder : z.decoder,
		delimiter: typeof e.delimiter == "string" || St(e.delimiter) ? e.delimiter : z.delimiter,
		depth: typeof e.depth == "number" || e.depth === !1 ? +e.depth : z.depth,
		duplicates: t,
		ignoreQueryPrefix: e.ignoreQueryPrefix === !0,
		parameterLimit: typeof e.parameterLimit == "number" ? e.parameterLimit : z.parameterLimit,
		parseArrays: e.parseArrays !== !1,
		plainObjects: typeof e.plainObjects == "boolean" ? e.plainObjects : z.plainObjects,
		strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : z.strictNullHandling
	};
};
function Gt(e, t) {
	let n = Wt(t);
	if (e === "" || e == null) return n.plainObjects ? Object.create(null) : {};
	let r = typeof e == "string" ? Vt(e, n) : e, i = n.plainObjects ? Object.create(null) : {}, a = Object.keys(r);
	for (let t = 0; t < a.length; ++t) {
		let o = a[t], s = Ut(o, r[o], n, typeof e == "string");
		i = _t(i, s, n);
	}
	return n.allowSparse === !0 ? i : xt(i);
}
var Kt = /^[a-z0-9]+(-[a-z0-9]+)*$/, qt = (e, t, n, r = "") => {
	let i = e.split(":");
	if (e.slice(0, 1) === "@") {
		if (i.length < 2 || i.length > 3) return null;
		r = i.shift().slice(1);
	}
	if (i.length > 3 || !i.length) return null;
	if (i.length > 1) {
		let e = i.pop(), n = i.pop(), a = {
			provider: i.length > 0 ? i[0] : r,
			prefix: n,
			name: e
		};
		return t && !Jt(a) ? null : a;
	}
	let a = i[0], o = a.split("-");
	if (o.length > 1) {
		let e = {
			provider: r,
			prefix: o.shift(),
			name: o.join("-")
		};
		return t && !Jt(e) ? null : e;
	}
	if (n && r === "") {
		let e = {
			provider: r,
			prefix: "",
			name: a
		};
		return t && !Jt(e, n) ? null : e;
	}
	return null;
}, Jt = (e, t) => e ? !!((t && e.prefix === "" || e.prefix) && e.name) : !1;
function Yt(e, t) {
	let n = e.icons, r = e.aliases || Object.create(null), i = Object.create(null);
	function a(e) {
		if (n[e]) return i[e] = [];
		if (!(e in i)) {
			i[e] = null;
			let t = r[e] && r[e].parent, n = t && a(t);
			n && (i[e] = [t].concat(n));
		}
		return i[e];
	}
	return Object.keys(n).concat(Object.keys(r)).forEach(a), i;
}
var Xt = Object.freeze({
	left: 0,
	top: 0,
	width: 16,
	height: 16
}), Zt = Object.freeze({
	rotate: 0,
	vFlip: !1,
	hFlip: !1
}), Qt = Object.freeze({
	...Xt,
	...Zt
}), en = Object.freeze({
	...Qt,
	body: "",
	hidden: !1
});
function tn(e, t) {
	let n = {};
	!e.hFlip != !t.hFlip && (n.hFlip = !0), !e.vFlip != !t.vFlip && (n.vFlip = !0);
	let r = ((e.rotate || 0) + (t.rotate || 0)) % 4;
	return r && (n.rotate = r), n;
}
function nn(e, t) {
	let n = tn(e, t);
	for (let r in en) r in Zt ? r in e && !(r in n) && (n[r] = Zt[r]) : r in t ? n[r] = t[r] : r in e && (n[r] = e[r]);
	return n;
}
function rn(e, t, n) {
	let r = e.icons, i = e.aliases || Object.create(null), a = {};
	function o(e) {
		a = nn(r[e] || i[e], a);
	}
	return o(t), n.forEach(o), nn(e, a);
}
function an(e, t) {
	let n = [];
	if (typeof e != "object" || typeof e.icons != "object") return n;
	e.not_found instanceof Array && e.not_found.forEach((e) => {
		t(e, null), n.push(e);
	});
	let r = Yt(e);
	for (let i in r) {
		let a = r[i];
		a && (t(i, rn(e, i, a)), n.push(i));
	}
	return n;
}
var on = {
	provider: "",
	aliases: {},
	not_found: {},
	...Xt
};
function sn(e, t) {
	for (let n in t) if (n in e && typeof e[n] != typeof t[n]) return !1;
	return !0;
}
function cn(e) {
	if (typeof e != "object" || !e) return null;
	let t = e;
	if (typeof t.prefix != "string" || !e.icons || typeof e.icons != "object" || !sn(e, on)) return null;
	let n = t.icons;
	for (let e in n) {
		let t = n[e];
		if (!e || typeof t.body != "string" || !sn(t, en)) return null;
	}
	let r = t.aliases || Object.create(null);
	for (let e in r) {
		let t = r[e], i = t.parent;
		if (!e || typeof i != "string" || !n[i] && !r[i] || !sn(t, en)) return null;
	}
	return t;
}
var ln = Object.create(null);
function un(e, t) {
	return {
		provider: e,
		prefix: t,
		icons: Object.create(null),
		missing: /* @__PURE__ */ new Set()
	};
}
function dn(e, t) {
	let n = ln[e] || (ln[e] = Object.create(null));
	return n[t] || (n[t] = un(e, t));
}
function fn(e, t) {
	return cn(t) ? an(t, (t, n) => {
		n ? e.icons[t] = n : e.missing.add(t);
	}) : [];
}
function pn(e, t, n) {
	try {
		if (typeof n.body == "string") return e.icons[t] = { ...n }, !0;
	} catch {}
	return !1;
}
var mn = !1;
function hn(e) {
	return typeof e == "boolean" && (mn = e), mn;
}
function gn(e) {
	let t = typeof e == "string" ? qt(e, !0, mn) : e;
	if (t) {
		let e = dn(t.provider, t.prefix), n = t.name;
		return e.icons[n] || (e.missing.has(n) ? null : void 0);
	}
}
function _n(e, t) {
	let n = qt(e, !0, mn);
	if (!n) return !1;
	let r = dn(n.provider, n.prefix);
	return t ? pn(r, n.name, t) : (r.missing.add(n.name), !0);
}
function vn(e, t) {
	if (typeof e != "object") return !1;
	if (typeof t != "string" && (t = e.provider || ""), mn && !t && !e.prefix) {
		let t = !1;
		return cn(e) && (e.prefix = "", an(e, (e, n) => {
			_n(e, n) && (t = !0);
		})), t;
	}
	let n = e.prefix;
	return Jt({
		prefix: n,
		name: "a"
	}) ? !!fn(dn(t, n), e) : !1;
}
var yn = Object.freeze({
	width: null,
	height: null
}), bn = Object.freeze({
	...yn,
	...Zt
}), xn = /(-?[0-9.]*[0-9]+[0-9.]*)/g, Sn = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function Cn(e, t, n) {
	if (t === 1) return e;
	if (n ||= 100, typeof e == "number") return Math.ceil(e * t * n) / n;
	if (typeof e != "string") return e;
	let r = e.split(xn);
	if (r === null || !r.length) return e;
	let i = [], a = r.shift(), o = Sn.test(a);
	for (;;) {
		if (o) {
			let e = parseFloat(a);
			isNaN(e) ? i.push(a) : i.push(Math.ceil(e * t * n) / n);
		} else i.push(a);
		if (a = r.shift(), a === void 0) return i.join("");
		o = !o;
	}
}
function wn(e, t = "defs") {
	let n = "", r = e.indexOf("<" + t);
	for (; r >= 0;) {
		let i = e.indexOf(">", r), a = e.indexOf("</" + t);
		if (i === -1 || a === -1) break;
		let o = e.indexOf(">", a);
		if (o === -1) break;
		n += e.slice(i + 1, a).trim(), e = e.slice(0, r).trim() + e.slice(o + 1);
	}
	return {
		defs: n,
		content: e
	};
}
function Tn(e, t) {
	return e ? "<defs>" + e + "</defs>" + t : t;
}
function En(e, t, n) {
	let r = wn(e);
	return Tn(r.defs, t + r.content + n);
}
var Dn = (e) => e === "unset" || e === "undefined" || e === "none";
function On(e, t) {
	let n = {
		...Qt,
		...e
	}, r = {
		...bn,
		...t
	}, i = {
		left: n.left,
		top: n.top,
		width: n.width,
		height: n.height
	}, a = n.body;
	[n, r].forEach((e) => {
		let t = [], n = e.hFlip, r = e.vFlip, o = e.rotate;
		n ? r ? o += 2 : (t.push("translate(" + (i.width + i.left).toString() + " " + (0 - i.top).toString() + ")"), t.push("scale(-1 1)"), i.top = i.left = 0) : r && (t.push("translate(" + (0 - i.left).toString() + " " + (i.height + i.top).toString() + ")"), t.push("scale(1 -1)"), i.top = i.left = 0);
		let s;
		switch (o < 0 && (o -= Math.floor(o / 4) * 4), o %= 4, o) {
			case 1:
				s = i.height / 2 + i.top, t.unshift("rotate(90 " + s.toString() + " " + s.toString() + ")");
				break;
			case 2:
				t.unshift("rotate(180 " + (i.width / 2 + i.left).toString() + " " + (i.height / 2 + i.top).toString() + ")");
				break;
			case 3: s = i.width / 2 + i.left, t.unshift("rotate(-90 " + s.toString() + " " + s.toString() + ")");
		}
		o % 2 == 1 && (i.left !== i.top && (s = i.left, i.left = i.top, i.top = s), i.width !== i.height && (s = i.width, i.width = i.height, i.height = s)), t.length && (a = En(a, "<g transform=\"" + t.join(" ") + "\">", "</g>"));
	});
	let o = r.width, s = r.height, c = i.width, l = i.height, u, d;
	o === null ? (d = s === null ? "1em" : s === "auto" ? l : s, u = Cn(d, c / l)) : (u = o === "auto" ? c : o, d = s === null ? Cn(u, l / c) : s === "auto" ? l : s);
	let f = {}, p = (e, t) => {
		Dn(t) || (f[e] = t.toString());
	};
	p("width", u), p("height", d);
	let m = [
		i.left,
		i.top,
		c,
		l
	];
	return f.viewBox = m.join(" "), {
		attributes: f,
		viewBox: m,
		body: a
	};
}
var kn = /\sid="(\S+)"/g, An = /* @__PURE__ */ new Map();
function jn(e) {
	e = e.replace(/[0-9]+$/, "") || "a";
	let t = An.get(e) || 0;
	return An.set(e, t + 1), t ? `${e}${t}` : e;
}
function Mn(e) {
	let t = [], n;
	for (; n = kn.exec(e);) t.push(n[1]);
	if (!t.length) return e;
	let r = "suffix" + (Math.random() * 16777216 | Date.now()).toString(16);
	return t.forEach((t) => {
		let n = jn(t), i = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		e = e.replace(RegExp("([#;\"])(" + i + ")([\")]|\\.[a-z])", "g"), "$1" + n + r + "$3");
	}), e = e.replace(new RegExp(r, "g"), ""), e;
}
var Nn = Object.create(null);
function Pn(e, t) {
	Nn[e] = t;
}
function Fn(e) {
	return Nn[e] || Nn[""];
}
function In(e) {
	let t;
	if (typeof e.resources == "string") t = [e.resources];
	else if (t = e.resources, !(t instanceof Array) || !t.length) return null;
	return {
		resources: t,
		path: e.path || "/",
		maxURL: e.maxURL || 500,
		rotate: e.rotate || 2e3,
		timeout: e.timeout || 1e4,
		random: e.random === !0,
		index: e.index || 0,
		dataAfterTimeout: e.dataAfterTimeout !== !1
	};
}
var Ln = Object.create(null);
Ln[""] = In({ resources: ["https://api.iconify.design", "https://api2.iconify.design"] });
function Rn(e, t) {
	let n = In(t);
	return n !== null && (Ln[e] = n, !0);
}
function zn(e) {
	return Ln[e];
}
var Bn = (() => {
	let e;
	try {
		if (e = fetch, typeof e == "function") return e;
	} catch {}
})();
function Vn(e, t) {
	let n = zn(e);
	if (!n) return 0;
	let r;
	if (!n.maxURL) r = 0;
	else {
		let e = 0;
		n.resources.forEach((t) => {
			e = Math.max(e, t.length);
		});
		let i = t + ".json?icons=";
		r = n.maxURL - e - n.path.length - i.length;
	}
	return r;
}
function Hn(e) {
	return e === 404;
}
var Un = (e, t, n) => {
	let r = [], i = Vn(e, t), a = "icons", o = {
		type: a,
		provider: e,
		prefix: t,
		icons: []
	}, s = 0;
	return n.forEach((n, c) => {
		s += n.length + 1, s >= i && c > 0 && (r.push(o), o = {
			type: a,
			provider: e,
			prefix: t,
			icons: []
		}, s = n.length), o.icons.push(n);
	}), r.push(o), r;
};
function Wn(e) {
	if (typeof e == "string") {
		let t = zn(e);
		if (t) return t.path;
	}
	return "/";
}
var Gn = {
	prepare: Un,
	send: (e, t, n) => {
		if (!Bn) {
			n("abort", 424);
			return;
		}
		let r = Wn(t.provider);
		switch (t.type) {
			case "icons": {
				let e = t.prefix, n = t.icons.join(","), i = new URLSearchParams({ icons: n });
				r += e + ".json?" + i.toString();
				break;
			}
			case "custom": {
				let e = t.uri;
				r += e.slice(0, 1) === "/" ? e.slice(1) : e;
				break;
			}
			default:
				n("abort", 400);
				return;
		}
		let i = 503;
		Bn(e + r).then((e) => {
			let t = e.status;
			if (t !== 200) setTimeout(() => {
				n(Hn(t) ? "abort" : "next", t);
			});
			else return i = 501, e.json();
		}).then((e) => {
			setTimeout(typeof e != "object" || !e ? () => {
				e === 404 ? n("abort", e) : n("next", i);
			} : () => {
				n("success", e);
			});
		}).catch(() => {
			n("next", i);
		});
	}
};
function Kn(e, t) {
	e.forEach((e) => {
		let n = e.loaderCallbacks;
		n && (e.loaderCallbacks = n.filter((e) => e.id !== t));
	});
}
function qn(e) {
	e.pendingCallbacksFlag || (e.pendingCallbacksFlag = !0, setTimeout(() => {
		e.pendingCallbacksFlag = !1;
		let t = e.loaderCallbacks ? e.loaderCallbacks.slice(0) : [];
		if (!t.length) return;
		let n = !1, r = e.provider, i = e.prefix;
		t.forEach((t) => {
			let a = t.icons, o = a.pending.length;
			a.pending = a.pending.filter((t) => {
				if (t.prefix !== i) return !0;
				let o = t.name;
				if (e.icons[o]) a.loaded.push({
					provider: r,
					prefix: i,
					name: o
				});
				else if (e.missing.has(o)) a.missing.push({
					provider: r,
					prefix: i,
					name: o
				});
				else return n = !0, !0;
				return !1;
			}), a.pending.length !== o && (n || Kn([e], t.id), t.callback(a.loaded.slice(0), a.missing.slice(0), a.pending.slice(0), t.abort));
		});
	}));
}
var Jn = 0;
function Yn(e, t, n) {
	let r = Jn++, i = Kn.bind(null, n, r);
	if (!t.pending.length) return i;
	let a = {
		id: r,
		icons: t,
		callback: e,
		abort: i
	};
	return n.forEach((e) => {
		(e.loaderCallbacks ||= []).push(a);
	}), i;
}
function Xn(e) {
	let t = {
		loaded: [],
		missing: [],
		pending: []
	}, n = Object.create(null);
	e.sort((e, t) => e.provider === t.provider ? e.prefix === t.prefix ? e.name.localeCompare(t.name) : e.prefix.localeCompare(t.prefix) : e.provider.localeCompare(t.provider));
	let r = {
		provider: "",
		prefix: "",
		name: ""
	};
	return e.forEach((e) => {
		if (r.name === e.name && r.prefix === e.prefix && r.provider === e.provider) return;
		r = e;
		let i = e.provider, a = e.prefix, o = e.name, s = n[i] || (n[i] = Object.create(null)), c = s[a] || (s[a] = dn(i, a)), l;
		l = o in c.icons ? t.loaded : a === "" || c.missing.has(o) ? t.missing : t.pending;
		let u = {
			provider: i,
			prefix: a,
			name: o
		};
		l.push(u);
	}), t;
}
function Zn(e, t = !0, n = !1) {
	let r = [];
	return e.forEach((e) => {
		let i = typeof e == "string" ? qt(e, t, n) : e;
		i && r.push(i);
	}), r;
}
var Qn = {
	resources: [],
	index: 0,
	timeout: 2e3,
	rotate: 750,
	random: !1,
	dataAfterTimeout: !1
};
function $n(e, t, n, r) {
	let i = e.resources.length, a = e.random ? Math.floor(Math.random() * i) : e.index, o;
	if (e.random) {
		let t = e.resources.slice(0);
		for (o = []; t.length > 1;) {
			let e = Math.floor(Math.random() * t.length);
			o.push(t[e]), t = t.slice(0, e).concat(t.slice(e + 1));
		}
		o = o.concat(t);
	} else o = e.resources.slice(a).concat(e.resources.slice(0, a));
	let s = Date.now(), c = "pending", l = 0, u, d = null, f = [], p = [];
	typeof r == "function" && p.push(r);
	function m() {
		d &&= (clearTimeout(d), null);
	}
	function h() {
		c === "pending" && (c = "aborted"), m(), f.forEach((e) => {
			e.status === "pending" && (e.status = "aborted");
		}), f = [];
	}
	function g(e, t) {
		t && (p = []), typeof e == "function" && p.push(e);
	}
	function _() {
		return {
			startTime: s,
			payload: t,
			status: c,
			queriesSent: l,
			queriesPending: f.length,
			subscribe: g,
			abort: h
		};
	}
	function v() {
		c = "failed", p.forEach((e) => {
			e(void 0, u);
		});
	}
	function y() {
		f.forEach((e) => {
			e.status === "pending" && (e.status = "aborted");
		}), f = [];
	}
	function b(t, n, r) {
		let i = n !== "success";
		switch (f = f.filter((e) => e !== t), c) {
			case "pending": break;
			case "failed":
				if (i || !e.dataAfterTimeout) return;
				break;
			default: return;
		}
		if (n === "abort") u = r, v();
		else if (i) u = r, f.length || (o.length ? x() : v());
		else {
			if (m(), y(), !e.random) {
				let n = e.resources.indexOf(t.resource);
				n !== -1 && n !== e.index && (e.index = n);
			}
			c = "completed", p.forEach((e) => {
				e(r);
			});
		}
	}
	function x() {
		if (c !== "pending") return;
		m();
		let r = o.shift();
		if (r === void 0) {
			if (f.length) {
				d = setTimeout(() => {
					m(), c === "pending" && (y(), v());
				}, e.timeout);
				return;
			}
			v();
			return;
		}
		let i = {
			status: "pending",
			resource: r,
			callback: (e, t) => {
				b(i, e, t);
			}
		};
		f.push(i), l++, d = setTimeout(x, e.rotate), n(r, t, i.callback);
	}
	return setTimeout(x), _;
}
function er(e) {
	let t = {
		...Qn,
		...e
	}, n = [];
	function r() {
		n = n.filter((e) => e().status === "pending");
	}
	function i(e, i, a) {
		let o = $n(t, e, i, (e, t) => {
			r(), a && a(e, t);
		});
		return n.push(o), o;
	}
	function a(e) {
		return n.find((t) => e(t)) || null;
	}
	return {
		query: i,
		find: a,
		setIndex: (e) => {
			t.index = e;
		},
		getIndex: () => t.index,
		cleanup: r
	};
}
function tr() {}
var nr = Object.create(null);
function rr(e) {
	if (!nr[e]) {
		let t = zn(e);
		if (!t) return;
		nr[e] = {
			config: t,
			redundancy: er(t)
		};
	}
	return nr[e];
}
function ir(e, t, n) {
	let r, i;
	if (typeof e == "string") {
		let t = Fn(e);
		if (!t) return n(void 0, 424), tr;
		i = t.send;
		let a = rr(e);
		a && (r = a.redundancy);
	} else {
		let t = In(e);
		if (t) {
			r = er(t);
			let n = Fn(e.resources ? e.resources[0] : "");
			n && (i = n.send);
		}
	}
	return !r || !i ? (n(void 0, 424), tr) : r.query(t, i, n)().abort;
}
function ar() {}
function or(e) {
	e.iconsLoaderFlag || (e.iconsLoaderFlag = !0, setTimeout(() => {
		e.iconsLoaderFlag = !1, qn(e);
	}));
}
function sr(e) {
	let t = [], n = [];
	return e.forEach((e) => {
		(e.match(Kt) ? t : n).push(e);
	}), {
		valid: t,
		invalid: n
	};
}
function cr(e, t, n) {
	function r() {
		let n = e.pendingIcons;
		t.forEach((t) => {
			n && n.delete(t), e.icons[t] || e.missing.add(t);
		});
	}
	if (n && typeof n == "object") try {
		if (!fn(e, n).length) {
			r();
			return;
		}
	} catch (e) {
		console.error(e);
	}
	r(), or(e);
}
function lr(e, t) {
	e instanceof Promise ? e.then((e) => {
		t(e);
	}).catch(() => {
		t(null);
	}) : t(e);
}
function ur(e, t) {
	e.iconsToLoad = e.iconsToLoad ? e.iconsToLoad.concat(t).sort() : t, e.iconsQueueFlag || (e.iconsQueueFlag = !0, setTimeout(() => {
		e.iconsQueueFlag = !1;
		let { provider: t, prefix: n } = e, r = e.iconsToLoad;
		if (delete e.iconsToLoad, !r || !r.length) return;
		let i = e.loadIcon;
		if (e.loadIcons && (r.length > 1 || !i)) {
			lr(e.loadIcons(r, n, t), (t) => {
				cr(e, r, t);
			});
			return;
		}
		if (i) {
			r.forEach((r) => {
				lr(i(r, n, t), (t) => {
					cr(e, [r], t ? {
						prefix: n,
						icons: { [r]: t }
					} : null);
				});
			});
			return;
		}
		let { valid: a, invalid: o } = sr(r);
		if (o.length && cr(e, o, null), !a.length) return;
		let s = n.match(Kt) ? Fn(t) : null;
		s ? s.prepare(t, n, a).forEach((n) => {
			ir(t, n, (t) => {
				cr(e, n.icons, t);
			});
		}) : cr(e, a, null);
	}));
}
var dr = (e, t) => {
	let n = Xn(Zn(e, !0, hn()));
	if (!n.pending.length) {
		let e = !0;
		return t && setTimeout(() => {
			e && t(n.loaded, n.missing, n.pending, ar);
		}), () => {
			e = !1;
		};
	}
	let r = Object.create(null), i = [], a, o;
	return n.pending.forEach((e) => {
		let { provider: t, prefix: n } = e;
		if (n === o && t === a) return;
		a = t, o = n, i.push(dn(t, n));
		let s = r[t] || (r[t] = Object.create(null));
		s[n] || (s[n] = []);
	}), n.pending.forEach((e) => {
		let { provider: t, prefix: n, name: i } = e, a = dn(t, n), o = a.pendingIcons ||= /* @__PURE__ */ new Set();
		o.has(i) || (o.add(i), r[t][n].push(i));
	}), i.forEach((e) => {
		let t = r[e.provider][e.prefix];
		t.length && ur(e, t);
	}), t ? Yn(t, n, i) : ar;
};
function fr(e, t) {
	let n = { ...e };
	for (let e in t) {
		let r = t[e], i = typeof r;
		e in yn ? (r === null || r && (i === "string" || i === "number")) && (n[e] = r) : i === typeof n[e] && (n[e] = e === "rotate" ? r % 4 : r);
	}
	return n;
}
var pr = /[\s,]+/;
function mr(e, t) {
	t.split(pr).forEach((t) => {
		switch (t.trim()) {
			case "horizontal":
				e.hFlip = !0;
				break;
			case "vertical": e.vFlip = !0;
		}
	});
}
function hr(e, t = 0) {
	let n = e.replace(/^-?[0-9.]*/, "");
	function r(e) {
		for (; e < 0;) e += 4;
		return e % 4;
	}
	if (n === "") {
		let t = parseInt(e);
		return isNaN(t) ? 0 : r(t);
	}
	if (n !== e) {
		let t = 0;
		switch (n) {
			case "%":
				t = 25;
				break;
			case "deg": t = 90;
		}
		if (t) {
			let i = parseFloat(e.slice(0, e.length - n.length));
			return isNaN(i) ? 0 : (i /= t, i % 1 == 0 ? r(i) : 0);
		}
	}
	return t;
}
function gr(e, t) {
	let n = e.indexOf("xlink:") === -1 ? "" : " xmlns:xlink=\"http://www.w3.org/1999/xlink\"";
	for (let e in t) n += " " + e + "=\"" + t[e] + "\"";
	return "<svg xmlns=\"http://www.w3.org/2000/svg\"" + n + ">" + e + "</svg>";
}
function _r(e) {
	return e.replace(/"/g, "'").replace(/%/g, "%25").replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/\s+/g, " ").replace(/:/g, "%3A").replace(/\//g, "%2F");
}
function vr(e) {
	return "data:image/svg+xml," + _r(e);
}
function yr(e) {
	return "url(\"" + vr(e) + "\")";
}
var br = {
	...bn,
	inline: !1
}, xr = {
	xmlns: "http://www.w3.org/2000/svg",
	"xmlns:xlink": "http://www.w3.org/1999/xlink",
	"aria-hidden": !0,
	role: "img"
}, Sr = { display: "inline-block" }, Cr = { backgroundColor: "currentColor" }, wr = { backgroundColor: "transparent" }, Tr = {
	Image: "var(--svg)",
	Repeat: "no-repeat",
	Size: "100% 100%"
}, Er = {
	webkitMask: Cr,
	mask: Cr,
	background: wr
};
for (let e in Er) {
	let t = Er[e];
	for (let n in Tr) t[e + n] = Tr[n];
}
var Dr = {};
["horizontal", "vertical"].forEach((e) => {
	let t = e.slice(0, 1) + "Flip";
	Dr[e + "-flip"] = t, Dr[e.slice(0, 1) + "-flip"] = t, Dr[e + "Flip"] = t;
});
function Or(e) {
	return e + (e.match(/^[-0-9.]+$/) ? "px" : "");
}
var kr = (e, t) => {
	let n = fr(br, t), r = { ...xr }, i = t.mode || "svg", o = {}, s = t.style, c = typeof s == "object" && !(s instanceof Array) ? s : {};
	for (let e in t) {
		let i = t[e];
		if (i !== void 0) switch (e) {
			case "icon":
			case "style":
			case "onLoad":
			case "mode":
			case "ssr":
			case "customise": break;
			case "inline":
			case "hFlip":
			case "vFlip":
				n[e] = i === !0 || i === "true" || i === 1;
				break;
			case "flip": break;
			case "color":
				o.color = i;
				break;
			case "rotate":
				typeof i == "string" ? n[e] = hr(i) : typeof i == "number" && (n[e] = i);
				break;
			case "ariaHidden":
			case "aria-hidden":
				i !== !0 && i !== "true" && delete r["aria-hidden"];
				break;
			default: {
				let t = Dr[e];
				t ? (i === !0 || i === "true" || i === 1) && (n[t] = !0) : br[e] === void 0 && (r[e] = i);
			}
		}
	}
	typeof t.flip == "string" && mr(n, t.flip);
	let l = On(e, n), u = l.attributes;
	if (n.inline && (o.verticalAlign = "-0.125em"), i === "svg") return r.style = {
		...o,
		...c
	}, Object.assign(r, u), r.innerHTML = Mn(l.body), a("svg", r);
	let { body: d, width: f, height: p } = e, m = i === "mask" || i !== "bg" && d.indexOf("currentColor") !== -1, h = gr(d, {
		...u,
		width: f + "",
		height: p + ""
	});
	return r.style = {
		...o,
		"--svg": yr(h),
		width: Or(u.width),
		height: Or(u.height),
		...Sr,
		...m ? Cr : wr,
		...c
	}, a("span", r);
};
if (hn(!0), Pn("", Gn), typeof document < "u" && typeof window < "u") {
	let e = window;
	if (e.IconifyPreload !== void 0) {
		let t = e.IconifyPreload, n = "Invalid IconifyPreload syntax.";
		typeof t == "object" && t && (t instanceof Array ? t : [t]).forEach((e) => {
			try {
				(typeof e != "object" || !e || e instanceof Array || typeof e.icons != "object" || typeof e.prefix != "string" || !vn(e)) && console.error(n);
			} catch {
				console.error(n);
			}
		});
	}
	if (e.IconifyProviders !== void 0) {
		let t = e.IconifyProviders;
		if (typeof t == "object" && t) for (let e in t) {
			let n = "IconifyProviders[" + e + "] is invalid.";
			try {
				let r = t[e];
				if (typeof r != "object" || !r || r.resources === void 0) continue;
				Rn(e, r) || console.error(n);
			} catch {
				console.error(n);
			}
		}
	}
}
var Ar = {
	...Qt,
	body: ""
};
n((e, { emit: t }) => {
	let n = _(null);
	function r() {
		n.value &&= (n.value.abort?.(), null);
	}
	let i = _(!!e.ssr), a = _(""), o = v(null);
	function s() {
		let i = e.icon;
		if (typeof i == "object" && i && typeof i.body == "string") return a.value = "", { data: i };
		let o;
		if (typeof i != "string" || (o = qt(i, !1, !0)) === null) return null;
		let s = gn(o);
		if (!s) {
			let e = n.value;
			return e && e.name === i || (s === null ? n.value = { name: i } : n.value = {
				name: i,
				abort: dr([o], c)
			}), null;
		}
		r(), a.value !== i && (a.value = i, l(() => {
			t("load", i);
		}));
		let u = e.customise;
		if (u) {
			s = Object.assign({}, s);
			let e = u(s.body, o.name, o.prefix, o.provider);
			typeof e == "string" && (s.body = e);
		}
		let d = ["iconify"];
		return o.prefix !== "" && d.push("iconify--" + o.prefix), o.provider !== "" && d.push("iconify--" + o.provider), {
			data: s,
			classes: d
		};
	}
	function c() {
		let e = s();
		e ? e.data !== o.value?.data && (o.value = e) : o.value = null;
	}
	return i.value ? c() : p(() => {
		i.value = !0, c();
	}), b(() => e.icon, c), h(r), () => {
		let t = o.value;
		if (!t) return kr(Ar, e);
		let n = e;
		return t.classes && (n = {
			...e,
			class: t.classes.join(" ")
		}), kr({
			...Qt,
			...t.data
		}, n);
	};
}, {
	props: {
		icon: {
			type: [String, Object],
			required: !0
		},
		mode: { type: String },
		ssr: { type: Boolean },
		width: { type: [String, Number] },
		height: { type: [String, Number] },
		style: { type: [String, Object] },
		color: { type: String },
		inline: { type: Boolean },
		rotate: { type: [Number, String] },
		hFlip: { type: Boolean },
		horizontalFlip: { type: Boolean },
		vFlip: { type: Boolean },
		verticalFlip: { type: Boolean },
		flip: { type: String },
		id: { type: String },
		ariaHidden: {
			type: [Boolean, String],
			default: void 0
		},
		customise: { type: Function },
		title: { type: String }
	},
	emits: ["load"]
});
var jr = class e {
	static __container_entry_key = "LoggerService";
	level = "info";
	disabled = !1;
	meta = {};
	constructor(e) {
		this.level = e?.level || this.level, this.disabled = e?.disabled || this.disabled, this.meta = e?.meta || this.meta;
	}
	static LEVELS = [
		"error",
		"warn",
		"info",
		"verbose",
		"debug",
		"silly"
	];
	static disabled() {
		return new e({ disabled: !0 });
	}
	setMeta(e) {
		return this.meta = e, this;
	}
	setLevel(e) {
		return this.level = e, this;
	}
	isEnabled(e) {
		if (this.disabled) return !1;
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
		return new e({
			label: t.label || this.meta.label,
			level: t.level || this.level,
			disabled: t.disabled || this.disabled,
			meta: {
				...this.meta,
				...t.meta
			}
		});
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
}, Mr = L.proxy(jr), Nr = L.proxy(ae), Pr = class {
	static __container_entry_key = "LayoutService";
	components = /* @__PURE__ */ new Map();
	options = {};
	currendId = null;
	add(e) {
		this.components.set(e.id, e.component), this.options = e.options || {};
	}
	has(e) {
		return this.components.has(e);
	}
	get(e) {
		let t = this.components.get(e);
		if (!t) throw new Xe(`Layout ${e} not found`);
		return t;
	}
	getOptions() {
		return this.options;
	}
	getCurrent() {
		return this.currendId ? this.get(this.currendId) : null;
	}
	setCurrent(e) {
		this.currendId = e, Nr.emit("layout:change", e);
	}
	setOptions(e = {}) {
		this.options = e, Nr.emit("layout:set-options", e);
	}
}, Fr = class {
	id;
	aliases;
	order;
	async register() {}
	async load() {}
	async boot() {}
	async shutdown() {}
}, Ir = typeof global == "object" && global && global.Object === Object && global, Lr = typeof self == "object" && self && self.Object === Object && self, Rr = Ir || Lr || Function("return this")(), zr = Rr.Symbol, Br = Object.prototype, Vr = Br.hasOwnProperty, Hr = Br.toString, Ur = zr ? zr.toStringTag : void 0;
function Wr(e) {
	var t = Vr.call(e, Ur), n = e[Ur];
	try {
		e[Ur] = void 0;
		var r = !0;
	} catch {}
	var i = Hr.call(e);
	return r && (t ? e[Ur] = n : delete e[Ur]), i;
}
var Gr = Object.prototype.toString;
function Kr(e) {
	return Gr.call(e);
}
var qr = "[object Null]", Jr = "[object Undefined]", Yr = zr ? zr.toStringTag : void 0;
function Xr(e) {
	return e == null ? e === void 0 ? Jr : qr : Yr && Yr in Object(e) ? Wr(e) : Kr(e);
}
function Zr(e) {
	return typeof e == "object" && !!e;
}
var Qr = "[object Symbol]";
function $r(e) {
	return typeof e == "symbol" || Zr(e) && Xr(e) == Qr;
}
function ei(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
var ti = Array.isArray, ni = 1 / 0, ri = zr ? zr.prototype : void 0, ii = ri ? ri.toString : void 0;
function ai(e) {
	if (typeof e == "string") return e;
	if (ti(e)) return ei(e, ai) + "";
	if ($r(e)) return ii ? ii.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -ni ? "-0" : t;
}
function oi(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
function si(e) {
	return e;
}
var ci = "[object AsyncFunction]", li = "[object Function]", ui = "[object GeneratorFunction]", di = "[object Proxy]";
function fi(e) {
	if (!oi(e)) return !1;
	var t = Xr(e);
	return t == li || t == ui || t == ci || t == di;
}
var pi = Rr["__core-js_shared__"], mi = function() {
	var e = /[^.]+$/.exec(pi && pi.keys && pi.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function hi(e) {
	return !!mi && mi in e;
}
var gi = Function.prototype.toString;
function _i(e) {
	if (e != null) {
		try {
			return gi.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
var vi = /[\\^$.*+?()[\]{}|]/g, yi = /^\[object .+?Constructor\]$/, bi = Function.prototype, xi = Object.prototype, Si = bi.toString, Ci = xi.hasOwnProperty, wi = RegExp("^" + Si.call(Ci).replace(vi, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function Ti(e) {
	return !oi(e) || hi(e) ? !1 : (fi(e) ? wi : yi).test(_i(e));
}
function Ei(e, t) {
	return e?.[t];
}
function Di(e, t) {
	var n = Ei(e, t);
	return Ti(n) ? n : void 0;
}
var Oi = Di(Rr, "WeakMap");
function ki(e, t, n) {
	switch (n.length) {
		case 0: return e.call(t);
		case 1: return e.call(t, n[0]);
		case 2: return e.call(t, n[0], n[1]);
		case 3: return e.call(t, n[0], n[1], n[2]);
	}
	return e.apply(t, n);
}
var Ai = 800, ji = 16, Mi = Date.now;
function Ni(e) {
	var t = 0, n = 0;
	return function() {
		var r = Mi(), i = ji - (r - n);
		if (n = r, i > 0) {
			if (++t >= Ai) return arguments[0];
		} else t = 0;
		return e.apply(void 0, arguments);
	};
}
function Pi(e) {
	return function() {
		return e;
	};
}
var Fi = function() {
	try {
		var e = Di(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}(), Ii = Ni(Fi ? function(e, t) {
	return Fi(e, "toString", {
		configurable: !0,
		enumerable: !1,
		value: Pi(t),
		writable: !0
	});
} : si);
function Li(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
	return e;
}
var Ri = 0x1fffffffffffff, zi = /^(?:0|[1-9]\d*)$/;
function Bi(e, t) {
	var n = typeof e;
	return t ??= Ri, !!t && (n == "number" || n != "symbol" && zi.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
function Vi(e, t, n) {
	t == "__proto__" && Fi ? Fi(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
function Hi(e, t) {
	return e === t || e !== e && t !== t;
}
var Ui = Object.prototype.hasOwnProperty;
function Wi(e, t, n) {
	var r = e[t];
	(!(Ui.call(e, t) && Hi(r, n)) || n === void 0 && !(t in e)) && Vi(e, t, n);
}
function Gi(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? Vi(n, s, c) : Wi(n, s, c);
	}
	return n;
}
var Ki = Math.max;
function qi(e, t, n) {
	return t = Ki(t === void 0 ? e.length - 1 : t, 0), function() {
		for (var r = arguments, i = -1, a = Ki(r.length - t, 0), o = Array(a); ++i < a;) o[i] = r[t + i];
		i = -1;
		for (var s = Array(t + 1); ++i < t;) s[i] = r[i];
		return s[t] = n(o), ki(e, this, s);
	};
}
function Ji(e, t) {
	return Ii(qi(e, t, si), e + "");
}
var Yi = 0x1fffffffffffff;
function Xi(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Yi;
}
function Zi(e) {
	return e != null && Xi(e.length) && !fi(e);
}
function Qi(e, t, n) {
	if (!oi(n)) return !1;
	var r = typeof t;
	return (r == "number" ? Zi(n) && Bi(t, n.length) : r == "string" && t in n) ? Hi(n[t], e) : !1;
}
function $i(e) {
	return Ji(function(t, n) {
		var r = -1, i = n.length, a = i > 1 ? n[i - 1] : void 0, o = i > 2 ? n[2] : void 0;
		for (a = e.length > 3 && typeof a == "function" ? (i--, a) : void 0, o && Qi(n[0], n[1], o) && (a = i < 3 ? void 0 : a, i = 1), t = Object(t); ++r < i;) {
			var s = n[r];
			s && e(t, s, r, a);
		}
		return t;
	});
}
var ea = Object.prototype;
function ta(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || ea);
}
function na(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
var ra = "[object Arguments]";
function ia(e) {
	return Zr(e) && Xr(e) == ra;
}
var aa = Object.prototype, oa = aa.hasOwnProperty, sa = aa.propertyIsEnumerable, ca = ia(function() {
	return arguments;
}()) ? ia : function(e) {
	return Zr(e) && oa.call(e, "callee") && !sa.call(e, "callee");
};
function la() {
	return !1;
}
var ua = typeof exports == "object" && exports && !exports.nodeType && exports, da = ua && typeof module == "object" && module && !module.nodeType && module, fa = da && da.exports === ua ? Rr.Buffer : void 0, pa = (fa ? fa.isBuffer : void 0) || la, ma = "[object Arguments]", ha = "[object Array]", ga = "[object Boolean]", _a = "[object Date]", va = "[object Error]", ya = "[object Function]", ba = "[object Map]", xa = "[object Number]", Sa = "[object Object]", Ca = "[object RegExp]", wa = "[object Set]", Ta = "[object String]", Ea = "[object WeakMap]", Da = "[object ArrayBuffer]", Oa = "[object DataView]", ka = "[object Float32Array]", Aa = "[object Float64Array]", ja = "[object Int8Array]", Ma = "[object Int16Array]", Na = "[object Int32Array]", Pa = "[object Uint8Array]", Fa = "[object Uint8ClampedArray]", Ia = "[object Uint16Array]", La = "[object Uint32Array]", B = {};
B[ka] = B[Aa] = B[ja] = B[Ma] = B[Na] = B[Pa] = B[Fa] = B[Ia] = B[La] = !0, B[ma] = B[ha] = B[Da] = B[ga] = B[Oa] = B[_a] = B[va] = B[ya] = B[ba] = B[xa] = B[Sa] = B[Ca] = B[wa] = B[Ta] = B[Ea] = !1;
function Ra(e) {
	return Zr(e) && Xi(e.length) && !!B[Xr(e)];
}
function za(e) {
	return function(t) {
		return e(t);
	};
}
var Ba = typeof exports == "object" && exports && !exports.nodeType && exports, Va = Ba && typeof module == "object" && module && !module.nodeType && module, Ha = Va && Va.exports === Ba && Ir.process, Ua = function() {
	try {
		return Va && Va.require && Va.require("util").types || Ha && Ha.binding && Ha.binding("util");
	} catch {}
}(), Wa = Ua && Ua.isTypedArray, Ga = Wa ? za(Wa) : Ra, Ka = Object.prototype.hasOwnProperty;
function qa(e, t) {
	var n = ti(e), r = !n && ca(e), i = !n && !r && pa(e), a = !n && !r && !i && Ga(e), o = n || r || i || a, s = o ? na(e.length, String) : [], c = s.length;
	for (var l in e) (t || Ka.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || Bi(l, c))) && s.push(l);
	return s;
}
function Ja(e, t) {
	return function(n) {
		return e(t(n));
	};
}
var Ya = Ja(Object.keys, Object), Xa = Object.prototype.hasOwnProperty;
function Za(e) {
	if (!ta(e)) return Ya(e);
	var t = [];
	for (var n in Object(e)) Xa.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
function Qa(e) {
	return Zi(e) ? qa(e) : Za(e);
}
var $a = $i(function(e, t, n, r) {
	Gi(t, Qa(t), e, r);
}), eo = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, to = /^\w*$/;
function no(e, t) {
	if (ti(e)) return !1;
	var n = typeof e;
	return n == "number" || n == "symbol" || n == "boolean" || e == null || $r(e) ? !0 : to.test(e) || !eo.test(e) || t != null && e in Object(t);
}
var ro = Di(Object, "create"), io = "__lodash_hash_undefined__", ao = Object.prototype.hasOwnProperty, oo = Object.prototype.hasOwnProperty, so = "__lodash_hash_undefined__";
function co(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
co.prototype.clear = function() {
	this.__data__ = ro ? ro(null) : {}, this.size = 0;
}, co.prototype.delete = function(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}, co.prototype.get = function(e) {
	var t = this.__data__;
	if (ro) {
		var n = t[e];
		return n === io ? void 0 : n;
	}
	return ao.call(t, e) ? t[e] : void 0;
}, co.prototype.has = function(e) {
	var t = this.__data__;
	return ro ? t[e] !== void 0 : oo.call(t, e);
}, co.prototype.set = function(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = ro && t === void 0 ? so : t, this;
};
function lo(e, t) {
	for (var n = e.length; n--;) if (Hi(e[n][0], t)) return n;
	return -1;
}
var uo = Array.prototype.splice;
function fo(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
fo.prototype.clear = function() {
	this.__data__ = [], this.size = 0;
}, fo.prototype.delete = function(e) {
	var t = this.__data__, n = lo(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : uo.call(t, n, 1), --this.size, !0);
}, fo.prototype.get = function(e) {
	var t = this.__data__, n = lo(t, e);
	return n < 0 ? void 0 : t[n][1];
}, fo.prototype.has = function(e) {
	return lo(this.__data__, e) > -1;
}, fo.prototype.set = function(e, t) {
	var n = this.__data__, r = lo(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
};
var po = Di(Rr, "Map");
function mo(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
function ho(e, t) {
	var n = e.__data__;
	return mo(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
function go(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
go.prototype.clear = function() {
	this.size = 0, this.__data__ = {
		hash: new co(),
		map: new (po || fo)(),
		string: new co()
	};
}, go.prototype.delete = function(e) {
	var t = ho(this, e).delete(e);
	return this.size -= +!!t, t;
}, go.prototype.get = function(e) {
	return ho(this, e).get(e);
}, go.prototype.has = function(e) {
	return ho(this, e).has(e);
}, go.prototype.set = function(e, t) {
	var n = ho(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
};
var _o = "Expected a function";
function vo(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(_o);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (vo.Cache || go)(), n;
}
vo.Cache = go;
var yo = 500;
function bo(e) {
	var t = vo(e, function(e) {
		return n.size === yo && n.clear(), e;
	}), n = t.cache;
	return t;
}
var xo = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, So = /\\(\\)?/g, Co = bo(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(xo, function(e, n, r, i) {
		t.push(r ? i.replace(So, "$1") : n || e);
	}), t;
});
function wo(e) {
	return e == null ? "" : ai(e);
}
function To(e, t) {
	return ti(e) ? e : no(e, t) ? [e] : Co(wo(e));
}
var Eo = 1 / 0;
function Do(e) {
	if (typeof e == "string" || $r(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -Eo ? "-0" : t;
}
function Oo(e, t) {
	t = To(t, e);
	for (var n = 0, r = t.length; e != null && n < r;) e = e[Do(t[n++])];
	return n && n == r ? e : void 0;
}
function ko(e, t, n) {
	var r = e == null ? void 0 : Oo(e, t);
	return r === void 0 ? n : r;
}
function Ao(e, t) {
	for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
	return e;
}
var jo = Ja(Object.getPrototypeOf, Object), Mo = "[object Object]", No = Function.prototype, Po = Object.prototype, Fo = No.toString, Io = Po.hasOwnProperty, Lo = Fo.call(Object);
function Ro(e) {
	if (!Zr(e) || Xr(e) != Mo) return !1;
	var t = jo(e);
	if (t === null) return !0;
	var n = Io.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && Fo.call(n) == Lo;
}
var zo = "[object DOMException]", Bo = "[object Error]";
function Vo(e) {
	if (!Zr(e)) return !1;
	var t = Xr(e);
	return t == Bo || t == zo || typeof e.message == "string" && typeof e.name == "string" && !Ro(e);
}
var Ho = Ji(function(e, t) {
	try {
		return ki(e, void 0, t);
	} catch (e) {
		return Vo(e) ? e : Error(e);
	}
});
function Uo(e, t, n) {
	var r = -1, i = e.length;
	t < 0 && (t = -t > i ? 0 : i + t), n = n > i ? i : n, n < 0 && (n += i), i = t > n ? 0 : n - t >>> 0, t >>>= 0;
	for (var a = Array(i); ++r < i;) a[r] = e[r + t];
	return a;
}
function Wo(e) {
	return function(t) {
		return e?.[t];
	};
}
var Go = "\\ud800-\\udfff", Ko = "\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff", qo = "\\u2700-\\u27bf", Jo = "a-z\\xdf-\\xf6\\xf8-\\xff", Yo = "\\xac\\xb1\\xd7\\xf7", Xo = "\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf", Zo = "\\u2000-\\u206f", Qo = " \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000", $o = "A-Z\\xc0-\\xd6\\xd8-\\xde", es = "\\ufe0e\\ufe0f", ts = Yo + Xo + Zo + Qo, ns = "['’]", rs = "[" + ts + "]", is = "[" + Ko + "]", as = "\\d+", os = "[" + qo + "]", ss = "[" + Jo + "]", cs = "[^" + Go + ts + as + qo + Jo + $o + "]", ls = "(?:" + is + "|\\ud83c[\\udffb-\\udfff])", us = "[^" + Go + "]", ds = "(?:\\ud83c[\\udde6-\\uddff]){2}", fs = "[\\ud800-\\udbff][\\udc00-\\udfff]", ps = "[" + $o + "]", ms = "\\u200d", hs = "(?:" + ss + "|" + cs + ")", gs = "(?:" + ps + "|" + cs + ")", _s = "(?:" + ns + "(?:d|ll|m|re|s|t|ve))?", vs = "(?:" + ns + "(?:D|LL|M|RE|S|T|VE))?", ys = ls + "?", bs = "[" + es + "]?", xs = "(?:" + ms + "(?:" + [
	us,
	ds,
	fs
].join("|") + ")" + bs + ys + ")*", Ss = "\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])", Cs = "\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])", ws = bs + ys + xs, Ts = "(?:" + [
	os,
	ds,
	fs
].join("|") + ")" + ws;
RegExp([
	ps + "?" + ss + "+" + _s + "(?=" + [
		rs,
		ps,
		"$"
	].join("|") + ")",
	gs + "+" + vs + "(?=" + [
		rs,
		ps + hs,
		"$"
	].join("|") + ")",
	ps + "?" + hs + "+" + _s,
	ps + "+" + vs,
	Cs,
	Ss,
	as,
	Ts
].join("|"), "g");
var Es = 200;
function Ds(e) {
	var t = this.__data__ = new fo(e);
	this.size = t.size;
}
Ds.prototype.clear = function() {
	this.__data__ = new fo(), this.size = 0;
}, Ds.prototype.delete = function(e) {
	var t = this.__data__, n = t.delete(e);
	return this.size = t.size, n;
}, Ds.prototype.get = function(e) {
	return this.__data__.get(e);
}, Ds.prototype.has = function(e) {
	return this.__data__.has(e);
}, Ds.prototype.set = function(e, t) {
	var n = this.__data__;
	if (n instanceof fo) {
		var r = n.__data__;
		if (!po || r.length < Es - 1) return r.push([e, t]), this.size = ++n.size, this;
		n = this.__data__ = new go(r);
	}
	return n.set(e, t), this.size = n.size, this;
};
function Os(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
		var o = e[n];
		t(o, n, e) && (a[i++] = o);
	}
	return a;
}
function ks() {
	return [];
}
var As = Object.prototype.propertyIsEnumerable, js = Object.getOwnPropertySymbols, Ms = js ? function(e) {
	return e == null ? [] : (e = Object(e), Os(js(e), function(t) {
		return As.call(e, t);
	}));
} : ks;
function Ns(e, t, n) {
	var r = t(e);
	return ti(e) ? r : Ao(r, n(e));
}
function Ps(e) {
	return Ns(e, Qa, Ms);
}
var Fs = Di(Rr, "DataView"), Is = Di(Rr, "Promise"), Ls = Di(Rr, "Set"), Rs = "[object Map]", zs = "[object Object]", Bs = "[object Promise]", Vs = "[object Set]", Hs = "[object WeakMap]", Us = "[object DataView]", Ws = _i(Fs), Gs = _i(po), Ks = _i(Is), qs = _i(Ls), Js = _i(Oi), Ys = Xr;
(Fs && Ys(new Fs(/* @__PURE__ */ new ArrayBuffer(1))) != Us || po && Ys(new po()) != Rs || Is && Ys(Is.resolve()) != Bs || Ls && Ys(new Ls()) != Vs || Oi && Ys(new Oi()) != Hs) && (Ys = function(e) {
	var t = Xr(e), n = t == zs ? e.constructor : void 0, r = n ? _i(n) : "";
	if (r) switch (r) {
		case Ws: return Us;
		case Gs: return Rs;
		case Ks: return Bs;
		case qs: return Vs;
		case Js: return Hs;
	}
	return t;
});
var Xs = Ys, Zs = Rr.Uint8Array, Qs = "__lodash_hash_undefined__";
function $s(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.__data__ = new go(); ++t < n;) this.add(e[t]);
}
$s.prototype.add = $s.prototype.push = function(e) {
	return this.__data__.set(e, Qs), this;
}, $s.prototype.has = function(e) {
	return this.__data__.has(e);
};
function ec(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r;) if (t(e[n], n, e)) return !0;
	return !1;
}
function tc(e, t) {
	return e.has(t);
}
var nc = 1, rc = 2;
function ic(e, t, n, r, i, a) {
	var o = n & nc, s = e.length, c = t.length;
	if (s != c && !(o && c > s)) return !1;
	var l = a.get(e), u = a.get(t);
	if (l && u) return l == t && u == e;
	var d = -1, f = !0, p = n & rc ? new $s() : void 0;
	for (a.set(e, t), a.set(t, e); ++d < s;) {
		var m = e[d], h = t[d];
		if (r) var g = o ? r(h, m, d, t, e, a) : r(m, h, d, e, t, a);
		if (g !== void 0) {
			if (g) continue;
			f = !1;
			break;
		}
		if (p) {
			if (!ec(t, function(e, t) {
				if (!tc(p, t) && (m === e || i(m, e, n, r, a))) return p.push(t);
			})) {
				f = !1;
				break;
			}
		} else if (!(m === h || i(m, h, n, r, a))) {
			f = !1;
			break;
		}
	}
	return a.delete(e), a.delete(t), f;
}
function ac(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e, r) {
		n[++t] = [r, e];
	}), n;
}
function oc(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e) {
		n[++t] = e;
	}), n;
}
var sc = 1, cc = 2, lc = "[object Boolean]", uc = "[object Date]", dc = "[object Error]", fc = "[object Map]", pc = "[object Number]", mc = "[object RegExp]", hc = "[object Set]", gc = "[object String]", _c = "[object Symbol]", vc = "[object ArrayBuffer]", yc = "[object DataView]", bc = zr ? zr.prototype : void 0, xc = bc ? bc.valueOf : void 0;
function Sc(e, t, n, r, i, a, o) {
	switch (n) {
		case yc:
			if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
			e = e.buffer, t = t.buffer;
		case vc: return !(e.byteLength != t.byteLength || !a(new Zs(e), new Zs(t)));
		case lc:
		case uc:
		case pc: return Hi(+e, +t);
		case dc: return e.name == t.name && e.message == t.message;
		case mc:
		case gc: return e == t + "";
		case fc: var s = ac;
		case hc:
			var c = r & sc;
			if (s ||= oc, e.size != t.size && !c) return !1;
			var l = o.get(e);
			if (l) return l == t;
			r |= cc, o.set(e, t);
			var u = ic(s(e), s(t), r, i, a, o);
			return o.delete(e), u;
		case _c: if (xc) return xc.call(e) == xc.call(t);
	}
	return !1;
}
var Cc = 1, wc = Object.prototype.hasOwnProperty;
function Tc(e, t, n, r, i, a) {
	var o = n & Cc, s = Ps(e), c = s.length;
	if (c != Ps(t).length && !o) return !1;
	for (var l = c; l--;) {
		var u = s[l];
		if (!(o ? u in t : wc.call(t, u))) return !1;
	}
	var d = a.get(e), f = a.get(t);
	if (d && f) return d == t && f == e;
	var p = !0;
	a.set(e, t), a.set(t, e);
	for (var m = o; ++l < c;) {
		u = s[l];
		var h = e[u], g = t[u];
		if (r) var _ = o ? r(g, h, u, t, e, a) : r(h, g, u, e, t, a);
		if (!(_ === void 0 ? h === g || i(h, g, n, r, a) : _)) {
			p = !1;
			break;
		}
		m ||= u == "constructor";
	}
	if (p && !m) {
		var v = e.constructor, y = t.constructor;
		v != y && "constructor" in e && "constructor" in t && !(typeof v == "function" && v instanceof v && typeof y == "function" && y instanceof y) && (p = !1);
	}
	return a.delete(e), a.delete(t), p;
}
var Ec = 1, Dc = "[object Arguments]", Oc = "[object Array]", kc = "[object Object]", Ac = Object.prototype.hasOwnProperty;
function jc(e, t, n, r, i, a) {
	var o = ti(e), s = ti(t), c = o ? Oc : Xs(e), l = s ? Oc : Xs(t);
	c = c == Dc ? kc : c, l = l == Dc ? kc : l;
	var u = c == kc, d = l == kc, f = c == l;
	if (f && pa(e)) {
		if (!pa(t)) return !1;
		o = !0, u = !1;
	}
	if (f && !u) return a ||= new Ds(), o || Ga(e) ? ic(e, t, n, r, i, a) : Sc(e, t, c, n, r, i, a);
	if (!(n & Ec)) {
		var p = u && Ac.call(e, "__wrapped__"), m = d && Ac.call(t, "__wrapped__");
		if (p || m) {
			var h = p ? e.value() : e, g = m ? t.value() : t;
			return a ||= new Ds(), i(h, g, n, r, a);
		}
	}
	return f ? (a ||= new Ds(), Tc(e, t, n, r, i, a)) : !1;
}
function Mc(e, t, n, r, i) {
	return e === t ? !0 : e == null || t == null || !Zr(e) && !Zr(t) ? e !== e && t !== t : jc(e, t, n, r, Mc, i);
}
var Nc = 1, Pc = 2;
function Fc(e, t, n, r) {
	var i = n.length, a = i, o = !r;
	if (e == null) return !a;
	for (e = Object(e); i--;) {
		var s = n[i];
		if (o && s[2] ? s[1] !== e[s[0]] : !(s[0] in e)) return !1;
	}
	for (; ++i < a;) {
		s = n[i];
		var c = s[0], l = e[c], u = s[1];
		if (o && s[2]) {
			if (l === void 0 && !(c in e)) return !1;
		} else {
			var d = new Ds();
			if (r) var f = r(l, u, c, e, t, d);
			if (!(f === void 0 ? Mc(u, l, Nc | Pc, r, d) : f)) return !1;
		}
	}
	return !0;
}
function Ic(e) {
	return e === e && !oi(e);
}
function Lc(e) {
	for (var t = Qa(e), n = t.length; n--;) {
		var r = t[n], i = e[r];
		t[n] = [
			r,
			i,
			Ic(i)
		];
	}
	return t;
}
function Rc(e, t) {
	return function(n) {
		return n != null && n[e] === t && (t !== void 0 || e in Object(n));
	};
}
function zc(e) {
	var t = Lc(e);
	return t.length == 1 && t[0][2] ? Rc(t[0][0], t[0][1]) : function(n) {
		return n === e || Fc(n, e, t);
	};
}
function Bc(e, t) {
	return e != null && t in Object(e);
}
function Vc(e, t, n) {
	t = To(t, e);
	for (var r = -1, i = t.length, a = !1; ++r < i;) {
		var o = Do(t[r]);
		if (!(a = e != null && n(e, o))) break;
		e = e[o];
	}
	return a || ++r != i ? a : (i = e == null ? 0 : e.length, !!i && Xi(i) && Bi(o, i) && (ti(e) || ca(e)));
}
function Hc(e, t) {
	return e != null && Vc(e, t, Bc);
}
var Uc = 1, Wc = 2;
function Gc(e, t) {
	return no(e) && Ic(t) ? Rc(Do(e), t) : function(n) {
		var r = ko(n, e);
		return r === void 0 && r === t ? Hc(n, e) : Mc(t, r, Uc | Wc);
	};
}
function Kc(e) {
	return function(t) {
		return t?.[e];
	};
}
function qc(e) {
	return function(t) {
		return Oo(t, e);
	};
}
function Jc(e) {
	return no(e) ? Kc(Do(e)) : qc(e);
}
function Yc(e) {
	return typeof e == "function" ? e : e == null ? si : typeof e == "object" ? ti(e) ? Gc(e[0], e[1]) : zc(e) : Jc(e);
}
function Xc(e) {
	return function(t, n, r) {
		for (var i = -1, a = Object(t), o = r(t), s = o.length; s--;) {
			var c = o[e ? s : ++i];
			if (n(a[c], c, a) === !1) break;
		}
		return t;
	};
}
var Zc = Xc();
function Qc(e, t) {
	return e && Zc(e, t, Qa);
}
function $c(e, t) {
	return function(n, r) {
		if (n == null) return n;
		if (!Zi(n)) return e(n, r);
		for (var i = n.length, a = t ? i : -1, o = Object(n); (t ? a-- : ++a < i) && r(o[a], a, o) !== !1;);
		return n;
	};
}
var el = $c(Qc);
function tl(e) {
	var t = e == null ? 0 : e.length;
	return t ? e[t - 1] : void 0;
}
var nl = Wo({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}), rl = /[&<>"']/g, il = RegExp(rl.source);
function al(e) {
	return e = wo(e), e && il.test(e) ? e.replace(rl, nl) : e;
}
function ol(e, t) {
	var n = -1, r = Zi(e) ? Array(e.length) : [];
	return el(e, function(e, i, a) {
		r[++n] = t(e, i, a);
	}), r;
}
var sl = Object.prototype.hasOwnProperty;
function cl(e, t) {
	return e != null && sl.call(e, t);
}
function ll(e, t) {
	return e != null && Vc(e, t, cl);
}
function ul(e, t) {
	return ei(t, function(t) {
		return e[t];
	});
}
function dl(e, t) {
	return t.length < 2 ? e : Oo(e, Uo(t, 0, -1));
}
var fl = Object.prototype.hasOwnProperty;
function pl(e, t) {
	t = To(t, e);
	var n = -1, r = t.length;
	if (!r) return !0;
	for (; ++n < r;) {
		var i = Do(t[n]);
		if (i === "__proto__" && !fl.call(e, "__proto__") || (i === "constructor" || i === "prototype") && n < r - 1) return !1;
	}
	var a = dl(e, t);
	return a == null || delete a[Do(tl(t))];
}
function ml(e, t, n, r) {
	if (!oi(e)) return e;
	t = To(t, e);
	for (var i = -1, a = t.length, o = a - 1, s = e; s != null && ++i < a;) {
		var c = Do(t[i]), l = n;
		if (c === "__proto__" || c === "constructor" || c === "prototype") return e;
		if (i != o) {
			var u = s[c];
			l = r ? r(u, c, s) : void 0, l === void 0 && (l = oi(u) ? u : Bi(t[i + 1]) ? [] : {});
		}
		Wi(s, c, l), s = s[c];
	}
	return e;
}
function hl(e, t) {
	var n = e.length;
	for (e.sort(t); n--;) e[n] = e[n].value;
	return e;
}
function gl(e, t) {
	if (e !== t) {
		var n = e !== void 0, r = e === null, i = e === e, a = $r(e), o = t !== void 0, s = t === null, c = t === t, l = $r(t);
		if (!s && !l && !a && e > t || a && o && c && !s && !l || r && o && c || !n && c || !i) return 1;
		if (!r && !a && !l && e < t || l && n && i && !r && !a || s && n && i || !o && i || !c) return -1;
	}
	return 0;
}
function _l(e, t, n) {
	for (var r = -1, i = e.criteria, a = t.criteria, o = i.length, s = n.length; ++r < o;) {
		var c = gl(i[r], a[r]);
		if (c) return r >= s ? c : c * (n[r] == "desc" ? -1 : 1);
	}
	return e.index - t.index;
}
function vl(e, t, n) {
	t = t.length ? ei(t, function(e) {
		return ti(e) ? function(t) {
			return Oo(t, e.length === 1 ? e[0] : e);
		} : e;
	}) : [si];
	var r = -1;
	return t = ei(t, za(Yc)), hl(ol(e, function(e, n, i) {
		return {
			criteria: ei(t, function(t) {
				return t(e);
			}),
			index: ++r,
			value: e
		};
	}), function(e, t) {
		return _l(e, t, n);
	});
}
function yl(e, t, n, r) {
	return e == null ? [] : (ti(t) || (t = t == null ? [] : [t]), n = r ? void 0 : n, ti(n) || (n = n == null ? [] : [n]), vl(e, t, n));
}
function bl(e, t, n) {
	return e == null ? e : ml(e, t, n);
}
var xl = Object.prototype, Sl = xl.hasOwnProperty;
function Cl(e, t, n, r) {
	return e === void 0 || Hi(e, xl[n]) && !Sl.call(r, n) ? t : e;
}
var wl = {
	"\\": "\\",
	"'": "'",
	"\n": "n",
	"\r": "r",
	"\u2028": "u2028",
	"\u2029": "u2029"
};
function Tl(e) {
	return "\\" + wl[e];
}
var El = /<%=([\s\S]+?)%>/g, Dl = {
	escape: /<%-([\s\S]+?)%>/g,
	evaluate: /<%([\s\S]+?)%>/g,
	interpolate: El,
	variable: "",
	imports: { _: { escape: al } }
}, Ol = "Invalid `variable` option passed into `_.template`", kl = "Invalid `imports` option passed into `_.template`", Al = /\b__p \+= '';/g, jl = /\b(__p \+=) '' \+/g, Ml = /(__e\(.*?\)|\b__t\)) \+\n'';/g, Nl = /[()=,{}\[\]\/\s]/, Pl = /\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g, Fl = /($^)/, Il = /['\n\r\u2028\u2029\\]/g, Ll = Object.prototype.hasOwnProperty;
function Rl(e, t, n) {
	var r = Dl.imports._.templateSettings || Dl;
	n && Qi(e, t, n) && (t = void 0), e = wo(e), t = $a({}, t, r, Cl);
	var i = $a({}, t.imports, r.imports, Cl), a = Qa(i), o = ul(i, a);
	Li(a, function(e) {
		if (Nl.test(e)) throw Error(kl);
	});
	var s, c, l = 0, u = t.interpolate || Fl, d = "__p += '", f = RegExp((t.escape || Fl).source + "|" + u.source + "|" + (u === El ? Pl : Fl).source + "|" + (t.evaluate || Fl).source + "|$", "g"), p = Ll.call(t, "sourceURL") ? "//# sourceURL=" + (t.sourceURL + "").replace(/\s/g, " ") + "\n" : "";
	e.replace(f, function(t, n, r, i, a, o) {
		return r ||= i, d += e.slice(l, o).replace(Il, Tl), n && (s = !0, d += "' +\n__e(" + n + ") +\n'"), a && (c = !0, d += "';\n" + a + ";\n__p += '"), r && (d += "' +\n((__t = (" + r + ")) == null ? '' : __t) +\n'"), l = o + t.length, t;
	}), d += "';\n";
	var m = Ll.call(t, "variable") && t.variable;
	if (!m) d = "with (obj) {\n" + d + "\n}\n";
	else if (Nl.test(m)) throw Error(Ol);
	d = (c ? d.replace(Al, "") : d).replace(jl, "$1").replace(Ml, "$1;"), d = "function(" + (m || "obj") + ") {\n" + (m ? "" : "obj || (obj = {});\n") + "var __t, __p = ''" + (s ? ", __e = _.escape" : "") + (c ? ", __j = Array.prototype.join;\nfunction print() { __p += __j.call(arguments, '') }\n" : ";\n") + d + "return __p\n}";
	var h = Ho(function() {
		return Function(a, p + "return " + d).apply(void 0, o);
	});
	if (h.source = d, Vo(h)) throw h;
	return h;
}
function zl(e, t) {
	return e == null || pl(e, t);
}
var Bl = class {
	static __container_entry_key = "LifecycleService";
	hooks;
	logger;
	debug = !1;
	constructor(e = {}) {
		this.debug = e.debug ?? this.debug, this.hooks = e.hooks ?? /* @__PURE__ */ new Map(), this.logger = e.logger ?? new jr(), e.onError && (this.onError = e.onError);
	}
	setOnError(e) {
		this.onError = e;
	}
	onError(e, t) {
		Object.assign(e, { context: t }), this.logger.error(`Error in hook ${t.method} (${t.hookId}):`, e);
	}
	mapAliases(e) {
		let t = [], n = Array.from(this.hooks.values());
		for (let r of n) (e.includes(r.id) || r.aliases && r.aliases.find((t) => e.includes(t))) && t.push(r.id);
		return t;
	}
	list(e) {
		let t = Array.from(this.hooks.values());
		if (e?.exclude) {
			let n = Array.isArray(e.exclude) ? e.exclude : [e.exclude];
			n = this.mapAliases(n), t = t.filter((e) => !n.includes(e.id));
		}
		if (e?.include) {
			let n = Array.isArray(e.include) ? e.include : [e.include];
			n = this.mapAliases(n), t = t.filter((e) => n.includes(e.id));
		}
		return t = yl(t, ["order"], ["asc"]), t;
	}
	add(...e) {
		let t = [];
		for (let n of e) typeof n == "function" ? t.push(new n()) : t.push(n);
		for (let e of t) e.id ? (this.hooks.set(e.id, e), this.debug && this.logger.debug("add " + e.id)) : this.logger.warn("Skipping hook without id:", e);
	}
	async emitMethod(e, t) {
		let n = this.list(t);
		this.debug && this.logger.debug(`emitting ${e} for hooks:`, { hooks: n.map((e) => e.id) });
		for (let n of this.list(t)) {
			let t = () => n[e](), [r] = await Ye(() => t());
			r ? this.onError(r, {
				hookId: n.id,
				method: e
			}) : this.debug && this.logger.debug(`${e} ` + n.id);
		}
	}
	async emit(e, t) {
		let n = Array.isArray(e) ? e : [e];
		for await (let e of n) await this.emitMethod(e, t);
	}
	on(e, t) {
		let n = new Fr();
		n.id = `custom:${e}:${Date.now()}`, n[e] = t, this.add(n);
	}
	async register(e) {
		return this.emit("register", e);
	}
	async load(e) {
		return this.emit("load", e);
	}
	async boot(e) {
		return this.emit("boot", e);
	}
	async shutdown(e) {
		await this.emit("shutdown", e);
	}
	clear() {
		this.hooks.clear();
	}
}, Vl = class extends Bl {
	addImports(e) {
		let t = [];
		for (let [n, r] of Object.entries(e)) {
			let e = new (r.default || r)();
			e.id = e.id || n, t.push(e);
		}
		t.forEach((e) => this.add(e));
	}
}, Hl = class e {
	id;
	label;
	layout;
	to;
	target;
	group;
	order;
	icon;
	parent;
	static from(t) {
		let n = new e();
		return Object.assign(n, t), n;
	}
	merge(e) {
		return Object.assign(this, e), this;
	}
}, Ul = class {
	static __container_entry_key = "MenuService";
	items = /* @__PURE__ */ new Map();
	add(...e) {
		for (let t of e) t.id ||= JSON.stringify(t), this.items.set(t.id, Hl.from(t));
	}
	remove(e) {
		this.items.delete(e);
	}
	list(e = {}) {
		let t = Array.from(this.items.values());
		return e.layout && (t = t.filter((t) => t.layout === e.layout)), e.group && (t = t.filter((t) => t.group === e.group || t.parent === e.group)), e.parent && (t = t.filter((t) => t.parent === e.parent)), t.sort((e, t) => (e.order ? e.order : 98) - (t.order ? t.order : 98)), t;
	}
	clear() {
		this.items.clear();
	}
}, Wl = class {
	static __container_entry_key = "RouterClientService";
	vueRouter;
	constructor(e = {}) {
		let t = e.ssr ?? !1, n = C({
			history: t ? S() : w(),
			routes: [],
			scrollBehavior(e, t, n) {
				return n || { top: 0 };
			}
		});
		this.vueRouter = n;
	}
	addSource(e) {
		let t = e.strip || [], n = e.exclude || [], r = e.files, i = [], a = (e, t) => typeof t == "string" ? e.includes(t) : t.test(e);
		for (let [o, s] of Object.entries(r)) {
			if (n.some((e) => a(o, e))) continue;
			let r = o.replace(/\.vue$/, "").split("/").filter((e) => e && !e.startsWith(".")).map((e) => {
				let t = e;
				return t.startsWith("[") && t.endsWith("]") && (t = ":" + t.slice(1, -1)), t;
			});
			e.strip?.length && (r = r.filter((e) => !t.some((t) => a(e, t))));
			let c = r.join("/").replace(/index$/, "");
			e.prefix && (c = e.prefix + "/" + c), c.startsWith("/") || (c = "/" + c), c.endsWith("/") && (c = c.slice(0, -1));
			let l = {
				path: c,
				component: s,
				beforeEnter: []
			}, u = [], d = e.guard || e.guards;
			typeof d == "function" && u.push(d), Array.isArray(d) && u.push(...d), e.layout && typeof e.layout == "string" && bl(l, "meta.layout", e.layout), e.layout && typeof e.layout == "function" && bl(l, "meta.layout", e.layout(l)), u.length && (l.beforeEnter = u), e.transform && e.transform(l), i.push(l);
		}
		e.refine && (i = e.refine(i)), i.forEach((e) => this.vueRouter.addRoute(e));
	}
	push(e) {
		return this.vueRouter.push(e);
	}
	isReady() {
		return this.vueRouter.isReady();
	}
	beforeEach = (e) => this.vueRouter.beforeEach(e);
	addRoute = (e, t) => t ? this.vueRouter.addRoute(t, e) : this.vueRouter.addRoute(e);
};
// @__NO_SIDE_EFFECTS__
function Gl(e) {
	return e === "__proto__" || e === "constructor" || e === "prototype";
}
function Kl(e, t, n) {
	if (n === "_resolver") return e;
	typeof e == "function" && (!n || n !== "titleTemplate" && !n.startsWith("on")) && (e = e());
	let r = t ? t(n, e) : e;
	if (Array.isArray(r)) {
		let e;
		for (let n = 0; n < r.length; n++) {
			let i = Kl(r[n], t);
			e ? e[n] = i : i !== r[n] && (e = r.slice(0, n), e[n] = i);
		}
		return e || r;
	}
	if (r?.constructor === Object) {
		let e;
		for (let n in r) {
			let i = /* @__PURE__ */ Gl(n), a = i ? void 0 : Kl(r[n], t, n);
			if (!e && (i || a !== r[n])) {
				e = {};
				for (let t in r) {
					if (t === n) break;
					e[t] = r[t];
				}
			}
			e && !i && (e[n] = a);
		}
		return e || r;
	}
	return r;
}
var ql = "usehead";
// @__NO_SIDE_EFFECTS__
function Jl() {
	if (o()) {
		let e = s(ql);
		if (e) return e;
	}
	throw Error("useHead() was called without provide context, ensure you call it through the setup() function.");
}
var Yl = /* @__PURE__ */ Object.assign((e, t) => c(t) ? y(t) : t, { _static: !0 });
function Xl(e, t = {}) {
	let n = t.head || /* @__PURE__ */ Jl();
	return n.ssr ? n.push(e || {}, t) : Zl(n, e, t);
}
function Zl(e, t, n = {}) {
	let a = i();
	if (a && !a.active) return {
		patch() {},
		dispose() {},
		_i: -1
	};
	let o = _(!1);
	if (n.onRendered && a) {
		let e = n.onRendered;
		n = {
			...n,
			onRendered: (t) => a.run(() => e(t))
		};
	}
	let s;
	return x(() => {
		let r = o.value ? {} : Kl(t, Yl);
		s ? s.patch(r) : s = e.push(r, n);
	}), r() ? (d(() => {
		s.dispose();
	}), f(() => {
		o.value = !0;
	}), u(() => {
		o.value = !1;
	})) : a && m(() => s.dispose()), s;
}
function Ql(...e) {
	return Xl({ link: e });
}
function $l(...e) {
	return Xl({ style: e });
}
var eu = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope, eu && window.document, eu && window.navigator, eu && window.location;
function tu(e, t = "", n = {}) {
	for (let [r, i] of Object.entries(e)) {
		let e = /^\d+$/.test(r) ? `${t}[${r}]` : t ? `${t}.${r}` : r;
		i && typeof i == "object" ? tu(i, e, n) : n[e] = i;
	}
	return n;
}
var nu = class {
	static __container_entry_key = "ConfigService";
	entries;
	constructor() {
		this.entries = /* @__PURE__ */ new Map();
	}
	list() {
		return Array.from(this.entries.values());
	}
	parseValue(e) {
		return typeof e == "string" && e.endsWith(":boolean") ? e.replace(":boolean", "").trim() === "true" : e;
	}
	loadFromRecord(e, t = "unknow") {
		for (let [n, r] of Object.entries(e)) this.entries.set(n, {
			key: n,
			value: this.parseValue(r),
			source: t
		});
	}
	loadFromEntries(e, t = "unknow") {
		for (let [n, r] of e) this.entries.set(n, {
			key: n,
			value: this.parseValue(r),
			source: t
		});
	}
	toRecord() {
		let e = {};
		for (let [t, n] of this.entries.entries()) e[t] = n.value;
		return e;
	}
	has(e) {
		if (this.entries.get(e)) return !0;
		if (!e.includes(".")) return !1;
		let t = e.split(".")[0], n = this.entries.get(t);
		if (!n) return !!this.entries.get(e);
		let r = n.value;
		return typeof r != "object" || Array.isArray(r) ? !1 : ll(r, e.substring(t.length + 1));
	}
	get(e, t) {
		let n = this.entries.get(e);
		if (n) return n.value;
		if (!e.includes(".")) return t;
		let r = e.split(".")[0], i = this.entries.get(r);
		if (!i) {
			let n = this.entries.get(e);
			return n ? n.value : t;
		}
		let a = i.value;
		return typeof a != "object" || Array.isArray(a) ? t : ko(a, e.substring(r.length + 1), t);
	}
	getOne(e, t) {
		for (let t of e) if (this.has(t)) return this.get(t);
		return t;
	}
	set(e, t, n = "runtime") {
		if (!e.includes(".")) {
			this.entries.set(e, {
				key: e,
				source: n,
				value: t
			});
			return;
		}
		let r = e.split(".")[0], i = this.get(r, {});
		(typeof i != "object" || Array.isArray(i)) && (i = {}), bl(i, e.substring(r.length + 1), t), this.entries.set(r, {
			key: r,
			source: n,
			value: i
		});
	}
	unset(e) {
		if (!e.includes(".")) {
			this.entries.delete(e);
			return;
		}
		let t = e.split(".")[0], n = this.get(t, {});
		n && (typeof n != "object" || Array.isArray(n) || (zl(n, e.substring(t.length + 1)), this.entries.set(t, {
			key: t,
			source: "runtime",
			value: n
		})));
	}
	clear() {
		this.entries.clear();
	}
	dump() {
		return tu(this.toRecord());
	}
	evaluate(e, t) {
		try {
			return Rl(e, { interpolate: /\${{([\s\S]+?)}}/g })(t);
		} catch (t) {
			throw new Xe(`Failed to evaluate template: ${e}. ${t}`);
		}
	}
	evaluateConfig(e) {
		let t = this.toRecord();
		for (let [n, r] of Object.entries(tu(t))) if (typeof r == "string") {
			let t = this.evaluate(r, e);
			this.set(n, t, "evaluated");
		}
	}
}, ru = L.proxy(nu);
function iu(e) {
	return ru.get("http.cookie.prefix", "") + e;
}
function au(e, n) {
	let r = iu(e), i = _(null), a = document.cookie.split("; ").find((e) => e.startsWith(r + "="));
	return a && (i.value = a.split("=")[1]), t({
		get: () => i.value,
		set: (e) => {
			i.value = e;
			let t = [`${r}=${e}`, `path=${n?.path || "/"}`];
			n?.maxAge && t.push(`max-age=${n.maxAge}`), n?.expires && t.push(`expires=${n.expires.toUTCString()}`), n?.httpOnly && t.push("HttpOnly"), n?.secure && t.push("Secure"), n?.sameSite && t.push(`SameSite=${n.sameSite}`), n?.domain && t.push(`Domain=${n.domain}`), n?.priority && t.push(`Priority=${n.priority}`), n?.partitioned && t.push("Partitioned"), document.cookie = t.join("; ");
		}
	});
}
function ou(e, n) {
	let r = L.get("cookies")[e] || null;
	return t({
		get() {
			return r;
		},
		set() {
			throw Error("Cannot set cookie on server side");
		}
	});
}
function su(e, t) {
	let n = _(t?.default ? t.default() : null), r = "window" in globalThis && "document" in globalThis ? au(e, t) : ou(e, t);
	r.value !== null && r.value !== void 0 && (n.value = t?.parse ? t.parse(r.value) : r.value);
	function i() {
		let e = n.value;
		t?.serialize && (e = t.serialize(e)), r.value = e;
	}
	return b(n, i, { deep: !0 }), n;
}
function cu(e) {
	if ("window" in globalThis && "document" in globalThis) {
		let t = iu(e), n = document.cookie.split("; ").find((e) => e.startsWith(t + "="));
		return n ? n.split("=")[1] : null;
	}
	return L.get("cookies")[e] || null;
}
function lu() {
	return cu("dark_mode") === "true";
}
var uu = L.proxy(et), du = /* @__PURE__ */ N({
	BASE64_REGEX: () => td,
	BIC_REGEX: () => nd,
	CUID2_REGEX: () => rd,
	DECIMAL_REGEX: () => id,
	DIGITS_REGEX: () => ad,
	DOMAIN_REGEX: () => od,
	EMAIL_REGEX: () => sd,
	EMOJI_REGEX: () => cd,
	HEXADECIMAL_REGEX: () => ld,
	HEX_COLOR_REGEX: () => ud,
	IMEI_REGEX: () => dd,
	IPV4_REGEX: () => fd,
	IPV6_REGEX: () => pd,
	IP_REGEX: () => md,
	ISO_DATE_REGEX: () => hd,
	ISO_DATE_TIME_REGEX: () => gd,
	ISO_DATE_TIME_SECOND_REGEX: () => _d,
	ISO_TIMESTAMP_REGEX: () => bd,
	ISO_TIME_REGEX: () => vd,
	ISO_TIME_SECOND_REGEX: () => yd,
	ISO_WEEK_REGEX: () => xd,
	ISRC_REGEX: () => Cd,
	JWS_COMPACT_REGEX: () => Sd,
	KSUID_REGEX: () => wd,
	MAC48_REGEX: () => Td,
	MAC64_REGEX: () => Ed,
	MAC_REGEX: () => Dd,
	NANO_ID_REGEX: () => Od,
	OCTAL_REGEX: () => kd,
	RFC_EMAIL_REGEX: () => Ad,
	SLUG_REGEX: () => jd,
	ULID_REGEX: () => Md,
	UUID_REGEX: () => Nd,
	ValiError: () => Xu,
	_addIssue: () => H,
	_cloneDataset: () => ku,
	_formatCase: () => Au,
	_getByteCount: () => Mu,
	_getCodePointCount: () => Nu,
	_getGraphemeCount: () => Fu,
	_getLastMetadata: () => Iu,
	_getWordCount: () => Ru,
	_isLuhnAlgo: () => Bu,
	_isSameValueZero: () => Vu,
	_isValidObjectKey: () => Hu,
	_isValueMatch: () => Uu,
	_joinExpects: () => Wu,
	_standardSchema: () => U,
	_stringify: () => V,
	any: () => zm,
	args: () => Qu,
	argsAsync: () => $u,
	array: () => Bm,
	arrayAsync: () => Vm,
	assert: () => ym,
	awaitAsync: () => ed,
	base64: () => Pd,
	bic: () => Fd,
	bigint: () => Hm,
	blob: () => Um,
	boolean: () => Wm,
	brand: () => Id,
	bytes: () => Ld,
	cache: () => xm,
	cacheAsync: () => Sm,
	check: () => Rd,
	checkAsync: () => zd,
	checkItems: () => Bd,
	checkItemsAsync: () => Vd,
	codePoints: () => Hd,
	config: () => Cm,
	creditCard: () => Kd,
	cuid2: () => qd,
	custom: () => Gm,
	customAsync: () => Km,
	date: () => qm,
	decimal: () => Jd,
	deleteGlobalConfig: () => gu,
	deleteGlobalMessage: () => bu,
	deleteSchemaMessage: () => wu,
	deleteSpecificMessage: () => Ou,
	description: () => Yd,
	digits: () => Xd,
	domain: () => Zd,
	email: () => Qd,
	emoji: () => $d,
	empty: () => ef,
	endsWith: () => tf,
	entries: () => nf,
	entriesFromList: () => Gu,
	entriesFromObjects: () => Ku,
	enum: () => Jm,
	enum_: () => Jm,
	everyItem: () => rf,
	exactOptional: () => Ym,
	exactOptionalAsync: () => Xm,
	examples: () => af,
	excludes: () => of,
	fallback: () => Tm,
	fallbackAsync: () => Em,
	file: () => Zm,
	filterItems: () => sf,
	findItem: () => cf,
	finite: () => lf,
	flatten: () => Dm,
	flavor: () => uf,
	forward: () => Om,
	forwardAsync: () => km,
	function: () => Qm,
	function_: () => Qm,
	getDefault: () => G,
	getDefaults: () => Am,
	getDefaultsAsync: () => jm,
	getDescription: () => Mm,
	getDotPath: () => qu,
	getExamples: () => Nm,
	getFallback: () => wm,
	getFallbacks: () => Pm,
	getFallbacksAsync: () => Fm,
	getGlobalConfig: () => hu,
	getGlobalMessage: () => yu,
	getMetadata: () => Im,
	getSchemaMessage: () => Cu,
	getSpecificMessage: () => Du,
	getTitle: () => Lm,
	graphemes: () => df,
	gtValue: () => ff,
	guard: () => pf,
	hash: () => hf,
	hexColor: () => _f,
	hexadecimal: () => gf,
	imei: () => vf,
	includes: () => yf,
	instance: () => $m,
	integer: () => bf,
	intersect: () => th,
	intersectAsync: () => nh,
	ip: () => xf,
	ipv4: () => Sf,
	ipv6: () => Cf,
	is: () => Rm,
	isOfKind: () => Ju,
	isOfType: () => Yu,
	isValiError: () => Zu,
	isbn: () => kf,
	isoDate: () => jf,
	isoDateTime: () => Mf,
	isoDateTimeSecond: () => Nf,
	isoTime: () => Pf,
	isoTimeSecond: () => Ff,
	isoTimestamp: () => If,
	isoWeek: () => Lf,
	isrc: () => Af,
	jwsCompact: () => Rf,
	keyof: () => ig,
	ksuid: () => zf,
	lazy: () => rh,
	lazyAsync: () => ih,
	length: () => Bf,
	literal: () => ah,
	looseObject: () => oh,
	looseObjectAsync: () => sh,
	looseTuple: () => ch,
	looseTupleAsync: () => lh,
	ltValue: () => Vf,
	mac: () => Hf,
	mac48: () => Uf,
	mac64: () => Wf,
	map: () => uh,
	mapAsync: () => dh,
	mapItems: () => Gf,
	maxBytes: () => Kf,
	maxCodePoints: () => qf,
	maxEntries: () => Jf,
	maxGraphemes: () => Yf,
	maxLength: () => Xf,
	maxSize: () => Zf,
	maxValue: () => Qf,
	maxWords: () => $f,
	message: () => ag,
	metadata: () => ep,
	mimeType: () => tp,
	minBytes: () => np,
	minCodePoints: () => rp,
	minEntries: () => ip,
	minGraphemes: () => ap,
	minLength: () => op,
	minSize: () => sp,
	minValue: () => cp,
	minWords: () => lp,
	multipleOf: () => up,
	nan: () => fh,
	nanoid: () => dp,
	never: () => ph,
	nonEmpty: () => fp,
	nonNullable: () => mh,
	nonNullableAsync: () => hh,
	nonNullish: () => gh,
	nonNullishAsync: () => _h,
	nonOptional: () => vh,
	nonOptionalAsync: () => yh,
	normalize: () => pp,
	notBytes: () => mp,
	notCodePoints: () => hp,
	notEntries: () => gp,
	notGraphemes: () => _p,
	notLength: () => vp,
	notSize: () => yp,
	notValue: () => bp,
	notValues: () => xp,
	notWords: () => Sp,
	null: () => bh,
	null_: () => bh,
	nullable: () => xh,
	nullableAsync: () => Sh,
	nullish: () => Ch,
	nullishAsync: () => wh,
	number: () => Th,
	object: () => Eh,
	objectAsync: () => Dh,
	objectWithRest: () => Oh,
	objectWithRestAsync: () => kh,
	octal: () => Cp,
	omit: () => og,
	optional: () => Ah,
	optionalAsync: () => jh,
	parse: () => sg,
	parseAsync: () => cg,
	parseBoolean: () => Ep,
	parseJson: () => Dp,
	parser: () => lg,
	parserAsync: () => ug,
	partial: () => dg,
	partialAsync: () => fg,
	partialCheck: () => kp,
	partialCheckAsync: () => Ap,
	pick: () => pg,
	picklist: () => Mh,
	pipe: () => mg,
	pipeAsync: () => hg,
	promise: () => Nh,
	rawCheck: () => jp,
	rawCheckAsync: () => Mp,
	rawTransform: () => Np,
	rawTransformAsync: () => Pp,
	readonly: () => Fp,
	record: () => Ph,
	recordAsync: () => Fh,
	reduceItems: () => Ip,
	regex: () => Lp,
	required: () => gg,
	requiredAsync: () => _g,
	returns: () => Rp,
	returnsAsync: () => zp,
	rfcEmail: () => Bp,
	safeInteger: () => Vp,
	safeParse: () => vg,
	safeParseAsync: () => yg,
	safeParser: () => bg,
	safeParserAsync: () => xg,
	set: () => Ih,
	setAsync: () => Lh,
	setGlobalConfig: () => mu,
	setGlobalMessage: () => vu,
	setSchemaMessage: () => Su,
	setSpecificMessage: () => Eu,
	size: () => Hp,
	slug: () => Up,
	someItem: () => Wp,
	sortItems: () => Gp,
	startsWith: () => Kp,
	strictObject: () => Rh,
	strictObjectAsync: () => zh,
	strictTuple: () => Bh,
	strictTupleAsync: () => Vh,
	string: () => Hh,
	stringifyJson: () => qp,
	summarize: () => Sg,
	symbol: () => Uh,
	title: () => Jp,
	toBigint: () => Yp,
	toBoolean: () => Xp,
	toCamelCase: () => Zp,
	toDate: () => Qp,
	toKebabCase: () => $p,
	toLowerCase: () => em,
	toMaxValue: () => tm,
	toMinValue: () => nm,
	toNumber: () => rm,
	toPascalCase: () => im,
	toSnakeCase: () => am,
	toString: () => om,
	toUpperCase: () => sm,
	transform: () => W,
	transformAsync: () => cm,
	trim: () => lm,
	trimEnd: () => um,
	trimStart: () => dm,
	tuple: () => Wh,
	tupleAsync: () => Gh,
	tupleWithRest: () => Kh,
	tupleWithRestAsync: () => qh,
	ulid: () => fm,
	undefined: () => Jh,
	undefined_: () => Jh,
	undefinedable: () => Yh,
	undefinedableAsync: () => Xh,
	union: () => Qh,
	unionAsync: () => $h,
	unknown: () => eg,
	unwrap: () => Cg,
	url: () => pm,
	uuid: () => mm,
	value: () => hm,
	values: () => gm,
	variant: () => tg,
	variantAsync: () => ng,
	void: () => rg,
	void_: () => rg,
	words: () => _m
}), fu, pu = {
	lang: void 0,
	message: void 0,
	abortEarly: void 0,
	abortPipeEarly: void 0
};
function mu(e) {
	fu = {
		...fu,
		...e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function hu(e) {
	return !e && !fu ? pu : {
		lang: e?.lang ?? fu?.lang,
		message: e?.message,
		abortEarly: e?.abortEarly ?? fu?.abortEarly,
		abortPipeEarly: e?.abortPipeEarly ?? fu?.abortPipeEarly
	};
}
function gu() {
	fu = void 0;
}
var _u;
function vu(e, t) {
	_u ||= /* @__PURE__ */ new Map(), _u.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function yu(e) {
	return _u?.get(e);
}
function bu(e) {
	_u?.delete(e);
}
var xu;
function Su(e, t) {
	xu ||= /* @__PURE__ */ new Map(), xu.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function Cu(e) {
	return xu?.get(e);
}
function wu(e) {
	xu?.delete(e);
}
var Tu;
function Eu(e, t, n) {
	Tu ||= /* @__PURE__ */ new Map(), Tu.get(e) || Tu.set(e, /* @__PURE__ */ new Map()), Tu.get(e).set(n, t);
}
/* @__NO_SIDE_EFFECTS__ */
function Du(e, t) {
	return Tu?.get(e)?.get(t);
}
function Ou(e, t) {
	Tu?.get(e)?.delete(t);
}
/* @__NO_SIDE_EFFECTS__ */
function V(e) {
	let t = typeof e;
	return t === "string" ? `"${e}"` : t === "number" || t === "bigint" || t === "boolean" ? `${e}` : t === "object" || t === "function" ? (e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null" : t;
}
function H(e, t, n, r, i) {
	let a = i && "input" in i ? i.input : n.value, o = i?.expected ?? e.expects ?? null, s = i?.received ?? /* @__PURE__ */ V(a), c = {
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
	}, l = e.kind === "schema", u = i?.message ?? e.message ?? /* @__PURE__ */ Du(e.reference, c.lang) ?? (l ? /* @__PURE__ */ Cu(c.lang) : null) ?? r.message ?? /* @__PURE__ */ yu(c.lang);
	u !== void 0 && (c.message = typeof u == "function" ? u(c) : u), l && (n.typed = !1), n.issues ? n.issues.push(c) : n.issues = [c];
}
/* @__NO_SIDE_EFFECTS__ */
function ku(e) {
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
function Au(e, t, n, r) {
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
var ju;
/* @__NO_SIDE_EFFECTS__ */
function Mu(e) {
	return ju ||= new TextEncoder(), ju.encode(e).length;
}
/* @__NO_SIDE_EFFECTS__ */
function Nu(e) {
	let t = e.length, n = e.length - 1;
	for (let r = 0; r < n;) e.codePointAt(r) <= 65535 ? r++ : (r += 2, t--);
	return t;
}
var Pu;
/* @__NO_SIDE_EFFECTS__ */
function Fu(e) {
	Pu ||= new Intl.Segmenter();
	let t = Pu.segment(e), n = 0;
	for (let e of t) n++;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function Iu(e, t) {
	if ("pipe" in e) {
		let n = [];
		for (let r = e.pipe.length - 1; r >= 0; r--) {
			let i = e.pipe[r];
			if (i.kind === "schema" && "pipe" in i) n.push(i);
			else if (i.kind === "metadata" && i.type === t) return i[t];
		}
		for (let e of n) {
			let n = /* @__PURE__ */ Iu(e, t);
			if (n !== void 0) return n;
		}
	}
}
var Lu;
/* @__NO_SIDE_EFFECTS__ */
function Ru(e, t) {
	Lu ||= /* @__PURE__ */ new Map();
	let n = String(e), r = Lu.get(n);
	r || (r = new Intl.Segmenter(e, { granularity: "word" }), Lu.set(n, r));
	let i = r.segment(t), a = 0;
	for (let e of i) e.isWordLike && a++;
	return a;
}
var zu = /\D/gu;
/* @__NO_SIDE_EFFECTS__ */
function Bu(e) {
	let t = e.replace(zu, ""), n = t.length, r = 1, i = 0;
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
function Vu(e, t) {
	return e === t || Number.isNaN(e) && Number.isNaN(t);
}
/* @__NO_SIDE_EFFECTS__ */
function Hu(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) && t !== "__proto__" && t !== "prototype" && t !== "constructor";
}
/* @__NO_SIDE_EFFECTS__ */
function Uu(e, t) {
	return Number.isNaN(e) && Number.isNaN(t) || e <= t && e >= t;
}
/* @__NO_SIDE_EFFECTS__ */
function Wu(e, t) {
	let n = [...new Set(e)];
	return n.length > 1 ? `(${n.join(` ${t} `)})` : n[0] ?? "never";
}
function U(e) {
	return e["~standard"] = {
		version: 1,
		vendor: "valibot",
		validate: (t) => e["~run"]({ value: t }, /* @__PURE__ */ hu())
	}, e;
}
/* @__NO_SIDE_EFFECTS__ */
function Gu(e, t) {
	let n = {};
	for (let r of e) n[r] = t;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function Ku(e) {
	let t = {};
	for (let n of e) Object.assign(t, n.entries);
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function qu(e) {
	if (e.path) {
		let t = "";
		for (let n of e.path) if (typeof n.key == "string" || typeof n.key == "number") t += t ? `.${n.key}` : n.key;
		else return null;
		return t;
	}
	return null;
}
/* @__NO_SIDE_EFFECTS__ */
function Ju(e, t) {
	return t.kind === e;
}
/* @__NO_SIDE_EFFECTS__ */
function Yu(e, t) {
	return t.type === e;
}
var Xu = class extends Error {
	constructor(e) {
		super(e[0].message), this.name = "ValiError", this.issues = e;
	}
};
/* @__NO_SIDE_EFFECTS__ */
function Zu(e) {
	return e instanceof Xu;
}
/* @__NO_SIDE_EFFECTS__ */
function Qu(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: Qu,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: e }, t);
				if (r.issues) throw new Xu(r.issues);
				return n(...r.value);
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $u(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: $u,
		async: !1,
		schema: e,
		"~run"(t, n) {
			let r = t.value;
			return t.value = async (...t) => {
				let i = await e["~run"]({ value: t }, n);
				if (i.issues) throw new Xu(i.issues);
				return r(...i.value);
			}, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ed() {
	return {
		kind: "transformation",
		type: "await",
		reference: ed,
		async: !0,
		async "~run"(e) {
			return e.value = await e.value, e;
		}
	};
}
var td = /^(?:[\da-z+/]{4})*(?:[\da-z+/]{2}==|[\da-z+/]{3}=)?$/iu, nd = /^[A-Z]{6}(?!00)[\dA-Z]{2}(?:[\dA-Z]{3})?$/u, rd = /^[a-z][\da-z]*$/u, id = /^[+-]?(?:\d*\.)?\d+$/u, ad = /^\d+$/u, od = /^(?=.{1,253}$)(?:(?![Xx][Nn]--)[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/u, sd = /^[\w+-]+(?:\.[\w+-]+)*@[\da-zA-Z]+(?:[.-][\da-zA-Z]+)*\.[a-zA-Z]{2,}$/u, cd = /^(?:[\u{1F1E6}-\u{1F1FF}]{2}|\u{1F3F4}[\u{E0061}-\u{E007A}]{2}[\u{E0030}-\u{E0039}\u{E0061}-\u{E007A}]{1,3}\u{E007F}|(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation})(?:\u200D(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation}))*)+$/u, ld = /^(?:0[hx])?[\da-fA-F]+$/u, ud = /^#(?:[\da-fA-F]{3,4}|[\da-fA-F]{6}|[\da-fA-F]{8})$/u, dd = /^\d{15}$|^\d{2}-\d{6}-\d{6}-\d$/u, fd = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$/u, pd = /^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, md = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$|^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, hd = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])$/u, gd = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3]):[0-5]\d$/u, _d = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, vd = /^(?:0\d|1\d|2[0-3]):[0-5]\d$/u, yd = /^(?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, bd = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}(?:\.\d{1,9})?(?:Z| ?[+-](?:0\d|1\d|2[0-3])(?::?[0-5]\d)?)$/u, xd = /^\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])$/u, Sd = /^(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?$/u, Cd = /^(?:[A-Z]{2}[A-Z\d]{3}\d{7}|[A-Z]{2}-[A-Z\d]{3}-\d{2}-\d{5})$/u, wd = /^[a-zA-Z0-9]{27}$/u, Td = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$/u, Ed = /^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, Dd = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$|^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, Od = /^[\w-]+$/u, kd = /^(?:0o)?[0-7]+$/u, Ad = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, jd = /^[\da-z]+(?:[-_][\da-z]+)*$/u, Md = /^[0-7][\da-hjkmnp-tv-zA-HJKMNP-TV-Z]{25}$/u, Nd = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;
/* @__NO_SIDE_EFFECTS__ */
function Pd(e) {
	return {
		kind: "validation",
		type: "base64",
		reference: Pd,
		async: !1,
		expects: null,
		requirement: td,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "Base64", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Fd(e) {
	return {
		kind: "validation",
		type: "bic",
		reference: Fd,
		async: !1,
		expects: null,
		requirement: nd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "BIC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Id(e) {
	return {
		kind: "transformation",
		type: "brand",
		reference: Id,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ld(e, t) {
	return {
		kind: "validation",
		type: "bytes",
		reference: Ld,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Mu(e.value);
				n !== this.requirement && H(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Rd(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: Rd,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && H(this, "input", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zd(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: zd,
		async: !0,
		expects: null,
		requirement: e,
		message: t,
		async "~run"(e, t) {
			return e.typed && !await this.requirement(e.value) && H(this, "input", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bd(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: Bd,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) for (let n = 0; n < e.value.length; n++) {
				let r = e.value[n];
				this.requirement(r, n, e.value) || H(this, "item", e, t, {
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
function Vd(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: Vd,
		async: !0,
		expects: null,
		requirement: e,
		message: t,
		async "~run"(e, t) {
			if (e.typed) {
				let n = await Promise.all(e.value.map(this.requirement));
				for (let r = 0; r < e.value.length; r++) if (!n[r]) {
					let n = e.value[r];
					H(this, "item", e, t, {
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
function Hd(e, t) {
	return {
		kind: "validation",
		type: "code_points",
		reference: Hd,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Nu(e.value);
				n !== this.requirement && H(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var Ud = /^(?:\d{13,19}|\d{4}(?: \d{3,6}){2,4}|\d{4}(?:-\d{3,6}){2,4})$/u, Wd = /[- ]/gu, Gd = [
	/^3[47]\d{13}$/u,
	/^3(?:0[0-5]|[68]\d)\d{11,13}$/u,
	/^6(?:011|5\d{2})\d{12,15}$/u,
	/^(?:2131|1800|35\d{3})\d{11}$/u,
	/^(?:5[1-5]\d{2}|222\d|22[3-9]\d|2[3-6]\d{2}|27[01]\d|2720)\d{12}$/u,
	/^(?:6[27]\d{14,17}|81\d{14,17})$/u,
	/^4\d{12}(?:\d{3,6})?$/u
];
/* @__NO_SIDE_EFFECTS__ */
function Kd(e) {
	return {
		kind: "validation",
		type: "credit_card",
		reference: Kd,
		async: !1,
		expects: null,
		requirement(e) {
			let t;
			return Ud.test(e) && (t = e.replace(Wd, "")) && Gd.some((e) => e.test(t)) && /* @__PURE__ */ Bu(t);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && H(this, "credit card", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qd(e) {
	return {
		kind: "validation",
		type: "cuid2",
		reference: qd,
		async: !1,
		expects: null,
		requirement: rd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "Cuid2", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Jd(e) {
	return {
		kind: "validation",
		type: "decimal",
		reference: Jd,
		async: !1,
		expects: null,
		requirement: id,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "decimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yd(e) {
	return {
		kind: "metadata",
		type: "description",
		reference: Yd,
		description: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xd(e) {
	return {
		kind: "validation",
		type: "digits",
		reference: Xd,
		async: !1,
		expects: null,
		requirement: ad,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "digits", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zd(e) {
	return {
		kind: "validation",
		type: "domain",
		reference: Zd,
		expects: null,
		async: !1,
		requirement: od,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "domain", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qd(e) {
	return {
		kind: "validation",
		type: "email",
		reference: Qd,
		expects: null,
		async: !1,
		requirement: sd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $d(e) {
	return {
		kind: "validation",
		type: "emoji",
		reference: $d,
		async: !1,
		expects: null,
		requirement: cd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "emoji", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ef(e) {
	return {
		kind: "validation",
		type: "empty",
		reference: ef,
		async: !1,
		expects: "0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length > 0 && H(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function tf(e, t) {
	return {
		kind: "validation",
		type: "ends_with",
		reference: tf,
		async: !1,
		expects: `"${e}"`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.endsWith(this.requirement) && H(this, "end", e, t, { received: `"${e.value.slice(-this.requirement.length)}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function nf(e, t) {
	return {
		kind: "validation",
		type: "entries",
		reference: nf,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n !== this.requirement && H(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function rf(e, t) {
	return {
		kind: "validation",
		type: "every_item",
		reference: rf,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.every(this.requirement) && H(this, "item", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function af(e) {
	return {
		kind: "metadata",
		type: "examples",
		reference: af,
		examples: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function of(e, t) {
	let n = /* @__PURE__ */ V(e);
	return {
		kind: "validation",
		type: "excludes",
		reference: of,
		async: !1,
		expects: `!${n}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.includes(this.requirement) && H(this, "content", e, t, { received: n }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function sf(e) {
	return {
		kind: "transformation",
		type: "filter_items",
		reference: sf,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.filter(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function cf(e) {
	return {
		kind: "transformation",
		type: "find_item",
		reference: cf,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.find(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function lf(e) {
	return {
		kind: "validation",
		type: "finite",
		reference: lf,
		async: !1,
		expects: null,
		requirement: Number.isFinite,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && H(this, "finite", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function uf(e) {
	return {
		kind: "transformation",
		type: "flavor",
		reference: uf,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function df(e, t) {
	return {
		kind: "validation",
		type: "graphemes",
		reference: df,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Fu(e.value);
				n !== this.requirement && H(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ff(e, t) {
	return {
		kind: "validation",
		type: "gt_value",
		reference: ff,
		async: !1,
		expects: `>${e instanceof Date ? e.toJSON() : /* @__PURE__ */ V(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value > this.requirement) && H(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ V(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function pf(e, t) {
	return {
		kind: "transformation",
		type: "guard",
		reference: pf,
		async: !1,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && (H(this, "input", e, t), e.typed = !1), e;
		}
	};
}
var mf = {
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
function hf(e, t) {
	return {
		kind: "validation",
		type: "hash",
		reference: hf,
		expects: null,
		async: !1,
		requirement: RegExp(e.map((e) => `^[a-fA-F0-9]{${mf[e]}}$`).join("|"), "u"),
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "hash", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function gf(e) {
	return {
		kind: "validation",
		type: "hexadecimal",
		reference: gf,
		async: !1,
		expects: null,
		requirement: ld,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "hexadecimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _f(e) {
	return {
		kind: "validation",
		type: "hex_color",
		reference: _f,
		async: !1,
		expects: null,
		requirement: ud,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "hex color", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function vf(e) {
	return {
		kind: "validation",
		type: "imei",
		reference: vf,
		async: !1,
		expects: null,
		requirement(e) {
			return dd.test(e) && /* @__PURE__ */ Bu(e);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && H(this, "IMEI", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function yf(e, t) {
	let n = /* @__PURE__ */ V(e);
	return {
		kind: "validation",
		type: "includes",
		reference: yf,
		async: !1,
		expects: n,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.includes(this.requirement) && H(this, "content", e, t, { received: `!${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function bf(e) {
	return {
		kind: "validation",
		type: "integer",
		reference: bf,
		async: !1,
		expects: null,
		requirement: Number.isInteger,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && H(this, "integer", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xf(e) {
	return {
		kind: "validation",
		type: "ip",
		reference: xf,
		async: !1,
		expects: null,
		requirement: md,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "IP", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Sf(e) {
	return {
		kind: "validation",
		type: "ipv4",
		reference: Sf,
		async: !1,
		expects: null,
		requirement: fd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "IPv4", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Cf(e) {
	return {
		kind: "validation",
		type: "ipv6",
		reference: Cf,
		async: !1,
		expects: null,
		requirement: pd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "IPv6", e, t), e;
		}
	};
}
function wf(e) {
	let t = e.split("").map((e) => e === "X" ? 10 : parseInt(e)), n = 0;
	for (let e = 0; e < 10; e++) n += t[e] * (10 - e);
	return n % 11 == 0;
}
function Tf(e) {
	let t = e.split("").map((e) => parseInt(e)), n = 0;
	for (let e = 0; e < 13; e++) n += t[e] * (e % 2 == 0 ? 1 : 3);
	return n % 10 == 0;
}
var Ef = /[- ]/gu, Df = /^\d{9}[\dX]$/u, Of = /^\d{13}$/u;
/* @__NO_SIDE_EFFECTS__ */
function kf(e) {
	return {
		kind: "validation",
		type: "isbn",
		reference: kf,
		async: !1,
		expects: null,
		requirement(e) {
			let t = e.replace(Ef, "");
			return Df.test(t) ? wf(t) : Of.test(t) ? Tf(t) : !1;
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && H(this, "ISBN", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Af(e) {
	return {
		kind: "validation",
		type: "isrc",
		reference: Af,
		async: !1,
		expects: null,
		requirement: Cd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "ISRC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function jf(e) {
	return {
		kind: "validation",
		type: "iso_date",
		reference: jf,
		async: !1,
		expects: null,
		requirement: hd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "date", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Mf(e) {
	return {
		kind: "validation",
		type: "iso_date_time",
		reference: Mf,
		async: !1,
		expects: null,
		requirement: gd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "date-time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Nf(e) {
	return {
		kind: "validation",
		type: "iso_date_time_second",
		reference: Nf,
		async: !1,
		expects: null,
		requirement: _d,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "date-time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Pf(e) {
	return {
		kind: "validation",
		type: "iso_time",
		reference: Pf,
		async: !1,
		expects: null,
		requirement: vd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ff(e) {
	return {
		kind: "validation",
		type: "iso_time_second",
		reference: Ff,
		async: !1,
		expects: null,
		requirement: yd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function If(e) {
	return {
		kind: "validation",
		type: "iso_timestamp",
		reference: If,
		async: !1,
		expects: null,
		requirement: bd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "timestamp", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Lf(e) {
	return {
		kind: "validation",
		type: "iso_week",
		reference: Lf,
		async: !1,
		expects: null,
		requirement: xd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "week", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Rf(e) {
	return {
		kind: "validation",
		type: "jws_compact",
		reference: Rf,
		async: !1,
		expects: null,
		requirement: Sd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "JWS compact", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zf(e) {
	return {
		kind: "validation",
		type: "ksuid",
		reference: zf,
		async: !1,
		expects: null,
		requirement: wd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "KSUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bf(e, t) {
	return {
		kind: "validation",
		type: "length",
		reference: Bf,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length !== this.requirement && H(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vf(e, t) {
	return {
		kind: "validation",
		type: "lt_value",
		reference: Vf,
		async: !1,
		expects: `<${e instanceof Date ? e.toJSON() : /* @__PURE__ */ V(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value < this.requirement) && H(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ V(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hf(e) {
	return {
		kind: "validation",
		type: "mac",
		reference: Hf,
		async: !1,
		expects: null,
		requirement: Dd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Uf(e) {
	return {
		kind: "validation",
		type: "mac48",
		reference: Uf,
		async: !1,
		expects: null,
		requirement: Td,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "48-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wf(e) {
	return {
		kind: "validation",
		type: "mac64",
		reference: Wf,
		async: !1,
		expects: null,
		requirement: Ed,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "64-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Gf(e) {
	return {
		kind: "transformation",
		type: "map_items",
		reference: Gf,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.map(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Kf(e, t) {
	return {
		kind: "validation",
		type: "max_bytes",
		reference: Kf,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Mu(e.value);
				n > this.requirement && H(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qf(e, t) {
	return {
		kind: "validation",
		type: "max_code_points",
		reference: qf,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Nu(e.value);
				n > this.requirement && H(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Jf(e, t) {
	return {
		kind: "validation",
		type: "max_entries",
		reference: Jf,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n > this.requirement && H(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yf(e, t) {
	return {
		kind: "validation",
		type: "max_graphemes",
		reference: Yf,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Fu(e.value);
				n > this.requirement && H(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xf(e, t) {
	return {
		kind: "validation",
		type: "max_length",
		reference: Xf,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length > this.requirement && H(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zf(e, t) {
	return {
		kind: "validation",
		type: "max_size",
		reference: Zf,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size > this.requirement && H(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qf(e, t) {
	return {
		kind: "validation",
		type: "max_value",
		reference: Qf,
		async: !1,
		expects: `<=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ V(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value <= this.requirement) && H(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ V(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $f(e, t, n) {
	return {
		kind: "validation",
		type: "max_words",
		reference: $f,
		async: !1,
		expects: `<=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Ru(this.locales, e.value);
				n > this.requirement && H(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ep(e) {
	return {
		kind: "metadata",
		type: "metadata",
		reference: ep,
		metadata: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function tp(e, t) {
	return {
		kind: "validation",
		type: "mime_type",
		reference: tp,
		async: !1,
		expects: /* @__PURE__ */ Wu(e.map((e) => `"${e}"`), "|"),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.includes(e.value.type) && H(this, "MIME type", e, t, { received: `"${e.value.type}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function np(e, t) {
	return {
		kind: "validation",
		type: "min_bytes",
		reference: np,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Mu(e.value);
				n < this.requirement && H(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function rp(e, t) {
	return {
		kind: "validation",
		type: "min_code_points",
		reference: rp,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Nu(e.value);
				n < this.requirement && H(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ip(e, t) {
	return {
		kind: "validation",
		type: "min_entries",
		reference: ip,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n < this.requirement && H(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ap(e, t) {
	return {
		kind: "validation",
		type: "min_graphemes",
		reference: ap,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Fu(e.value);
				n < this.requirement && H(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function op(e, t) {
	return {
		kind: "validation",
		type: "min_length",
		reference: op,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length < this.requirement && H(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function sp(e, t) {
	return {
		kind: "validation",
		type: "min_size",
		reference: sp,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size < this.requirement && H(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function cp(e, t) {
	return {
		kind: "validation",
		type: "min_value",
		reference: cp,
		async: !1,
		expects: `>=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ V(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value >= this.requirement) && H(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ V(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function lp(e, t, n) {
	return {
		kind: "validation",
		type: "min_words",
		reference: lp,
		async: !1,
		expects: `>=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Ru(this.locales, e.value);
				n < this.requirement && H(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function up(e, t) {
	return {
		kind: "validation",
		type: "multiple_of",
		reference: up,
		async: !1,
		expects: `%${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value % this.requirement != 0 && H(this, "multiple", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function dp(e) {
	return {
		kind: "validation",
		type: "nanoid",
		reference: dp,
		async: !1,
		expects: null,
		requirement: Od,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "Nano ID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function fp(e) {
	return {
		kind: "validation",
		type: "non_empty",
		reference: fp,
		async: !1,
		expects: "!0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length === 0 && H(this, "length", e, t, { received: "0" }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function pp(e) {
	return {
		kind: "transformation",
		type: "normalize",
		reference: pp,
		async: !1,
		form: e,
		"~run"(e) {
			return e.value = e.value.normalize(this.form), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function mp(e, t) {
	return {
		kind: "validation",
		type: "not_bytes",
		reference: mp,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Mu(e.value);
				n === this.requirement && H(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function hp(e, t) {
	return {
		kind: "validation",
		type: "not_code_points",
		reference: hp,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Nu(e.value);
				n === this.requirement && H(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function gp(e, t) {
	return {
		kind: "validation",
		type: "not_entries",
		reference: gp,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n === this.requirement && H(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _p(e, t) {
	return {
		kind: "validation",
		type: "not_graphemes",
		reference: _p,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Fu(e.value);
				n === this.requirement && H(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function vp(e, t) {
	return {
		kind: "validation",
		type: "not_length",
		reference: vp,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length === this.requirement && H(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function yp(e, t) {
	return {
		kind: "validation",
		type: "not_size",
		reference: yp,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size === this.requirement && H(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function bp(e, t) {
	return {
		kind: "validation",
		type: "not_value",
		reference: bp,
		async: !1,
		expects: e instanceof Date ? `!${e.toJSON()}` : `!${/* @__PURE__ */ V(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && /* @__PURE__ */ Uu(this.requirement, e.value) && H(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ V(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xp(e, t) {
	return {
		kind: "validation",
		type: "not_values",
		reference: xp,
		async: !1,
		expects: `!${/* @__PURE__ */ Wu(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ V(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && this.requirement.some((t) => /* @__PURE__ */ Uu(t, e.value)) && H(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ V(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Sp(e, t, n) {
	return {
		kind: "validation",
		type: "not_words",
		reference: Sp,
		async: !1,
		expects: `!${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Ru(this.locales, e.value);
				n === this.requirement && H(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Cp(e) {
	return {
		kind: "validation",
		type: "octal",
		reference: Cp,
		async: !1,
		expects: null,
		requirement: kd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "octal", e, t), e;
		}
	};
}
var wp = [
	!0,
	1,
	"true",
	"1",
	"yes",
	"y",
	"on",
	"enabled"
], Tp = [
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
function Ep(e, t) {
	let n = (e) => typeof e == "string" ? e.toLowerCase() : e, r = e?.truthy ?? wp, i = e?.falsy ?? Tp, a = e?.truthy ? e.truthy.map(n) : wp, o = e?.falsy ? e.falsy.map(n) : Tp;
	return {
		kind: "transformation",
		type: "parse_boolean",
		reference: Ep,
		expects: /* @__PURE__ */ Wu([...r, ...i].map(V), "|"),
		config: e,
		message: t,
		async: !1,
		"~run"(e, t) {
			let r = n(e.value);
			return a.includes(r) ? e.value = !0 : o.includes(r) ? e.value = !1 : (H(this, "boolean", e, t), e.typed = !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Dp(e, t) {
	return {
		kind: "transformation",
		type: "parse_json",
		reference: Dp,
		config: e,
		message: t,
		async: !1,
		"~run"(e, t) {
			try {
				e.value = JSON.parse(e.value, this.config?.reviver);
			} catch (n) {
				if (n instanceof Error) H(this, "JSON", e, t, { received: `"${n.message}"` }), e.typed = !1;
				else throw n;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Op(e, t) {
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
function kp(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: kp,
		async: !1,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		"~run"(t, n) {
			return (t.typed || /* @__PURE__ */ Op(t, e)) && !this.requirement(t.value) && H(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ap(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: Ap,
		async: !0,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		async "~run"(t, n) {
			return (t.typed || /* @__PURE__ */ Op(t, e)) && !await this.requirement(t.value) && H(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function jp(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: jp,
		async: !1,
		expects: null,
		"~run"(t, n) {
			return e({
				dataset: t,
				config: n,
				addIssue: (e) => H(this, e?.label ?? "input", t, n, e)
			}), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Mp(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: Mp,
		async: !0,
		expects: null,
		async "~run"(t, n) {
			return await e({
				dataset: t,
				config: n,
				addIssue: (e) => H(this, e?.label ?? "input", t, n, e)
			}), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Np(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: Np,
		async: !1,
		"~run"(t, n) {
			let r = e({
				dataset: t,
				config: n,
				addIssue: (e) => H(this, e?.label ?? "input", t, n, e),
				NEVER: null
			});
			return t.issues ? t.typed = !1 : t.value = r, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Pp(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: Pp,
		async: !0,
		async "~run"(t, n) {
			let r = await e({
				dataset: t,
				config: n,
				addIssue: (e) => H(this, e?.label ?? "input", t, n, e),
				NEVER: null
			});
			return t.issues ? t.typed = !1 : t.value = r, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Fp() {
	return {
		kind: "transformation",
		type: "readonly",
		reference: Fp,
		async: !1,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ip(e, t) {
	return {
		kind: "transformation",
		type: "reduce_items",
		reference: Ip,
		async: !1,
		operation: e,
		initial: t,
		"~run"(e) {
			return e.value = e.value.reduce(this.operation, this.initial), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Lp(e, t) {
	return {
		kind: "validation",
		type: "regex",
		reference: Lp,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "format", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Rp(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: Rp,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: n(...e) }, t);
				if (r.issues) throw new Xu(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zp(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: zp,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = async (...e) => {
				let r = await this.schema["~run"]({ value: await n(...e) }, t);
				if (r.issues) throw new Xu(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bp(e) {
	return {
		kind: "validation",
		type: "rfc_email",
		reference: Bp,
		expects: null,
		async: !1,
		requirement: Ad,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vp(e) {
	return {
		kind: "validation",
		type: "safe_integer",
		reference: Vp,
		async: !1,
		expects: null,
		requirement: Number.isSafeInteger,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && H(this, "safe integer", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hp(e, t) {
	return {
		kind: "validation",
		type: "size",
		reference: Hp,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size !== this.requirement && H(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Up(e) {
	return {
		kind: "validation",
		type: "slug",
		reference: Up,
		async: !1,
		expects: null,
		requirement: jd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "slug", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wp(e, t) {
	return {
		kind: "validation",
		type: "some_item",
		reference: Wp,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.some(this.requirement) && H(this, "item", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Gp(e) {
	return {
		kind: "transformation",
		type: "sort_items",
		reference: Gp,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.sort(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Kp(e, t) {
	return {
		kind: "validation",
		type: "starts_with",
		reference: Kp,
		async: !1,
		expects: `"${e}"`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.startsWith(this.requirement) && H(this, "start", e, t, { received: `"${e.value.slice(0, this.requirement.length)}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qp(e, t) {
	return {
		kind: "transformation",
		type: "stringify_json",
		reference: qp,
		message: t,
		config: e,
		async: !1,
		"~run"(e, t) {
			try {
				let n = JSON.stringify(e.value, this.config?.replacer, this.config?.space);
				n === void 0 ? (H(this, "JSON", e, t), e.typed = !1) : e.value = n;
			} catch (n) {
				if (n instanceof Error) H(this, "JSON", e, t, { received: `"${n.message}"` }), e.typed = !1;
				else throw n;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Jp(e) {
	return {
		kind: "metadata",
		type: "title",
		reference: Jp,
		title: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yp(e) {
	return {
		kind: "transformation",
		type: "to_bigint",
		reference: Yp,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = BigInt(e.value);
			} catch {
				H(this, "bigint", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xp() {
	return {
		kind: "transformation",
		type: "to_boolean",
		reference: Xp,
		async: !1,
		"~run"(e) {
			return e.value = !!e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zp() {
	return {
		kind: "transformation",
		type: "to_camel_case",
		reference: Zp,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ Au(e.value, "", !1, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qp(e) {
	return {
		kind: "transformation",
		type: "to_date",
		reference: Qp,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = new Date(e.value), isNaN(e.value) && (H(this, "date", e, t, { received: "\"Invalid Date\"" }), e.typed = !1);
			} catch {
				H(this, "date", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $p() {
	return {
		kind: "transformation",
		type: "to_kebab_case",
		reference: $p,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ Au(e.value, "-", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function em() {
	return {
		kind: "transformation",
		type: "to_lower_case",
		reference: em,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toLowerCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function tm(e) {
	return {
		kind: "transformation",
		type: "to_max_value",
		reference: tm,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value > this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function nm(e) {
	return {
		kind: "transformation",
		type: "to_min_value",
		reference: nm,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value < this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function rm(e) {
	return {
		kind: "transformation",
		type: "to_number",
		reference: rm,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = Number(e.value), isNaN(e.value) && (H(this, "number", e, t), e.typed = !1);
			} catch {
				H(this, "number", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function im() {
	return {
		kind: "transformation",
		type: "to_pascal_case",
		reference: im,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ Au(e.value, "", !0, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function am() {
	return {
		kind: "transformation",
		type: "to_snake_case",
		reference: am,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ Au(e.value, "_", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function om(e) {
	return {
		kind: "transformation",
		type: "to_string",
		reference: om,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = String(e.value);
			} catch {
				H(this, "string", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function sm() {
	return {
		kind: "transformation",
		type: "to_upper_case",
		reference: sm,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toUpperCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function W(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: W,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function cm(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: cm,
		async: !0,
		operation: e,
		async "~run"(e) {
			return e.value = await this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function lm() {
	return {
		kind: "transformation",
		type: "trim",
		reference: lm,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trim(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function um() {
	return {
		kind: "transformation",
		type: "trim_end",
		reference: um,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimEnd(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function dm() {
	return {
		kind: "transformation",
		type: "trim_start",
		reference: dm,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimStart(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function fm(e) {
	return {
		kind: "validation",
		type: "ulid",
		reference: fm,
		async: !1,
		expects: null,
		requirement: Md,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "ULID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function pm(e) {
	return {
		kind: "validation",
		type: "url",
		reference: pm,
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
			return e.typed && !this.requirement(e.value) && H(this, "URL", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function mm(e) {
	return {
		kind: "validation",
		type: "uuid",
		reference: mm,
		async: !1,
		expects: null,
		requirement: Nd,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "UUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function hm(e, t) {
	return {
		kind: "validation",
		type: "value",
		reference: hm,
		async: !1,
		expects: e instanceof Date ? e.toJSON() : /* @__PURE__ */ V(e),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !/* @__PURE__ */ Uu(this.requirement, e.value) && H(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ V(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function gm(e, t) {
	return {
		kind: "validation",
		type: "values",
		reference: gm,
		async: !1,
		expects: `${/* @__PURE__ */ Wu(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ V(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.some((t) => /* @__PURE__ */ Uu(t, e.value)) && H(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ V(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _m(e, t, n) {
	return {
		kind: "validation",
		type: "words",
		reference: _m,
		async: !1,
		expects: `${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Ru(this.locales, e.value);
				n !== this.requirement && H(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var vm = { abortEarly: !0 };
function ym(e, t) {
	let n = e["~run"]({ value: t }, vm).issues;
	if (n) throw new Xu(n);
}
var bm = class {
	constructor(e) {
		this.refCount = 0, this.maxSize = e?.maxSize ?? 1e3, this.maxAge = e?.maxAge ?? 1e400, this.hasMaxAge = isFinite(this.maxAge);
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
function xm(e, t) {
	return U({
		...e,
		cacheConfig: t,
		cache: new bm(t),
		"~run"(t, n) {
			let r = this.cache.key(t.value, n), i = this.cache.get(r);
			return i || this.cache.set(r, i = e["~run"](t, n)), /* @__PURE__ */ ku(i);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Sm(e, t) {
	let n;
	return U({
		...e,
		async: !0,
		cacheConfig: t,
		cache: new bm(t),
		async "~run"(t, r) {
			let i = this.cache.key(t.value, r), a = this.cache.get(i);
			if (a) return /* @__PURE__ */ ku(a);
			let o = n?.get(i);
			o || (n ??= /* @__PURE__ */ new Map(), o = Promise.resolve(e["~run"](t, r)), n.set(i, o));
			try {
				let e = await o;
				return this.cache.set(i, e), /* @__PURE__ */ ku(e);
			} finally {
				n?.delete(i);
			}
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Cm(e, t) {
	return U({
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
function wm(e, t, n) {
	return typeof e.fallback == "function" ? e.fallback(t, n) : e.fallback;
}
/* @__NO_SIDE_EFFECTS__ */
function Tm(e, t) {
	return U({
		...e,
		fallback: t,
		"~run"(t, n) {
			let r = e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: /* @__PURE__ */ wm(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Em(e, t) {
	return U({
		...e,
		fallback: t,
		async: !0,
		async "~run"(t, n) {
			let r = await e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: await /* @__PURE__ */ wm(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Dm(e) {
	let t = {};
	for (let n of e) if (n.path) {
		let e = /* @__PURE__ */ qu(n);
		e ? (t.nested ||= {}, Object.prototype.hasOwnProperty.call(t.nested, e) ? t.nested[e].push(n.message) : t.nested[e] = [n.message]) : t.other ? t.other.push(n.message) : t.other = [n.message];
	} else t.root ? t.root.push(n.message) : t.root = [n.message];
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function Om(e, t) {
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
function km(e, t) {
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
function G(e, t, n) {
	return typeof e.default == "function" ? e.default(t, n) : e.default;
}
/* @__NO_SIDE_EFFECTS__ */
function Am(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ Am(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(Am) : /* @__PURE__ */ G(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function jm(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ jm(t)]))) : "items" in e ? Promise.all(e.items.map(jm)) : /* @__PURE__ */ G(e);
}
/* @__NO_SIDE_EFFECTS__ */
function Mm(e) {
	return /* @__PURE__ */ Iu(e, "description");
}
/* @__NO_SIDE_EFFECTS__ */
function Nm(e) {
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
function Pm(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ Pm(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(Pm) : /* @__PURE__ */ wm(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function Fm(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ Fm(t)]))) : "items" in e ? Promise.all(e.items.map(Fm)) : /* @__PURE__ */ wm(e);
}
/* @__NO_SIDE_EFFECTS__ */
function Im(e) {
	let t = {};
	function n(e) {
		if ("pipe" in e) for (let r of e.pipe) r.kind === "schema" && "pipe" in r ? n(r) : r.kind === "metadata" && r.type === "metadata" && Object.assign(t, r.metadata);
	}
	return n(e), t;
}
/* @__NO_SIDE_EFFECTS__ */
function Lm(e) {
	return /* @__PURE__ */ Iu(e, "title");
}
/* @__NO_SIDE_EFFECTS__ */
function Rm(e, t) {
	return !e["~run"]({ value: t }, vm).issues;
}
/* @__NO_SIDE_EFFECTS__ */
function zm() {
	return U({
		kind: "schema",
		type: "any",
		reference: zm,
		expects: "any",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Bm(e, t) {
	return U({
		kind: "schema",
		type: "array",
		reference: Bm,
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Vm(e, t) {
	return U({
		kind: "schema",
		type: "array",
		reference: Vm,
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Hm(e) {
	return U({
		kind: "schema",
		type: "bigint",
		reference: Hm,
		expects: "bigint",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "bigint" ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Um(e) {
	return U({
		kind: "schema",
		type: "blob",
		reference: Um,
		expects: "Blob",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Blob ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Wm(e) {
	return U({
		kind: "schema",
		type: "boolean",
		reference: Wm,
		expects: "boolean",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "boolean" ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Gm(e, t) {
	return U({
		kind: "schema",
		type: "custom",
		reference: Gm,
		expects: "unknown",
		async: !1,
		check: e,
		message: t,
		"~run"(e, t) {
			return this.check(e.value) ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Km(e, t) {
	return U({
		kind: "schema",
		type: "custom",
		reference: Km,
		expects: "unknown",
		async: !0,
		check: e,
		message: t,
		async "~run"(e, t) {
			return await this.check(e.value) ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function qm(e) {
	return U({
		kind: "schema",
		type: "date",
		reference: qm,
		expects: "Date",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Date ? isNaN(e.value) ? H(this, "type", e, t, { received: "\"Invalid Date\"" }) : e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Jm(e, t) {
	let n = [];
	for (let t in e) `${+t}` === t && typeof e[t] == "string" && Object.is(e[e[t]], +t) || n.push(e[t]);
	return U({
		kind: "schema",
		type: "enum",
		reference: Jm,
		expects: /* @__PURE__ */ Wu(n.map(V), "|"),
		async: !1,
		enum: e,
		options: n,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ym(e, t) {
	return U({
		kind: "schema",
		type: "exact_optional",
		reference: Ym,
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
function Xm(e, t) {
	return U({
		kind: "schema",
		type: "exact_optional",
		reference: Xm,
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
function Zm(e) {
	return U({
		kind: "schema",
		type: "file",
		reference: Zm,
		expects: "File",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof File ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Qm(e) {
	return U({
		kind: "schema",
		type: "function",
		reference: Qm,
		expects: "Function",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "function" ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function $m(e, t) {
	return U({
		kind: "schema",
		type: "instance",
		reference: $m,
		expects: e.name,
		async: !1,
		class: e,
		message: t,
		"~run"(e, t) {
			return e.value instanceof this.class ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function eh(e, t) {
	if (typeof e == typeof t) {
		if (/* @__PURE__ */ Vu(e, t) || e instanceof Date && t instanceof Date && /* @__PURE__ */ Vu(+e, +t)) return { value: e };
		if (e && t && e.constructor === Object && t.constructor === Object) {
			let n = {
				...e,
				...t
			};
			for (let r in t) if (Object.prototype.hasOwnProperty.call(e, r) && Object.prototype.hasOwnProperty.call(t, r)) {
				let i = /* @__PURE__ */ eh(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
		if (Array.isArray(e) && Array.isArray(t) && e.length === t.length) {
			let n = [...e];
			for (let r = 0; r < e.length; r++) {
				let i = /* @__PURE__ */ eh(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
	}
	return { issue: !0 };
}
/* @__NO_SIDE_EFFECTS__ */
function th(e, t) {
	return U({
		kind: "schema",
		type: "intersect",
		reference: th,
		expects: /* @__PURE__ */ Wu(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ eh(e.value, r[n]);
						if (i.issue) {
							H(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = i.value;
					}
				}
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function nh(e, t) {
	return U({
		kind: "schema",
		type: "intersect",
		reference: nh,
		expects: /* @__PURE__ */ Wu(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ eh(e.value, r[n]);
						if (i.issue) {
							H(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = i.value;
					}
				}
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function rh(e) {
	return U({
		kind: "schema",
		type: "lazy",
		reference: rh,
		expects: "unknown",
		async: !1,
		getter: e,
		"~run"(e, t) {
			return this.getter(e.value)["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ih(e) {
	return U({
		kind: "schema",
		type: "lazy",
		reference: ih,
		expects: "unknown",
		async: !0,
		getter: e,
		async "~run"(e, t) {
			return (await this.getter(e.value))["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ah(e, t) {
	return U({
		kind: "schema",
		type: "literal",
		reference: ah,
		expects: /* @__PURE__ */ V(e),
		async: !1,
		literal: e,
		message: t,
		"~run"(e, t) {
			return /* @__PURE__ */ Vu(e.value, this.literal) ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function oh(e, t) {
	return U({
		kind: "schema",
		type: "loose_object",
		reference: oh,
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
						let a = r in n ? n[r] : /* @__PURE__ */ G(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ wm(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (H(this, "key", e, t, {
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ Hu(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function sh(e, t) {
	return U({
		kind: "schema",
		type: "loose_object",
		reference: sh,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ G(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ wm(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (H(this, "key", e, t, {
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ Hu(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ch(e, t) {
	return U({
		kind: "schema",
		type: "loose_tuple",
		reference: ch,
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function lh(e, t) {
	return U({
		kind: "schema",
		type: "loose_tuple",
		reference: lh,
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function uh(e, t, n) {
	return U({
		kind: "schema",
		type: "map",
		reference: uh,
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function dh(e, t, n) {
	return U({
		kind: "schema",
		type: "map",
		reference: dh,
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function fh(e) {
	return U({
		kind: "schema",
		type: "nan",
		reference: fh,
		expects: "NaN",
		async: !1,
		message: e,
		"~run"(e, t) {
			return Number.isNaN(e.value) ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ph(e) {
	return U({
		kind: "schema",
		type: "never",
		reference: ph,
		expects: "never",
		async: !1,
		message: e,
		"~run"(e, t) {
			return H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function mh(e, t) {
	return U({
		kind: "schema",
		type: "non_nullable",
		reference: mh,
		expects: "!null",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== null && (e = this.wrapped["~run"](e, t)), e.value === null && H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function hh(e, t) {
	return U({
		kind: "schema",
		type: "non_nullable",
		reference: hh,
		expects: "!null",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== null && (e = await this.wrapped["~run"](e, t)), e.value === null && H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function gh(e, t) {
	return U({
		kind: "schema",
		type: "non_nullish",
		reference: gh,
		expects: "(!null & !undefined)",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== null && e.value !== void 0 && (e = this.wrapped["~run"](e, t)), (e.value === null || e.value === void 0) && H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function _h(e, t) {
	return U({
		kind: "schema",
		type: "non_nullish",
		reference: _h,
		expects: "(!null & !undefined)",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== null && e.value !== void 0 && (e = await this.wrapped["~run"](e, t)), (e.value === null || e.value === void 0) && H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function vh(e, t) {
	return U({
		kind: "schema",
		type: "non_optional",
		reference: vh,
		expects: "!undefined",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== void 0 && (e = this.wrapped["~run"](e, t)), e.value === void 0 && H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function yh(e, t) {
	return U({
		kind: "schema",
		type: "non_optional",
		reference: yh,
		expects: "!undefined",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== void 0 && (e = await this.wrapped["~run"](e, t)), e.value === void 0 && H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function bh(e) {
	return U({
		kind: "schema",
		type: "null",
		reference: bh,
		expects: "null",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === null ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function xh(e, t) {
	return U({
		kind: "schema",
		type: "nullable",
		reference: xh,
		expects: `(${e.expects} | null)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = /* @__PURE__ */ G(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Sh(e, t) {
	return U({
		kind: "schema",
		type: "nullable",
		reference: Sh,
		expects: `(${e.expects} | null)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = await /* @__PURE__ */ G(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ch(e, t) {
	return U({
		kind: "schema",
		type: "nullish",
		reference: Ch,
		expects: `(${e.expects} | null | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = /* @__PURE__ */ G(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function wh(e, t) {
	return U({
		kind: "schema",
		type: "nullish",
		reference: wh,
		expects: `(${e.expects} | null | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = await /* @__PURE__ */ G(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Th(e) {
	return U({
		kind: "schema",
		type: "number",
		reference: Th,
		expects: "number",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "number" && !isNaN(e.value) ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Eh(e, t) {
	return U({
		kind: "schema",
		type: "object",
		reference: Eh,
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
						let a = r in n ? n[r] : /* @__PURE__ */ G(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ wm(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (H(this, "key", e, t, {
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Dh(e, t) {
	return U({
		kind: "schema",
		type: "object",
		reference: Dh,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ G(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ wm(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (H(this, "key", e, t, {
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Oh(e, t, n) {
	return U({
		kind: "schema",
		type: "object_with_rest",
		reference: Oh,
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
						let a = r in n ? n[r] : /* @__PURE__ */ G(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ wm(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (H(this, "key", e, t, {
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
					for (let r in n) if (/* @__PURE__ */ Hu(n, r) && !Object.prototype.hasOwnProperty.call(this.entries, r)) {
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function kh(e, t, n) {
	return U({
		kind: "schema",
		type: "object_with_rest",
		reference: kh,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ G(r);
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
				})), Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ Hu(n, e) && !Object.prototype.hasOwnProperty.call(this.entries, e)).map(async ([e, n]) => [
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ wm(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (H(this, "key", e, t, {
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ah(e, t) {
	return U({
		kind: "schema",
		type: "optional",
		reference: Ah,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ G(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function jh(e, t) {
	return U({
		kind: "schema",
		type: "optional",
		reference: jh,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ G(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Mh(e, t) {
	return U({
		kind: "schema",
		type: "picklist",
		reference: Mh,
		expects: /* @__PURE__ */ Wu(e.map(V), "|"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Nh(e) {
	return U({
		kind: "schema",
		type: "promise",
		reference: Nh,
		expects: "Promise",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Promise ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ph(e, t, n) {
	return U({
		kind: "schema",
		type: "record",
		reference: Ph,
		expects: "Object",
		async: !1,
		key: e,
		value: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in n) if (/* @__PURE__ */ Hu(n, r)) {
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Fh(e, t, n) {
	return U({
		kind: "schema",
		type: "record",
		reference: Fh,
		expects: "Object",
		async: !0,
		key: e,
		value: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let r = await Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ Hu(n, e)).map(([e, n]) => Promise.all([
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ih(e, t) {
	return U({
		kind: "schema",
		type: "set",
		reference: Ih,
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Lh(e, t) {
	return U({
		kind: "schema",
		type: "set",
		reference: Lh,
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Rh(e, t) {
	return U({
		kind: "schema",
		type: "strict_object",
		reference: Rh,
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
						let a = r in n ? n[r] : /* @__PURE__ */ G(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ wm(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (H(this, "key", e, t, {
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
						H(this, "key", e, t, {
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function zh(e, t) {
	return U({
		kind: "schema",
		type: "strict_object",
		reference: zh,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ G(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ wm(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (H(this, "key", e, t, {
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
						H(this, "key", e, t, {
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Bh(e, t) {
	return U({
		kind: "schema",
		type: "strict_tuple",
		reference: Bh,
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
				!(e.issues && t.abortEarly) && this.items.length < n.length && H(this, "type", e, t, {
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Vh(e, t) {
	return U({
		kind: "schema",
		type: "strict_tuple",
		reference: Vh,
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
				!(e.issues && t.abortEarly) && this.items.length < n.length && H(this, "type", e, t, {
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Hh(e) {
	return U({
		kind: "schema",
		type: "string",
		reference: Hh,
		expects: "string",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "string" ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Uh(e) {
	return U({
		kind: "schema",
		type: "symbol",
		reference: Uh,
		expects: "symbol",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "symbol" ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Wh(e, t) {
	return U({
		kind: "schema",
		type: "tuple",
		reference: Wh,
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Gh(e, t) {
	return U({
		kind: "schema",
		type: "tuple",
		reference: Gh,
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Kh(e, t, n) {
	return U({
		kind: "schema",
		type: "tuple_with_rest",
		reference: Kh,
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function qh(e, t, n) {
	return U({
		kind: "schema",
		type: "tuple_with_rest",
		reference: qh,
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
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Jh(e) {
	return U({
		kind: "schema",
		type: "undefined",
		reference: Jh,
		expects: "undefined",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Yh(e, t) {
	return U({
		kind: "schema",
		type: "undefinedable",
		reference: Yh,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ G(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Xh(e, t) {
	return U({
		kind: "schema",
		type: "undefinedable",
		reference: Xh,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ G(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Zh(e) {
	let t;
	if (e) for (let n of e) if (t) for (let e of n.issues) t.push(e);
	else t = n.issues;
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function Qh(e, t) {
	return U({
		kind: "schema",
		type: "union",
		reference: Qh,
		expects: /* @__PURE__ */ Wu(e.map((e) => e.expects), "|"),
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
				H(this, "type", e, t, { issues: /* @__PURE__ */ Zh(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else H(this, "type", e, t, { issues: /* @__PURE__ */ Zh(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function $h(e, t) {
	return U({
		kind: "schema",
		type: "union",
		reference: $h,
		expects: /* @__PURE__ */ Wu(e.map((e) => e.expects), "|"),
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
				H(this, "type", e, t, { issues: /* @__PURE__ */ Zh(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else H(this, "type", e, t, { issues: /* @__PURE__ */ Zh(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function eg() {
	return U({
		kind: "schema",
		type: "unknown",
		reference: eg,
		expects: "unknown",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function tg(e, t, n) {
	return U({
		kind: "schema",
		type: "variant",
		reference: tg,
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
								}, vm).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
				H(this, "type", e, t, {
					input: n[a],
					expected: /* @__PURE__ */ Wu(o, "|"),
					path: [{
						type: "object",
						origin: "value",
						input: n,
						key: a,
						value: n[a]
					}]
				});
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ng(e, t, n) {
	return U({
		kind: "schema",
		type: "variant",
		reference: ng,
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
								}, vm)).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
				H(this, "type", e, t, {
					input: n[a],
					expected: /* @__PURE__ */ Wu(o, "|"),
					path: [{
						type: "object",
						origin: "value",
						input: n,
						key: a,
						value: n[a]
					}]
				});
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function rg(e) {
	return U({
		kind: "schema",
		type: "void",
		reference: rg,
		expects: "void",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ig(e, t) {
	return /* @__PURE__ */ Mh(Object.keys(e.entries), t);
}
/* @__NO_SIDE_EFFECTS__ */
function ag(e, t) {
	return U({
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
function og(e, t) {
	let n = { ...e.entries };
	for (let e of t) delete n[e];
	return U({
		...e,
		entries: n
	});
}
function sg(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ hu(n));
	if (r.issues) throw new Xu(r.issues);
	return r.value;
}
async function cg(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ hu(n));
	if (r.issues) throw new Xu(r.issues);
	return r.value;
}
/* @__NO_SIDE_EFFECTS__ */
function lg(e, t) {
	let n = (n) => sg(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function ug(e, t) {
	let n = (n) => cg(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function dg(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ Ah(e.entries[r]) : e.entries[r];
	return U({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function fg(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ jh(e.entries[r]) : e.entries[r];
	return U({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function pg(e, t) {
	let n = {};
	for (let r of t) n[r] = e.entries[r];
	return U({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function mg(...e) {
	return U({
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
function hg(...e) {
	return U({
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
function gg(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ vh(e.entries[t], i) : e.entries[t];
	return U({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function _g(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ yh(e.entries[t], i) : e.entries[t];
	return U({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function vg(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ hu(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
async function yg(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ hu(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
function bg(e, t) {
	let n = (n) => /* @__PURE__ */ vg(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function xg(e, t) {
	let n = (n) => /* @__PURE__ */ yg(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function Sg(e) {
	let t = "";
	for (let n of e) {
		t && (t += "\n"), t += `× ${n.message}`;
		let e = /* @__PURE__ */ qu(n);
		e && (t += `\n  → at ${e}`);
	}
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function Cg(e) {
	return e.wrapped;
}
function wg(e = /* @__PURE__ */ zm()) {
	return /* @__PURE__ */ mg(/* @__PURE__ */ zm(), /* @__PURE__ */ W((e) => Array.isArray(e) ? e : [e]), /* @__PURE__ */ Bm(e));
}
wg.number = () => wg(/* @__PURE__ */ Th());
var Tg = (/* @__PURE__ */ ie((/* @__PURE__ */ M(((e, t) => {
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
})))(), 1)).default;
function Eg() {
	return /* @__PURE__ */ mg(/* @__PURE__ */ Hh(), /* @__PURE__ */ W((e) => e));
}
Eg.milliseconds = () => /* @__PURE__ */ mg(Eg(), /* @__PURE__ */ W(Tg)), Eg.futureDate = () => /* @__PURE__ */ mg(Eg(), /* @__PURE__ */ W(Tg), /* @__PURE__ */ W((e) => new Date(Date.now() + e)));
var Dg = 6048e5, Og = 864e5, kg = Symbol.for("constructDateFrom");
function Ag(e, t) {
	return typeof e == "function" ? e(t) : e && typeof e == "object" && kg in e ? e[kg](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
function jg(e, t) {
	return Ag(t || e, e);
}
var Mg = {};
function Ng() {
	return Mg;
}
function Pg(e, t) {
	let n = Ng(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = jg(e, t?.in), a = i.getDay(), o = (a < r ? 7 : 0) + a - r;
	return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
function Fg(e, t) {
	return Pg(e, {
		...t,
		weekStartsOn: 1
	});
}
function Ig(e, t) {
	let n = jg(e, t?.in), r = n.getFullYear(), i = Ag(n, 0);
	i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
	let a = Fg(i), o = Ag(n, 0);
	o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
	let s = Fg(o);
	return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
function Lg(e) {
	let t = jg(e), n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
	return n.setUTCFullYear(t.getFullYear()), +e - n;
}
function Rg(e, ...t) {
	let n = Ag.bind(null, e || t.find((e) => typeof e == "object"));
	return t.map(n);
}
function zg(e, t) {
	let n = jg(e, t?.in);
	return n.setHours(0, 0, 0, 0), n;
}
function Bg(e, t, n) {
	let [r, i] = Rg(n?.in, e, t), a = zg(r), o = zg(i), s = +a - Lg(a), c = +o - Lg(o);
	return Math.round((s - c) / Og);
}
function Vg(e, t) {
	let n = Ig(e, t), r = Ag(t?.in || e, 0);
	return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), Fg(r);
}
function Hg(e) {
	return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
function Ug(e) {
	return !(!Hg(e) && typeof e != "number" || isNaN(+jg(e)));
}
function Wg(e, t) {
	let n = jg(e, t?.in);
	return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
var Gg = {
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
}, Kg = (e, t, n) => {
	let r, i = Gg[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
function qg(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
var Jg = {
	date: qg({
		formats: {
			full: "EEEE, MMMM do, y",
			long: "MMMM do, y",
			medium: "MMM d, y",
			short: "MM/dd/yyyy"
		},
		defaultWidth: "full"
	}),
	time: qg({
		formats: {
			full: "h:mm:ss a zzzz",
			long: "h:mm:ss a z",
			medium: "h:mm:ss a",
			short: "h:mm a"
		},
		defaultWidth: "full"
	}),
	dateTime: qg({
		formats: {
			full: "{{date}} 'at' {{time}}",
			long: "{{date}} 'at' {{time}}",
			medium: "{{date}}, {{time}}",
			short: "{{date}}, {{time}}"
		},
		defaultWidth: "full"
	})
}, Yg = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
}, Xg = (e, t, n, r) => Yg[e];
function Zg(e) {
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
var Qg = {
	ordinalNumber: (e, t) => {
		let n = Number(e), r = n % 100;
		if (r > 20 || r < 10) switch (r % 10) {
			case 1: return n + "st";
			case 2: return n + "nd";
			case 3: return n + "rd";
		}
		return n + "th";
	},
	era: Zg({
		values: {
			narrow: ["B", "A"],
			abbreviated: ["BC", "AD"],
			wide: ["Before Christ", "Anno Domini"]
		},
		defaultWidth: "wide"
	}),
	quarter: Zg({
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
	month: Zg({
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
	day: Zg({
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
	dayPeriod: Zg({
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
function $g(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? t_(s, (e) => e.test(o)) : e_(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
function e_(e, t) {
	for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function t_(e, t) {
	for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
function n_(e) {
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
var r_ = {
	code: "en-US",
	formatDistance: Kg,
	formatLong: Jg,
	formatRelative: Xg,
	localize: Qg,
	match: {
		ordinalNumber: n_({
			matchPattern: /^(\d+)(th|st|nd|rd)?/i,
			parsePattern: /\d+/i,
			valueCallback: (e) => parseInt(e, 10)
		}),
		era: $g({
			matchPatterns: {
				narrow: /^(b|a)/i,
				abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
				wide: /^(before christ|before common era|anno domini|common era)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [/^b/i, /^(a|c)/i] },
			defaultParseWidth: "any"
		}),
		quarter: $g({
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
		month: $g({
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
		day: $g({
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
		dayPeriod: $g({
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
function i_(e, t) {
	let n = jg(e, t?.in);
	return Bg(n, Wg(n)) + 1;
}
function a_(e, t) {
	let n = jg(e, t?.in), r = +Fg(n) - Vg(n);
	return Math.round(r / Dg) + 1;
}
function o_(e, t) {
	let n = jg(e, t?.in), r = n.getFullYear(), i = Ng(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1, o = Ag(t?.in || e, 0);
	o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
	let s = Pg(o, t), c = Ag(t?.in || e, 0);
	c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
	let l = Pg(c, t);
	return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
function s_(e, t) {
	let n = Ng(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, i = o_(e, t), a = Ag(t?.in || e, 0);
	return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), Pg(a, t);
}
function c_(e, t) {
	let n = jg(e, t?.in), r = +Pg(n, t) - s_(n, t);
	return Math.round(r / Dg) + 1;
}
function K(e, t) {
	return (e < 0 ? "-" : "") + Math.abs(e).toString().padStart(t, "0");
}
var l_ = {
	y(e, t) {
		let n = e.getFullYear(), r = n > 0 ? n : 1 - n;
		return K(t === "yy" ? r % 100 : r, t.length);
	},
	M(e, t) {
		let n = e.getMonth();
		return t === "M" ? String(n + 1) : K(n + 1, 2);
	},
	d(e, t) {
		return K(e.getDate(), t.length);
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
		return K(e.getHours() % 12 || 12, t.length);
	},
	H(e, t) {
		return K(e.getHours(), t.length);
	},
	m(e, t) {
		return K(e.getMinutes(), t.length);
	},
	s(e, t) {
		return K(e.getSeconds(), t.length);
	},
	S(e, t) {
		let n = t.length, r = e.getMilliseconds();
		return K(Math.trunc(r * 10 ** (n - 3)), t.length);
	}
}, u_ = {
	am: "am",
	pm: "pm",
	midnight: "midnight",
	noon: "noon",
	morning: "morning",
	afternoon: "afternoon",
	evening: "evening",
	night: "night"
}, d_ = {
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
		return l_.y(e, t);
	},
	Y: function(e, t, n, r) {
		let i = o_(e, r), a = i > 0 ? i : 1 - i;
		return t === "YY" ? K(a % 100, 2) : t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : K(a, t.length);
	},
	R: function(e, t) {
		return K(Ig(e), t.length);
	},
	u: function(e, t) {
		return K(e.getFullYear(), t.length);
	},
	Q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "Q": return String(r);
			case "QQ": return K(r, 2);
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
			case "qq": return K(r, 2);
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
			case "MM": return l_.M(e, t);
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
			case "LL": return K(r + 1, 2);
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
		let i = c_(e, r);
		return t === "wo" ? n.ordinalNumber(i, { unit: "week" }) : K(i, t.length);
	},
	I: function(e, t, n) {
		let r = a_(e);
		return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : K(r, t.length);
	},
	d: function(e, t, n) {
		return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : l_.d(e, t);
	},
	D: function(e, t, n) {
		let r = i_(e);
		return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : K(r, t.length);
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
			case "ee": return K(a, 2);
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
			case "cc": return K(a, t.length);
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
			case "ii": return K(i, t.length);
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
		switch (i = r === 12 ? u_.noon : r === 0 ? u_.midnight : r / 12 >= 1 ? "pm" : "am", t) {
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
		switch (i = r >= 17 ? u_.evening : r >= 12 ? u_.afternoon : r >= 4 ? u_.morning : u_.night, t) {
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
		return l_.h(e, t);
	},
	H: function(e, t, n) {
		return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : l_.H(e, t);
	},
	K: function(e, t, n) {
		let r = e.getHours() % 12;
		return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : K(r, t.length);
	},
	k: function(e, t, n) {
		let r = e.getHours();
		return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : K(r, t.length);
	},
	m: function(e, t, n) {
		return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : l_.m(e, t);
	},
	s: function(e, t, n) {
		return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : l_.s(e, t);
	},
	S: function(e, t) {
		return l_.S(e, t);
	},
	X: function(e, t, n) {
		let r = e.getTimezoneOffset();
		if (r === 0) return "Z";
		switch (t) {
			case "X": return p_(r);
			case "XXXX":
			case "XX": return m_(r);
			default: return m_(r, ":");
		}
	},
	x: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "x": return p_(r);
			case "xxxx":
			case "xx": return m_(r);
			default: return m_(r, ":");
		}
	},
	O: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "O":
			case "OO":
			case "OOO": return "GMT" + f_(r, ":");
			default: return "GMT" + m_(r, ":");
		}
	},
	z: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "z":
			case "zz":
			case "zzz": return "GMT" + f_(r, ":");
			default: return "GMT" + m_(r, ":");
		}
	},
	t: function(e, t, n) {
		return K(Math.trunc(e / 1e3), t.length);
	},
	T: function(e, t, n) {
		return K(+e, t.length);
	}
};
function f_(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), a = r % 60;
	return a === 0 ? n + String(i) : n + String(i) + t + K(a, 2);
}
function p_(e, t) {
	return e % 60 == 0 ? (e > 0 ? "-" : "+") + K(Math.abs(e) / 60, 2) : m_(e, t);
}
function m_(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = K(Math.trunc(r / 60), 2), a = K(r % 60, 2);
	return n + i + t + a;
}
var h_ = (e, t) => {
	switch (e) {
		case "P": return t.date({ width: "short" });
		case "PP": return t.date({ width: "medium" });
		case "PPP": return t.date({ width: "long" });
		default: return t.date({ width: "full" });
	}
}, g_ = (e, t) => {
	switch (e) {
		case "p": return t.time({ width: "short" });
		case "pp": return t.time({ width: "medium" });
		case "ppp": return t.time({ width: "long" });
		default: return t.time({ width: "full" });
	}
}, __ = {
	p: g_,
	P: (e, t) => {
		let n = e.match(/(P+)(p+)?/) || [], r = n[1], i = n[2];
		if (!i) return h_(e, t);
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
		return a.replace("{{date}}", h_(r, t)).replace("{{time}}", g_(i, t));
	}
}, v_ = /^D+$/, y_ = /^Y+$/, b_ = [
	"D",
	"DD",
	"YY",
	"YYYY"
];
function x_(e) {
	return v_.test(e);
}
function S_(e) {
	return y_.test(e);
}
function C_(e, t, n) {
	let r = w_(e, t, n);
	if (console.warn(r), b_.includes(e)) throw RangeError(r);
}
function w_(e, t, n) {
	let r = e[0] === "Y" ? "years" : "days of the month";
	return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
var T_ = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, E_ = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, D_ = /^'([^]*?)'?$/, O_ = /''/g, k_ = /[a-zA-Z]/;
function A_(e, t, n) {
	let r = Ng(), i = n?.locale ?? r.locale ?? r_, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, o = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, s = jg(e, n?.in);
	if (!Ug(s)) throw RangeError("Invalid time value");
	let c = t.match(E_).map((e) => {
		let t = e[0];
		return t === "p" || t === "P" ? (0, __[t])(e, i.formatLong) : e;
	}).join("").match(T_).map((e) => {
		if (e === "''") return {
			isToken: !1,
			value: "'"
		};
		let t = e[0];
		if (t === "'") return {
			isToken: !1,
			value: j_(e)
		};
		if (d_[t]) return {
			isToken: !0,
			value: e
		};
		if (t.match(k_)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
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
		return (!n?.useAdditionalWeekYearTokens && S_(a) || !n?.useAdditionalDayOfYearTokens && x_(a)) && C_(a, t, String(e)), (0, d_[a[0]])(s, a, i.localize, l);
	}).join("");
}
function j_(e) {
	let t = e.match(D_);
	return t ? t[1].replace(O_, "'") : e;
}
var M_ = () => /* @__PURE__ */ mg(/* @__PURE__ */ Qh([/* @__PURE__ */ Hh(), /* @__PURE__ */ Th()]), /* @__PURE__ */ W(Number), /* @__PURE__ */ bf()), N_ = () => /* @__PURE__ */ mg(/* @__PURE__ */ Qh([/* @__PURE__ */ Hh(), /* @__PURE__ */ Wm()]), /* @__PURE__ */ W((e) => e === !0 || e === "true")), P_ = () => /* @__PURE__ */ mg(/* @__PURE__ */ Qh([/* @__PURE__ */ Hh(), /* @__PURE__ */ qm()]), /* @__PURE__ */ W((e) => e instanceof Date ? e : new Date(e)), /* @__PURE__ */ W((e) => e && A_(e, "yyyy-MM-dd"))), F_ = () => /* @__PURE__ */ mg(/* @__PURE__ */ Qh([/* @__PURE__ */ Hh(), /* @__PURE__ */ qm()]), /* @__PURE__ */ W((e) => e && (e === "null" ? null : (typeof e == "string" && (e = new Date(e)), A_(e, "yyyy-MM-dd HH:mm"))))), I_ = (e = /* @__PURE__ */ zm()) => /* @__PURE__ */ mg(/* @__PURE__ */ Qh([/* @__PURE__ */ Hh(), /* @__PURE__ */ Bm(/* @__PURE__ */ Hh())]), /* @__PURE__ */ W((e) => Array.isArray(e) ? e : e.split(",")), /* @__PURE__ */ Bm(e)), L_ = () => /* @__PURE__ */ mg(/* @__PURE__ */ Qh([
	/* @__PURE__ */ Hh(),
	/* @__PURE__ */ Th(),
	/* @__PURE__ */ Bm(/* @__PURE__ */ Hh()),
	/* @__PURE__ */ Bm(/* @__PURE__ */ Th())
]), /* @__PURE__ */ W((e) => Array.isArray(e) ? e.map(Number) : typeof e == "string" ? e.split(",").map(Number) : [Number(e)]), /* @__PURE__ */ W((e) => e.map(Number))), R_ = () => /* @__PURE__ */ mg(/* @__PURE__ */ Qh([/* @__PURE__ */ Hh(), /* @__PURE__ */ Ph(/* @__PURE__ */ Hh(), /* @__PURE__ */ zm())]), /* @__PURE__ */ W((e) => typeof e == "string" ? Gt(e) : e), /* @__PURE__ */ W((e) => {
	let t = {};
	for (let n in e) bl(t, n, ko(e, n));
	return t;
}));
function z_() {
	return R_();
}
z_.number = M_, z_.boolean = N_, z_.date = P_, z_.datetime = F_, z_.array = I_, z_.arrayNumber = L_, z_.object = R_;
var B_ = () => /* @__PURE__ */ mg(/* @__PURE__ */ Hh(), /* @__PURE__ */ W((e) => {
	let t = e.split(/[;\n]/).filter(Boolean).filter((e) => e.includes("=")).map((e) => e.trim().split("=")), n = Object.fromEntries(t), r = {};
	for (let [e, t] of Object.entries(n)) {
		let n = t;
		t.startsWith("bool:") && (n = t.replace("bool:", "").trim() === "true"), bl(r, e, n);
	}
	return r;
})), V_ = (e = {}) => /* @__PURE__ */ Eh({
	page: /* @__PURE__ */ Ah(z_.number(), 1),
	limit: /* @__PURE__ */ Ah(z_.number(), e.maxLimit || 100),
	orderBy: /* @__PURE__ */ Ch(e.orderFields ? z_.array(/* @__PURE__ */ Mh(e.orderFields)) : z_.array(/* @__PURE__ */ Hh()), []),
	orderDirection: /* @__PURE__ */ Ch(z_.array(/* @__PURE__ */ Qh([/* @__PURE__ */ ah("asc"), /* @__PURE__ */ ah("desc")])), [])
});
function H_(e = {}) {
	return V_(e);
}
H_.base = V_;
var U_ = /* @__PURE__ */ N({
	array: () => wg,
	arrayNumber: () => L_,
	base: () => V_,
	boolean: () => N_,
	date: () => P_,
	datetime: () => F_,
	keyValue: () => B_,
	ms: () => Eg,
	number: () => M_,
	object: () => R_,
	pagination: () => H_,
	url: () => z_
}), W_ = class {
	static __container_entry_key = "ValidatorService";
	v = {
		...du,
		extras: U_
	};
	create(e) {
		return e(this.v);
	}
	validate(e, t) {
		let { output: n, issues: r, success: i } = /* @__PURE__ */ vg(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ Dm(r), t = [];
			e.root && t.push(...e.root), e.nested && Object.entries(e.nested).forEach((e) => {
				let [n, r] = e;
				t.push(...r.map((e) => `${n}: ${e}`));
			});
			let n = new Xe(t.length ? t.join(", ") : "Validation failed", 422);
			throw n.name = "ValidationError", Object.assign(n, { messages: t }), n;
		}
		return n;
	}
	async validateAsync(e, t) {
		let { output: n, issues: r, success: i } = await /* @__PURE__ */ yg(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ Error("Validation failed"), t = /* @__PURE__ */ Dm(r), n = {
				...t.root,
				...t.nested
			};
			throw Object.assign(e, { details: n }), e;
		}
		return n;
	}
	isValid(e, t) {
		let { success: n } = /* @__PURE__ */ vg(typeof t == "function" ? t(this.v) : t, e);
		return n;
	}
};
function G_(...e) {
	return e.reduce((e, t) => t(e), class {});
}
function K_(e, t, n) {
	let r = new URL(t, e);
	return n?.query && (r.search = Lt(n.query, { arrayFormat: "brackets" })), n?.hash && (r.hash = String(n.hash)), r;
}
var q = Symbol("NOT_RESOLVED");
function J(e, t) {
	return {
		tagName: e,
		nodeKind: "scalar",
		implicit: t.implicit ?? !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		implicitFirstChars: t.implicitFirstChars ?? null,
		resolve: t.resolve,
		identify: t.identify,
		represent: t.represent ?? ((e) => String(e)),
		representTagName: t.representTagName ?? (() => e)
	};
}
function q_(e, t) {
	let n = t.finalize === void 0;
	return {
		tagName: e,
		nodeKind: "sequence",
		implicit: !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		create: t.create,
		addItem: t.addItem,
		finalize: t.finalize ?? ((e) => e),
		carrierIsResult: n,
		identify: t.identify,
		represent: t.represent ?? ((e) => e),
		representTagName: t.representTagName ?? (() => e)
	};
}
function J_(e, t) {
	let n = t.finalize === void 0;
	return {
		tagName: e,
		nodeKind: "mapping",
		implicit: !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		create: t.create,
		addPair: t.addPair,
		has: t.has,
		keys: t.keys,
		get: t.get,
		finalize: t.finalize ?? ((e) => e),
		carrierIsResult: n,
		identify: t.identify,
		represent: t.represent ?? ((e) => e),
		representTagName: t.representTagName ?? (() => e)
	};
}
var Y_ = J("tag:yaml.org,2002:str", {
	resolve: (e) => e,
	identify: (e) => typeof e == "string"
}), X_ = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], Z_ = J("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => X_.indexOf(e) === -1 ? q : null,
	identify: (e) => e === null,
	represent: () => "null"
}), Q_ = J("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: ["n"],
	resolve: (e, t) => e === "null" || t && e === "" ? null : q,
	identify: (e) => e === null,
	represent: () => "null"
}), $_ = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], e1 = J("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => $_.indexOf(e) === -1 ? q : null,
	identify: (e) => e === null,
	represent: () => "null"
}), t1 = [
	"true",
	"True",
	"TRUE"
], n1 = [
	"false",
	"False",
	"FALSE"
], r1 = J("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"t",
		"T",
		"f",
		"F"
	],
	resolve: (e) => t1.indexOf(e) !== -1 || n1.indexOf(e) === -1 && q,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), i1 = ["true"], a1 = ["false"], o1 = J("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: ["t", "f"],
	resolve: (e) => i1.indexOf(e) !== -1 || a1.indexOf(e) === -1 && q,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), s1 = [
	"true",
	"True",
	"TRUE",
	"y",
	"Y",
	"yes",
	"Yes",
	"YES",
	"on",
	"On",
	"ON"
], c1 = [
	"false",
	"False",
	"FALSE",
	"n",
	"N",
	"no",
	"No",
	"NO",
	"off",
	"Off",
	"OFF"
], l1 = J("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"y",
		"Y",
		"n",
		"N",
		"t",
		"T",
		"f",
		"F",
		"o",
		"O"
	],
	resolve: (e) => s1.indexOf(e) !== -1 || c1.indexOf(e) === -1 && q,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), u1 = /* @__PURE__ */ RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$"), d1 = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function f1(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function p1(e, t) {
	if (t) {
		if (!d1.test(e)) return q;
	} else if (!u1.test(e)) return q;
	let n = f1(e);
	return Number.isFinite(n) ? n : q;
}
var m1 = J("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: p1,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), h1 = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)$"), g1 = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function _1(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function v1(e, t) {
	if (t) {
		if (!g1.test(e)) return q;
	} else if (!h1.test(e)) return q;
	let n = _1(e);
	return Number.isFinite(n) ? n : q;
}
var y1 = J("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: v1,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), b1 = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
function x1(e) {
	let t = e.replace(/_/g, ""), n = 1;
	if ((t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b")) return n * parseInt(t.slice(2), 2);
	if (t.startsWith("0x")) return n * parseInt(t.slice(2), 16);
	if (t.includes(":")) {
		let e = 0;
		for (let n of t.split(":")) e = e * 60 + Number(n);
		return n * e;
	}
	return t !== "0" && t[0] === "0" ? n * parseInt(t, 8) : n * parseInt(t, 10);
}
function S1(e) {
	if (!b1.test(e)) return q;
	let t = x1(e);
	return Number.isFinite(t) ? t : q;
}
var C1 = J("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: S1,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), w1 = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), T1 = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function E1(e) {
	if (!w1.test(e)) return q;
	let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = n * parseFloat(t);
	return Number.isFinite(r) || T1.test(e) ? r : q;
}
function D1(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var O1 = J("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: E1,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: D1
}), k1 = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$"), A1 = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function j1(e, t) {
	if (t) {
		if (!A1.test(e)) return q;
		let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
		if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
		if (t === ".nan") return NaN;
		let r = n * parseFloat(t);
		return Number.isFinite(r) ? r : q;
	}
	if (!k1.test(e)) return q;
	let n = Number(e);
	return Number.isFinite(n) ? n : q;
}
function M1(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var N1 = J("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: j1,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: M1
}), P1 = /* @__PURE__ */ RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), F1 = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function I1(e) {
	if (!P1.test(e)) return q;
	let t = e.toLowerCase().replace(/_/g, ""), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = 0;
	if (t.includes(":")) {
		for (let e of t.split(":")) r = r * 60 + Number(e);
		r *= n;
	} else r = n * parseFloat(t);
	return Number.isFinite(r) || F1.test(e) ? r : q;
}
function L1(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var R1 = J("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: I1,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: L1
}), z1 = J("tag:yaml.org,2002:merge", {
	implicit: !0,
	implicitFirstChars: ["<"],
	resolve: (e, t) => e === "<<" || t && e === "" ? "<<" : q,
	identify: () => !1
}), B1 = /^[A-Za-z0-9+/]*={0,2}$/;
function V1(e) {
	let t = e.replace(/\s/g, "");
	if (t.length % 4 != 0 || !B1.test(t)) return q;
	let n = atob(t), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return r;
}
function H1(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return btoa(t);
}
var U1 = J("tag:yaml.org,2002:binary", {
	resolve: V1,
	identify: (e) => Object.prototype.toString.call(e) === "[object Uint8Array]",
	represent: H1
}), W1 = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), G1 = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
function K1(e, t, n, r = 0, i = 0, a = 0, o = 0) {
	let s = new Date(Date.UTC(e, t, n, r, i, a, o));
	return s.setUTCFullYear(e, t, n), s;
}
function q1(e) {
	let t = W1.exec(e);
	if (t === null && (t = G1.exec(e)), t === null) return q;
	let n = +t[1], r = t[2] - 1, i = +t[3];
	if (!t[4]) {
		let e = K1(n, r, i);
		return e.getUTCFullYear() !== n || e.getUTCMonth() !== r || e.getUTCDate() !== i ? q : e;
	}
	let a = +t[4], o = +t[5], s = +t[6], c = 0;
	if (a > 23 || o > 59 || s > 59) return q;
	if (t[7]) {
		let e = t[7].slice(0, 3);
		for (; e.length < 3;) e += "0";
		c = +e;
	}
	let l = K1(n, r, i, a, o, s, c);
	if (l.getUTCFullYear() !== n || l.getUTCMonth() !== r || l.getUTCDate() !== i) return q;
	if (t[9]) {
		let e = +t[10], n = +(t[11] || 0);
		if (e > 23 || n > 59) return q;
		let r = (e * 60 + n) * 6e4;
		l.setTime(l.getTime() - (t[9] === "-" ? -r : r));
	}
	return l;
}
var J1 = J("tag:yaml.org,2002:timestamp", {
	implicit: !0,
	implicitFirstChars: [..."0123456789"],
	resolve: q1,
	identify: (e) => e instanceof Date,
	represent: (e) => e.toISOString()
}), Y1 = q_("tag:yaml.org,2002:seq", {
	create: () => [],
	addItem: (e, t) => {
		e.push(t);
	},
	identify: Array.isArray
});
function X1(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || t === Object.prototype;
}
var Z1 = q_("tag:yaml.org,2002:omap", {
	create: () => ({
		list: [],
		seen: /* @__PURE__ */ new Set()
	}),
	addItem: (e, t) => {
		let n;
		if (t instanceof Map) {
			if (t.size !== 1) return "cannot resolve an ordered map item";
			n = t.keys().next().value;
		} else if (X1(t)) {
			let e = Object.keys(t);
			if (e.length !== 1) return "cannot resolve an ordered map item";
			n = e[0];
		} else return "cannot resolve an ordered map item";
		return e.seen.has(n) ? "duplicate key in ordered map" : (e.seen.add(n), e.list.push(t), "");
	},
	finalize: (e) => e.list,
	identify: () => !1
}), Q1 = q_("tag:yaml.org,2002:pairs", {
	create: () => [],
	addItem: (e, t) => {
		if (t instanceof Map) return t.size === 1 ? (e.push(t.entries().next().value), "") : "cannot resolve a pairs item";
		if (Object.prototype.toString.call(t) !== "[object Object]") return "cannot resolve a pairs item";
		let n = t, r = Object.keys(n);
		return r.length === 1 ? (e.push([r[0], n[r[0]]]), "") : "cannot resolve a pairs item";
	},
	identify: () => !1
}), $1 = J_("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: X1,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		if (typeof t == "object" && t) return "object-based map does not support complex keys";
		let r = String(t);
		return r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "";
	},
	has: (e, t) => typeof t == "object" && t ? !1 : Object.prototype.hasOwnProperty.call(e, String(t)),
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
}), e0 = J_("tag:yaml.org,2002:set", {
	create: () => /* @__PURE__ */ new Set(),
	identify: (e) => e instanceof Set,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) t.set(n, null);
		return t;
	},
	addPair: (e, t, n) => n === null ? (e.add(t), "") : "cannot resolve a set item",
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: () => null
});
function t0() {
	return {
		scalar: Object.create(null),
		sequence: Object.create(null),
		mapping: Object.create(null)
	};
}
function n0() {
	return {
		scalar: [],
		sequence: [],
		mapping: []
	};
}
function r0(e) {
	let t = [];
	for (let n of e) {
		let e = t.length;
		for (let r = 0; r < t.length; r++) {
			let i = t[r];
			if (i.nodeKind === n.nodeKind && i.tagName === n.tagName && i.matchByTagPrefix === n.matchByTagPrefix) {
				e = r;
				break;
			}
		}
		t[e] = n;
	}
	return t;
}
var i0 = class e {
	tags;
	implicitScalarTags;
	implicitScalarByFirstChar;
	implicitScalarAnyFirstChar;
	defaultScalarTag;
	defaultSequenceTag;
	defaultMappingTag;
	exact;
	prefix;
	constructor(e) {
		let t = r0(e), n = [], r = t0(), i = n0();
		for (let e of t) {
			if (e.nodeKind === "scalar" && e.implicit) {
				if (e.matchByTagPrefix) throw Error("Implicit scalar tags cannot match by tag prefix");
				n.push(e);
			}
			switch (e.nodeKind) {
				case "scalar":
					e.matchByTagPrefix ? i.scalar.push(e) : r.scalar[e.tagName] = e;
					break;
				case "sequence":
					e.matchByTagPrefix ? i.sequence.push(e) : r.sequence[e.tagName] = e;
					break;
				case "mapping": e.matchByTagPrefix ? i.mapping.push(e) : r.mapping[e.tagName] = e;
			}
		}
		let a = n.filter((e) => e.implicitFirstChars === null), o = /* @__PURE__ */ new Set();
		for (let e of n) if (e.implicitFirstChars !== null) for (let t of e.implicitFirstChars) o.add(t);
		let s = /* @__PURE__ */ new Map();
		for (let e of o) s.set(e, n.filter((t) => t.implicitFirstChars === null || t.implicitFirstChars.indexOf(e) !== -1));
		let c = r.scalar["tag:yaml.org,2002:str"];
		if (!c) throw Error("schema does not define the default scalar tag (tag:yaml.org,2002:str)");
		this.tags = t, this.implicitScalarTags = n, this.implicitScalarByFirstChar = s, this.implicitScalarAnyFirstChar = a, this.defaultScalarTag = c, this.defaultSequenceTag = r.sequence["tag:yaml.org,2002:seq"], this.defaultMappingTag = r.mapping["tag:yaml.org,2002:map"], this.exact = r, this.prefix = i;
	}
	lookupScalarTag(e) {
		let t = this.exact.scalar[e];
		if (t) return t;
		for (let t of this.prefix.scalar) if (e.startsWith(t.tagName)) return t;
	}
	lookupSequenceTag(e) {
		let t = this.exact.sequence[e];
		if (t) return t;
		for (let t of this.prefix.sequence) if (e.startsWith(t.tagName)) return t;
	}
	lookupMappingTag(e) {
		let t = this.exact.mapping[e];
		if (t) return t;
		for (let t of this.prefix.mapping) if (e.startsWith(t.tagName)) return t;
	}
	resolveImplicitScalarTag(e) {
		let t = this.implicitScalarByFirstChar.get(e.charAt(0)) ?? this.implicitScalarAnyFirstChar;
		for (let n of t) {
			let t = n.resolve(e, !1, n.tagName);
			if (t !== q) return {
				value: t,
				tag: n
			};
		}
		let n = this.defaultScalarTag;
		return {
			value: n.resolve(e, !1, n.tagName),
			tag: n
		};
	}
	withTags(...t) {
		let n = [];
		for (let e of t) n = n.concat(e);
		return new e([...this.tags, ...n]);
	}
}, a0 = new i0([
	Y_,
	Y1,
	$1
]);
new i0([
	...a0.tags,
	Q_,
	o1,
	y1,
	N1
]);
var o0 = new i0([
	...a0.tags,
	Z_,
	r1,
	m1,
	O1
]);
new i0([
	...a0.tags,
	e1,
	l1,
	C1,
	R1,
	J1,
	z1,
	U1,
	Z1,
	Q1,
	e0
]).withTags({
	...C1,
	resolve: (e, t, n) => {
		let r = C1.resolve(e, t, n);
		return r === q ? m1.resolve(e, t, n) : r;
	}
}, {
	...R1,
	resolve: (e, t, n) => {
		let r = R1.resolve(e, t, n);
		return r === q ? O1.resolve(e, t, n) : r;
	}
}), J_("tag:yaml.org,2002:map", {
	create: () => /* @__PURE__ */ new Map(),
	addPair: (e, t, n) => (e.set(t, n), ""),
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: (e, t) => e.get(t),
	identify: (e) => e instanceof Map || X1(e),
	represent: (e) => {
		if (e instanceof Map) return e;
		let t = /* @__PURE__ */ new Map(), n = e;
		for (let e of Object.keys(n)) t.set(e, n[e]);
		return t;
	}
});
function s0(e) {
	if (Array.isArray(e)) {
		let t = Array.prototype.slice.call(e);
		for (let e = 0; e < t.length; e++) {
			if (Array.isArray(t[e])) return null;
			typeof t[e] == "object" && Object.prototype.toString.call(t[e]) === "[object Object]" && (t[e] = "[object Object]");
		}
		return String(t);
	}
	return typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" ? "[object Object]" : String(e);
}
J_("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: X1,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		let r = s0(t);
		return r === null ? "nested arrays are not supported inside keys" : (r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "");
	},
	has: (e, t) => {
		let n = s0(t);
		return n !== null && Object.prototype.hasOwnProperty.call(e, n);
	},
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
});
var c0 = {
	DOCUMENT: 1,
	SEQUENCE: 2,
	MAPPING: 3,
	SCALAR: 4,
	ALIAS: 5,
	POP: 6
}, Y = {
	PLAIN: 1,
	SINGLE_QUOTED: 2,
	DOUBLE_QUOTED: 3,
	LITERAL_BLOCK: 4,
	FOLDED_BLOCK: 5
}, l0 = {
	BLOCK: 1,
	FLOW: 2
}, u0 = {
	CLIP: 1,
	STRIP: 2,
	KEEP: 3
};
function d0(e) {
	switch (e) {
		case 48: return "\0";
		case 97: return "\x07";
		case 98: return "\b";
		case 116:
		case 9: return "	";
		case 110: return "\n";
		case 118: return "\v";
		case 102: return "\f";
		case 114: return "\r";
		case 101: return "\x1B";
		case 32: return " ";
		case 34: return "\"";
		case 47: return "/";
		case 92: return "\\";
		case 78: return "";
		case 95: return "\xA0";
		case 76: return "\u2028";
		case 80: return "\u2029";
		default: return "";
	}
}
var f0 = Array(256), p0 = Array(256);
for (let e = 0; e < 256; e++) f0[e] = +!!d0(e), p0[e] = d0(e);
Object.assign(Object.create(null), {
	"!": "!",
	"!!": "tag:yaml.org,2002:"
});
var m0 = {
	filename: "",
	schema: o0,
	json: !1,
	maxTotalMergeKeys: 1e4,
	maxAliases: -1
}, h0 = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`, g0 = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`;
RegExp(`^(?:${h0})*$`), RegExp(`^(?:${g0})+$`), RegExp(`^(?:!(?:${h0})*|${g0}(?:${h0})*)$`), { ...m0 };
function _0(e, t) {
	return !!(e & 1 << t);
}
var v0 = {
	applyQuoteFlowKeysOption: b0,
	doubleQuoteForInvisibles: x0,
	doubleQuoteWhitespaceOnly: S0,
	applyForceQuotesOption: C0,
	tryLongOrMultilineAsBlock: w0,
	quoteInvalidPlain: T0,
	fallbackToDoubleQuoted: E0
};
function y0(e) {
	return e.presenterOptions.quoteStyle === "single" && _0(e.allowedStylesMask, Y.SINGLE_QUOTED) ? Y.SINGLE_QUOTED : Y.DOUBLE_QUOTED;
}
function b0(e) {
	e.presenterOptions.quoteFlowKeys && e.isKey && e.flowOnly && e.style === Y.PLAIN && (e.style = Y.DOUBLE_QUOTED);
}
function x0(e) {
	e.style === Y.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value) && (e.style = Y.DOUBLE_QUOTED);
}
function S0(e) {
	e.style === Y.PLAIN && /^\s+$/.test(e.node.value) && (e.style = Y.DOUBLE_QUOTED);
}
function C0(e) {
	e.presenterOptions.forceQuotes && (e.isKey || e.style !== Y.PLAIN || e.node.tag === e.presenterOptions.schema.defaultScalarTag.tagName && (e.style = e.node.value.includes("\n") ? Y.DOUBLE_QUOTED : y0(e)));
}
function w0(e) {
	if (e.style !== Y.PLAIN || e.isKey) return;
	let t = e.node.value, n = t.indexOf("\n") !== -1;
	if (!_0(e.allowedStylesMask, Y.LITERAL_BLOCK)) {
		n && (e.style = Y.DOUBLE_QUOTED);
		return;
	}
	let r = e.presenterOptions.lineWidth;
	if (r === -1) {
		n && (e.style = Y.LITERAL_BLOCK);
		return;
	}
	let i = Math.max(Math.min(r, 40), r - e.shiftOfContent), a = 0, o = !1;
	for (; a <= t.length;) {
		let e = t.length, n = t.indexOf("\n", a);
		n !== -1 && (e = n);
		let r = t.slice(a, e);
		if (r.length > i && r[0] !== " " && / [^ \t]/.test(r) && (o = !0), n === -1) break;
		a = n + 1;
	}
	o ? e.style = Y.FOLDED_BLOCK : n && (e.style = Y.LITERAL_BLOCK);
}
function T0(e) {
	e.style === Y.PLAIN && !_0(e.allowedStylesMask, Y.PLAIN) && (e.style = y0(e));
}
function E0(e) {
	_0(e.allowedStylesMask, e.style) || (e.style = Y.DOUBLE_QUOTED);
}
var D0 = "[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]", O0 = "[\\n\\r]", k0 = "\\uFEFF", A0 = "[ \\t]", j0 = `(?:(?!(?:${O0}|${k0}))${D0})`, M0 = `(?:(?!${A0})${j0})`, N0 = "[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]", P0 = "[-?:,\\[\\]{}#&*!|>'\"%@`]", F0 = "[,\\[\\]{}]", I0 = M0, L0 = `(?:(?!${F0})${M0})`, R0 = `(?:(?:(?!${P0})${M0})|[?:-](?=${I0}))`, z0 = `(?:(?:(?!${P0})${M0})|[?:-](?=${L0}))`, B0 = `(?:(?:(?![:#])${I0})|:(?=${I0}))#*`, V0 = `(?:(?:(?![:#])${L0})|:(?=${L0}))#*`, H0 = `(?:${A0}*${B0})*`, U0 = `(?:${A0}*${V0})*`, W0 = `${R0}#*${H0}`, G0 = `${z0}#*${U0}`, K0 = W0, q0 = G0, J0 = `\\n+${B0}${H0}`, Y0 = `\\n+${V0}${U0}`, X0 = `${W0}(?:${J0})*`, Z0 = `${G0}(?:${Y0})*`;
RegExp(`^(?:${X0})$`, "u"), RegExp(`^(?:${Z0})$`, "u"), RegExp(`^(?:${K0})$`, "u"), RegExp(`^(?:${q0})$`, "u"), RegExp(`^(?:${N0})*$`, "u"), RegExp(`^(?:${N0}|\\n)*$`, "u"), RegExp(`^(?:${j0}|\\n)*$`, "u"), Object.keys(v0).map((e) => Reflect.get(v0, e)), c0.DOCUMENT, c0.SEQUENCE, c0.MAPPING, c0.SCALAR, c0.ALIAS, c0.POP, Y.PLAIN, Y.SINGLE_QUOTED, Y.DOUBLE_QUOTED, Y.LITERAL_BLOCK, Y.FOLDED_BLOCK, l0.BLOCK, l0.FLOW, u0.CLIP, u0.STRIP, u0.KEEP;
var Q0 = new W_();
Q0.v;
var $0 = Q0.v, ev = $0.object({
	branch: $0.string(),
	main: $0.optional($0.boolean())
});
$0.pipe($0.union([$0.string(), ev]), $0.transform((e) => typeof e == "string" ? { branch: e } : e));
var tv = class extends Xe {
	constructor(e) {
		super(`Guard ${String(e)} is not available`, 500);
	}
};
function nv(e) {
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
G_(nv);
var rv = (e) => e !== null && !!e && typeof e == "object" && !Array.isArray(e);
function iv(e) {
	return Number(e) >= 0;
}
function av(e) {
	return typeof e == "object" && !!e;
}
function ov(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
function sv(e) {
	if (!av(e) || ov(e) !== "[object Object]") return !1;
	if (Object.getPrototypeOf(e) === null) return !0;
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
function cv(e, t) {
	return Object.keys(t).forEach((n) => {
		sv(t[n]) && sv(e[n]) ? (e[n] || (e[n] = {}), cv(e[n], t[n])) : e[n] = t[n];
	}), e;
}
function lv(e) {
	let t = e.split(".");
	if (!t.length) return "";
	let n = String(t[0]);
	for (let e = 1; e < t.length; e++) iv(t[e]) ? n += `[${t[e]}]` : n += `.${t[e]}`;
	return n;
}
function uv(e, t) {
	return {
		__type: "VVTypedSchema",
		async parse(n) {
			let r = await /* @__PURE__ */ yg(e, n, t);
			if (r.success) return {
				value: r.output,
				errors: []
			};
			let i = {};
			return dv(r.issues, i), { errors: Object.values(i) };
		},
		cast(n) {
			if (e.async) return n;
			let r = /* @__PURE__ */ vg(e, n, t);
			if (r.success) return r.output;
			let i = /* @__PURE__ */ G(/* @__PURE__ */ Ah(e));
			return rv(i) && rv(n) ? cv(i, n) : n;
		},
		describe(t) {
			try {
				if (!t) return {
					required: !pv(e),
					exists: !0
				};
				let n = fv(t, e);
				return n ? {
					required: !pv(n),
					exists: !0
				} : {
					required: !1,
					exists: !1
				};
			} catch {
				return process.env.NODE_ENV !== "production" && console.warn(`Failed to describe path ${t} on the schema, returning a default description.`), {
					required: !1,
					exists: !1
				};
			}
		}
	};
}
function dv(e, t) {
	e.forEach((e) => {
		let n = lv(/* @__PURE__ */ qu(e) || "");
		e.issues && (dv(e.issues.flatMap((e) => e.issues || []), t), !n) || (t[n] || (t[n] = {
			errors: [],
			path: n
		}), t[n].errors.push(e.message));
	});
}
function fv(e, t) {
	if (gv(t) || _v(t)) return t.options.map((t) => fv(e, t)).find(Boolean) ?? null;
	if (!hv(t)) return null;
	if (ee(e)) return t.entries[E(e)];
	let n = (e || "").split(/\.|\[(\d+)\]/).filter(Boolean), r = t;
	for (let e = 0; e <= n.length; e++) {
		let t = n[e];
		if (!t || !r) return r;
		gv(r) && (r = r.options.find((e) => hv(e) && e.entries[t]) ?? r), _v(r) && (r = r.options.find((e) => hv(e) && e.entries[t]) ?? r), hv(r) ? r = r.entries[t] || null : iv(t) && mv(r) && (r = r.item);
	}
	return null;
}
function pv(e) {
	return e.type === "optional";
}
function mv(e) {
	return rv(e) && "item" in e;
}
function hv(e) {
	return rv(e) && "entries" in e;
}
function gv(e) {
	return e.type === "intersect";
}
function _v(e) {
	return e.type === "variant";
}
function vv(e, t = {}) {
	return D({
		...t,
		validationSchema: uv(e)
	});
}
var yv = vv;
L.proxy(Pr), _(/* @__PURE__ */ new Map());
var bv = () => T(), xv = L.proxy("route");
L.proxy(Wl), typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
function Sv() {
	return L.get("theme");
}
function Cv() {
	let e = Sv();
	return lu() ? e.dark : e.light;
}
var wv = class {
	entries = /* @__PURE__ */ new Map();
	register(e) {
		this.entries.set(e.id, e);
	}
	find(e) {
		return this.entries.get(e);
	}
	findManyByArea(e) {
		return Array.from(this.entries.values()).filter((t) => t.area === e);
	}
	findByArea(e) {
		let t = Array.from(this.entries.values()).filter((t) => t.area === e);
		return t.length > 0 ? t[0] : void 0;
	}
}, Tv = class {
	registered = /* @__PURE__ */ new Map();
	register(e, t) {
		this.registered.set(e, t);
	}
	unregister(e) {
		this.registered.delete(e);
	}
	resolve(e) {
		return this.registered.get(e) || null;
	}
	create(e, t = {}) {
		let n = this, r = async (r, ...i) => {
			let a = n.resolve(r);
			if (!a && !t.required) return;
			if (!a) throw new tv(r);
			let [o, s] = await Ye(() => a(e, ...i));
			if (o) {
				if (t.ignoreErrors) return;
				throw o;
			}
			return s;
		};
		return Object.assign((e, ...t) => r(e, ...t), {
			execute: r,
			options(r) {
				return n.create(e, {
					...t,
					...r
				});
			}
		});
	}
}, Ev = class {
	static __container_key = "ServiceRegistry";
	guards;
	components;
	constructor() {
		this.guards = new Tv(), this.components = new wv();
	}
}, Dv = L.proxy(Ev);
function Ov(e, ...t) {
	return async (n, r) => await Dv.guards.create({
		to: n,
		from: r
	})(e, ...t);
}
Ov.required = function(e, ...t) {
	return async (n, r) => Dv.guards.create({
		to: n,
		from: r
	}, { required: !0 })(e, ...t);
}, L.proxy(Vl), L.proxy(Ul);
function kv(e) {
	return e;
}
function Av(e, t, n) {
	return {
		event: e,
		listener: t,
		options: n
	};
}
function jv(e, t) {
	return K_(ru.get("ZENITH_APP_URL", "http://localhost:3000"), e, t).toString();
}
function Mv(e) {
	let t = e;
	for (let [e, n] of Object.entries(xv.params)) {
		let r = `:${e}`;
		t = t.replace(r, String(n));
	}
	return t;
}
function Nv(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Nv(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function Pv() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Nv(e)) && (r && (r += " "), r += t);
	return r;
}
var Fv = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, Iv = (e, t) => ({
	classGroupId: e,
	validator: t
}), Lv = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Rv = "-", zv = [], Bv = "arbitrary..", Vv = (e) => {
	let t = Wv(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return Uv(e);
			let n = e.split(Rv);
			return Hv(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Fv(i, t) : t : i || zv;
			}
			return n[e] || zv;
		}
	};
}, Hv = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = Hv(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Rv) : e.slice(t).join(Rv), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Uv = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? Bv + r : void 0;
})(), Wv = (e) => {
	let { theme: t, classGroups: n } = e;
	return Gv(n, t);
}, Gv = (e, t) => {
	let n = Lv();
	for (let r in e) Kv(e[r], n, r, t);
	return n;
}, Kv = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) qv(e[a], t, n, r);
}, qv = (e, t, n, r) => {
	typeof e == "string" ? Jv(e, t, n) : typeof e == "function" ? Yv(e, t, n, r) : Xv(e, t, n, r);
}, Jv = (e, t, n) => {
	let r = e === "" ? t : Zv(t, e);
	r.classGroupId = n;
}, Yv = (e, t, n, r) => {
	Qv(e) ? Kv(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(Iv(n, e)));
}, Xv = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		Kv(o, Zv(t, a), n, r);
	}
}, Zv = (e, t) => {
	let n = e, r = t.split(Rv), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = Lv(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, Qv = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, $v = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null));
	};
	return {
		get(e) {
			let t = n[e];
			if (t !== void 0) return t;
			if ((t = r[e]) !== void 0) return i(e, t), t;
		},
		set(e, t) {
			e in n ? n[e] = t : i(e, t);
		}
	};
}, ey = "!", ty = ":", ny = [], ry = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), iy = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === ty) {
					t.push(e.slice(i, s)), i = s + 1;
					continue;
				}
				if (o === "/") {
					a = s;
					continue;
				}
			}
			o === "[" ? n++ : o === "]" ? n-- : o === "(" ? r++ : o === ")" && r--;
		}
		let s = t.length === 0 ? e : e.slice(i), c = s, l = !1;
		s.endsWith(ey) ? (c = s.slice(0, -1), l = !0) : s.startsWith(ey) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return ry(t, l, c, u);
	};
	if (t) {
		let e = t + ty, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : ry(ny, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, ay = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.orderSensitiveModifiers.forEach((e, n) => {
		t.set(e, 1e6 + n);
	}), (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
		}
		return r.length > 0 && (r.sort(), n.push(...r)), n;
	};
}, oy = (e) => ({
	cache: $v(e.cacheSize),
	parseClassName: iy(e),
	sortModifiers: ay(e),
	postfixLookupClassGroupIds: sy(e),
	...Vv(e)
}), sy = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, cy = /\s+/, ly = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(cy), l = "";
	for (let e = c.length - 1; e >= 0; --e) {
		let t = c[e], { isExternal: u, modifiers: d, hasImportantModifier: f, baseClassName: p, maybePostfixModifierPosition: m } = n(t);
		if (u) {
			l = t + (l.length > 0 ? " " + l : l);
			continue;
		}
		let h = !!m, g;
		if (h) {
			g = r(p.substring(0, m));
			let e = g && o[g] ? r(p) : void 0;
			e && e !== g && (g = e, h = !1);
		} else g = r(p);
		if (!g) {
			if (!h || (g = r(p), !g)) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			h = !1;
		}
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + ey : _, y = v + g;
		if (s.indexOf(y) > -1) continue;
		s.push(y);
		let b = i(g, h);
		for (let e = 0; e < b.length; ++e) {
			let t = b[e];
			s.push(v + t);
		}
		l = t + (l.length > 0 ? " " + l : l);
	}
	return l;
}, uy = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = dy(n)) && (i && (i += " "), i += r);
	return i;
}, dy = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = dy(e[r])) && (n && (n += " "), n += t);
	return n;
}, fy = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = oy(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = ly(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(uy(...e));
}, py = [], X = (e) => {
	let t = (t) => t[e] || py;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, my = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, hy = /^\((?:(\w[\w-]*):)?(.+)\)$/i, gy = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, _y = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, vy = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, yy = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/, by = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, xy = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Sy = (e) => gy.test(e), Z = (e) => !!e && !Number.isNaN(Number(e)), Cy = (e) => !!e && Number.isInteger(Number(e)), wy = (e) => e.endsWith("%") && Z(e.slice(0, -1)), Ty = (e) => _y.test(e), Ey = () => !0, Dy = (e) => vy.test(e) && !yy.test(e), Oy = () => !1, ky = (e) => by.test(e), Ay = (e) => xy.test(e), jy = (e) => !Q(e) && !$(e), My = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Ny = (e) => Jy(e, Qy, Oy), Q = (e) => my.test(e), Py = (e) => Jy(e, $y, Dy), Fy = (e) => Jy(e, e2, Z), Iy = (e) => Jy(e, n2, Ey), Ly = (e) => Jy(e, t2, Oy), Ry = (e) => Jy(e, Xy, Oy), zy = (e) => Jy(e, Zy, Ay), By = (e) => Jy(e, r2, ky), $ = (e) => hy.test(e), Vy = (e) => Yy(e, $y), Hy = (e) => Yy(e, t2), Uy = (e) => Yy(e, Xy), Wy = (e) => Yy(e, Qy), Gy = (e) => Yy(e, Zy), Ky = (e) => Yy(e, r2, !0), qy = (e) => Yy(e, n2, !0), Jy = (e, t, n) => {
	let r = my.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Yy = (e, t, n = !1) => {
	let r = hy.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, Xy = (e) => e === "position" || e === "percentage", Zy = (e) => e === "image" || e === "url", Qy = (e) => e === "length" || e === "size" || e === "bg-size", $y = (e) => e === "length", e2 = (e) => e === "number", t2 = (e) => e === "family-name", n2 = (e) => e === "number" || e === "weight", r2 = (e) => e === "shadow", i2 = /*#__PURE__*/ fy(() => {
	let e = X("color"), t = X("font"), n = X("text"), r = X("font-weight"), i = X("tracking"), a = X("leading"), o = X("breakpoint"), s = X("container"), c = X("spacing"), l = X("radius"), u = X("shadow"), d = X("inset-shadow"), f = X("text-shadow"), p = X("drop-shadow"), m = X("blur"), h = X("perspective"), g = X("aspect"), _ = X("ease"), v = X("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		$,
		Q
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		$,
		Q,
		c
	], T = () => [
		Sy,
		"full",
		"auto",
		...w()
	], E = () => [
		Cy,
		"none",
		"subgrid",
		$,
		Q
	], ee = () => [
		"auto",
		{ span: [
			"full",
			Cy,
			$,
			Q
		] },
		Cy,
		$,
		Q
	], D = () => [
		Cy,
		"auto",
		$,
		Q
	], O = () => [
		"auto",
		"min",
		"max",
		"fr",
		$,
		Q
	], k = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], A = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], j = () => ["auto", ...w()], te = () => [
		Sy,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], ne = () => [
		s,
		Sy,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], M = () => [
		Sy,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], N = () => [
		e,
		$,
		Q
	], re = () => [
		...b(),
		Uy,
		Ry,
		{ position: [$, Q] }
	], ie = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], ae = () => [
		"auto",
		"cover",
		"contain",
		Wy,
		Ny,
		{ size: [$, Q] }
	], oe = () => [
		wy,
		Vy,
		Py
	], P = () => [
		"",
		"none",
		"full",
		l,
		$,
		Q
	], F = () => [
		"",
		Z,
		Vy,
		Py
	], se = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], ce = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], I = () => [
		Z,
		wy,
		Uy,
		Ry
	], le = () => [
		"",
		"none",
		m,
		$,
		Q
	], ue = () => [
		"none",
		Z,
		$,
		Q
	], de = () => [
		"none",
		Z,
		$,
		Q
	], fe = () => [
		Z,
		$,
		Q
	], pe = () => [
		Sy,
		"full",
		...w()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [Ty],
			breakpoint: [Ty],
			color: [Ey],
			container: [Ty],
			"drop-shadow": [Ty],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [jy],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [Ty],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [Ty],
			shadow: [Ty],
			spacing: ["px", Z],
			text: [Ty],
			"text-shadow": [Ty],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				Sy,
				Q,
				$,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				$,
				Q
			] }],
			"container-named": [My],
			columns: [{ columns: [
				Z,
				"auto",
				Q,
				$,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only", "not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				Cy,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				Sy,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				Z,
				Sy,
				"auto",
				"initial",
				"none",
				Q
			] }],
			grow: [{ grow: [
				"",
				Z,
				$,
				Q
			] }],
			shrink: [{ shrink: [
				"",
				Z,
				$,
				Q
			] }],
			order: [{ order: [
				Cy,
				"first",
				"last",
				"none",
				$,
				Q
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: ee() }],
			"col-start": [{ "col-start": D() }],
			"col-end": [{ "col-end": D() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: ee() }],
			"row-start": [{ "row-start": D() }],
			"row-end": [{ "row-end": D() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": O() }],
			"auto-rows": [{ "auto-rows": O() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...k(), "normal"] }],
			"justify-items": [{ "justify-items": [...A(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...A()] }],
			"align-content": [{ content: ["normal", ...k()] }],
			"align-items": [{ items: [...A(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...A(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": k() }],
			"place-items": [{ "place-items": [...A(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...A()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: j() }],
			mx: [{ mx: j() }],
			my: [{ my: j() }],
			ms: [{ ms: j() }],
			me: [{ me: j() }],
			mbs: [{ mbs: j() }],
			mbe: [{ mbe: j() }],
			mt: [{ mt: j() }],
			mr: [{ mr: j() }],
			mb: [{ mb: j() }],
			ml: [{ ml: j() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: te() }],
			"inline-size": [{ inline: ["auto", ...ne()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ne()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ne()] }],
			"block-size": [{ block: ["auto", ...M()] }],
			"min-block-size": [{ "min-block": ["auto", ...M()] }],
			"max-block-size": [{ "max-block": ["none", ...M()] }],
			w: [{ w: [
				s,
				"screen",
				...te()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...te()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...te()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...te()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...te()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...te()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				Vy,
				Py
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				qy,
				Iy
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				wy,
				Q
			] }],
			"font-family": [{ font: [
				Hy,
				Ly,
				t
			] }],
			"font-features": [{ "font-features": [Q] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				$,
				Q
			] }],
			"line-clamp": [{ "line-clamp": [
				Z,
				"none",
				$,
				Fy
			] }],
			leading: [{ leading: [
				"none",
				a,
				...w()
			] }],
			"list-image": [{ "list-image": [
				"none",
				$,
				Q
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				$,
				Q
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: N() }],
			"text-color": [{ text: N() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...se(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				Z,
				"from-font",
				"auto",
				$,
				Py
			] }],
			"text-decoration-color": [{ decoration: N() }],
			"underline-offset": [{ "underline-offset": [
				Z,
				"auto",
				$,
				Q
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"tab-size": [{ tab: [
				Cy,
				$,
				Q
			] }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				$,
				Q
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				$,
				Q
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: re() }],
			"bg-repeat": [{ bg: ie() }],
			"bg-size": [{ bg: ae() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						Cy,
						$,
						Q
					],
					radial: [
						"",
						$,
						Q
					],
					conic: [
						"",
						Cy,
						$,
						Q
					]
				},
				Gy,
				zy
			] }],
			"bg-color": [{ bg: N() }],
			"gradient-from-pos": [{ from: oe() }],
			"gradient-via-pos": [{ via: oe() }],
			"gradient-to-pos": [{ to: oe() }],
			"gradient-from": [{ from: N() }],
			"gradient-via": [{ via: N() }],
			"gradient-to": [{ to: N() }],
			rounded: [{ rounded: P() }],
			"rounded-s": [{ "rounded-s": P() }],
			"rounded-e": [{ "rounded-e": P() }],
			"rounded-t": [{ "rounded-t": P() }],
			"rounded-r": [{ "rounded-r": P() }],
			"rounded-b": [{ "rounded-b": P() }],
			"rounded-l": [{ "rounded-l": P() }],
			"rounded-ss": [{ "rounded-ss": P() }],
			"rounded-se": [{ "rounded-se": P() }],
			"rounded-ee": [{ "rounded-ee": P() }],
			"rounded-es": [{ "rounded-es": P() }],
			"rounded-tl": [{ "rounded-tl": P() }],
			"rounded-tr": [{ "rounded-tr": P() }],
			"rounded-br": [{ "rounded-br": P() }],
			"rounded-bl": [{ "rounded-bl": P() }],
			"border-w": [{ border: F() }],
			"border-w-x": [{ "border-x": F() }],
			"border-w-y": [{ "border-y": F() }],
			"border-w-s": [{ "border-s": F() }],
			"border-w-e": [{ "border-e": F() }],
			"border-w-bs": [{ "border-bs": F() }],
			"border-w-be": [{ "border-be": F() }],
			"border-w-t": [{ "border-t": F() }],
			"border-w-r": [{ "border-r": F() }],
			"border-w-b": [{ "border-b": F() }],
			"border-w-l": [{ "border-l": F() }],
			"divide-x": [{ "divide-x": F() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": F() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...se(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...se(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: N() }],
			"border-color-x": [{ "border-x": N() }],
			"border-color-y": [{ "border-y": N() }],
			"border-color-s": [{ "border-s": N() }],
			"border-color-e": [{ "border-e": N() }],
			"border-color-bs": [{ "border-bs": N() }],
			"border-color-be": [{ "border-be": N() }],
			"border-color-t": [{ "border-t": N() }],
			"border-color-r": [{ "border-r": N() }],
			"border-color-b": [{ "border-b": N() }],
			"border-color-l": [{ "border-l": N() }],
			"divide-color": [{ divide: N() }],
			"outline-style": [{ outline: [
				...se(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				Z,
				$,
				Q
			] }],
			"outline-w": [{ outline: [
				"",
				Z,
				Vy,
				Py
			] }],
			"outline-color": [{ outline: N() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				Ky,
				By
			] }],
			"shadow-color": [{ shadow: N() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Ky,
				By
			] }],
			"inset-shadow-color": [{ "inset-shadow": N() }],
			"ring-w": [{ ring: F() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: N() }],
			"ring-offset-w": [{ "ring-offset": [Z, Py] }],
			"ring-offset-color": [{ "ring-offset": N() }],
			"inset-ring-w": [{ "inset-ring": F() }],
			"inset-ring-color": [{ "inset-ring": N() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Ky,
				By
			] }],
			"text-shadow-color": [{ "text-shadow": N() }],
			opacity: [{ opacity: [
				Z,
				$,
				Q
			] }],
			"mix-blend": [{ "mix-blend": [
				...ce(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": ce() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [Z] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": I() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": I() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": N() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": N() }],
			"mask-image-t-from-pos": [{ "mask-t-from": I() }],
			"mask-image-t-to-pos": [{ "mask-t-to": I() }],
			"mask-image-t-from-color": [{ "mask-t-from": N() }],
			"mask-image-t-to-color": [{ "mask-t-to": N() }],
			"mask-image-r-from-pos": [{ "mask-r-from": I() }],
			"mask-image-r-to-pos": [{ "mask-r-to": I() }],
			"mask-image-r-from-color": [{ "mask-r-from": N() }],
			"mask-image-r-to-color": [{ "mask-r-to": N() }],
			"mask-image-b-from-pos": [{ "mask-b-from": I() }],
			"mask-image-b-to-pos": [{ "mask-b-to": I() }],
			"mask-image-b-from-color": [{ "mask-b-from": N() }],
			"mask-image-b-to-color": [{ "mask-b-to": N() }],
			"mask-image-l-from-pos": [{ "mask-l-from": I() }],
			"mask-image-l-to-pos": [{ "mask-l-to": I() }],
			"mask-image-l-from-color": [{ "mask-l-from": N() }],
			"mask-image-l-to-color": [{ "mask-l-to": N() }],
			"mask-image-x-from-pos": [{ "mask-x-from": I() }],
			"mask-image-x-to-pos": [{ "mask-x-to": I() }],
			"mask-image-x-from-color": [{ "mask-x-from": N() }],
			"mask-image-x-to-color": [{ "mask-x-to": N() }],
			"mask-image-y-from-pos": [{ "mask-y-from": I() }],
			"mask-image-y-to-pos": [{ "mask-y-to": I() }],
			"mask-image-y-from-color": [{ "mask-y-from": N() }],
			"mask-image-y-to-color": [{ "mask-y-to": N() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": I() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": I() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": N() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": N() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [Z] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": I() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": I() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": N() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": N() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: re() }],
			"mask-repeat": [{ mask: ie() }],
			"mask-size": [{ mask: ae() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				$,
				Q
			] }],
			filter: [{ filter: [
				"",
				"none",
				$,
				Q
			] }],
			blur: [{ blur: le() }],
			brightness: [{ brightness: [
				Z,
				$,
				Q
			] }],
			contrast: [{ contrast: [
				Z,
				$,
				Q
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				Ky,
				By
			] }],
			"drop-shadow-color": [{ "drop-shadow": N() }],
			grayscale: [{ grayscale: [
				"",
				Z,
				$,
				Q
			] }],
			"hue-rotate": [{ "hue-rotate": [
				Z,
				$,
				Q
			] }],
			invert: [{ invert: [
				"",
				Z,
				$,
				Q
			] }],
			saturate: [{ saturate: [
				Z,
				$,
				Q
			] }],
			sepia: [{ sepia: [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				$,
				Q
			] }],
			"backdrop-blur": [{ "backdrop-blur": le() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				Z,
				$,
				Q
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				Z,
				$,
				Q
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				Z,
				$,
				Q
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				Z,
				$,
				Q
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				Z,
				$,
				Q
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				Z,
				$,
				Q
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				$,
				Q
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				Z,
				"initial",
				$,
				Q
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				$,
				Q
			] }],
			delay: [{ delay: [
				Z,
				$,
				Q
			] }],
			animate: [{ animate: [
				"none",
				v,
				$,
				Q
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				$,
				Q
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: ue() }],
			"rotate-x": [{ "rotate-x": ue() }],
			"rotate-y": [{ "rotate-y": ue() }],
			"rotate-z": [{ "rotate-z": ue() }],
			scale: [{ scale: de() }],
			"scale-x": [{ "scale-x": de() }],
			"scale-y": [{ "scale-y": de() }],
			"scale-z": [{ "scale-z": de() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: fe() }],
			"skew-x": [{ "skew-x": fe() }],
			"skew-y": [{ "skew-y": fe() }],
			transform: [{ transform: [
				$,
				Q,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: pe() }],
			"translate-x": [{ "translate-x": pe() }],
			"translate-y": [{ "translate-y": pe() }],
			"translate-z": [{ "translate-z": pe() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				Cy,
				$,
				Q
			] }],
			accent: [{ accent: N() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: N() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				$,
				Q
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scrollbar-thumb-color": [{ "scrollbar-thumb": N() }],
			"scrollbar-track-color": [{ "scrollbar-track": N() }],
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				$,
				Q
			] }],
			fill: [{ fill: ["none", ...N()] }],
			"stroke-w": [{ stroke: [
				Z,
				Vy,
				Py,
				Fy
			] }],
			stroke: [{ stroke: ["none", ...N()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": [
				"start",
				"end",
				"right",
				"left"
			],
			"inset-y": [
				"inset-bs",
				"inset-be",
				"top",
				"bottom"
			],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: [
				"ps",
				"pe",
				"pr",
				"pl"
			],
			py: [
				"pbs",
				"pbe",
				"pt",
				"pb"
			],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: [
				"ms",
				"me",
				"mr",
				"ml"
			],
			my: [
				"mbs",
				"mbe",
				"mt",
				"mb"
			],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": [
				"border-w-s",
				"border-w-e",
				"border-w-r",
				"border-w-l"
			],
			"border-w-y": [
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-b"
			],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": [
				"border-color-s",
				"border-color-e",
				"border-color-r",
				"border-color-l"
			],
			"border-color-y": [
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-b"
			],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": [
				"scroll-ms",
				"scroll-me",
				"scroll-mr",
				"scroll-ml"
			],
			"scroll-my": [
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mb"
			],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": [
				"scroll-ps",
				"scroll-pe",
				"scroll-pr",
				"scroll-pl"
			],
			"scroll-py": [
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pb"
			],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
});
function a2(...e) {
	return i2(Pv(e));
}
function o2(e, t) {
	let n = typeof e == "string" && !t ? `${e}Context` : t, r = Symbol(n);
	return [(t) => {
		let n = s(r, t);
		if (n || n === null) return n;
		throw Error(`Injection \`${r.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
	}, (e) => (g(r, e), e)];
}
var [s2, c2] = o2("Command"), [l2, u2] = o2("CommandGroup"), [d2, f2] = o2("Sidebar");
function p2(e = {}) {
	let t = new URL("/api/reloader", window.location.origin), n = Cv();
	t.searchParams.append("redirect_to", e.redirectTo || window.location.href), t.searchParams.append("delay", e.delay?.toString() || "3000");
	for (let [e, r] of Object.entries(n)) t.searchParams.append(`colors[${e}]`, r);
	window.location.href = t.toString();
}
export { $l as _, Mv as a, Mr as c, Ql as d, Ov as f, Av as g, a2 as h, L as i, ru as l, kv as m, uu as n, bv as o, p2 as p, Nr as r, yv as s, jv as t, $e as u, su as v };

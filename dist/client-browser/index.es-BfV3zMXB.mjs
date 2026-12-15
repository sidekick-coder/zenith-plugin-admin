import { n as e } from "./shared-CP0BvStV.mjs";
import { computed as t, defineComponent as n, h as r, inject as i, nextTick as a, onMounted as o, onUnmounted as s, provide as c, ref as l, shallowRef as u, watch as d } from "vue";
import { createMemoryHistory as f, createRouter as p, createWebHistory as m } from "vue-router";
import { cleanupNonNestedPath as h, isNotNestedPath as g, useForm as _ } from "vee-validate";
// node_modules/@sidekick-coder/zenith-kit/dist/client/index.es.js
var v = Object.create, y = Object.defineProperty, b = Object.getOwnPropertyDescriptor, x = Object.getOwnPropertyNames, S = Object.getPrototypeOf, C = Object.prototype.hasOwnProperty, w = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), T = (e, t) => {
	let n = {};
	for (var r in e) y(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || y(n, Symbol.toStringTag, { value: "Module" }), n;
}, E = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = x(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !C.call(e, s) && s !== n && y(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = b(t, s)) || r.enumerable
	});
	return e;
}, D = (e, t, n) => (n = e == null ? {} : v(S(e)), E(t || !e || !e.__esModule || !C.call(e, "default") ? y(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), O = class extends e {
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
}, k = /* @__PURE__ */ w(((e, t) => {
	t.exports = TypeError;
})), A = /* @__PURE__ */ w(((e, t) => {
	t.exports = {};
})), j = /* @__PURE__ */ w(((e, t) => {
	var n = typeof Map == "function" && Map.prototype, r = Object.getOwnPropertyDescriptor && n ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null, i = n && r && typeof r.get == "function" ? r.get : null, a = n && Map.prototype.forEach, o = typeof Set == "function" && Set.prototype, s = Object.getOwnPropertyDescriptor && o ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null, c = o && s && typeof s.get == "function" ? s.get : null, l = o && Set.prototype.forEach, u = typeof WeakMap == "function" && WeakMap.prototype ? WeakMap.prototype.has : null, d = typeof WeakSet == "function" && WeakSet.prototype ? WeakSet.prototype.has : null, f = typeof WeakRef == "function" && WeakRef.prototype ? WeakRef.prototype.deref : null, p = Boolean.prototype.valueOf, m = Object.prototype.toString, h = Function.prototype.toString, g = String.prototype.match, _ = String.prototype.slice, v = String.prototype.replace, y = String.prototype.toUpperCase, b = String.prototype.toLowerCase, x = RegExp.prototype.test, S = Array.prototype.concat, C = Array.prototype.join, w = Array.prototype.slice, T = Math.floor, E = typeof BigInt == "function" ? BigInt.prototype.valueOf : null, D = Object.getOwnPropertySymbols, O = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? Symbol.prototype.toString : null, k = typeof Symbol == "function" && typeof Symbol.iterator == "object", j = typeof Symbol == "function" && Symbol.toStringTag ? Symbol.toStringTag : null, M = Object.prototype.propertyIsEnumerable, N = (typeof Reflect == "function" ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function(e) {
		return e.__proto__;
	} : null);
	function ee(e, t) {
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
	var te = A(), P = te.custom, ne = de(P) ? P : null, re = {
		__proto__: null,
		double: "\"",
		single: "'"
	}, F = {
		__proto__: null,
		double: /(["\\])/g,
		single: /(['\\])/g
	};
	t.exports = function e(t, n, r, o) {
		var s = n || {};
		if (me(s, "quoteStyle") && !me(re, s.quoteStyle)) throw TypeError("option \"quoteStyle\" must be \"single\" or \"double\"");
		if (me(s, "maxStringLength") && (typeof s.maxStringLength == "number" ? s.maxStringLength < 0 && s.maxStringLength !== 1e400 : s.maxStringLength !== null)) throw TypeError("option \"maxStringLength\", if provided, must be a positive integer, Infinity, or `null`");
		var u = !me(s, "customInspect") || s.customInspect;
		if (typeof u != "boolean" && u !== "symbol") throw TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
		if (me(s, "indent") && s.indent !== null && s.indent !== "	" && !(parseInt(s.indent, 10) === s.indent && s.indent > 0)) throw TypeError("option \"indent\" must be \"\\t\", an integer > 0, or `null`");
		if (me(s, "numericSeparator") && typeof s.numericSeparator != "boolean") throw TypeError("option \"numericSeparator\", if provided, must be `true` or `false`");
		var d = s.numericSeparator;
		if (t === void 0) return "undefined";
		if (t === null) return "null";
		if (typeof t == "boolean") return t ? "true" : "false";
		if (typeof t == "string") return we(t, s);
		if (typeof t == "number") {
			if (t === 0) return 1e400 / t > 0 ? "0" : "-0";
			var f = String(t);
			return d ? ee(t, f) : f;
		}
		if (typeof t == "bigint") {
			var m = String(t) + "n";
			return d ? ee(t, m) : m;
		}
		var h = s.depth === void 0 ? 5 : s.depth;
		if (r === void 0 && (r = 0), r >= h && h > 0 && typeof t == "object") return ae(t) ? "[Array]" : "[Object]";
		var g = Ae(s, r);
		if (o === void 0) o = [];
		else if (_e(o, t) >= 0) return "[Circular]";
		function y(t, n, i) {
			if (n && (o = w.call(o), o.push(n)), i) {
				var a = { depth: s.depth };
				return me(s, "quoteStyle") && (a.quoteStyle = s.quoteStyle), e(t, a, r + 1, o);
			}
			return e(t, s, r + 1, o);
		}
		if (typeof t == "function" && !R(t)) {
			var x = ge(t), T = Me(t, y);
			return "[Function" + (x ? ": " + x : " (anonymous)") + "]" + (T.length > 0 ? " { " + C.call(T, ", ") + " }" : "");
		}
		if (de(t)) {
			var D = k ? v.call(String(t), /^(Symbol\(.*\))_[^)]*$/, "$1") : O.call(t);
			return typeof t == "object" && !k ? Ee(D) : D;
		}
		if (Ce(t)) {
			for (var A = "<" + b.call(String(t.nodeName)), P = t.attributes || [], F = 0; F < P.length; F++) A += " " + P[F].name + "=" + ie(I(P[F].value), "double", s);
			return A += ">", t.childNodes && t.childNodes.length && (A += "..."), A += "</" + b.call(String(t.nodeName)) + ">", A;
		}
		if (ae(t)) {
			if (t.length === 0) return "[]";
			var L = Me(t, y);
			return g && !ke(L) ? "[" + je(L, g) + "]" : "[ " + C.call(L, ", ") + " ]";
		}
		if (se(t)) {
			var pe = Me(t, y);
			return !("cause" in Error.prototype) && "cause" in t && !M.call(t, "cause") ? "{ [" + String(t) + "] " + C.call(S.call("[cause]: " + y(t.cause), pe), ", ") + " }" : pe.length === 0 ? "[" + String(t) + "]" : "{ [" + String(t) + "] " + C.call(pe, ", ") + " }";
		}
		if (typeof t == "object" && u) {
			if (ne && typeof t[ne] == "function" && te) return te(t, { depth: h - r });
			if (u !== "symbol" && typeof t.inspect == "function") return t.inspect();
		}
		if (ve(t)) {
			var Te = [];
			return a && a.call(t, function(e, n) {
				Te.push(y(n, t, !0) + " => " + y(e, t));
			}), Oe("Map", i.call(t), Te, g);
		}
		if (xe(t)) {
			var Ne = [];
			return l && l.call(t, function(e) {
				Ne.push(y(e, t));
			}), Oe("Set", c.call(t), Ne, g);
		}
		if (ye(t)) return De("WeakMap");
		if (Se(t)) return De("WeakSet");
		if (be(t)) return De("WeakRef");
		if (le(t)) return Ee(y(Number(t)));
		if (fe(t)) return Ee(y(E.call(t)));
		if (ue(t)) return Ee(p.call(t));
		if (ce(t)) return Ee(y(String(t)));
		if (typeof window < "u" && t === window) return "{ [object Window] }";
		if (typeof globalThis < "u" && t === globalThis || typeof global < "u" && t === global) return "{ [object globalThis] }";
		if (!oe(t) && !R(t)) {
			var Pe = Me(t, y), Fe = N ? N(t) === Object.prototype : t instanceof Object || t.constructor === Object, Ie = t instanceof Object ? "" : "null prototype", Le = !Fe && j && Object(t) === t && j in t ? _.call(he(t), 8, -1) : Ie ? "Object" : "", Re = (Fe || typeof t.constructor != "function" ? "" : t.constructor.name ? t.constructor.name + " " : "") + (Le || Ie ? "[" + C.call(S.call([], Le || [], Ie || []), ": ") + "] " : "");
			return Pe.length === 0 ? Re + "{}" : g ? Re + "{" + je(Pe, g) + "}" : Re + "{ " + C.call(Pe, ", ") + " }";
		}
		return String(t);
	};
	function ie(e, t, n) {
		var r = re[n.quoteStyle || t];
		return r + e + r;
	}
	function I(e) {
		return v.call(String(e), /"/g, "&quot;");
	}
	function L(e) {
		return !j || !(typeof e == "object" && (j in e || e[j] !== void 0));
	}
	function ae(e) {
		return he(e) === "[object Array]" && L(e);
	}
	function oe(e) {
		return he(e) === "[object Date]" && L(e);
	}
	function R(e) {
		return he(e) === "[object RegExp]" && L(e);
	}
	function se(e) {
		return he(e) === "[object Error]" && L(e);
	}
	function ce(e) {
		return he(e) === "[object String]" && L(e);
	}
	function le(e) {
		return he(e) === "[object Number]" && L(e);
	}
	function ue(e) {
		return he(e) === "[object Boolean]" && L(e);
	}
	function de(e) {
		if (k) return e && typeof e == "object" && e instanceof Symbol;
		if (typeof e == "symbol") return !0;
		if (!e || typeof e != "object" || !O) return !1;
		try {
			return O.call(e), !0;
		} catch {}
		return !1;
	}
	function fe(e) {
		if (!e || typeof e != "object" || !E) return !1;
		try {
			return E.call(e), !0;
		} catch {}
		return !1;
	}
	var pe = Object.prototype.hasOwnProperty || function(e) {
		return e in this;
	};
	function me(e, t) {
		return pe.call(e, t);
	}
	function he(e) {
		return m.call(e);
	}
	function ge(e) {
		if (e.name) return e.name;
		var t = g.call(h.call(e), /^function\s*([\w$]+)/);
		return t ? t[1] : null;
	}
	function _e(e, t) {
		if (e.indexOf) return e.indexOf(t);
		for (var n = 0, r = e.length; n < r; n++) if (e[n] === t) return n;
		return -1;
	}
	function ve(e) {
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
	function ye(e) {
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
	function be(e) {
		if (!f || !e || typeof e != "object") return !1;
		try {
			return f.call(e), !0;
		} catch {}
		return !1;
	}
	function xe(e) {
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
	function Se(e) {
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
	function Ce(e) {
		return !e || typeof e != "object" ? !1 : typeof HTMLElement < "u" && e instanceof HTMLElement || typeof e.nodeName == "string" && typeof e.getAttribute == "function";
	}
	function we(e, t) {
		if (e.length > t.maxStringLength) {
			var n = e.length - t.maxStringLength, r = "... " + n + " more character" + (n > 1 ? "s" : "");
			return we(_.call(e, 0, t.maxStringLength), t) + r;
		}
		var i = F[t.quoteStyle || "single"];
		return i.lastIndex = 0, ie(v.call(v.call(e, i, "\\$1"), /[\x00-\x1f]/g, Te), "single", t);
	}
	function Te(e) {
		var t = e.charCodeAt(0), n = {
			8: "b",
			9: "t",
			10: "n",
			12: "f",
			13: "r"
		}[t];
		return n ? "\\" + n : "\\x" + (t < 16 ? "0" : "") + y.call(t.toString(16));
	}
	function Ee(e) {
		return "Object(" + e + ")";
	}
	function De(e) {
		return e + " { ? }";
	}
	function Oe(e, t, n, r) {
		var i = r ? je(n, r) : C.call(n, ", ");
		return e + " (" + t + ") {" + i + "}";
	}
	function ke(e) {
		for (var t = 0; t < e.length; t++) if (_e(e[t], "\n") >= 0) return !1;
		return !0;
	}
	function Ae(e, t) {
		var n;
		if (e.indent === "	") n = "	";
		else if (typeof e.indent == "number" && e.indent > 0) n = C.call(Array(e.indent + 1), " ");
		else return null;
		return {
			base: n,
			prev: C.call(Array(t + 1), n)
		};
	}
	function je(e, t) {
		if (e.length === 0) return "";
		var n = "\n" + t.prev + t.base;
		return n + C.call(e, "," + n) + "\n" + t.prev;
	}
	function Me(e, t) {
		var n = ae(e), r = [];
		if (n) {
			r.length = e.length;
			for (var i = 0; i < e.length; i++) r[i] = me(e, i) ? t(e[i], e) : "";
		}
		var a = typeof D == "function" ? D(e) : [], o;
		if (k) {
			o = {};
			for (var s = 0; s < a.length; s++) o["$" + a[s]] = a[s];
		}
		for (var c in e) me(e, c) && (n && String(Number(c)) === c && c < e.length || k && o["$" + c] instanceof Symbol || (x.call(/[^\w$]/, c) ? r.push(t(c, e) + ": " + t(e[c], e)) : r.push(c + ": " + t(e[c], e))));
		if (typeof D == "function") for (var l = 0; l < a.length; l++) M.call(e, a[l]) && r.push("[" + t(a[l]) + "]: " + t(e[a[l]], e));
		return r;
	}
})), M = /* @__PURE__ */ w(((e, t) => {
	var n = j(), r = k(), i = function(e, t, n) {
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
})), N = /* @__PURE__ */ w(((e, t) => {
	t.exports = Object;
})), ee = /* @__PURE__ */ w(((e, t) => {
	t.exports = Error;
})), te = /* @__PURE__ */ w(((e, t) => {
	t.exports = EvalError;
})), P = /* @__PURE__ */ w(((e, t) => {
	t.exports = RangeError;
})), ne = /* @__PURE__ */ w(((e, t) => {
	t.exports = ReferenceError;
})), re = /* @__PURE__ */ w(((e, t) => {
	t.exports = SyntaxError;
})), F = /* @__PURE__ */ w(((e, t) => {
	t.exports = URIError;
})), ie = /* @__PURE__ */ w(((e, t) => {
	t.exports = Math.abs;
})), I = /* @__PURE__ */ w(((e, t) => {
	t.exports = Math.floor;
})), L = /* @__PURE__ */ w(((e, t) => {
	t.exports = Math.max;
})), ae = /* @__PURE__ */ w(((e, t) => {
	t.exports = Math.min;
})), oe = /* @__PURE__ */ w(((e, t) => {
	t.exports = Math.pow;
})), R = /* @__PURE__ */ w(((e, t) => {
	t.exports = Math.round;
})), se = /* @__PURE__ */ w(((e, t) => {
	t.exports = Number.isNaN || function(e) {
		return e !== e;
	};
})), ce = /* @__PURE__ */ w(((e, t) => {
	var n = se();
	t.exports = function(e) {
		return n(e) || e === 0 ? e : e < 0 ? -1 : 1;
	};
})), le = /* @__PURE__ */ w(((e, t) => {
	t.exports = Object.getOwnPropertyDescriptor;
})), ue = /* @__PURE__ */ w(((e, t) => {
	var n = le();
	if (n) try {
		n([], "length");
	} catch {
		n = null;
	}
	t.exports = n;
})), de = /* @__PURE__ */ w(((e, t) => {
	var n = Object.defineProperty || !1;
	if (n) try {
		n({}, "a", { value: 1 });
	} catch {
		n = !1;
	}
	t.exports = n;
})), fe = /* @__PURE__ */ w(((e, t) => {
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
})), pe = /* @__PURE__ */ w(((e, t) => {
	var n = typeof Symbol < "u" && Symbol, r = fe();
	t.exports = function() {
		return typeof n != "function" || typeof Symbol != "function" || typeof n("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : r();
	};
})), me = /* @__PURE__ */ w(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect.getPrototypeOf || null;
})), he = /* @__PURE__ */ w(((e, t) => {
	t.exports = N().getPrototypeOf || null;
})), ge = /* @__PURE__ */ w(((e, t) => {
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
})), _e = /* @__PURE__ */ w(((e, t) => {
	var n = ge();
	t.exports = Function.prototype.bind || n;
})), ve = /* @__PURE__ */ w(((e, t) => {
	t.exports = Function.prototype.call;
})), ye = /* @__PURE__ */ w(((e, t) => {
	t.exports = Function.prototype.apply;
})), be = /* @__PURE__ */ w(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect && Reflect.apply;
})), xe = /* @__PURE__ */ w(((e, t) => {
	var n = _e(), r = ye(), i = ve();
	t.exports = be() || n.call(i, r);
})), Se = /* @__PURE__ */ w(((e, t) => {
	var n = _e(), r = k(), i = ve(), a = xe();
	t.exports = function(e) {
		if (e.length < 1 || typeof e[0] != "function") throw new r("a function is required");
		return a(n, i, e);
	};
})), Ce = /* @__PURE__ */ w(((e, t) => {
	var n = Se(), r = ue(), i;
	try {
		i = [].__proto__ === Array.prototype;
	} catch (e) {
		if (!e || typeof e != "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") throw e;
	}
	var a = !!i && r && r(Object.prototype, "__proto__"), o = Object, s = o.getPrototypeOf;
	t.exports = a && typeof a.get == "function" ? n([a.get]) : typeof s == "function" && function(e) {
		return s(e == null ? e : o(e));
	};
})), we = /* @__PURE__ */ w(((e, t) => {
	var n = me(), r = he(), i = Ce();
	t.exports = n ? function(e) {
		return n(e);
	} : r ? function(e) {
		if (!e || typeof e != "object" && typeof e != "function") throw TypeError("getProto: not an object");
		return r(e);
	} : i ? function(e) {
		return i(e);
	} : null;
})), Te = /* @__PURE__ */ w(((e, t) => {
	var n = Function.prototype.call, r = Object.prototype.hasOwnProperty;
	t.exports = _e().call(n, r);
})), Ee = /* @__PURE__ */ w(((e, t) => {
	var n, r = N(), i = ee(), a = te(), o = P(), s = ne(), c = re(), l = k(), u = F(), d = ie(), f = I(), p = L(), m = ae(), h = oe(), g = R(), _ = ce(), v = Function, y = function(e) {
		try {
			return v("\"use strict\"; return (" + e + ").constructor;")();
		} catch {}
	}, b = ue(), x = de(), S = function() {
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
	}() : S, w = pe()(), T = we(), E = he(), D = me(), O = ye(), A = ve(), j = {}, M = typeof Uint8Array > "u" || !T ? n : T(Uint8Array), se = {
		__proto__: null,
		"%AggregateError%": typeof AggregateError > "u" ? n : AggregateError,
		"%Array%": Array,
		"%ArrayBuffer%": typeof ArrayBuffer > "u" ? n : ArrayBuffer,
		"%ArrayIteratorPrototype%": w && T ? T([][Symbol.iterator]()) : n,
		"%AsyncFromSyncIteratorPrototype%": n,
		"%AsyncFunction%": j,
		"%AsyncGenerator%": j,
		"%AsyncGeneratorFunction%": j,
		"%AsyncIteratorPrototype%": j,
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
		"%GeneratorFunction%": j,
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
		"%TypedArray%": M,
		"%TypeError%": l,
		"%Uint8Array%": typeof Uint8Array > "u" ? n : Uint8Array,
		"%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? n : Uint8ClampedArray,
		"%Uint16Array%": typeof Uint16Array > "u" ? n : Uint16Array,
		"%Uint32Array%": typeof Uint32Array > "u" ? n : Uint32Array,
		"%URIError%": u,
		"%WeakMap%": typeof WeakMap > "u" ? n : WeakMap,
		"%WeakRef%": typeof WeakRef > "u" ? n : WeakRef,
		"%WeakSet%": typeof WeakSet > "u" ? n : WeakSet,
		"%Function.prototype.call%": A,
		"%Function.prototype.apply%": O,
		"%Object.defineProperty%": x,
		"%Object.getPrototypeOf%": E,
		"%Math.abs%": d,
		"%Math.floor%": f,
		"%Math.max%": p,
		"%Math.min%": m,
		"%Math.pow%": h,
		"%Math.round%": g,
		"%Math.sign%": _,
		"%Reflect.getPrototypeOf%": D
	};
	if (T) try {
		null.error;
	} catch (e) {
		se["%Error.prototype%"] = T(T(e));
	}
	var le = function e(t) {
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
		return se[t] = n, n;
	}, fe = {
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
	}, ge = _e(), be = Te(), xe = ge.call(A, Array.prototype.concat), Se = ge.call(O, Array.prototype.splice), Ce = ge.call(A, String.prototype.replace), Ee = ge.call(A, String.prototype.slice), De = ge.call(A, RegExp.prototype.exec), Oe = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, ke = /\\(\\)?/g, Ae = function(e) {
		var t = Ee(e, 0, 1), n = Ee(e, -1);
		if (t === "%" && n !== "%") throw new c("invalid intrinsic syntax, expected closing `%`");
		if (n === "%" && t !== "%") throw new c("invalid intrinsic syntax, expected opening `%`");
		var r = [];
		return Ce(e, Oe, function(e, t, n, i) {
			r[r.length] = n ? Ce(i, ke, "$1") : t || e;
		}), r;
	}, je = function(e, t) {
		var n = e, r;
		if (be(fe, n) && (r = fe[n], n = "%" + r[0] + "%"), be(se, n)) {
			var i = se[n];
			if (i === j && (i = le(n)), i === void 0 && !t) throw new l("intrinsic " + e + " exists, but is not available. Please file an issue!");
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
		if (De(/^%?[^%]*%?$/, e) === null) throw new c("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
		var n = Ae(e), r = n.length > 0 ? n[0] : "", i = je("%" + r + "%", t), a = i.name, o = i.value, s = !1, u = i.alias;
		u && (r = u[0], Se(n, xe([0, 1], u)));
		for (var d = 1, f = !0; d < n.length; d += 1) {
			var p = n[d], m = Ee(p, 0, 1), h = Ee(p, -1);
			if ((m === "\"" || m === "'" || m === "`" || h === "\"" || h === "'" || h === "`") && m !== h) throw new c("property names with quotes must have matching quotes");
			if (p !== "constructor" && f || (s = !0), r += "." + p, a = "%" + r + "%", be(se, a)) o = se[a];
			else if (o != null) {
				if (!(p in o)) {
					if (!t) throw new l("base intrinsic for " + e + " exists, but the property is not available.");
					return;
				}
				if (b && d + 1 >= n.length) {
					var g = b(o, p);
					f = !!g, o = f && "get" in g && !("originalValue" in g.get) ? g.get : o[p];
				} else f = be(o, p), o = o[p];
				f && !s && (se[a] = o);
			}
		}
		return o;
	};
})), De = /* @__PURE__ */ w(((e, t) => {
	var n = Ee(), r = Se(), i = r([n("%String.prototype.indexOf%")]);
	t.exports = function(e, t) {
		var a = n(e, !!t);
		return typeof a == "function" && i(e, ".prototype.") > -1 ? r([a]) : a;
	};
})), Oe = /* @__PURE__ */ w(((e, t) => {
	var n = Ee(), r = De(), i = j(), a = k(), o = n("%Map%", !0), s = r("Map.prototype.get", !0), c = r("Map.prototype.set", !0), l = r("Map.prototype.has", !0), u = r("Map.prototype.delete", !0), d = r("Map.prototype.size", !0);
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
})), ke = /* @__PURE__ */ w(((e, t) => {
	var n = Ee(), r = De(), i = j(), a = Oe(), o = k(), s = n("%WeakMap%", !0), c = r("WeakMap.prototype.get", !0), l = r("WeakMap.prototype.set", !0), u = r("WeakMap.prototype.has", !0), d = r("WeakMap.prototype.delete", !0);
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
})), Ae = /* @__PURE__ */ w(((e, t) => {
	var n = k(), r = j(), i = M(), a = Oe(), o = ke() || a || i;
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
})), je = /* @__PURE__ */ w(((e, t) => {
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
})), Me = /* @__PURE__ */ w(((e, t) => {
	var n = je(), r = Ae(), i = de(), a = Object.prototype.hasOwnProperty, o = Array.isArray, s = r(), c = function(e, t) {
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
		var D = t;
		if (o(t) && !o(n) && (D = v(t, r), m(t) && p(D, t.length - 1)), o(t) && o(n)) {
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
		}, D);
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
	}, E = typeof Symbol == "function" && typeof Symbol.toPrimitive == "symbol", D = Array.prototype.join, O = Array.prototype.toString, k = Object.prototype.toString, A = function e(t, n) {
		if (!t || typeof t != "object" && typeof t != "function" || E && t[Symbol.toPrimitive] != null) return t;
		if (o(t) && t.toString === O && t.join === D) {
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
		return k.call(t);
	}, j = 1024;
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
			if (typeof e == "symbol" ? o = Symbol.prototype.toString.call(e) : typeof e != "string" && (o = String(A(e))), r === "iso-8859-1") return escape(o).replace(/%u[0-9a-f]{4}/gi, function(e) {
				return "%26%23" + parseInt(e.slice(2), 16) + "%3B";
			}).replace(/\+/g, "%2B");
			for (var s = "", c = 0; c < o.length; c += j) {
				var l = o.length >= j ? o.slice(c, c + j) : o;
				if (c + j < o.length) {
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
		toCoercible: A
	};
})), Ne = /* @__PURE__ */ w(((e, t) => {
	var n = Ae(), r = Me(), i = je(), a = Object.prototype.hasOwnProperty, o = {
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
	}, m = {}, h = function e(t, i, a, o, c, u, d, h, g, _, v, y, b, x, S, C, w, T, E, D) {
		var O = t;
		if (D > E) throw RangeError("Input depth exceeded depth option of " + E);
		for (var k = T, A = 0, j = !1; (k = k.get(m)) !== void 0 && !j;) {
			var M = k.get(t);
			if (A += 1, M !== void 0) {
				if (M === A) throw RangeError("Cyclic object value");
				j = !0;
			}
			k.get(m) === void 0 && (A = 0);
		}
		if (O = typeof _ == "function" ? _(i, O) : O, O instanceof Date ? O = b(O) : a === "comma" && s(O) && (O = r.maybeMap(O, function(e) {
			return e instanceof Date ? b(e) : e;
		})), O === null) {
			if (u) return S(g && !C ? g(i, f.encoder, w, "key", x) : i);
			O = "";
		}
		if (p(O) || r.isBuffer(O)) return g ? [S(C ? i : g(i, f.encoder, w, "key", x)) + "=" + S(g(O, f.encoder, w, "value", x))] : [S(i) + "=" + S(String(O))];
		var N = [];
		if (O === void 0) return N;
		var ee;
		if (a === "comma" && s(O)) C && g && (O = r.maybeMap(O, function(e) {
			return e == null ? e : g(e, f.encoder, w, "value", x);
		})), ee = [{ value: O.length > 0 ? r.toCoercible(O).join(",") || null : void 0 }];
		else if (s(_)) ee = _;
		else {
			var te = Object.keys(O);
			ee = v ? te.sort(v) : te;
		}
		var P = String(i), ne = o && s(O) && O.length === 1 ? P + "[]" : P;
		if (c && s(O) && O.length === 0 && Object.keys(O).length === 0) return S(g && !C ? g(ne, f.encoder, w, "key", x) : ne) + "[]";
		for (var re = 0; re < ee.length; ++re) {
			var F = ee[re], ie = typeof F == "object" && F && F.value !== void 0 ? F.value : O[F];
			if (!(d && ie === null)) {
				var I = y && h ? String(F).replace(/\./g, "%2E") : String(F), L = s(O) ? typeof a == "function" ? a(ne, I) : ne : ne + (y ? "." + I : "[" + I + "]");
				T.set(t, A);
				var ae = n();
				ae.set(m, T), l(N, e(ie, L, a, o, c, u, d, h, a === "comma" && C && s(O) ? null : g, _, v, y, b, x, S, C, w, ae, E, D + 1));
			}
		}
		return N;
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
})), Pe = /* @__PURE__ */ w(((e, t) => {
	var n = Ae(), r = Me(), i = Object.prototype.hasOwnProperty, a = Array.isArray, o = Object.getPrototypeOf, s = String.fromCharCode, c = function(e) {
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
})), Fe = /* @__PURE__ */ D((/* @__PURE__ */ w(((e, t) => {
	var n = Ne(), r = Pe();
	t.exports = {
		formats: je(),
		parse: r,
		stringify: n
	};
})))(), 1);
async function Ie(e) {
	try {
		return [null, await e()];
	} catch (e) {
		return [e, null];
	}
}
Ie.sync = function(e) {
	try {
		return [null, e()];
	} catch (e) {
		return [e, null];
	}
};
var Le = class e extends Error {
	status = 500;
	constructor(e, t = 500) {
		super(e), this.name = "BaseException", this.status = t;
	}
	static fromError(t) {
		return new e(t.message, 500);
	}
}, Re = class {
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
		if (!this.entries.has(t)) throw new Le(`Entry with key "${String(t)}" not found in container.`);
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
}, z = globalThis.clientContainer || new Re();
globalThis.clientContainer = z;
var ze = class {
	static __container_entry_key = "ToastService";
	success(e, t) {
		console.log("Success:", e, t);
	}
	error(e, t) {
		console.error("Error:", e, t);
	}
}, Be = z.proxy(ze), Ve = class {
	static __container_entry_key = "FetchService";
	async handleError(e) {
		if (e.headers.get("Content-Type")?.includes("json")) {
			let t = await e.json().catch(() => ({ message: $t("Internal Server Error") }));
			return t.message && Be.error(t.message), t;
		}
		return Be.error($t("Internal Server Error")), { message: $t("Internal Server Error") };
	}
	buildUrl(e, t) {
		if (!t) return e;
		let n = Fe.default.stringify(t, { arrayFormat: "brackets" });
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
		return Ie(() => this.fetch(e, t));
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
}, He = typeof global == "object" && global && global.Object === Object && global, Ue = typeof self == "object" && self && self.Object === Object && self, We = He || Ue || Function("return this")(), Ge = We.Symbol, Ke = Object.prototype, qe = Ke.hasOwnProperty, Je = Ke.toString, Ye = Ge ? Ge.toStringTag : void 0;
function Xe(e) {
	var t = qe.call(e, Ye), n = e[Ye];
	try {
		e[Ye] = void 0;
		var r = !0;
	} catch {}
	var i = Je.call(e);
	return r && (t ? e[Ye] = n : delete e[Ye]), i;
}
var Ze = Object.prototype.toString;
function Qe(e) {
	return Ze.call(e);
}
var $e = "[object Null]", et = "[object Undefined]", tt = Ge ? Ge.toStringTag : void 0;
function nt(e) {
	return e == null ? e === void 0 ? et : $e : tt && tt in Object(e) ? Xe(e) : Qe(e);
}
function rt(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
var it = "[object AsyncFunction]", at = "[object Function]", ot = "[object GeneratorFunction]", st = "[object Proxy]";
function ct(e) {
	if (!rt(e)) return !1;
	var t = nt(e);
	return t == at || t == ot || t == it || t == st;
}
var lt = We["__core-js_shared__"], ut = function() {
	var e = /[^.]+$/.exec(lt && lt.keys && lt.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function dt(e) {
	return !!ut && ut in e;
}
var ft = Function.prototype.toString;
function pt(e) {
	if (e != null) {
		try {
			return ft.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
var mt = /[\\^$.*+?()[\]{}|]/g, ht = /^\[object .+?Constructor\]$/, gt = Function.prototype, _t = Object.prototype, vt = gt.toString, yt = _t.hasOwnProperty, bt = RegExp("^" + vt.call(yt).replace(mt, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function xt(e) {
	return !rt(e) || dt(e) ? !1 : (ct(e) ? bt : ht).test(pt(e));
}
function St(e, t) {
	return e?.[t];
}
function Ct(e, t) {
	var n = St(e, t);
	return xt(n) ? n : void 0;
}
var wt = function() {
	try {
		var e = Ct(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}();
function Tt(e, t, n) {
	t == "__proto__" && wt ? wt(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
function Et(e, t) {
	return e === t || e !== e && t !== t;
}
var Dt = Object.prototype.hasOwnProperty;
function Ot(e, t, n) {
	var r = e[t];
	(!(Dt.call(e, t) && Et(r, n)) || n === void 0 && !(t in e)) && Tt(e, t, n);
}
var kt = Array.isArray;
function At(e) {
	return typeof e == "object" && !!e;
}
var jt = "[object Symbol]";
function Mt(e) {
	return typeof e == "symbol" || At(e) && nt(e) == jt;
}
var Nt = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, Pt = /^\w*$/;
function Ft(e, t) {
	if (kt(e)) return !1;
	var n = typeof e;
	return n == "number" || n == "symbol" || n == "boolean" || e == null || Mt(e) ? !0 : Pt.test(e) || !Nt.test(e) || t != null && e in Object(t);
}
var It = Ct(Object, "create"), Lt = "__lodash_hash_undefined__", Rt = Object.prototype.hasOwnProperty, zt = Object.prototype.hasOwnProperty, Bt = "__lodash_hash_undefined__";
function Vt(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
Vt.prototype.clear = function() {
	this.__data__ = It ? It(null) : {}, this.size = 0;
}, Vt.prototype.delete = function(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}, Vt.prototype.get = function(e) {
	var t = this.__data__;
	if (It) {
		var n = t[e];
		return n === Lt ? void 0 : n;
	}
	return Rt.call(t, e) ? t[e] : void 0;
}, Vt.prototype.has = function(e) {
	var t = this.__data__;
	return It ? t[e] !== void 0 : zt.call(t, e);
}, Vt.prototype.set = function(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = It && t === void 0 ? Bt : t, this;
};
function Ht(e, t) {
	for (var n = e.length; n--;) if (Et(e[n][0], t)) return n;
	return -1;
}
var Ut = Array.prototype.splice;
function Wt(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
Wt.prototype.clear = function() {
	this.__data__ = [], this.size = 0;
}, Wt.prototype.delete = function(e) {
	var t = this.__data__, n = Ht(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : Ut.call(t, n, 1), --this.size, !0);
}, Wt.prototype.get = function(e) {
	var t = this.__data__, n = Ht(t, e);
	return n < 0 ? void 0 : t[n][1];
}, Wt.prototype.has = function(e) {
	return Ht(this.__data__, e) > -1;
}, Wt.prototype.set = function(e, t) {
	var n = this.__data__, r = Ht(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
};
var Gt = Ct(We, "Map");
function Kt(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
function qt(e, t) {
	var n = e.__data__;
	return Kt(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
function Jt(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
Jt.prototype.clear = function() {
	this.size = 0, this.__data__ = {
		hash: new Vt(),
		map: new (Gt || Wt)(),
		string: new Vt()
	};
}, Jt.prototype.delete = function(e) {
	var t = qt(this, e).delete(e);
	return this.size -= +!!t, t;
}, Jt.prototype.get = function(e) {
	return qt(this, e).get(e);
}, Jt.prototype.has = function(e) {
	return qt(this, e).has(e);
}, Jt.prototype.set = function(e, t) {
	var n = qt(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
};
var Yt = "Expected a function";
function Xt(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(Yt);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (Xt.Cache || Jt)(), n;
}
Xt.Cache = Jt;
var Zt = 500;
function Qt(e) {
	var t = Xt(e, function(e) {
		return n.size === Zt && n.clear(), e;
	}), n = t.cache;
	return t;
}
var en = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, tn = /\\(\\)?/g, nn = Qt(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(en, function(e, n, r, i) {
		t.push(r ? i.replace(tn, "$1") : n || e);
	}), t;
});
function rn(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
var an = 1 / 0, on = Ge ? Ge.prototype : void 0, sn = on ? on.toString : void 0;
function cn(e) {
	if (typeof e == "string") return e;
	if (kt(e)) return rn(e, cn) + "";
	if (Mt(e)) return sn ? sn.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -an ? "-0" : t;
}
function ln(e) {
	return e == null ? "" : cn(e);
}
function un(e, t) {
	return kt(e) ? e : Ft(e, t) ? [e] : nn(ln(e));
}
var dn = 0x1fffffffffffff, fn = /^(?:0|[1-9]\d*)$/;
function pn(e, t) {
	var n = typeof e;
	return t ??= dn, !!t && (n == "number" || n != "symbol" && fn.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
var mn = 1 / 0;
function hn(e) {
	if (typeof e == "string" || Mt(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -mn ? "-0" : t;
}
function gn(e, t, n, r) {
	if (!rt(e)) return e;
	t = un(t, e);
	for (var i = -1, a = t.length, o = a - 1, s = e; s != null && ++i < a;) {
		var c = hn(t[i]), l = n;
		if (c === "__proto__" || c === "constructor" || c === "prototype") return e;
		if (i != o) {
			var u = s[c];
			l = r ? r(u, c, s) : void 0, l === void 0 && (l = rt(u) ? u : pn(t[i + 1]) ? [] : {});
		}
		Ot(s, c, l), s = s[c];
	}
	return e;
}
function _n(e, t, n) {
	return e == null ? e : gn(e, t, n);
}
function vn(e, t = "", n = {}) {
	for (let [r, i] of Object.entries(e)) {
		let e = /^\d+$/.test(r) ? `${t}[${r}]` : t ? `${t}.${r}` : r;
		i && typeof i == "object" ? vn(i, e, n) : n[e] = i;
	}
	return n;
}
function yn(e, t) {
	t = un(t, e);
	for (var n = 0, r = t.length; e != null && n < r;) e = e[hn(t[n++])];
	return n && n == r ? e : void 0;
}
function bn(e, t, n) {
	var r = e == null ? void 0 : yn(e, t);
	return r === void 0 ? n : r;
}
var xn = Object.prototype.hasOwnProperty;
function Sn(e, t) {
	return e != null && xn.call(e, t);
}
var Cn = "[object Arguments]";
function wn(e) {
	return At(e) && nt(e) == Cn;
}
var Tn = Object.prototype, En = Tn.hasOwnProperty, Dn = Tn.propertyIsEnumerable, On = wn(function() {
	return arguments;
}()) ? wn : function(e) {
	return At(e) && En.call(e, "callee") && !Dn.call(e, "callee");
}, kn = 0x1fffffffffffff;
function An(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= kn;
}
function jn(e, t, n) {
	t = un(t, e);
	for (var r = -1, i = t.length, a = !1; ++r < i;) {
		var o = hn(t[r]);
		if (!(a = e != null && n(e, o))) break;
		e = e[o];
	}
	return a || ++r != i ? a : (i = e == null ? 0 : e.length, !!i && An(i) && pn(o, i) && (kt(e) || On(e)));
}
function Mn(e, t) {
	return e != null && jn(e, t, Sn);
}
function Nn(e) {
	var t = e == null ? 0 : e.length;
	return t ? e[t - 1] : void 0;
}
function Pn(e, t, n) {
	var r = -1, i = e.length;
	t < 0 && (t = -t > i ? 0 : i + t), n = n > i ? i : n, n < 0 && (n += i), i = t > n ? 0 : n - t >>> 0, t >>>= 0;
	for (var a = Array(i); ++r < i;) a[r] = e[r + t];
	return a;
}
function Fn(e, t) {
	return t.length < 2 ? e : yn(e, Pn(t, 0, -1));
}
var In = Object.prototype.hasOwnProperty;
function Ln(e, t) {
	t = un(t, e);
	var n = -1, r = t.length;
	if (!r) return !0;
	for (; ++n < r;) {
		var i = hn(t[n]);
		if (i === "__proto__" && !In.call(e, "__proto__") || (i === "constructor" || i === "prototype") && n < r - 1) return !1;
	}
	var a = Fn(e, t);
	return a == null || delete a[hn(Nn(t))];
}
function Rn(e, t) {
	return e == null || Ln(e, t);
}
function zn(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
	return e;
}
function Bn(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? Tt(n, s, c) : Ot(n, s, c);
	}
	return n;
}
function Vn(e) {
	return e;
}
function Hn(e, t, n) {
	switch (n.length) {
		case 0: return e.call(t);
		case 1: return e.call(t, n[0]);
		case 2: return e.call(t, n[0], n[1]);
		case 3: return e.call(t, n[0], n[1], n[2]);
	}
	return e.apply(t, n);
}
var Un = Math.max;
function Wn(e, t, n) {
	return t = Un(t === void 0 ? e.length - 1 : t, 0), function() {
		for (var r = arguments, i = -1, a = Un(r.length - t, 0), o = Array(a); ++i < a;) o[i] = r[t + i];
		i = -1;
		for (var s = Array(t + 1); ++i < t;) s[i] = r[i];
		return s[t] = n(o), Hn(e, this, s);
	};
}
function Gn(e) {
	return function() {
		return e;
	};
}
var Kn = wt ? function(e, t) {
	return wt(e, "toString", {
		configurable: !0,
		enumerable: !1,
		value: Gn(t),
		writable: !0
	});
} : Vn, qn = 800, Jn = 16, Yn = Date.now;
function Xn(e) {
	var t = 0, n = 0;
	return function() {
		var r = Yn(), i = Jn - (r - n);
		if (n = r, i > 0) {
			if (++t >= qn) return arguments[0];
		} else t = 0;
		return e.apply(void 0, arguments);
	};
}
var Zn = Xn(Kn);
function Qn(e, t) {
	return Zn(Wn(e, t, Vn), e + "");
}
function $n(e) {
	return e != null && An(e.length) && !ct(e);
}
function er(e, t, n) {
	if (!rt(n)) return !1;
	var r = typeof t;
	return (r == "number" ? $n(n) && pn(t, n.length) : r == "string" && t in n) ? Et(n[t], e) : !1;
}
function tr(e) {
	return Qn(function(t, n) {
		var r = -1, i = n.length, a = i > 1 ? n[i - 1] : void 0, o = i > 2 ? n[2] : void 0;
		for (a = e.length > 3 && typeof a == "function" ? (i--, a) : void 0, o && er(n[0], n[1], o) && (a = i < 3 ? void 0 : a, i = 1), t = Object(t); ++r < i;) {
			var s = n[r];
			s && e(t, s, r, a);
		}
		return t;
	});
}
function nr(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
function rr() {
	return !1;
}
var ir = typeof exports == "object" && exports && !exports.nodeType && exports, ar = ir && typeof module == "object" && module && !module.nodeType && module, or = ar && ar.exports === ir ? We.Buffer : void 0, sr = (or ? or.isBuffer : void 0) || rr, cr = "[object Arguments]", lr = "[object Array]", ur = "[object Boolean]", dr = "[object Date]", fr = "[object Error]", pr = "[object Function]", mr = "[object Map]", hr = "[object Number]", gr = "[object Object]", _r = "[object RegExp]", vr = "[object Set]", yr = "[object String]", br = "[object WeakMap]", xr = "[object ArrayBuffer]", Sr = "[object DataView]", Cr = "[object Float32Array]", wr = "[object Float64Array]", Tr = "[object Int8Array]", Er = "[object Int16Array]", Dr = "[object Int32Array]", Or = "[object Uint8Array]", kr = "[object Uint8ClampedArray]", Ar = "[object Uint16Array]", jr = "[object Uint32Array]", B = {};
B[Cr] = B[wr] = B[Tr] = B[Er] = B[Dr] = B[Or] = B[kr] = B[Ar] = B[jr] = !0, B[cr] = B[lr] = B[xr] = B[ur] = B[Sr] = B[dr] = B[fr] = B[pr] = B[mr] = B[hr] = B[gr] = B[_r] = B[vr] = B[yr] = B[br] = !1;
function Mr(e) {
	return At(e) && An(e.length) && !!B[nt(e)];
}
function Nr(e) {
	return function(t) {
		return e(t);
	};
}
var Pr = typeof exports == "object" && exports && !exports.nodeType && exports, Fr = Pr && typeof module == "object" && module && !module.nodeType && module, Ir = Fr && Fr.exports === Pr && He.process, Lr = function() {
	try {
		return Fr && Fr.require && Fr.require("util").types || Ir && Ir.binding && Ir.binding("util");
	} catch {}
}(), Rr = Lr && Lr.isTypedArray, zr = Rr ? Nr(Rr) : Mr, Br = Object.prototype.hasOwnProperty;
function Vr(e, t) {
	var n = kt(e), r = !n && On(e), i = !n && !r && sr(e), a = !n && !r && !i && zr(e), o = n || r || i || a, s = o ? nr(e.length, String) : [], c = s.length;
	for (var l in e) (t || Br.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || pn(l, c))) && s.push(l);
	return s;
}
var Hr = Object.prototype;
function Ur(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || Hr);
}
function Wr(e, t) {
	return function(n) {
		return e(t(n));
	};
}
var Gr = Wr(Object.keys, Object), Kr = Object.prototype.hasOwnProperty;
function qr(e) {
	if (!Ur(e)) return Gr(e);
	var t = [];
	for (var n in Object(e)) Kr.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
function Jr(e) {
	return $n(e) ? Vr(e) : qr(e);
}
var Yr = tr(function(e, t, n, r) {
	Bn(t, Jr(t), e, r);
}), Xr = Wr(Object.getPrototypeOf, Object), Zr = "[object Object]", Qr = Function.prototype, $r = Object.prototype, ei = Qr.toString, ti = $r.hasOwnProperty, ni = ei.call(Object);
function ri(e) {
	if (!At(e) || nt(e) != Zr) return !1;
	var t = Xr(e);
	if (t === null) return !0;
	var n = ti.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && ei.call(n) == ni;
}
var ii = "[object DOMException]", ai = "[object Error]";
function oi(e) {
	if (!At(e)) return !1;
	var t = nt(e);
	return t == ai || t == ii || typeof e.message == "string" && typeof e.name == "string" && !ri(e);
}
var si = Qn(function(e, t) {
	try {
		return Hn(e, void 0, t);
	} catch (e) {
		return oi(e) ? e : Error(e);
	}
});
function ci(e, t) {
	return rn(t, function(t) {
		return e[t];
	});
}
var li = Object.prototype, ui = li.hasOwnProperty;
function di(e, t, n, r) {
	return e === void 0 || Et(e, li[n]) && !ui.call(r, n) ? t : e;
}
var fi = {
	"\\": "\\",
	"'": "'",
	"\n": "n",
	"\r": "r",
	"\u2028": "u2028",
	"\u2029": "u2029"
};
function pi(e) {
	return "\\" + fi[e];
}
var mi = /<%=([\s\S]+?)%>/g;
function hi(e) {
	return function(t) {
		return e?.[t];
	};
}
var gi = hi({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}), _i = /[&<>"']/g, vi = RegExp(_i.source);
function yi(e) {
	return e = ln(e), e && vi.test(e) ? e.replace(_i, gi) : e;
}
var bi = {
	escape: /<%-([\s\S]+?)%>/g,
	evaluate: /<%([\s\S]+?)%>/g,
	interpolate: mi,
	variable: "",
	imports: { _: { escape: yi } }
}, xi = "Invalid `variable` option passed into `_.template`", Si = "Invalid `imports` option passed into `_.template`", Ci = /\b__p \+= '';/g, wi = /\b(__p \+=) '' \+/g, Ti = /(__e\(.*?\)|\b__t\)) \+\n'';/g, Ei = /[()=,{}\[\]\/\s]/, Di = /\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g, Oi = /($^)/, ki = /['\n\r\u2028\u2029\\]/g, Ai = Object.prototype.hasOwnProperty;
function ji(e, t, n) {
	var r = bi.imports._.templateSettings || bi;
	n && er(e, t, n) && (t = void 0), e = ln(e), t = Yr({}, t, r, di);
	var i = Yr({}, t.imports, r.imports, di), a = Jr(i), o = ci(i, a);
	zn(a, function(e) {
		if (Ei.test(e)) throw Error(Si);
	});
	var s, c, l = 0, u = t.interpolate || Oi, d = "__p += '", f = RegExp((t.escape || Oi).source + "|" + u.source + "|" + (u === mi ? Di : Oi).source + "|" + (t.evaluate || Oi).source + "|$", "g"), p = Ai.call(t, "sourceURL") ? "//# sourceURL=" + (t.sourceURL + "").replace(/\s/g, " ") + "\n" : "";
	e.replace(f, function(t, n, r, i, a, o) {
		return r ||= i, d += e.slice(l, o).replace(ki, pi), n && (s = !0, d += "' +\n__e(" + n + ") +\n'"), a && (c = !0, d += "';\n" + a + ";\n__p += '"), r && (d += "' +\n((__t = (" + r + ")) == null ? '' : __t) +\n'"), l = o + t.length, t;
	}), d += "';\n";
	var m = Ai.call(t, "variable") && t.variable;
	if (!m) d = "with (obj) {\n" + d + "\n}\n";
	else if (Ei.test(m)) throw Error(xi);
	d = (c ? d.replace(Ci, "") : d).replace(wi, "$1").replace(Ti, "$1;"), d = "function(" + (m || "obj") + ") {\n" + (m ? "" : "obj || (obj = {});\n") + "var __t, __p = ''" + (s ? ", __e = _.escape" : "") + (c ? ", __j = Array.prototype.join;\nfunction print() { __p += __j.call(arguments, '') }\n" : ";\n") + d + "return __p\n}";
	var h = si(function() {
		return Function(a, p + "return " + d).apply(void 0, o);
	});
	if (h.source = d, oi(h)) throw h;
	return h;
}
var Mi = class {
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
		return typeof r != "object" || Array.isArray(r) ? !1 : Mn(r, e.substring(t.length + 1));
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
		return typeof a != "object" || Array.isArray(a) ? t : bn(a, e.substring(r.length + 1), t);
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
		(typeof i != "object" || Array.isArray(i)) && (i = {}), _n(i, e.substring(r.length + 1), t), this.entries.set(r, {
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
		n && (typeof n != "object" || Array.isArray(n) || (Rn(n, e.substring(t.length + 1)), this.entries.set(t, {
			key: t,
			source: "runtime",
			value: n
		})));
	}
	clear() {
		this.entries.clear();
	}
	dump() {
		return vn(this.toRecord());
	}
	evaluate(e, t) {
		try {
			return ji(e, { interpolate: /\${{([\s\S]+?)}}/g })(t);
		} catch (t) {
			throw new Le(`Failed to evaluate template: ${e}. ${t}`);
		}
	}
	evaluateConfig(e) {
		let t = this.toRecord();
		for (let [n, r] of Object.entries(vn(t))) if (typeof r == "string") {
			let t = this.evaluate(r, e);
			this.set(n, t, "evaluated");
		}
	}
}, Ni = z.proxy(Mi), Pi = /^[a-z0-9]+(-[a-z0-9]+)*$/, Fi = (e, t, n, r = "") => {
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
		return t && !Ii(a) ? null : a;
	}
	let a = i[0], o = a.split("-");
	if (o.length > 1) {
		let e = {
			provider: r,
			prefix: o.shift(),
			name: o.join("-")
		};
		return t && !Ii(e) ? null : e;
	}
	if (n && r === "") {
		let e = {
			provider: r,
			prefix: "",
			name: a
		};
		return t && !Ii(e, n) ? null : e;
	}
	return null;
}, Ii = (e, t) => e ? !!((t && e.prefix === "" || e.prefix) && e.name) : !1;
function Li(e, t) {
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
var Ri = Object.freeze({
	left: 0,
	top: 0,
	width: 16,
	height: 16
}), zi = Object.freeze({
	rotate: 0,
	vFlip: !1,
	hFlip: !1
}), Bi = Object.freeze({
	...Ri,
	...zi
}), Vi = Object.freeze({
	...Bi,
	body: "",
	hidden: !1
});
function Hi(e, t) {
	let n = {};
	!e.hFlip != !t.hFlip && (n.hFlip = !0), !e.vFlip != !t.vFlip && (n.vFlip = !0);
	let r = ((e.rotate || 0) + (t.rotate || 0)) % 4;
	return r && (n.rotate = r), n;
}
function Ui(e, t) {
	let n = Hi(e, t);
	for (let r in Vi) r in zi ? r in e && !(r in n) && (n[r] = zi[r]) : r in t ? n[r] = t[r] : r in e && (n[r] = e[r]);
	return n;
}
function Wi(e, t, n) {
	let r = e.icons, i = e.aliases || Object.create(null), a = {};
	function o(e) {
		a = Ui(r[e] || i[e], a);
	}
	return o(t), n.forEach(o), Ui(e, a);
}
function Gi(e, t) {
	let n = [];
	if (typeof e != "object" || typeof e.icons != "object") return n;
	e.not_found instanceof Array && e.not_found.forEach((e) => {
		t(e, null), n.push(e);
	});
	let r = Li(e);
	for (let i in r) {
		let a = r[i];
		a && (t(i, Wi(e, i, a)), n.push(i));
	}
	return n;
}
var Ki = {
	provider: "",
	aliases: {},
	not_found: {},
	...Ri
};
function qi(e, t) {
	for (let n in t) if (n in e && typeof e[n] != typeof t[n]) return !1;
	return !0;
}
function Ji(e) {
	if (typeof e != "object" || !e) return null;
	let t = e;
	if (typeof t.prefix != "string" || !e.icons || typeof e.icons != "object" || !qi(e, Ki)) return null;
	let n = t.icons;
	for (let e in n) {
		let t = n[e];
		if (!e || typeof t.body != "string" || !qi(t, Vi)) return null;
	}
	let r = t.aliases || Object.create(null);
	for (let e in r) {
		let t = r[e], i = t.parent;
		if (!e || typeof i != "string" || !n[i] && !r[i] || !qi(t, Vi)) return null;
	}
	return t;
}
var Yi = Object.create(null);
function Xi(e, t) {
	return {
		provider: e,
		prefix: t,
		icons: Object.create(null),
		missing: /* @__PURE__ */ new Set()
	};
}
function Zi(e, t) {
	let n = Yi[e] || (Yi[e] = Object.create(null));
	return n[t] || (n[t] = Xi(e, t));
}
function Qi(e, t) {
	return Ji(t) ? Gi(t, (t, n) => {
		n ? e.icons[t] = n : e.missing.add(t);
	}) : [];
}
function $i(e, t, n) {
	try {
		if (typeof n.body == "string") return e.icons[t] = { ...n }, !0;
	} catch {}
	return !1;
}
var ea = !1;
function ta(e) {
	return typeof e == "boolean" && (ea = e), ea;
}
function na(e) {
	let t = typeof e == "string" ? Fi(e, !0, ea) : e;
	if (t) {
		let e = Zi(t.provider, t.prefix), n = t.name;
		return e.icons[n] || (e.missing.has(n) ? null : void 0);
	}
}
function ra(e, t) {
	let n = Fi(e, !0, ea);
	if (!n) return !1;
	let r = Zi(n.provider, n.prefix);
	return t ? $i(r, n.name, t) : (r.missing.add(n.name), !0);
}
function ia(e, t) {
	if (typeof e != "object") return !1;
	if (typeof t != "string" && (t = e.provider || ""), ea && !t && !e.prefix) {
		let t = !1;
		return Ji(e) && (e.prefix = "", Gi(e, (e, n) => {
			ra(e, n) && (t = !0);
		})), t;
	}
	let n = e.prefix;
	return Ii({
		prefix: n,
		name: "a"
	}) ? !!Qi(Zi(t, n), e) : !1;
}
var aa = Object.freeze({
	width: null,
	height: null
}), oa = Object.freeze({
	...aa,
	...zi
}), sa = /(-?[0-9.]*[0-9]+[0-9.]*)/g, ca = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function la(e, t, n) {
	if (t === 1) return e;
	if (n ||= 100, typeof e == "number") return Math.ceil(e * t * n) / n;
	if (typeof e != "string") return e;
	let r = e.split(sa);
	if (r === null || !r.length) return e;
	let i = [], a = r.shift(), o = ca.test(a);
	for (;;) {
		if (o) {
			let e = parseFloat(a);
			isNaN(e) ? i.push(a) : i.push(Math.ceil(e * t * n) / n);
		} else i.push(a);
		if (a = r.shift(), a === void 0) return i.join("");
		o = !o;
	}
}
function ua(e, t = "defs") {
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
function da(e, t) {
	return e ? "<defs>" + e + "</defs>" + t : t;
}
function fa(e, t, n) {
	let r = ua(e);
	return da(r.defs, t + r.content + n);
}
var pa = (e) => e === "unset" || e === "undefined" || e === "none";
function ma(e, t) {
	let n = {
		...Bi,
		...e
	}, r = {
		...oa,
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
		o % 2 == 1 && (i.left !== i.top && (s = i.left, i.left = i.top, i.top = s), i.width !== i.height && (s = i.width, i.width = i.height, i.height = s)), t.length && (a = fa(a, "<g transform=\"" + t.join(" ") + "\">", "</g>"));
	});
	let o = r.width, s = r.height, c = i.width, l = i.height, u, d;
	o === null ? (d = s === null ? "1em" : s === "auto" ? l : s, u = la(d, c / l)) : (u = o === "auto" ? c : o, d = s === null ? la(u, l / c) : s === "auto" ? l : s);
	let f = {}, p = (e, t) => {
		pa(t) || (f[e] = t.toString());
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
var ha = /\sid="(\S+)"/g, ga = /* @__PURE__ */ new Map();
function _a(e) {
	e = e.replace(/[0-9]+$/, "") || "a";
	let t = ga.get(e) || 0;
	return ga.set(e, t + 1), t ? `${e}${t}` : e;
}
function va(e) {
	let t = [], n;
	for (; n = ha.exec(e);) t.push(n[1]);
	if (!t.length) return e;
	let r = "suffix" + (Math.random() * 16777216 | Date.now()).toString(16);
	return t.forEach((t) => {
		let n = _a(t), i = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		e = e.replace(RegExp("([#;\"])(" + i + ")([\")]|\\.[a-z])", "g"), "$1" + n + r + "$3");
	}), e = e.replace(new RegExp(r, "g"), ""), e;
}
var ya = Object.create(null);
function ba(e, t) {
	ya[e] = t;
}
function xa(e) {
	return ya[e] || ya[""];
}
function Sa(e) {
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
var Ca = Object.create(null);
Ca[""] = Sa({ resources: ["https://api.iconify.design", "https://api2.iconify.design"] });
function wa(e, t) {
	let n = Sa(t);
	return n !== null && (Ca[e] = n, !0);
}
function Ta(e) {
	return Ca[e];
}
var Ea = (() => {
	let e;
	try {
		if (e = fetch, typeof e == "function") return e;
	} catch {}
})();
function Da(e, t) {
	let n = Ta(e);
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
function Oa(e) {
	return e === 404;
}
var ka = (e, t, n) => {
	let r = [], i = Da(e, t), a = "icons", o = {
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
function Aa(e) {
	if (typeof e == "string") {
		let t = Ta(e);
		if (t) return t.path;
	}
	return "/";
}
var ja = {
	prepare: ka,
	send: (e, t, n) => {
		if (!Ea) {
			n("abort", 424);
			return;
		}
		let r = Aa(t.provider);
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
		Ea(e + r).then((e) => {
			let t = e.status;
			if (t !== 200) setTimeout(() => {
				n(Oa(t) ? "abort" : "next", t);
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
function Ma(e, t) {
	e.forEach((e) => {
		let n = e.loaderCallbacks;
		n && (e.loaderCallbacks = n.filter((e) => e.id !== t));
	});
}
function Na(e) {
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
			}), a.pending.length !== o && (n || Ma([e], t.id), t.callback(a.loaded.slice(0), a.missing.slice(0), a.pending.slice(0), t.abort));
		});
	}));
}
var Pa = 0;
function Fa(e, t, n) {
	let r = Pa++, i = Ma.bind(null, n, r);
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
function Ia(e) {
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
		let i = e.provider, a = e.prefix, o = e.name, s = n[i] || (n[i] = Object.create(null)), c = s[a] || (s[a] = Zi(i, a)), l;
		l = o in c.icons ? t.loaded : a === "" || c.missing.has(o) ? t.missing : t.pending;
		let u = {
			provider: i,
			prefix: a,
			name: o
		};
		l.push(u);
	}), t;
}
function La(e, t = !0, n = !1) {
	let r = [];
	return e.forEach((e) => {
		let i = typeof e == "string" ? Fi(e, t, n) : e;
		i && r.push(i);
	}), r;
}
var Ra = {
	resources: [],
	index: 0,
	timeout: 2e3,
	rotate: 750,
	random: !1,
	dataAfterTimeout: !1
};
function za(e, t, n, r) {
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
function Ba(e) {
	let t = {
		...Ra,
		...e
	}, n = [];
	function r() {
		n = n.filter((e) => e().status === "pending");
	}
	function i(e, i, a) {
		let o = za(t, e, i, (e, t) => {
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
function Va() {}
var Ha = Object.create(null);
function Ua(e) {
	if (!Ha[e]) {
		let t = Ta(e);
		if (!t) return;
		Ha[e] = {
			config: t,
			redundancy: Ba(t)
		};
	}
	return Ha[e];
}
function Wa(e, t, n) {
	let r, i;
	if (typeof e == "string") {
		let t = xa(e);
		if (!t) return n(void 0, 424), Va;
		i = t.send;
		let a = Ua(e);
		a && (r = a.redundancy);
	} else {
		let t = Sa(e);
		if (t) {
			r = Ba(t);
			let n = xa(e.resources ? e.resources[0] : "");
			n && (i = n.send);
		}
	}
	return !r || !i ? (n(void 0, 424), Va) : r.query(t, i, n)().abort;
}
function Ga() {}
function Ka(e) {
	e.iconsLoaderFlag || (e.iconsLoaderFlag = !0, setTimeout(() => {
		e.iconsLoaderFlag = !1, Na(e);
	}));
}
function qa(e) {
	let t = [], n = [];
	return e.forEach((e) => {
		(e.match(Pi) ? t : n).push(e);
	}), {
		valid: t,
		invalid: n
	};
}
function Ja(e, t, n) {
	function r() {
		let n = e.pendingIcons;
		t.forEach((t) => {
			n && n.delete(t), e.icons[t] || e.missing.add(t);
		});
	}
	if (n && typeof n == "object") try {
		if (!Qi(e, n).length) {
			r();
			return;
		}
	} catch (e) {
		console.error(e);
	}
	r(), Ka(e);
}
function Ya(e, t) {
	e instanceof Promise ? e.then((e) => {
		t(e);
	}).catch(() => {
		t(null);
	}) : t(e);
}
function Xa(e, t) {
	e.iconsToLoad = e.iconsToLoad ? e.iconsToLoad.concat(t).sort() : t, e.iconsQueueFlag || (e.iconsQueueFlag = !0, setTimeout(() => {
		e.iconsQueueFlag = !1;
		let { provider: t, prefix: n } = e, r = e.iconsToLoad;
		if (delete e.iconsToLoad, !r || !r.length) return;
		let i = e.loadIcon;
		if (e.loadIcons && (r.length > 1 || !i)) {
			Ya(e.loadIcons(r, n, t), (t) => {
				Ja(e, r, t);
			});
			return;
		}
		if (i) {
			r.forEach((r) => {
				Ya(i(r, n, t), (t) => {
					Ja(e, [r], t ? {
						prefix: n,
						icons: { [r]: t }
					} : null);
				});
			});
			return;
		}
		let { valid: a, invalid: o } = qa(r);
		if (o.length && Ja(e, o, null), !a.length) return;
		let s = n.match(Pi) ? xa(t) : null;
		s ? s.prepare(t, n, a).forEach((n) => {
			Wa(t, n, (t) => {
				Ja(e, n.icons, t);
			});
		}) : Ja(e, a, null);
	}));
}
var Za = (e, t) => {
	let n = Ia(La(e, !0, ta()));
	if (!n.pending.length) {
		let e = !0;
		return t && setTimeout(() => {
			e && t(n.loaded, n.missing, n.pending, Ga);
		}), () => {
			e = !1;
		};
	}
	let r = Object.create(null), i = [], a, o;
	return n.pending.forEach((e) => {
		let { provider: t, prefix: n } = e;
		if (n === o && t === a) return;
		a = t, o = n, i.push(Zi(t, n));
		let s = r[t] || (r[t] = Object.create(null));
		s[n] || (s[n] = []);
	}), n.pending.forEach((e) => {
		let { provider: t, prefix: n, name: i } = e, a = Zi(t, n), o = a.pendingIcons ||= /* @__PURE__ */ new Set();
		o.has(i) || (o.add(i), r[t][n].push(i));
	}), i.forEach((e) => {
		let t = r[e.provider][e.prefix];
		t.length && Xa(e, t);
	}), t ? Fa(t, n, i) : Ga;
};
function Qa(e, t) {
	let n = { ...e };
	for (let e in t) {
		let r = t[e], i = typeof r;
		e in aa ? (r === null || r && (i === "string" || i === "number")) && (n[e] = r) : i === typeof n[e] && (n[e] = e === "rotate" ? r % 4 : r);
	}
	return n;
}
var $a = /[\s,]+/;
function eo(e, t) {
	t.split($a).forEach((t) => {
		switch (t.trim()) {
			case "horizontal":
				e.hFlip = !0;
				break;
			case "vertical": e.vFlip = !0;
		}
	});
}
function to(e, t = 0) {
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
function no(e, t) {
	let n = e.indexOf("xlink:") === -1 ? "" : " xmlns:xlink=\"http://www.w3.org/1999/xlink\"";
	for (let e in t) n += " " + e + "=\"" + t[e] + "\"";
	return "<svg xmlns=\"http://www.w3.org/2000/svg\"" + n + ">" + e + "</svg>";
}
function ro(e) {
	return e.replace(/"/g, "'").replace(/%/g, "%25").replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/\s+/g, " ").replace(/:/g, "%3A").replace(/\//g, "%2F");
}
function io(e) {
	return "data:image/svg+xml," + ro(e);
}
function ao(e) {
	return "url(\"" + io(e) + "\")";
}
var oo = {
	...oa,
	inline: !1
}, so = {
	xmlns: "http://www.w3.org/2000/svg",
	"xmlns:xlink": "http://www.w3.org/1999/xlink",
	"aria-hidden": !0,
	role: "img"
}, co = { display: "inline-block" }, lo = { backgroundColor: "currentColor" }, uo = { backgroundColor: "transparent" }, fo = {
	Image: "var(--svg)",
	Repeat: "no-repeat",
	Size: "100% 100%"
}, po = {
	webkitMask: lo,
	mask: lo,
	background: uo
};
for (let e in po) {
	let t = po[e];
	for (let n in fo) t[e + n] = fo[n];
}
var mo = {};
["horizontal", "vertical"].forEach((e) => {
	let t = e.slice(0, 1) + "Flip";
	mo[e + "-flip"] = t, mo[e.slice(0, 1) + "-flip"] = t, mo[e + "Flip"] = t;
});
function ho(e) {
	return e + (e.match(/^[-0-9.]+$/) ? "px" : "");
}
var go = (e, t) => {
	let n = Qa(oo, t), i = { ...so }, a = t.mode || "svg", o = {}, s = t.style, c = typeof s == "object" && !(s instanceof Array) ? s : {};
	for (let e in t) {
		let r = t[e];
		if (r !== void 0) switch (e) {
			case "icon":
			case "style":
			case "onLoad":
			case "mode":
			case "ssr":
			case "customise": break;
			case "inline":
			case "hFlip":
			case "vFlip":
				n[e] = r === !0 || r === "true" || r === 1;
				break;
			case "flip": break;
			case "color":
				o.color = r;
				break;
			case "rotate":
				typeof r == "string" ? n[e] = to(r) : typeof r == "number" && (n[e] = r);
				break;
			case "ariaHidden":
			case "aria-hidden":
				r !== !0 && r !== "true" && delete i["aria-hidden"];
				break;
			default: {
				let t = mo[e];
				t ? (r === !0 || r === "true" || r === 1) && (n[t] = !0) : oo[e] === void 0 && (i[e] = r);
			}
		}
	}
	typeof t.flip == "string" && eo(n, t.flip);
	let l = ma(e, n), u = l.attributes;
	if (n.inline && (o.verticalAlign = "-0.125em"), a === "svg") return i.style = {
		...o,
		...c
	}, Object.assign(i, u), i.innerHTML = va(l.body), r("svg", i);
	let { body: d, width: f, height: p } = e, m = a === "mask" || a !== "bg" && d.indexOf("currentColor") !== -1, h = no(d, {
		...u,
		width: f + "",
		height: p + ""
	});
	return i.style = {
		...o,
		"--svg": ao(h),
		width: ho(u.width),
		height: ho(u.height),
		...co,
		...m ? lo : uo,
		...c
	}, r("span", i);
};
if (ta(!0), ba("", ja), typeof document < "u" && typeof window < "u") {
	let e = window;
	if (e.IconifyPreload !== void 0) {
		let t = e.IconifyPreload, n = "Invalid IconifyPreload syntax.";
		typeof t == "object" && t && (t instanceof Array ? t : [t]).forEach((e) => {
			try {
				(typeof e != "object" || !e || e instanceof Array || typeof e.icons != "object" || typeof e.prefix != "string" || !ia(e)) && console.error(n);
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
				wa(e, r) || console.error(n);
			} catch {
				console.error(n);
			}
		}
	}
}
var _o = {
	...Bi,
	body: ""
};
n((e, { emit: t }) => {
	let n = l(null);
	function r() {
		n.value &&= (n.value.abort?.(), null);
	}
	let i = l(!!e.ssr), c = l(""), f = u(null);
	function p() {
		let i = e.icon;
		if (typeof i == "object" && i && typeof i.body == "string") return c.value = "", { data: i };
		let o;
		if (typeof i != "string" || (o = Fi(i, !1, !0)) === null) return null;
		let s = na(o);
		if (!s) {
			let e = n.value;
			return e && e.name === i || (s === null ? n.value = { name: i } : n.value = {
				name: i,
				abort: Za([o], m)
			}), null;
		}
		r(), c.value !== i && (c.value = i, a(() => {
			t("load", i);
		}));
		let l = e.customise;
		if (l) {
			s = Object.assign({}, s);
			let e = l(s.body, o.name, o.prefix, o.provider);
			typeof e == "string" && (s.body = e);
		}
		let u = ["iconify"];
		return o.prefix !== "" && u.push("iconify--" + o.prefix), o.provider !== "" && u.push("iconify--" + o.provider), {
			data: s,
			classes: u
		};
	}
	function m() {
		let e = p();
		e ? e.data !== f.value?.data && (f.value = e) : f.value = null;
	}
	return i.value ? m() : o(() => {
		i.value = !0, m();
	}), d(() => e.icon, m), s(r), () => {
		let t = f.value;
		if (!t) return go(_o, e);
		let n = e;
		return t.classes && (n = {
			...e,
			class: t.classes.join(" ")
		}), go({
			...Bi,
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
var vo = class e {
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
}, yo = z.proxy(vo), bo = z.proxy(O), xo = class {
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
		if (!t) throw new Le(`Layout ${e} not found`);
		return t;
	}
	getOptions() {
		return this.options;
	}
	getCurrent() {
		return this.currendId ? this.get(this.currendId) : null;
	}
	setCurrent(e) {
		this.currendId = e, bo.emit("layout:change", e);
	}
	setOptions(e = {}) {
		this.options = e, bo.emit("layout:set-options", e);
	}
}, So = class {
	id;
	aliases;
	order;
	async register() {}
	async load() {}
	async boot() {}
	async shutdown() {}
}, Co = Ct(We, "WeakMap");
function wo(e, t) {
	for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
	return e;
}
var To = "\\ud800-\\udfff", Eo = "\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff", Do = "\\u2700-\\u27bf", Oo = "a-z\\xdf-\\xf6\\xf8-\\xff", ko = "\\xac\\xb1\\xd7\\xf7", Ao = "\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf", jo = "\\u2000-\\u206f", Mo = " \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000", No = "A-Z\\xc0-\\xd6\\xd8-\\xde", Po = "\\ufe0e\\ufe0f", Fo = ko + Ao + jo + Mo, Io = "['’]", Lo = "[" + Fo + "]", Ro = "[" + Eo + "]", zo = "\\d+", Bo = "[" + Do + "]", Vo = "[" + Oo + "]", Ho = "[^" + To + Fo + zo + Do + Oo + No + "]", Uo = "(?:" + Ro + "|\\ud83c[\\udffb-\\udfff])", Wo = "[^" + To + "]", Go = "(?:\\ud83c[\\udde6-\\uddff]){2}", Ko = "[\\ud800-\\udbff][\\udc00-\\udfff]", qo = "[" + No + "]", Jo = "\\u200d", Yo = "(?:" + Vo + "|" + Ho + ")", Xo = "(?:" + qo + "|" + Ho + ")", Zo = "(?:" + Io + "(?:d|ll|m|re|s|t|ve))?", Qo = "(?:" + Io + "(?:D|LL|M|RE|S|T|VE))?", $o = Uo + "?", es = "[" + Po + "]?", ts = "(?:" + Jo + "(?:" + [
	Wo,
	Go,
	Ko
].join("|") + ")" + es + $o + ")*", ns = "\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])", rs = "\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])", is = es + $o + ts, as = "(?:" + [
	Bo,
	Go,
	Ko
].join("|") + ")" + is;
RegExp([
	qo + "?" + Vo + "+" + Zo + "(?=" + [
		Lo,
		qo,
		"$"
	].join("|") + ")",
	Xo + "+" + Qo + "(?=" + [
		Lo,
		qo + Yo,
		"$"
	].join("|") + ")",
	qo + "?" + Yo + "+" + Zo,
	qo + "+" + Qo,
	rs,
	ns,
	zo,
	as
].join("|"), "g");
var os = 200;
function ss(e) {
	var t = this.__data__ = new Wt(e);
	this.size = t.size;
}
ss.prototype.clear = function() {
	this.__data__ = new Wt(), this.size = 0;
}, ss.prototype.delete = function(e) {
	var t = this.__data__, n = t.delete(e);
	return this.size = t.size, n;
}, ss.prototype.get = function(e) {
	return this.__data__.get(e);
}, ss.prototype.has = function(e) {
	return this.__data__.has(e);
}, ss.prototype.set = function(e, t) {
	var n = this.__data__;
	if (n instanceof Wt) {
		var r = n.__data__;
		if (!Gt || r.length < os - 1) return r.push([e, t]), this.size = ++n.size, this;
		n = this.__data__ = new Jt(r);
	}
	return n.set(e, t), this.size = n.size, this;
};
function cs(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
		var o = e[n];
		t(o, n, e) && (a[i++] = o);
	}
	return a;
}
function ls() {
	return [];
}
var us = Object.prototype.propertyIsEnumerable, ds = Object.getOwnPropertySymbols, fs = ds ? function(e) {
	return e == null ? [] : (e = Object(e), cs(ds(e), function(t) {
		return us.call(e, t);
	}));
} : ls;
function ps(e, t, n) {
	var r = t(e);
	return kt(e) ? r : wo(r, n(e));
}
function ms(e) {
	return ps(e, Jr, fs);
}
var hs = Ct(We, "DataView"), gs = Ct(We, "Promise"), _s = Ct(We, "Set"), vs = "[object Map]", ys = "[object Object]", bs = "[object Promise]", xs = "[object Set]", Ss = "[object WeakMap]", Cs = "[object DataView]", ws = pt(hs), Ts = pt(Gt), Es = pt(gs), Ds = pt(_s), Os = pt(Co), ks = nt;
(hs && ks(new hs(/* @__PURE__ */ new ArrayBuffer(1))) != Cs || Gt && ks(new Gt()) != vs || gs && ks(gs.resolve()) != bs || _s && ks(new _s()) != xs || Co && ks(new Co()) != Ss) && (ks = function(e) {
	var t = nt(e), n = t == ys ? e.constructor : void 0, r = n ? pt(n) : "";
	if (r) switch (r) {
		case ws: return Cs;
		case Ts: return vs;
		case Es: return bs;
		case Ds: return xs;
		case Os: return Ss;
	}
	return t;
});
var As = ks, js = We.Uint8Array, Ms = "__lodash_hash_undefined__";
function Ns(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.__data__ = new Jt(); ++t < n;) this.add(e[t]);
}
Ns.prototype.add = Ns.prototype.push = function(e) {
	return this.__data__.set(e, Ms), this;
}, Ns.prototype.has = function(e) {
	return this.__data__.has(e);
};
function Ps(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r;) if (t(e[n], n, e)) return !0;
	return !1;
}
function Fs(e, t) {
	return e.has(t);
}
var Is = 1, Ls = 2;
function Rs(e, t, n, r, i, a) {
	var o = n & Is, s = e.length, c = t.length;
	if (s != c && !(o && c > s)) return !1;
	var l = a.get(e), u = a.get(t);
	if (l && u) return l == t && u == e;
	var d = -1, f = !0, p = n & Ls ? new Ns() : void 0;
	for (a.set(e, t), a.set(t, e); ++d < s;) {
		var m = e[d], h = t[d];
		if (r) var g = o ? r(h, m, d, t, e, a) : r(m, h, d, e, t, a);
		if (g !== void 0) {
			if (g) continue;
			f = !1;
			break;
		}
		if (p) {
			if (!Ps(t, function(e, t) {
				if (!Fs(p, t) && (m === e || i(m, e, n, r, a))) return p.push(t);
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
function zs(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e, r) {
		n[++t] = [r, e];
	}), n;
}
function Bs(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e) {
		n[++t] = e;
	}), n;
}
var Vs = 1, Hs = 2, Us = "[object Boolean]", Ws = "[object Date]", Gs = "[object Error]", Ks = "[object Map]", qs = "[object Number]", Js = "[object RegExp]", Ys = "[object Set]", Xs = "[object String]", Zs = "[object Symbol]", Qs = "[object ArrayBuffer]", $s = "[object DataView]", ec = Ge ? Ge.prototype : void 0, tc = ec ? ec.valueOf : void 0;
function nc(e, t, n, r, i, a, o) {
	switch (n) {
		case $s:
			if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
			e = e.buffer, t = t.buffer;
		case Qs: return !(e.byteLength != t.byteLength || !a(new js(e), new js(t)));
		case Us:
		case Ws:
		case qs: return Et(+e, +t);
		case Gs: return e.name == t.name && e.message == t.message;
		case Js:
		case Xs: return e == t + "";
		case Ks: var s = zs;
		case Ys:
			var c = r & Vs;
			if (s ||= Bs, e.size != t.size && !c) return !1;
			var l = o.get(e);
			if (l) return l == t;
			r |= Hs, o.set(e, t);
			var u = Rs(s(e), s(t), r, i, a, o);
			return o.delete(e), u;
		case Zs: if (tc) return tc.call(e) == tc.call(t);
	}
	return !1;
}
var rc = 1, ic = Object.prototype.hasOwnProperty;
function ac(e, t, n, r, i, a) {
	var o = n & rc, s = ms(e), c = s.length;
	if (c != ms(t).length && !o) return !1;
	for (var l = c; l--;) {
		var u = s[l];
		if (!(o ? u in t : ic.call(t, u))) return !1;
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
var oc = 1, sc = "[object Arguments]", cc = "[object Array]", lc = "[object Object]", uc = Object.prototype.hasOwnProperty;
function dc(e, t, n, r, i, a) {
	var o = kt(e), s = kt(t), c = o ? cc : As(e), l = s ? cc : As(t);
	c = c == sc ? lc : c, l = l == sc ? lc : l;
	var u = c == lc, d = l == lc, f = c == l;
	if (f && sr(e)) {
		if (!sr(t)) return !1;
		o = !0, u = !1;
	}
	if (f && !u) return a ||= new ss(), o || zr(e) ? Rs(e, t, n, r, i, a) : nc(e, t, c, n, r, i, a);
	if (!(n & oc)) {
		var p = u && uc.call(e, "__wrapped__"), m = d && uc.call(t, "__wrapped__");
		if (p || m) {
			var h = p ? e.value() : e, g = m ? t.value() : t;
			return a ||= new ss(), i(h, g, n, r, a);
		}
	}
	return f ? (a ||= new ss(), ac(e, t, n, r, i, a)) : !1;
}
function fc(e, t, n, r, i) {
	return e === t ? !0 : e == null || t == null || !At(e) && !At(t) ? e !== e && t !== t : dc(e, t, n, r, fc, i);
}
var pc = 1, mc = 2;
function hc(e, t, n, r) {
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
			var d = new ss();
			if (r) var f = r(l, u, c, e, t, d);
			if (!(f === void 0 ? fc(u, l, pc | mc, r, d) : f)) return !1;
		}
	}
	return !0;
}
function gc(e) {
	return e === e && !rt(e);
}
function _c(e) {
	for (var t = Jr(e), n = t.length; n--;) {
		var r = t[n], i = e[r];
		t[n] = [
			r,
			i,
			gc(i)
		];
	}
	return t;
}
function vc(e, t) {
	return function(n) {
		return n != null && n[e] === t && (t !== void 0 || e in Object(n));
	};
}
function yc(e) {
	var t = _c(e);
	return t.length == 1 && t[0][2] ? vc(t[0][0], t[0][1]) : function(n) {
		return n === e || hc(n, e, t);
	};
}
function bc(e, t) {
	return e != null && t in Object(e);
}
function xc(e, t) {
	return e != null && jn(e, t, bc);
}
var Sc = 1, Cc = 2;
function wc(e, t) {
	return Ft(e) && gc(t) ? vc(hn(e), t) : function(n) {
		var r = bn(n, e);
		return r === void 0 && r === t ? xc(n, e) : fc(t, r, Sc | Cc);
	};
}
function Tc(e) {
	return function(t) {
		return t?.[e];
	};
}
function Ec(e) {
	return function(t) {
		return yn(t, e);
	};
}
function Dc(e) {
	return Ft(e) ? Tc(hn(e)) : Ec(e);
}
function Oc(e) {
	return typeof e == "function" ? e : e == null ? Vn : typeof e == "object" ? kt(e) ? wc(e[0], e[1]) : yc(e) : Dc(e);
}
function kc(e) {
	return function(t, n, r) {
		for (var i = -1, a = Object(t), o = r(t), s = o.length; s--;) {
			var c = o[e ? s : ++i];
			if (n(a[c], c, a) === !1) break;
		}
		return t;
	};
}
var Ac = kc();
function jc(e, t) {
	return e && Ac(e, t, Jr);
}
function Mc(e, t) {
	return function(n, r) {
		if (n == null) return n;
		if (!$n(n)) return e(n, r);
		for (var i = n.length, a = t ? i : -1, o = Object(n); (t ? a-- : ++a < i) && r(o[a], a, o) !== !1;);
		return n;
	};
}
var Nc = Mc(jc);
function Pc(e, t) {
	var n = -1, r = $n(e) ? Array(e.length) : [];
	return Nc(e, function(e, i, a) {
		r[++n] = t(e, i, a);
	}), r;
}
function Fc(e, t) {
	var n = e.length;
	for (e.sort(t); n--;) e[n] = e[n].value;
	return e;
}
function Ic(e, t) {
	if (e !== t) {
		var n = e !== void 0, r = e === null, i = e === e, a = Mt(e), o = t !== void 0, s = t === null, c = t === t, l = Mt(t);
		if (!s && !l && !a && e > t || a && o && c && !s && !l || r && o && c || !n && c || !i) return 1;
		if (!r && !a && !l && e < t || l && n && i && !r && !a || s && n && i || !o && i || !c) return -1;
	}
	return 0;
}
function Lc(e, t, n) {
	for (var r = -1, i = e.criteria, a = t.criteria, o = i.length, s = n.length; ++r < o;) {
		var c = Ic(i[r], a[r]);
		if (c) return r >= s ? c : c * (n[r] == "desc" ? -1 : 1);
	}
	return e.index - t.index;
}
function Rc(e, t, n) {
	t = t.length ? rn(t, function(e) {
		return kt(e) ? function(t) {
			return yn(t, e.length === 1 ? e[0] : e);
		} : e;
	}) : [Vn];
	var r = -1;
	return t = rn(t, Nr(Oc)), Fc(Pc(e, function(e, n, i) {
		return {
			criteria: rn(t, function(t) {
				return t(e);
			}),
			index: ++r,
			value: e
		};
	}), function(e, t) {
		return Lc(e, t, n);
	});
}
function zc(e, t, n, r) {
	return e == null ? [] : (kt(t) || (t = t == null ? [] : [t]), n = r ? void 0 : n, kt(n) || (n = n == null ? [] : [n]), Rc(e, t, n));
}
var Bc = class {
	static __container_entry_key = "LifecycleService";
	hooks;
	logger;
	debug = !1;
	constructor(e = {}) {
		this.debug = e.debug ?? this.debug, this.hooks = e.hooks ?? /* @__PURE__ */ new Map(), this.logger = e.logger ?? new vo(), e.onError && (this.onError = e.onError);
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
		return t = zc(t, ["order"], ["asc"]), t;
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
			let t = () => n[e](), [r] = await Ie(() => t());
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
		let n = new So();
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
}, Vc = class extends Bc {
	addImports(e) {
		let t = [];
		for (let [n, r] of Object.entries(e)) {
			let e = new (r.default || r)();
			e.id = e.id || n, t.push(e);
		}
		t.forEach((e) => this.add(e));
	}
}, Hc = class e {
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
}, Uc = class {
	static __container_entry_key = "MenuService";
	items = /* @__PURE__ */ new Map();
	add(...e) {
		for (let t of e) t.id ||= JSON.stringify(t), this.items.set(t.id, Hc.from(t));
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
}, Wc = class {
	static __container_entry_key = "RouterClientService";
	vueRouter;
	constructor(e = {}) {
		let t = e.ssr ?? !1, n = p({
			history: t ? f() : m(),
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
			typeof d == "function" && u.push(d), Array.isArray(d) && u.push(...d), e.layout && typeof e.layout == "string" && _n(l, "meta.layout", e.layout), e.layout && typeof e.layout == "function" && _n(l, "meta.layout", e.layout(l)), u.length && (l.beforeEnter = u), e.transform && e.transform(l), i.push(l);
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
}, Gc = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope, Gc && window.document, Gc && window.navigator, Gc && window.location;
function Kc(e) {
	return Ni.get("http.cookie.prefix", "") + e;
}
function qc(e, n) {
	let r = Kc(e), i = l(null), a = document.cookie.split("; ").find((e) => e.startsWith(r + "="));
	return a && (i.value = a.split("=")[1]), t({
		get: () => i.value,
		set: (e) => {
			i.value = e;
			let t = [`${r}=${e}`, `path=${n?.path || "/"}`];
			n?.maxAge && t.push(`max-age=${n.maxAge}`), n?.expires && t.push(`expires=${n.expires.toUTCString()}`), n?.httpOnly && t.push("HttpOnly"), n?.secure && t.push("Secure"), n?.sameSite && t.push(`SameSite=${n.sameSite}`), n?.domain && t.push(`Domain=${n.domain}`), n?.priority && t.push(`Priority=${n.priority}`), n?.partitioned && t.push("Partitioned"), document.cookie = t.join("; ");
		}
	});
}
function Jc(e, n) {
	let r = z.get("cookies")[e] || null;
	return t({
		get() {
			return r;
		},
		set() {
			throw Error("Cannot set cookie on server side");
		}
	});
}
function Yc(e, n) {
	let r = "window" in globalThis && "document" in globalThis ? qc(e, n) : Jc(e, n);
	return t({
		get: () => {
			let e = r.value;
			return e == null ? n?.default ? n.default() : null : n?.parse ? n.parse(e) : e;
		},
		set: (e) => {
			r.value = n?.serialize ? n.serialize(e) : e;
		}
	});
}
function Xc(e) {
	if ("window" in globalThis && "document" in globalThis) {
		let t = Kc(e), n = document.cookie.split("; ").find((e) => e.startsWith(t + "="));
		return n ? n.split("=")[1] : null;
	}
	return z.get("cookies")[e] || null;
}
function Zc() {
	return Xc("dark_mode") === "true";
}
var Qc = z.proxy(Ve), $c = /* @__PURE__ */ T({
	BASE64_REGEX: () => Hl,
	BIC_REGEX: () => Ul,
	CUID2_REGEX: () => Wl,
	DECIMAL_REGEX: () => Gl,
	DIGITS_REGEX: () => Kl,
	DOMAIN_REGEX: () => ql,
	EMAIL_REGEX: () => Jl,
	EMOJI_REGEX: () => Yl,
	HEXADECIMAL_REGEX: () => Xl,
	HEX_COLOR_REGEX: () => Zl,
	IMEI_REGEX: () => Ql,
	IPV4_REGEX: () => $l,
	IPV6_REGEX: () => eu,
	IP_REGEX: () => tu,
	ISO_DATE_REGEX: () => nu,
	ISO_DATE_TIME_REGEX: () => ru,
	ISO_DATE_TIME_SECOND_REGEX: () => iu,
	ISO_TIMESTAMP_REGEX: () => su,
	ISO_TIME_REGEX: () => au,
	ISO_TIME_SECOND_REGEX: () => ou,
	ISO_WEEK_REGEX: () => cu,
	ISRC_REGEX: () => uu,
	JWS_COMPACT_REGEX: () => lu,
	KSUID_REGEX: () => du,
	MAC48_REGEX: () => fu,
	MAC64_REGEX: () => pu,
	MAC_REGEX: () => mu,
	NANO_ID_REGEX: () => hu,
	OCTAL_REGEX: () => gu,
	RFC_EMAIL_REGEX: () => _u,
	SLUG_REGEX: () => vu,
	ULID_REGEX: () => yu,
	UUID_REGEX: () => bu,
	ValiError: () => Ll,
	_addIssue: () => H,
	_cloneDataset: () => _l,
	_formatCase: () => vl,
	_getByteCount: () => bl,
	_getCodePointCount: () => xl,
	_getGraphemeCount: () => Cl,
	_getLastMetadata: () => wl,
	_getWordCount: () => El,
	_isLuhnAlgo: () => Ol,
	_isSameValueZero: () => kl,
	_isValidObjectKey: () => Al,
	_isValueMatch: () => jl,
	_joinExpects: () => U,
	_standardSchema: () => W,
	_stringify: () => V,
	any: () => Ep,
	args: () => zl,
	argsAsync: () => Bl,
	array: () => Dp,
	arrayAsync: () => Op,
	assert: () => op,
	awaitAsync: () => Vl,
	base64: () => xu,
	bic: () => Su,
	bigint: () => kp,
	blob: () => Ap,
	boolean: () => jp,
	brand: () => Cu,
	bytes: () => wu,
	cache: () => cp,
	cacheAsync: () => lp,
	check: () => Tu,
	checkAsync: () => Eu,
	checkItems: () => Du,
	checkItemsAsync: () => Ou,
	codePoints: () => ku,
	config: () => up,
	creditCard: () => Nu,
	cuid2: () => Pu,
	custom: () => Mp,
	customAsync: () => Np,
	date: () => Pp,
	decimal: () => Fu,
	deleteGlobalConfig: () => il,
	deleteGlobalMessage: () => cl,
	deleteSchemaMessage: () => fl,
	deleteSpecificMessage: () => gl,
	description: () => Iu,
	digits: () => Lu,
	domain: () => Ru,
	email: () => zu,
	emoji: () => Bu,
	empty: () => Vu,
	endsWith: () => Hu,
	entries: () => Uu,
	entriesFromList: () => Ml,
	entriesFromObjects: () => Nl,
	enum: () => Fp,
	enum_: () => Fp,
	everyItem: () => Wu,
	exactOptional: () => Ip,
	exactOptionalAsync: () => Lp,
	examples: () => Gu,
	excludes: () => Ku,
	fallback: () => fp,
	fallbackAsync: () => pp,
	file: () => Rp,
	filterItems: () => qu,
	findItem: () => Ju,
	finite: () => Yu,
	flatten: () => mp,
	flavor: () => Xu,
	forward: () => hp,
	forwardAsync: () => gp,
	function: () => zp,
	function_: () => zp,
	getDefault: () => K,
	getDefaults: () => _p,
	getDefaultsAsync: () => vp,
	getDescription: () => yp,
	getDotPath: () => Pl,
	getExamples: () => bp,
	getFallback: () => dp,
	getFallbacks: () => xp,
	getFallbacksAsync: () => Sp,
	getGlobalConfig: () => rl,
	getGlobalMessage: () => sl,
	getMetadata: () => Cp,
	getSchemaMessage: () => dl,
	getSpecificMessage: () => hl,
	getTitle: () => wp,
	graphemes: () => Zu,
	gtValue: () => Qu,
	guard: () => $u,
	hash: () => td,
	hexColor: () => rd,
	hexadecimal: () => nd,
	imei: () => id,
	includes: () => ad,
	instance: () => Bp,
	integer: () => od,
	intersect: () => Hp,
	intersectAsync: () => Up,
	ip: () => sd,
	ipv4: () => cd,
	ipv6: () => ld,
	is: () => Tp,
	isOfKind: () => Fl,
	isOfType: () => Il,
	isValiError: () => Rl,
	isbn: () => hd,
	isoDate: () => _d,
	isoDateTime: () => vd,
	isoDateTimeSecond: () => yd,
	isoTime: () => bd,
	isoTimeSecond: () => xd,
	isoTimestamp: () => Sd,
	isoWeek: () => Cd,
	isrc: () => gd,
	jwsCompact: () => wd,
	keyof: () => Wm,
	ksuid: () => Td,
	lazy: () => Wp,
	lazyAsync: () => Gp,
	length: () => Ed,
	literal: () => Kp,
	looseObject: () => qp,
	looseObjectAsync: () => Jp,
	looseTuple: () => Yp,
	looseTupleAsync: () => Xp,
	ltValue: () => Dd,
	mac: () => Od,
	mac48: () => kd,
	mac64: () => Ad,
	map: () => Zp,
	mapAsync: () => Qp,
	mapItems: () => jd,
	maxBytes: () => Md,
	maxCodePoints: () => Nd,
	maxEntries: () => Pd,
	maxGraphemes: () => Fd,
	maxLength: () => Id,
	maxSize: () => Ld,
	maxValue: () => Rd,
	maxWords: () => zd,
	message: () => Gm,
	metadata: () => Bd,
	mimeType: () => Vd,
	minBytes: () => Hd,
	minCodePoints: () => Ud,
	minEntries: () => Wd,
	minGraphemes: () => Gd,
	minLength: () => Kd,
	minSize: () => qd,
	minValue: () => Jd,
	minWords: () => Yd,
	multipleOf: () => Xd,
	nan: () => $p,
	nanoid: () => Zd,
	never: () => em,
	nonEmpty: () => Qd,
	nonNullable: () => tm,
	nonNullableAsync: () => nm,
	nonNullish: () => rm,
	nonNullishAsync: () => im,
	nonOptional: () => am,
	nonOptionalAsync: () => om,
	normalize: () => $d,
	notBytes: () => ef,
	notCodePoints: () => tf,
	notEntries: () => nf,
	notGraphemes: () => rf,
	notLength: () => af,
	notSize: () => of,
	notValue: () => sf,
	notValues: () => cf,
	notWords: () => lf,
	null: () => sm,
	null_: () => sm,
	nullable: () => cm,
	nullableAsync: () => lm,
	nullish: () => um,
	nullishAsync: () => dm,
	number: () => fm,
	object: () => pm,
	objectAsync: () => mm,
	objectWithRest: () => hm,
	objectWithRestAsync: () => gm,
	octal: () => uf,
	omit: () => Km,
	optional: () => _m,
	optionalAsync: () => vm,
	parse: () => qm,
	parseAsync: () => Jm,
	parseBoolean: () => pf,
	parseJson: () => mf,
	parser: () => Ym,
	parserAsync: () => Xm,
	partial: () => Zm,
	partialAsync: () => Qm,
	partialCheck: () => gf,
	partialCheckAsync: () => _f,
	pick: () => $m,
	picklist: () => ym,
	pipe: () => eh,
	pipeAsync: () => th,
	promise: () => bm,
	rawCheck: () => vf,
	rawCheckAsync: () => yf,
	rawTransform: () => bf,
	rawTransformAsync: () => xf,
	readonly: () => Sf,
	record: () => xm,
	recordAsync: () => Sm,
	reduceItems: () => Cf,
	regex: () => wf,
	required: () => nh,
	requiredAsync: () => rh,
	returns: () => Tf,
	returnsAsync: () => Ef,
	rfcEmail: () => Df,
	safeInteger: () => Of,
	safeParse: () => ih,
	safeParseAsync: () => ah,
	safeParser: () => oh,
	safeParserAsync: () => sh,
	set: () => Cm,
	setAsync: () => wm,
	setGlobalConfig: () => nl,
	setGlobalMessage: () => ol,
	setSchemaMessage: () => ul,
	setSpecificMessage: () => ml,
	size: () => kf,
	slug: () => Af,
	someItem: () => jf,
	sortItems: () => Mf,
	startsWith: () => Nf,
	strictObject: () => Tm,
	strictObjectAsync: () => Em,
	strictTuple: () => Dm,
	strictTupleAsync: () => Om,
	string: () => q,
	stringifyJson: () => Pf,
	summarize: () => ch,
	symbol: () => km,
	title: () => Ff,
	toBigint: () => If,
	toBoolean: () => Lf,
	toCamelCase: () => Rf,
	toDate: () => zf,
	toKebabCase: () => Bf,
	toLowerCase: () => Vf,
	toMaxValue: () => Hf,
	toMinValue: () => Uf,
	toNumber: () => Wf,
	toPascalCase: () => Gf,
	toSnakeCase: () => Kf,
	toString: () => qf,
	toUpperCase: () => Jf,
	transform: () => G,
	transformAsync: () => Yf,
	trim: () => Xf,
	trimEnd: () => Zf,
	trimStart: () => Qf,
	tuple: () => Am,
	tupleAsync: () => jm,
	tupleWithRest: () => Mm,
	tupleWithRestAsync: () => Nm,
	ulid: () => $f,
	undefined: () => Pm,
	undefined_: () => Pm,
	undefinedable: () => Fm,
	undefinedableAsync: () => Im,
	union: () => Rm,
	unionAsync: () => zm,
	unknown: () => Bm,
	unwrap: () => lh,
	url: () => ep,
	uuid: () => tp,
	value: () => np,
	values: () => rp,
	variant: () => Vm,
	variantAsync: () => Hm,
	void: () => Um,
	void_: () => Um,
	words: () => ip
}), el, tl = {
	lang: void 0,
	message: void 0,
	abortEarly: void 0,
	abortPipeEarly: void 0
};
function nl(e) {
	el = {
		...el,
		...e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function rl(e) {
	return !e && !el ? tl : {
		lang: e?.lang ?? el?.lang,
		message: e?.message,
		abortEarly: e?.abortEarly ?? el?.abortEarly,
		abortPipeEarly: e?.abortPipeEarly ?? el?.abortPipeEarly
	};
}
function il() {
	el = void 0;
}
var al;
function ol(e, t) {
	al ||= /* @__PURE__ */ new Map(), al.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function sl(e) {
	return al?.get(e);
}
function cl(e) {
	al?.delete(e);
}
var ll;
function ul(e, t) {
	ll ||= /* @__PURE__ */ new Map(), ll.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function dl(e) {
	return ll?.get(e);
}
function fl(e) {
	ll?.delete(e);
}
var pl;
function ml(e, t, n) {
	pl ||= /* @__PURE__ */ new Map(), pl.get(e) || pl.set(e, /* @__PURE__ */ new Map()), pl.get(e).set(n, t);
}
/* @__NO_SIDE_EFFECTS__ */
function hl(e, t) {
	return pl?.get(e)?.get(t);
}
function gl(e, t) {
	pl?.get(e)?.delete(t);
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
	}, l = e.kind === "schema", u = i?.message ?? e.message ?? /* @__PURE__ */ hl(e.reference, c.lang) ?? (l ? /* @__PURE__ */ dl(c.lang) : null) ?? r.message ?? /* @__PURE__ */ sl(c.lang);
	u !== void 0 && (c.message = typeof u == "function" ? u(c) : u), l && (n.typed = !1), n.issues ? n.issues.push(c) : n.issues = [c];
}
/* @__NO_SIDE_EFFECTS__ */
function _l(e) {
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
function vl(e, t, n, r) {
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
var yl;
/* @__NO_SIDE_EFFECTS__ */
function bl(e) {
	return yl ||= new TextEncoder(), yl.encode(e).length;
}
/* @__NO_SIDE_EFFECTS__ */
function xl(e) {
	let t = e.length, n = e.length - 1;
	for (let r = 0; r < n;) e.codePointAt(r) <= 65535 ? r++ : (r += 2, t--);
	return t;
}
var Sl;
/* @__NO_SIDE_EFFECTS__ */
function Cl(e) {
	Sl ||= new Intl.Segmenter();
	let t = Sl.segment(e), n = 0;
	for (let e of t) n++;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function wl(e, t) {
	if ("pipe" in e) {
		let n = [];
		for (let r = e.pipe.length - 1; r >= 0; r--) {
			let i = e.pipe[r];
			if (i.kind === "schema" && "pipe" in i) n.push(i);
			else if (i.kind === "metadata" && i.type === t) return i[t];
		}
		for (let e of n) {
			let n = /* @__PURE__ */ wl(e, t);
			if (n !== void 0) return n;
		}
	}
}
var Tl;
/* @__NO_SIDE_EFFECTS__ */
function El(e, t) {
	Tl ||= /* @__PURE__ */ new Map();
	let n = String(e), r = Tl.get(n);
	r || (r = new Intl.Segmenter(e, { granularity: "word" }), Tl.set(n, r));
	let i = r.segment(t), a = 0;
	for (let e of i) e.isWordLike && a++;
	return a;
}
var Dl = /\D/gu;
/* @__NO_SIDE_EFFECTS__ */
function Ol(e) {
	let t = e.replace(Dl, ""), n = t.length, r = 1, i = 0;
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
function kl(e, t) {
	return e === t || Number.isNaN(e) && Number.isNaN(t);
}
/* @__NO_SIDE_EFFECTS__ */
function Al(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) && t !== "__proto__" && t !== "prototype" && t !== "constructor";
}
/* @__NO_SIDE_EFFECTS__ */
function jl(e, t) {
	return Number.isNaN(e) && Number.isNaN(t) || e <= t && e >= t;
}
/* @__NO_SIDE_EFFECTS__ */
function U(e, t) {
	let n = [...new Set(e)];
	return n.length > 1 ? `(${n.join(` ${t} `)})` : n[0] ?? "never";
}
function W(e) {
	return e["~standard"] = {
		version: 1,
		vendor: "valibot",
		validate: (t) => e["~run"]({ value: t }, /* @__PURE__ */ rl())
	}, e;
}
/* @__NO_SIDE_EFFECTS__ */
function Ml(e, t) {
	let n = {};
	for (let r of e) n[r] = t;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function Nl(e) {
	let t = {};
	for (let n of e) Object.assign(t, n.entries);
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function Pl(e) {
	if (e.path) {
		let t = "";
		for (let n of e.path) if (typeof n.key == "string" || typeof n.key == "number") t += t ? `.${n.key}` : n.key;
		else return null;
		return t;
	}
	return null;
}
/* @__NO_SIDE_EFFECTS__ */
function Fl(e, t) {
	return t.kind === e;
}
/* @__NO_SIDE_EFFECTS__ */
function Il(e, t) {
	return t.type === e;
}
var Ll = class extends Error {
	constructor(e) {
		super(e[0].message), this.name = "ValiError", this.issues = e;
	}
};
/* @__NO_SIDE_EFFECTS__ */
function Rl(e) {
	return e instanceof Ll;
}
/* @__NO_SIDE_EFFECTS__ */
function zl(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: zl,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: e }, t);
				if (r.issues) throw new Ll(r.issues);
				return n(...r.value);
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bl(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: Bl,
		async: !1,
		schema: e,
		"~run"(t, n) {
			let r = t.value;
			return t.value = async (...t) => {
				let i = await e["~run"]({ value: t }, n);
				if (i.issues) throw new Ll(i.issues);
				return r(...i.value);
			}, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vl() {
	return {
		kind: "transformation",
		type: "await",
		reference: Vl,
		async: !0,
		async "~run"(e) {
			return e.value = await e.value, e;
		}
	};
}
var Hl = /^(?:[\da-z+/]{4})*(?:[\da-z+/]{2}==|[\da-z+/]{3}=)?$/iu, Ul = /^[A-Z]{6}(?!00)[\dA-Z]{2}(?:[\dA-Z]{3})?$/u, Wl = /^[a-z][\da-z]*$/u, Gl = /^[+-]?(?:\d*\.)?\d+$/u, Kl = /^\d+$/u, ql = /^(?=.{1,253}$)(?:(?![Xx][Nn]--)[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/u, Jl = /^[\w+-]+(?:\.[\w+-]+)*@[\da-zA-Z]+(?:[.-][\da-zA-Z]+)*\.[a-zA-Z]{2,}$/u, Yl = /^(?:[\u{1F1E6}-\u{1F1FF}]{2}|\u{1F3F4}[\u{E0061}-\u{E007A}]{2}[\u{E0030}-\u{E0039}\u{E0061}-\u{E007A}]{1,3}\u{E007F}|(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation})(?:\u200D(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation}))*)+$/u, Xl = /^(?:0[hx])?[\da-fA-F]+$/u, Zl = /^#(?:[\da-fA-F]{3,4}|[\da-fA-F]{6}|[\da-fA-F]{8})$/u, Ql = /^\d{15}$|^\d{2}-\d{6}-\d{6}-\d$/u, $l = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$/u, eu = /^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, tu = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$|^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, nu = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])$/u, ru = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3]):[0-5]\d$/u, iu = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, au = /^(?:0\d|1\d|2[0-3]):[0-5]\d$/u, ou = /^(?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, su = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}(?:\.\d{1,9})?(?:Z| ?[+-](?:0\d|1\d|2[0-3])(?::?[0-5]\d)?)$/u, cu = /^\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])$/u, lu = /^(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?$/u, uu = /^(?:[A-Z]{2}[A-Z\d]{3}\d{7}|[A-Z]{2}-[A-Z\d]{3}-\d{2}-\d{5})$/u, du = /^[a-zA-Z0-9]{27}$/u, fu = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$/u, pu = /^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, mu = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$|^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, hu = /^[\w-]+$/u, gu = /^(?:0o)?[0-7]+$/u, _u = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, vu = /^[\da-z]+(?:[-_][\da-z]+)*$/u, yu = /^[0-7][\da-hjkmnp-tv-zA-HJKMNP-TV-Z]{25}$/u, bu = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;
/* @__NO_SIDE_EFFECTS__ */
function xu(e) {
	return {
		kind: "validation",
		type: "base64",
		reference: xu,
		async: !1,
		expects: null,
		requirement: Hl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "Base64", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Su(e) {
	return {
		kind: "validation",
		type: "bic",
		reference: Su,
		async: !1,
		expects: null,
		requirement: Ul,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "BIC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Cu(e) {
	return {
		kind: "transformation",
		type: "brand",
		reference: Cu,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wu(e, t) {
	return {
		kind: "validation",
		type: "bytes",
		reference: wu,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ bl(e.value);
				n !== this.requirement && H(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Tu(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: Tu,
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
function Eu(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: Eu,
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
function Du(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: Du,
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
function Ou(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: Ou,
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
function ku(e, t) {
	return {
		kind: "validation",
		type: "code_points",
		reference: ku,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ xl(e.value);
				n !== this.requirement && H(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var Au = /^(?:\d{13,19}|\d{4}(?: \d{3,6}){2,4}|\d{4}(?:-\d{3,6}){2,4})$/u, ju = /[- ]/gu, Mu = [
	/^3[47]\d{13}$/u,
	/^3(?:0[0-5]|[68]\d)\d{11,13}$/u,
	/^6(?:011|5\d{2})\d{12,15}$/u,
	/^(?:2131|1800|35\d{3})\d{11}$/u,
	/^(?:5[1-5]\d{2}|222\d|22[3-9]\d|2[3-6]\d{2}|27[01]\d|2720)\d{12}$/u,
	/^(?:6[27]\d{14,17}|81\d{14,17})$/u,
	/^4\d{12}(?:\d{3,6})?$/u
];
/* @__NO_SIDE_EFFECTS__ */
function Nu(e) {
	return {
		kind: "validation",
		type: "credit_card",
		reference: Nu,
		async: !1,
		expects: null,
		requirement(e) {
			let t;
			return Au.test(e) && (t = e.replace(ju, "")) && Mu.some((e) => e.test(t)) && /* @__PURE__ */ Ol(t);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && H(this, "credit card", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Pu(e) {
	return {
		kind: "validation",
		type: "cuid2",
		reference: Pu,
		async: !1,
		expects: null,
		requirement: Wl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "Cuid2", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Fu(e) {
	return {
		kind: "validation",
		type: "decimal",
		reference: Fu,
		async: !1,
		expects: null,
		requirement: Gl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "decimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Iu(e) {
	return {
		kind: "metadata",
		type: "description",
		reference: Iu,
		description: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Lu(e) {
	return {
		kind: "validation",
		type: "digits",
		reference: Lu,
		async: !1,
		expects: null,
		requirement: Kl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "digits", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ru(e) {
	return {
		kind: "validation",
		type: "domain",
		reference: Ru,
		expects: null,
		async: !1,
		requirement: ql,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "domain", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zu(e) {
	return {
		kind: "validation",
		type: "email",
		reference: zu,
		expects: null,
		async: !1,
		requirement: Jl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bu(e) {
	return {
		kind: "validation",
		type: "emoji",
		reference: Bu,
		async: !1,
		expects: null,
		requirement: Yl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "emoji", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vu(e) {
	return {
		kind: "validation",
		type: "empty",
		reference: Vu,
		async: !1,
		expects: "0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length > 0 && H(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hu(e, t) {
	return {
		kind: "validation",
		type: "ends_with",
		reference: Hu,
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
function Uu(e, t) {
	return {
		kind: "validation",
		type: "entries",
		reference: Uu,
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
function Wu(e, t) {
	return {
		kind: "validation",
		type: "every_item",
		reference: Wu,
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
function Gu(e) {
	return {
		kind: "metadata",
		type: "examples",
		reference: Gu,
		examples: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ku(e, t) {
	let n = /* @__PURE__ */ V(e);
	return {
		kind: "validation",
		type: "excludes",
		reference: Ku,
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
function qu(e) {
	return {
		kind: "transformation",
		type: "filter_items",
		reference: qu,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.filter(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ju(e) {
	return {
		kind: "transformation",
		type: "find_item",
		reference: Ju,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.find(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yu(e) {
	return {
		kind: "validation",
		type: "finite",
		reference: Yu,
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
function Xu(e) {
	return {
		kind: "transformation",
		type: "flavor",
		reference: Xu,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zu(e, t) {
	return {
		kind: "validation",
		type: "graphemes",
		reference: Zu,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Cl(e.value);
				n !== this.requirement && H(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qu(e, t) {
	return {
		kind: "validation",
		type: "gt_value",
		reference: Qu,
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
function $u(e, t) {
	return {
		kind: "transformation",
		type: "guard",
		reference: $u,
		async: !1,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && (H(this, "input", e, t), e.typed = !1), e;
		}
	};
}
var ed = {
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
function td(e, t) {
	return {
		kind: "validation",
		type: "hash",
		reference: td,
		expects: null,
		async: !1,
		requirement: RegExp(e.map((e) => `^[a-fA-F0-9]{${ed[e]}}$`).join("|"), "u"),
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "hash", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function nd(e) {
	return {
		kind: "validation",
		type: "hexadecimal",
		reference: nd,
		async: !1,
		expects: null,
		requirement: Xl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "hexadecimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function rd(e) {
	return {
		kind: "validation",
		type: "hex_color",
		reference: rd,
		async: !1,
		expects: null,
		requirement: Zl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "hex color", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function id(e) {
	return {
		kind: "validation",
		type: "imei",
		reference: id,
		async: !1,
		expects: null,
		requirement(e) {
			return Ql.test(e) && /* @__PURE__ */ Ol(e);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && H(this, "IMEI", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ad(e, t) {
	let n = /* @__PURE__ */ V(e);
	return {
		kind: "validation",
		type: "includes",
		reference: ad,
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
function od(e) {
	return {
		kind: "validation",
		type: "integer",
		reference: od,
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
function sd(e) {
	return {
		kind: "validation",
		type: "ip",
		reference: sd,
		async: !1,
		expects: null,
		requirement: tu,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "IP", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function cd(e) {
	return {
		kind: "validation",
		type: "ipv4",
		reference: cd,
		async: !1,
		expects: null,
		requirement: $l,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "IPv4", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ld(e) {
	return {
		kind: "validation",
		type: "ipv6",
		reference: ld,
		async: !1,
		expects: null,
		requirement: eu,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "IPv6", e, t), e;
		}
	};
}
function ud(e) {
	let t = e.split("").map((e) => e === "X" ? 10 : parseInt(e)), n = 0;
	for (let e = 0; e < 10; e++) n += t[e] * (10 - e);
	return n % 11 == 0;
}
function dd(e) {
	let t = e.split("").map((e) => parseInt(e)), n = 0;
	for (let e = 0; e < 13; e++) n += t[e] * (e % 2 == 0 ? 1 : 3);
	return n % 10 == 0;
}
var fd = /[- ]/gu, pd = /^\d{9}[\dX]$/u, md = /^\d{13}$/u;
/* @__NO_SIDE_EFFECTS__ */
function hd(e) {
	return {
		kind: "validation",
		type: "isbn",
		reference: hd,
		async: !1,
		expects: null,
		requirement(e) {
			let t = e.replace(fd, "");
			return pd.test(t) ? ud(t) : md.test(t) ? dd(t) : !1;
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && H(this, "ISBN", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function gd(e) {
	return {
		kind: "validation",
		type: "isrc",
		reference: gd,
		async: !1,
		expects: null,
		requirement: uu,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "ISRC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _d(e) {
	return {
		kind: "validation",
		type: "iso_date",
		reference: _d,
		async: !1,
		expects: null,
		requirement: nu,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "date", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function vd(e) {
	return {
		kind: "validation",
		type: "iso_date_time",
		reference: vd,
		async: !1,
		expects: null,
		requirement: ru,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "date-time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function yd(e) {
	return {
		kind: "validation",
		type: "iso_date_time_second",
		reference: yd,
		async: !1,
		expects: null,
		requirement: iu,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "date-time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function bd(e) {
	return {
		kind: "validation",
		type: "iso_time",
		reference: bd,
		async: !1,
		expects: null,
		requirement: au,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xd(e) {
	return {
		kind: "validation",
		type: "iso_time_second",
		reference: xd,
		async: !1,
		expects: null,
		requirement: ou,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Sd(e) {
	return {
		kind: "validation",
		type: "iso_timestamp",
		reference: Sd,
		async: !1,
		expects: null,
		requirement: su,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "timestamp", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Cd(e) {
	return {
		kind: "validation",
		type: "iso_week",
		reference: Cd,
		async: !1,
		expects: null,
		requirement: cu,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "week", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wd(e) {
	return {
		kind: "validation",
		type: "jws_compact",
		reference: wd,
		async: !1,
		expects: null,
		requirement: lu,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "JWS compact", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Td(e) {
	return {
		kind: "validation",
		type: "ksuid",
		reference: Td,
		async: !1,
		expects: null,
		requirement: du,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "KSUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ed(e, t) {
	return {
		kind: "validation",
		type: "length",
		reference: Ed,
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
function Dd(e, t) {
	return {
		kind: "validation",
		type: "lt_value",
		reference: Dd,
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
function Od(e) {
	return {
		kind: "validation",
		type: "mac",
		reference: Od,
		async: !1,
		expects: null,
		requirement: mu,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function kd(e) {
	return {
		kind: "validation",
		type: "mac48",
		reference: kd,
		async: !1,
		expects: null,
		requirement: fu,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "48-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ad(e) {
	return {
		kind: "validation",
		type: "mac64",
		reference: Ad,
		async: !1,
		expects: null,
		requirement: pu,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "64-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function jd(e) {
	return {
		kind: "transformation",
		type: "map_items",
		reference: jd,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.map(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Md(e, t) {
	return {
		kind: "validation",
		type: "max_bytes",
		reference: Md,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ bl(e.value);
				n > this.requirement && H(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Nd(e, t) {
	return {
		kind: "validation",
		type: "max_code_points",
		reference: Nd,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ xl(e.value);
				n > this.requirement && H(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Pd(e, t) {
	return {
		kind: "validation",
		type: "max_entries",
		reference: Pd,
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
function Fd(e, t) {
	return {
		kind: "validation",
		type: "max_graphemes",
		reference: Fd,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Cl(e.value);
				n > this.requirement && H(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Id(e, t) {
	return {
		kind: "validation",
		type: "max_length",
		reference: Id,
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
function Ld(e, t) {
	return {
		kind: "validation",
		type: "max_size",
		reference: Ld,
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
function Rd(e, t) {
	return {
		kind: "validation",
		type: "max_value",
		reference: Rd,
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
function zd(e, t, n) {
	return {
		kind: "validation",
		type: "max_words",
		reference: zd,
		async: !1,
		expects: `<=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ El(this.locales, e.value);
				n > this.requirement && H(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bd(e) {
	return {
		kind: "metadata",
		type: "metadata",
		reference: Bd,
		metadata: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vd(e, t) {
	return {
		kind: "validation",
		type: "mime_type",
		reference: Vd,
		async: !1,
		expects: /* @__PURE__ */ U(e.map((e) => `"${e}"`), "|"),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.includes(e.value.type) && H(this, "MIME type", e, t, { received: `"${e.value.type}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hd(e, t) {
	return {
		kind: "validation",
		type: "min_bytes",
		reference: Hd,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ bl(e.value);
				n < this.requirement && H(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ud(e, t) {
	return {
		kind: "validation",
		type: "min_code_points",
		reference: Ud,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ xl(e.value);
				n < this.requirement && H(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wd(e, t) {
	return {
		kind: "validation",
		type: "min_entries",
		reference: Wd,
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
function Gd(e, t) {
	return {
		kind: "validation",
		type: "min_graphemes",
		reference: Gd,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Cl(e.value);
				n < this.requirement && H(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Kd(e, t) {
	return {
		kind: "validation",
		type: "min_length",
		reference: Kd,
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
function qd(e, t) {
	return {
		kind: "validation",
		type: "min_size",
		reference: qd,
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
function Jd(e, t) {
	return {
		kind: "validation",
		type: "min_value",
		reference: Jd,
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
function Yd(e, t, n) {
	return {
		kind: "validation",
		type: "min_words",
		reference: Yd,
		async: !1,
		expects: `>=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ El(this.locales, e.value);
				n < this.requirement && H(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xd(e, t) {
	return {
		kind: "validation",
		type: "multiple_of",
		reference: Xd,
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
function Zd(e) {
	return {
		kind: "validation",
		type: "nanoid",
		reference: Zd,
		async: !1,
		expects: null,
		requirement: hu,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "Nano ID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qd(e) {
	return {
		kind: "validation",
		type: "non_empty",
		reference: Qd,
		async: !1,
		expects: "!0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length === 0 && H(this, "length", e, t, { received: "0" }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $d(e) {
	return {
		kind: "transformation",
		type: "normalize",
		reference: $d,
		async: !1,
		form: e,
		"~run"(e) {
			return e.value = e.value.normalize(this.form), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ef(e, t) {
	return {
		kind: "validation",
		type: "not_bytes",
		reference: ef,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ bl(e.value);
				n === this.requirement && H(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function tf(e, t) {
	return {
		kind: "validation",
		type: "not_code_points",
		reference: tf,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ xl(e.value);
				n === this.requirement && H(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function nf(e, t) {
	return {
		kind: "validation",
		type: "not_entries",
		reference: nf,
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
function rf(e, t) {
	return {
		kind: "validation",
		type: "not_graphemes",
		reference: rf,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Cl(e.value);
				n === this.requirement && H(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function af(e, t) {
	return {
		kind: "validation",
		type: "not_length",
		reference: af,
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
function of(e, t) {
	return {
		kind: "validation",
		type: "not_size",
		reference: of,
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
function sf(e, t) {
	return {
		kind: "validation",
		type: "not_value",
		reference: sf,
		async: !1,
		expects: e instanceof Date ? `!${e.toJSON()}` : `!${/* @__PURE__ */ V(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && /* @__PURE__ */ jl(this.requirement, e.value) && H(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ V(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function cf(e, t) {
	return {
		kind: "validation",
		type: "not_values",
		reference: cf,
		async: !1,
		expects: `!${/* @__PURE__ */ U(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ V(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && this.requirement.some((t) => /* @__PURE__ */ jl(t, e.value)) && H(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ V(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function lf(e, t, n) {
	return {
		kind: "validation",
		type: "not_words",
		reference: lf,
		async: !1,
		expects: `!${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ El(this.locales, e.value);
				n === this.requirement && H(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function uf(e) {
	return {
		kind: "validation",
		type: "octal",
		reference: uf,
		async: !1,
		expects: null,
		requirement: gu,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "octal", e, t), e;
		}
	};
}
var df = [
	!0,
	1,
	"true",
	"1",
	"yes",
	"y",
	"on",
	"enabled"
], ff = [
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
function pf(e, t) {
	let n = (e) => typeof e == "string" ? e.toLowerCase() : e, r = e?.truthy ?? df, i = e?.falsy ?? ff, a = e?.truthy ? e.truthy.map(n) : df, o = e?.falsy ? e.falsy.map(n) : ff;
	return {
		kind: "transformation",
		type: "parse_boolean",
		reference: pf,
		expects: /* @__PURE__ */ U([...r, ...i].map(V), "|"),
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
function mf(e, t) {
	return {
		kind: "transformation",
		type: "parse_json",
		reference: mf,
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
function hf(e, t) {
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
function gf(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: gf,
		async: !1,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		"~run"(t, n) {
			return (t.typed || /* @__PURE__ */ hf(t, e)) && !this.requirement(t.value) && H(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _f(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: _f,
		async: !0,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		async "~run"(t, n) {
			return (t.typed || /* @__PURE__ */ hf(t, e)) && !await this.requirement(t.value) && H(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function vf(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: vf,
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
function yf(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: yf,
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
function bf(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: bf,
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
function xf(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: xf,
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
function Sf() {
	return {
		kind: "transformation",
		type: "readonly",
		reference: Sf,
		async: !1,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Cf(e, t) {
	return {
		kind: "transformation",
		type: "reduce_items",
		reference: Cf,
		async: !1,
		operation: e,
		initial: t,
		"~run"(e) {
			return e.value = e.value.reduce(this.operation, this.initial), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wf(e, t) {
	return {
		kind: "validation",
		type: "regex",
		reference: wf,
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
function Tf(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: Tf,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: n(...e) }, t);
				if (r.issues) throw new Ll(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ef(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: Ef,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = async (...e) => {
				let r = await this.schema["~run"]({ value: await n(...e) }, t);
				if (r.issues) throw new Ll(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Df(e) {
	return {
		kind: "validation",
		type: "rfc_email",
		reference: Df,
		expects: null,
		async: !1,
		requirement: _u,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Of(e) {
	return {
		kind: "validation",
		type: "safe_integer",
		reference: Of,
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
function kf(e, t) {
	return {
		kind: "validation",
		type: "size",
		reference: kf,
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
function Af(e) {
	return {
		kind: "validation",
		type: "slug",
		reference: Af,
		async: !1,
		expects: null,
		requirement: vu,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "slug", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function jf(e, t) {
	return {
		kind: "validation",
		type: "some_item",
		reference: jf,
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
function Mf(e) {
	return {
		kind: "transformation",
		type: "sort_items",
		reference: Mf,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.sort(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Nf(e, t) {
	return {
		kind: "validation",
		type: "starts_with",
		reference: Nf,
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
function Pf(e, t) {
	return {
		kind: "transformation",
		type: "stringify_json",
		reference: Pf,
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
function Ff(e) {
	return {
		kind: "metadata",
		type: "title",
		reference: Ff,
		title: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function If(e) {
	return {
		kind: "transformation",
		type: "to_bigint",
		reference: If,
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
function Lf() {
	return {
		kind: "transformation",
		type: "to_boolean",
		reference: Lf,
		async: !1,
		"~run"(e) {
			return e.value = !!e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Rf() {
	return {
		kind: "transformation",
		type: "to_camel_case",
		reference: Rf,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ vl(e.value, "", !1, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zf(e) {
	return {
		kind: "transformation",
		type: "to_date",
		reference: zf,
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
function Bf() {
	return {
		kind: "transformation",
		type: "to_kebab_case",
		reference: Bf,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ vl(e.value, "-", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vf() {
	return {
		kind: "transformation",
		type: "to_lower_case",
		reference: Vf,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toLowerCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hf(e) {
	return {
		kind: "transformation",
		type: "to_max_value",
		reference: Hf,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value > this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Uf(e) {
	return {
		kind: "transformation",
		type: "to_min_value",
		reference: Uf,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value < this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wf(e) {
	return {
		kind: "transformation",
		type: "to_number",
		reference: Wf,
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
function Gf() {
	return {
		kind: "transformation",
		type: "to_pascal_case",
		reference: Gf,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ vl(e.value, "", !0, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Kf() {
	return {
		kind: "transformation",
		type: "to_snake_case",
		reference: Kf,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ vl(e.value, "_", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qf(e) {
	return {
		kind: "transformation",
		type: "to_string",
		reference: qf,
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
function Jf() {
	return {
		kind: "transformation",
		type: "to_upper_case",
		reference: Jf,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toUpperCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function G(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: G,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yf(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: Yf,
		async: !0,
		operation: e,
		async "~run"(e) {
			return e.value = await this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xf() {
	return {
		kind: "transformation",
		type: "trim",
		reference: Xf,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trim(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zf() {
	return {
		kind: "transformation",
		type: "trim_end",
		reference: Zf,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimEnd(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qf() {
	return {
		kind: "transformation",
		type: "trim_start",
		reference: Qf,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimStart(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $f(e) {
	return {
		kind: "validation",
		type: "ulid",
		reference: $f,
		async: !1,
		expects: null,
		requirement: yu,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "ULID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ep(e) {
	return {
		kind: "validation",
		type: "url",
		reference: ep,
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
function tp(e) {
	return {
		kind: "validation",
		type: "uuid",
		reference: tp,
		async: !1,
		expects: null,
		requirement: bu,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && H(this, "UUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function np(e, t) {
	return {
		kind: "validation",
		type: "value",
		reference: np,
		async: !1,
		expects: e instanceof Date ? e.toJSON() : /* @__PURE__ */ V(e),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !/* @__PURE__ */ jl(this.requirement, e.value) && H(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ V(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function rp(e, t) {
	return {
		kind: "validation",
		type: "values",
		reference: rp,
		async: !1,
		expects: `${/* @__PURE__ */ U(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ V(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.some((t) => /* @__PURE__ */ jl(t, e.value)) && H(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ V(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ip(e, t, n) {
	return {
		kind: "validation",
		type: "words",
		reference: ip,
		async: !1,
		expects: `${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ El(this.locales, e.value);
				n !== this.requirement && H(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var ap = { abortEarly: !0 };
function op(e, t) {
	let n = e["~run"]({ value: t }, ap).issues;
	if (n) throw new Ll(n);
}
var sp = class {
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
function cp(e, t) {
	return W({
		...e,
		cacheConfig: t,
		cache: new sp(t),
		"~run"(t, n) {
			let r = this.cache.key(t.value, n), i = this.cache.get(r);
			return i || this.cache.set(r, i = e["~run"](t, n)), /* @__PURE__ */ _l(i);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function lp(e, t) {
	let n;
	return W({
		...e,
		async: !0,
		cacheConfig: t,
		cache: new sp(t),
		async "~run"(t, r) {
			let i = this.cache.key(t.value, r), a = this.cache.get(i);
			if (a) return /* @__PURE__ */ _l(a);
			let o = n?.get(i);
			o || (n ??= /* @__PURE__ */ new Map(), o = Promise.resolve(e["~run"](t, r)), n.set(i, o));
			try {
				let e = await o;
				return this.cache.set(i, e), /* @__PURE__ */ _l(e);
			} finally {
				n?.delete(i);
			}
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function up(e, t) {
	return W({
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
function dp(e, t, n) {
	return typeof e.fallback == "function" ? e.fallback(t, n) : e.fallback;
}
/* @__NO_SIDE_EFFECTS__ */
function fp(e, t) {
	return W({
		...e,
		fallback: t,
		"~run"(t, n) {
			let r = e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: /* @__PURE__ */ dp(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function pp(e, t) {
	return W({
		...e,
		fallback: t,
		async: !0,
		async "~run"(t, n) {
			let r = await e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: await /* @__PURE__ */ dp(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function mp(e) {
	let t = {};
	for (let n of e) if (n.path) {
		let e = /* @__PURE__ */ Pl(n);
		e ? (t.nested ||= {}, Object.prototype.hasOwnProperty.call(t.nested, e) ? t.nested[e].push(n.message) : t.nested[e] = [n.message]) : t.other ? t.other.push(n.message) : t.other = [n.message];
	} else t.root ? t.root.push(n.message) : t.root = [n.message];
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function hp(e, t) {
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
function gp(e, t) {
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
function K(e, t, n) {
	return typeof e.default == "function" ? e.default(t, n) : e.default;
}
/* @__NO_SIDE_EFFECTS__ */
function _p(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ _p(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(_p) : /* @__PURE__ */ K(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function vp(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ vp(t)]))) : "items" in e ? Promise.all(e.items.map(vp)) : /* @__PURE__ */ K(e);
}
/* @__NO_SIDE_EFFECTS__ */
function yp(e) {
	return /* @__PURE__ */ wl(e, "description");
}
/* @__NO_SIDE_EFFECTS__ */
function bp(e) {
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
function xp(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ xp(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(xp) : /* @__PURE__ */ dp(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function Sp(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ Sp(t)]))) : "items" in e ? Promise.all(e.items.map(Sp)) : /* @__PURE__ */ dp(e);
}
/* @__NO_SIDE_EFFECTS__ */
function Cp(e) {
	let t = {};
	function n(e) {
		if ("pipe" in e) for (let r of e.pipe) r.kind === "schema" && "pipe" in r ? n(r) : r.kind === "metadata" && r.type === "metadata" && Object.assign(t, r.metadata);
	}
	return n(e), t;
}
/* @__NO_SIDE_EFFECTS__ */
function wp(e) {
	return /* @__PURE__ */ wl(e, "title");
}
/* @__NO_SIDE_EFFECTS__ */
function Tp(e, t) {
	return !e["~run"]({ value: t }, ap).issues;
}
/* @__NO_SIDE_EFFECTS__ */
function Ep() {
	return W({
		kind: "schema",
		type: "any",
		reference: Ep,
		expects: "any",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Dp(e, t) {
	return W({
		kind: "schema",
		type: "array",
		reference: Dp,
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
function Op(e, t) {
	return W({
		kind: "schema",
		type: "array",
		reference: Op,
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
function kp(e) {
	return W({
		kind: "schema",
		type: "bigint",
		reference: kp,
		expects: "bigint",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "bigint" ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ap(e) {
	return W({
		kind: "schema",
		type: "blob",
		reference: Ap,
		expects: "Blob",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Blob ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function jp(e) {
	return W({
		kind: "schema",
		type: "boolean",
		reference: jp,
		expects: "boolean",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "boolean" ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Mp(e, t) {
	return W({
		kind: "schema",
		type: "custom",
		reference: Mp,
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
function Np(e, t) {
	return W({
		kind: "schema",
		type: "custom",
		reference: Np,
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
function Pp(e) {
	return W({
		kind: "schema",
		type: "date",
		reference: Pp,
		expects: "Date",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Date ? isNaN(e.value) ? H(this, "type", e, t, { received: "\"Invalid Date\"" }) : e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Fp(e, t) {
	let n = [];
	for (let t in e) `${+t}` === t && typeof e[t] == "string" && Object.is(e[e[t]], +t) || n.push(e[t]);
	return W({
		kind: "schema",
		type: "enum",
		reference: Fp,
		expects: /* @__PURE__ */ U(n.map(V), "|"),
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
function Ip(e, t) {
	return W({
		kind: "schema",
		type: "exact_optional",
		reference: Ip,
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
function Lp(e, t) {
	return W({
		kind: "schema",
		type: "exact_optional",
		reference: Lp,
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
function Rp(e) {
	return W({
		kind: "schema",
		type: "file",
		reference: Rp,
		expects: "File",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof File ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function zp(e) {
	return W({
		kind: "schema",
		type: "function",
		reference: zp,
		expects: "Function",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "function" ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Bp(e, t) {
	return W({
		kind: "schema",
		type: "instance",
		reference: Bp,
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
function Vp(e, t) {
	if (typeof e == typeof t) {
		if (/* @__PURE__ */ kl(e, t) || e instanceof Date && t instanceof Date && /* @__PURE__ */ kl(+e, +t)) return { value: e };
		if (e && t && e.constructor === Object && t.constructor === Object) {
			let n = {
				...e,
				...t
			};
			for (let r in t) if (Object.prototype.hasOwnProperty.call(e, r) && Object.prototype.hasOwnProperty.call(t, r)) {
				let i = /* @__PURE__ */ Vp(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
		if (Array.isArray(e) && Array.isArray(t) && e.length === t.length) {
			let n = [...e];
			for (let r = 0; r < e.length; r++) {
				let i = /* @__PURE__ */ Vp(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
	}
	return { issue: !0 };
}
/* @__NO_SIDE_EFFECTS__ */
function Hp(e, t) {
	return W({
		kind: "schema",
		type: "intersect",
		reference: Hp,
		expects: /* @__PURE__ */ U(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ Vp(e.value, r[n]);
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
function Up(e, t) {
	return W({
		kind: "schema",
		type: "intersect",
		reference: Up,
		expects: /* @__PURE__ */ U(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ Vp(e.value, r[n]);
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
function Wp(e) {
	return W({
		kind: "schema",
		type: "lazy",
		reference: Wp,
		expects: "unknown",
		async: !1,
		getter: e,
		"~run"(e, t) {
			return this.getter(e.value)["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Gp(e) {
	return W({
		kind: "schema",
		type: "lazy",
		reference: Gp,
		expects: "unknown",
		async: !0,
		getter: e,
		async "~run"(e, t) {
			return (await this.getter(e.value))["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Kp(e, t) {
	return W({
		kind: "schema",
		type: "literal",
		reference: Kp,
		expects: /* @__PURE__ */ V(e),
		async: !1,
		literal: e,
		message: t,
		"~run"(e, t) {
			return /* @__PURE__ */ kl(e.value, this.literal) ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function qp(e, t) {
	return W({
		kind: "schema",
		type: "loose_object",
		reference: qp,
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
						let a = r in n ? n[r] : /* @__PURE__ */ K(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ dp(i);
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ Al(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Jp(e, t) {
	return W({
		kind: "schema",
		type: "loose_object",
		reference: Jp,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ K(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ dp(o);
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ Al(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else H(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Yp(e, t) {
	return W({
		kind: "schema",
		type: "loose_tuple",
		reference: Yp,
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
function Xp(e, t) {
	return W({
		kind: "schema",
		type: "loose_tuple",
		reference: Xp,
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
function Zp(e, t, n) {
	return W({
		kind: "schema",
		type: "map",
		reference: Zp,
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
function Qp(e, t, n) {
	return W({
		kind: "schema",
		type: "map",
		reference: Qp,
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
function $p(e) {
	return W({
		kind: "schema",
		type: "nan",
		reference: $p,
		expects: "NaN",
		async: !1,
		message: e,
		"~run"(e, t) {
			return Number.isNaN(e.value) ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function em(e) {
	return W({
		kind: "schema",
		type: "never",
		reference: em,
		expects: "never",
		async: !1,
		message: e,
		"~run"(e, t) {
			return H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function tm(e, t) {
	return W({
		kind: "schema",
		type: "non_nullable",
		reference: tm,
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
function nm(e, t) {
	return W({
		kind: "schema",
		type: "non_nullable",
		reference: nm,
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
function rm(e, t) {
	return W({
		kind: "schema",
		type: "non_nullish",
		reference: rm,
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
function im(e, t) {
	return W({
		kind: "schema",
		type: "non_nullish",
		reference: im,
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
function am(e, t) {
	return W({
		kind: "schema",
		type: "non_optional",
		reference: am,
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
function om(e, t) {
	return W({
		kind: "schema",
		type: "non_optional",
		reference: om,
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
function sm(e) {
	return W({
		kind: "schema",
		type: "null",
		reference: sm,
		expects: "null",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === null ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function cm(e, t) {
	return W({
		kind: "schema",
		type: "nullable",
		reference: cm,
		expects: `(${e.expects} | null)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = /* @__PURE__ */ K(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function lm(e, t) {
	return W({
		kind: "schema",
		type: "nullable",
		reference: lm,
		expects: `(${e.expects} | null)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = await /* @__PURE__ */ K(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function um(e, t) {
	return W({
		kind: "schema",
		type: "nullish",
		reference: um,
		expects: `(${e.expects} | null | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = /* @__PURE__ */ K(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function dm(e, t) {
	return W({
		kind: "schema",
		type: "nullish",
		reference: dm,
		expects: `(${e.expects} | null | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = await /* @__PURE__ */ K(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function fm(e) {
	return W({
		kind: "schema",
		type: "number",
		reference: fm,
		expects: "number",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "number" && !isNaN(e.value) ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function pm(e, t) {
	return W({
		kind: "schema",
		type: "object",
		reference: pm,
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
						let a = r in n ? n[r] : /* @__PURE__ */ K(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ dp(i);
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
function mm(e, t) {
	return W({
		kind: "schema",
		type: "object",
		reference: mm,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ K(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ dp(o);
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
function hm(e, t, n) {
	return W({
		kind: "schema",
		type: "object_with_rest",
		reference: hm,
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
						let a = r in n ? n[r] : /* @__PURE__ */ K(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ dp(i);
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
					for (let r in n) if (/* @__PURE__ */ Al(n, r) && !Object.prototype.hasOwnProperty.call(this.entries, r)) {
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
function gm(e, t, n) {
	return W({
		kind: "schema",
		type: "object_with_rest",
		reference: gm,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ K(r);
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
				})), Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ Al(n, e) && !Object.prototype.hasOwnProperty.call(this.entries, e)).map(async ([e, n]) => [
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ dp(o);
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
function _m(e, t) {
	return W({
		kind: "schema",
		type: "optional",
		reference: _m,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ K(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function vm(e, t) {
	return W({
		kind: "schema",
		type: "optional",
		reference: vm,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ K(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ym(e, t) {
	return W({
		kind: "schema",
		type: "picklist",
		reference: ym,
		expects: /* @__PURE__ */ U(e.map(V), "|"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function bm(e) {
	return W({
		kind: "schema",
		type: "promise",
		reference: bm,
		expects: "Promise",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Promise ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function xm(e, t, n) {
	return W({
		kind: "schema",
		type: "record",
		reference: xm,
		expects: "Object",
		async: !1,
		key: e,
		value: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in n) if (/* @__PURE__ */ Al(n, r)) {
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
function Sm(e, t, n) {
	return W({
		kind: "schema",
		type: "record",
		reference: Sm,
		expects: "Object",
		async: !0,
		key: e,
		value: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let r = await Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ Al(n, e)).map(([e, n]) => Promise.all([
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
function Cm(e, t) {
	return W({
		kind: "schema",
		type: "set",
		reference: Cm,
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
function wm(e, t) {
	return W({
		kind: "schema",
		type: "set",
		reference: wm,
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
function Tm(e, t) {
	return W({
		kind: "schema",
		type: "strict_object",
		reference: Tm,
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
						let a = r in n ? n[r] : /* @__PURE__ */ K(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ dp(i);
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
function Em(e, t) {
	return W({
		kind: "schema",
		type: "strict_object",
		reference: Em,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ K(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ dp(o);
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
function Dm(e, t) {
	return W({
		kind: "schema",
		type: "strict_tuple",
		reference: Dm,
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
function Om(e, t) {
	return W({
		kind: "schema",
		type: "strict_tuple",
		reference: Om,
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
function q(e) {
	return W({
		kind: "schema",
		type: "string",
		reference: q,
		expects: "string",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "string" ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function km(e) {
	return W({
		kind: "schema",
		type: "symbol",
		reference: km,
		expects: "symbol",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "symbol" ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Am(e, t) {
	return W({
		kind: "schema",
		type: "tuple",
		reference: Am,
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
function jm(e, t) {
	return W({
		kind: "schema",
		type: "tuple",
		reference: jm,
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
function Mm(e, t, n) {
	return W({
		kind: "schema",
		type: "tuple_with_rest",
		reference: Mm,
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
function Nm(e, t, n) {
	return W({
		kind: "schema",
		type: "tuple_with_rest",
		reference: Nm,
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
function Pm(e) {
	return W({
		kind: "schema",
		type: "undefined",
		reference: Pm,
		expects: "undefined",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Fm(e, t) {
	return W({
		kind: "schema",
		type: "undefinedable",
		reference: Fm,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ K(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Im(e, t) {
	return W({
		kind: "schema",
		type: "undefinedable",
		reference: Im,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ K(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Lm(e) {
	let t;
	if (e) for (let n of e) if (t) for (let e of n.issues) t.push(e);
	else t = n.issues;
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function Rm(e, t) {
	return W({
		kind: "schema",
		type: "union",
		reference: Rm,
		expects: /* @__PURE__ */ U(e.map((e) => e.expects), "|"),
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
				H(this, "type", e, t, { issues: /* @__PURE__ */ Lm(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else H(this, "type", e, t, { issues: /* @__PURE__ */ Lm(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function zm(e, t) {
	return W({
		kind: "schema",
		type: "union",
		reference: zm,
		expects: /* @__PURE__ */ U(e.map((e) => e.expects), "|"),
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
				H(this, "type", e, t, { issues: /* @__PURE__ */ Lm(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else H(this, "type", e, t, { issues: /* @__PURE__ */ Lm(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Bm() {
	return W({
		kind: "schema",
		type: "unknown",
		reference: Bm,
		expects: "unknown",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Vm(e, t, n) {
	return W({
		kind: "schema",
		type: "variant",
		reference: Vm,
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
								}, ap).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
					expected: /* @__PURE__ */ U(o, "|"),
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
function Hm(e, t, n) {
	return W({
		kind: "schema",
		type: "variant",
		reference: Hm,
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
								}, ap)).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
					expected: /* @__PURE__ */ U(o, "|"),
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
function Um(e) {
	return W({
		kind: "schema",
		type: "void",
		reference: Um,
		expects: "void",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : H(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Wm(e, t) {
	return /* @__PURE__ */ ym(Object.keys(e.entries), t);
}
/* @__NO_SIDE_EFFECTS__ */
function Gm(e, t) {
	return W({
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
function Km(e, t) {
	let n = { ...e.entries };
	for (let e of t) delete n[e];
	return W({
		...e,
		entries: n
	});
}
function qm(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ rl(n));
	if (r.issues) throw new Ll(r.issues);
	return r.value;
}
async function Jm(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ rl(n));
	if (r.issues) throw new Ll(r.issues);
	return r.value;
}
/* @__NO_SIDE_EFFECTS__ */
function Ym(e, t) {
	let n = (n) => qm(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function Xm(e, t) {
	let n = (n) => Jm(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function Zm(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ _m(e.entries[r]) : e.entries[r];
	return W({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Qm(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ vm(e.entries[r]) : e.entries[r];
	return W({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function $m(e, t) {
	let n = {};
	for (let r of t) n[r] = e.entries[r];
	return W({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function eh(...e) {
	return W({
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
function th(...e) {
	return W({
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
function nh(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ am(e.entries[t], i) : e.entries[t];
	return W({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function rh(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ om(e.entries[t], i) : e.entries[t];
	return W({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ih(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ rl(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
async function ah(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ rl(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
function oh(e, t) {
	let n = (n) => /* @__PURE__ */ ih(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function sh(e, t) {
	let n = (n) => /* @__PURE__ */ ah(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function ch(e) {
	let t = "";
	for (let n of e) {
		t && (t += "\n"), t += `× ${n.message}`;
		let e = /* @__PURE__ */ Pl(n);
		e && (t += `\n  → at ${e}`);
	}
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function lh(e) {
	return e.wrapped;
}
function uh(e = /* @__PURE__ */ Ep()) {
	return /* @__PURE__ */ eh(/* @__PURE__ */ Ep(), /* @__PURE__ */ G((e) => Array.isArray(e) ? e : [e]), /* @__PURE__ */ Dp(e));
}
uh.number = () => uh(/* @__PURE__ */ fm());
var dh = (/* @__PURE__ */ D((/* @__PURE__ */ w(((e, t) => {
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
function fh() {
	return /* @__PURE__ */ eh(/* @__PURE__ */ q(), /* @__PURE__ */ G((e) => e));
}
fh.milliseconds = () => /* @__PURE__ */ eh(fh(), /* @__PURE__ */ G(dh)), fh.futureDate = () => /* @__PURE__ */ eh(fh(), /* @__PURE__ */ G(dh), /* @__PURE__ */ G((e) => new Date(Date.now() + e)));
var ph = 6048e5, mh = 864e5, hh = Symbol.for("constructDateFrom");
function gh(e, t) {
	return typeof e == "function" ? e(t) : e && typeof e == "object" && hh in e ? e[hh](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
function _h(e, t) {
	return gh(t || e, e);
}
var vh = {};
function yh() {
	return vh;
}
function bh(e, t) {
	let n = yh(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = _h(e, t?.in), a = i.getDay(), o = (a < r ? 7 : 0) + a - r;
	return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
function xh(e, t) {
	return bh(e, {
		...t,
		weekStartsOn: 1
	});
}
function Sh(e, t) {
	let n = _h(e, t?.in), r = n.getFullYear(), i = gh(n, 0);
	i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
	let a = xh(i), o = gh(n, 0);
	o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
	let s = xh(o);
	return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
function Ch(e) {
	let t = _h(e), n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
	return n.setUTCFullYear(t.getFullYear()), +e - n;
}
function wh(e, ...t) {
	let n = gh.bind(null, e || t.find((e) => typeof e == "object"));
	return t.map(n);
}
function Th(e, t) {
	let n = _h(e, t?.in);
	return n.setHours(0, 0, 0, 0), n;
}
function Eh(e, t, n) {
	let [r, i] = wh(n?.in, e, t), a = Th(r), o = Th(i), s = +a - Ch(a), c = +o - Ch(o);
	return Math.round((s - c) / mh);
}
function Dh(e, t) {
	let n = Sh(e, t), r = gh(t?.in || e, 0);
	return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), xh(r);
}
function Oh(e) {
	return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
function kh(e) {
	return !(!Oh(e) && typeof e != "number" || isNaN(+_h(e)));
}
function Ah(e, t) {
	let n = _h(e, t?.in);
	return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
var jh = {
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
}, Mh = (e, t, n) => {
	let r, i = jh[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
function Nh(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
var Ph = {
	date: Nh({
		formats: {
			full: "EEEE, MMMM do, y",
			long: "MMMM do, y",
			medium: "MMM d, y",
			short: "MM/dd/yyyy"
		},
		defaultWidth: "full"
	}),
	time: Nh({
		formats: {
			full: "h:mm:ss a zzzz",
			long: "h:mm:ss a z",
			medium: "h:mm:ss a",
			short: "h:mm a"
		},
		defaultWidth: "full"
	}),
	dateTime: Nh({
		formats: {
			full: "{{date}} 'at' {{time}}",
			long: "{{date}} 'at' {{time}}",
			medium: "{{date}}, {{time}}",
			short: "{{date}}, {{time}}"
		},
		defaultWidth: "full"
	})
}, Fh = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
}, Ih = (e, t, n, r) => Fh[e];
function Lh(e) {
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
var Rh = {
	ordinalNumber: (e, t) => {
		let n = Number(e), r = n % 100;
		if (r > 20 || r < 10) switch (r % 10) {
			case 1: return n + "st";
			case 2: return n + "nd";
			case 3: return n + "rd";
		}
		return n + "th";
	},
	era: Lh({
		values: {
			narrow: ["B", "A"],
			abbreviated: ["BC", "AD"],
			wide: ["Before Christ", "Anno Domini"]
		},
		defaultWidth: "wide"
	}),
	quarter: Lh({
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
	month: Lh({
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
	day: Lh({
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
	dayPeriod: Lh({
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
function zh(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? Vh(s, (e) => e.test(o)) : Bh(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
function Bh(e, t) {
	for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function Vh(e, t) {
	for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
function Hh(e) {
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
var Uh = {
	code: "en-US",
	formatDistance: Mh,
	formatLong: Ph,
	formatRelative: Ih,
	localize: Rh,
	match: {
		ordinalNumber: Hh({
			matchPattern: /^(\d+)(th|st|nd|rd)?/i,
			parsePattern: /\d+/i,
			valueCallback: (e) => parseInt(e, 10)
		}),
		era: zh({
			matchPatterns: {
				narrow: /^(b|a)/i,
				abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
				wide: /^(before christ|before common era|anno domini|common era)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [/^b/i, /^(a|c)/i] },
			defaultParseWidth: "any"
		}),
		quarter: zh({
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
		month: zh({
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
		day: zh({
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
		dayPeriod: zh({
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
function Wh(e, t) {
	let n = _h(e, t?.in);
	return Eh(n, Ah(n)) + 1;
}
function Gh(e, t) {
	let n = _h(e, t?.in), r = +xh(n) - Dh(n);
	return Math.round(r / ph) + 1;
}
function Kh(e, t) {
	let n = _h(e, t?.in), r = n.getFullYear(), i = yh(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1, o = gh(t?.in || e, 0);
	o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
	let s = bh(o, t), c = gh(t?.in || e, 0);
	c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
	let l = bh(c, t);
	return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
function qh(e, t) {
	let n = yh(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, i = Kh(e, t), a = gh(t?.in || e, 0);
	return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), bh(a, t);
}
function Jh(e, t) {
	let n = _h(e, t?.in), r = +bh(n, t) - qh(n, t);
	return Math.round(r / ph) + 1;
}
function J(e, t) {
	return (e < 0 ? "-" : "") + Math.abs(e).toString().padStart(t, "0");
}
var Yh = {
	y(e, t) {
		let n = e.getFullYear(), r = n > 0 ? n : 1 - n;
		return J(t === "yy" ? r % 100 : r, t.length);
	},
	M(e, t) {
		let n = e.getMonth();
		return t === "M" ? String(n + 1) : J(n + 1, 2);
	},
	d(e, t) {
		return J(e.getDate(), t.length);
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
		return J(e.getHours() % 12 || 12, t.length);
	},
	H(e, t) {
		return J(e.getHours(), t.length);
	},
	m(e, t) {
		return J(e.getMinutes(), t.length);
	},
	s(e, t) {
		return J(e.getSeconds(), t.length);
	},
	S(e, t) {
		let n = t.length, r = e.getMilliseconds();
		return J(Math.trunc(r * 10 ** (n - 3)), t.length);
	}
}, Xh = {
	am: "am",
	pm: "pm",
	midnight: "midnight",
	noon: "noon",
	morning: "morning",
	afternoon: "afternoon",
	evening: "evening",
	night: "night"
}, Zh = {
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
		return Yh.y(e, t);
	},
	Y: function(e, t, n, r) {
		let i = Kh(e, r), a = i > 0 ? i : 1 - i;
		return t === "YY" ? J(a % 100, 2) : t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : J(a, t.length);
	},
	R: function(e, t) {
		return J(Sh(e), t.length);
	},
	u: function(e, t) {
		return J(e.getFullYear(), t.length);
	},
	Q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "Q": return String(r);
			case "QQ": return J(r, 2);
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
			case "qq": return J(r, 2);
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
			case "MM": return Yh.M(e, t);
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
			case "LL": return J(r + 1, 2);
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
		let i = Jh(e, r);
		return t === "wo" ? n.ordinalNumber(i, { unit: "week" }) : J(i, t.length);
	},
	I: function(e, t, n) {
		let r = Gh(e);
		return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : J(r, t.length);
	},
	d: function(e, t, n) {
		return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : Yh.d(e, t);
	},
	D: function(e, t, n) {
		let r = Wh(e);
		return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : J(r, t.length);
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
			case "ee": return J(a, 2);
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
			case "cc": return J(a, t.length);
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
			case "ii": return J(i, t.length);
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
		switch (i = r === 12 ? Xh.noon : r === 0 ? Xh.midnight : r / 12 >= 1 ? "pm" : "am", t) {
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
		switch (i = r >= 17 ? Xh.evening : r >= 12 ? Xh.afternoon : r >= 4 ? Xh.morning : Xh.night, t) {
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
		return Yh.h(e, t);
	},
	H: function(e, t, n) {
		return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : Yh.H(e, t);
	},
	K: function(e, t, n) {
		let r = e.getHours() % 12;
		return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : J(r, t.length);
	},
	k: function(e, t, n) {
		let r = e.getHours();
		return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : J(r, t.length);
	},
	m: function(e, t, n) {
		return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : Yh.m(e, t);
	},
	s: function(e, t, n) {
		return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : Yh.s(e, t);
	},
	S: function(e, t) {
		return Yh.S(e, t);
	},
	X: function(e, t, n) {
		let r = e.getTimezoneOffset();
		if (r === 0) return "Z";
		switch (t) {
			case "X": return $h(r);
			case "XXXX":
			case "XX": return eg(r);
			default: return eg(r, ":");
		}
	},
	x: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "x": return $h(r);
			case "xxxx":
			case "xx": return eg(r);
			default: return eg(r, ":");
		}
	},
	O: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "O":
			case "OO":
			case "OOO": return "GMT" + Qh(r, ":");
			default: return "GMT" + eg(r, ":");
		}
	},
	z: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "z":
			case "zz":
			case "zzz": return "GMT" + Qh(r, ":");
			default: return "GMT" + eg(r, ":");
		}
	},
	t: function(e, t, n) {
		return J(Math.trunc(e / 1e3), t.length);
	},
	T: function(e, t, n) {
		return J(+e, t.length);
	}
};
function Qh(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), a = r % 60;
	return a === 0 ? n + String(i) : n + String(i) + t + J(a, 2);
}
function $h(e, t) {
	return e % 60 == 0 ? (e > 0 ? "-" : "+") + J(Math.abs(e) / 60, 2) : eg(e, t);
}
function eg(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = J(Math.trunc(r / 60), 2), a = J(r % 60, 2);
	return n + i + t + a;
}
var tg = (e, t) => {
	switch (e) {
		case "P": return t.date({ width: "short" });
		case "PP": return t.date({ width: "medium" });
		case "PPP": return t.date({ width: "long" });
		default: return t.date({ width: "full" });
	}
}, ng = (e, t) => {
	switch (e) {
		case "p": return t.time({ width: "short" });
		case "pp": return t.time({ width: "medium" });
		case "ppp": return t.time({ width: "long" });
		default: return t.time({ width: "full" });
	}
}, rg = {
	p: ng,
	P: (e, t) => {
		let n = e.match(/(P+)(p+)?/) || [], r = n[1], i = n[2];
		if (!i) return tg(e, t);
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
		return a.replace("{{date}}", tg(r, t)).replace("{{time}}", ng(i, t));
	}
}, ig = /^D+$/, ag = /^Y+$/, og = [
	"D",
	"DD",
	"YY",
	"YYYY"
];
function sg(e) {
	return ig.test(e);
}
function cg(e) {
	return ag.test(e);
}
function lg(e, t, n) {
	let r = ug(e, t, n);
	if (console.warn(r), og.includes(e)) throw RangeError(r);
}
function ug(e, t, n) {
	let r = e[0] === "Y" ? "years" : "days of the month";
	return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
var dg = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, fg = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, pg = /^'([^]*?)'?$/, mg = /''/g, hg = /[a-zA-Z]/;
function gg(e, t, n) {
	let r = yh(), i = n?.locale ?? r.locale ?? Uh, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, o = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, s = _h(e, n?.in);
	if (!kh(s)) throw RangeError("Invalid time value");
	let c = t.match(fg).map((e) => {
		let t = e[0];
		return t === "p" || t === "P" ? (0, rg[t])(e, i.formatLong) : e;
	}).join("").match(dg).map((e) => {
		if (e === "''") return {
			isToken: !1,
			value: "'"
		};
		let t = e[0];
		if (t === "'") return {
			isToken: !1,
			value: _g(e)
		};
		if (Zh[t]) return {
			isToken: !0,
			value: e
		};
		if (t.match(hg)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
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
		return (!n?.useAdditionalWeekYearTokens && cg(a) || !n?.useAdditionalDayOfYearTokens && sg(a)) && lg(a, t, String(e)), (0, Zh[a[0]])(s, a, i.localize, l);
	}).join("");
}
function _g(e) {
	let t = e.match(pg);
	return t ? t[1].replace(mg, "'") : e;
}
var vg = Object.prototype.hasOwnProperty, yg = Array.isArray, bg = /* @__PURE__ */ new WeakMap(), xg = function(e, t) {
	return bg.set(e, t), e;
};
function Sg(e) {
	return bg.has(e);
}
var Cg = function(e) {
	return bg.get(e);
}, wg = function(e, t) {
	bg.set(e, t);
};
(function() {
	let e = [];
	for (let t = 0; t < 256; ++t) e.push("%" + ((t < 16 ? "0" : "") + t.toString(16)).toUpperCase());
	return e;
})();
var Tg = function(e) {
	for (; e.length > 1;) {
		let t = e.pop(), n = t.obj[t.prop];
		if (yg(n)) {
			let e = [];
			for (let t = 0; t < n.length; ++t) n[t] !== void 0 && e.push(n[t]);
			t.obj[t.prop] = e;
		}
	}
}, Eg = function(e, t) {
	let n = t && t.plainObjects ? Object.create(null) : {};
	for (let t = 0; t < e.length; ++t) e[t] !== void 0 && (n[t] = e[t]);
	return n;
}, Dg = function e(t, n, r) {
	if (!n) return t;
	if (typeof n != "object") {
		if (yg(t)) t.push(n);
		else if (t && typeof t == "object") {
			if (Sg(t)) {
				var i = Cg(t) + 1;
				t[i] = n, wg(t, i);
			} else (r && (r.plainObjects || r.allowPrototypes) || !vg.call(Object.prototype, n)) && (t[n] = !0);
		} else return [t, n];
		return t;
	}
	if (!t || typeof t != "object") {
		if (Sg(n)) {
			for (var a = Object.keys(n), o = r && r.plainObjects ? {
				__proto__: null,
				0: t
			} : { 0: t }, s = 0; s < a.length; s++) {
				var c = parseInt(a[s], 10);
				o[c + 1] = n[a[s]];
			}
			return xg(o, Cg(n) + 1);
		}
		return [t].concat(n);
	}
	let l = t;
	return yg(t) && !yg(n) && (l = Eg(t, r)), yg(t) && yg(n) ? (n.forEach(function(n, i) {
		if (vg.call(t, i)) {
			let a = t[i];
			a && typeof a == "object" && n && typeof n == "object" ? t[i] = e(a, n, r) : t.push(n);
		} else t[i] = n;
	}), t) : Object.keys(n).reduce(function(t, i) {
		let a = n[i];
		if (vg.call(t, i) && (a = e(t[i], a, r)), i === "__proto__" ? Object.defineProperty(t, i, {
			configurable: !0,
			enumerable: !0,
			value: a,
			writable: !0
		}) : t[i] = a, Sg(n) && !Sg(t) && xg(t, Cg(n)), Sg(t)) {
			let e = parseInt(i, 10);
			String(e) === i && e >= 0 && e > Cg(t) && wg(t, e);
		}
		return t;
	}, l);
}, Og = function(e) {
	let t = e.replace(/\+/g, " ");
	try {
		return decodeURIComponent(t);
	} catch {
		return t;
	}
}, kg = function(e) {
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
	return Tg(t), e;
}, Ag = function(e) {
	return Object.prototype.toString.call(e) === "[object RegExp]";
}, jg = function(e, t, n, r) {
	if (Sg(e)) {
		var i = Cg(e) + 1;
		return e[i] = t, wg(e, i), e;
	}
	var a = [].concat(e, t);
	return a.length > n ? xg(Eg(a, { plainObjects: r }), a.length - 1) : a;
}, Mg = function(e, t) {
	if (yg(e)) {
		let n = [];
		for (let r = 0; r < e.length; r += 1) n.push(t(e[r]));
		return n;
	}
	return t(e);
}, Ng = Object.prototype.hasOwnProperty, Pg = Array.isArray, Y = {
	allowDots: !1,
	allowEmptyArrays: !1,
	allowPrototypes: !1,
	allowSparse: !1,
	arrayLimit: 20,
	comma: !1,
	decodeDotInKeys: !1,
	decoder: Og,
	delimiter: "&",
	depth: 5,
	duplicates: "combine",
	ignoreQueryPrefix: !1,
	parameterLimit: 1e3,
	parseArrays: !0,
	plainObjects: !1,
	strictNullHandling: !1
}, Fg = function(e, t) {
	return e && typeof e == "string" && t.comma && e.indexOf(",") > -1 ? e.split(",") : e;
}, Ig = function(e, t) {
	let n = { __proto__: null }, r = t.ignoreQueryPrefix ? e.replace(/^\?/, "") : e, i = t.parameterLimit === 1e400 ? void 0 : t.parameterLimit, a = r.split(t.delimiter, i), o = 0;
	for (; o < a.length; ++o) {
		let e = a[o], r = e.indexOf("]="), i = r === -1 ? e.indexOf("=") : r + 1, s, c;
		i === -1 ? (s = t.decoder(e, Y.decoder, "key"), c = t.strictNullHandling ? null : "") : (s = t.decoder(e.slice(0, i), Y.decoder, "key"), c = Mg(Fg(e.slice(i + 1), t), function(e) {
			return t.decoder(e, Y.decoder, "value");
		})), e.indexOf("[]=") > -1 && (c = Pg(c) ? [c] : c), t.comma && Pg(c) && c.length > t.arrayLimit && (c = jg([], c, t.arrayLimit, t.plainObjects));
		let l = Ng.call(n, s);
		l && t.duplicates === "combine" ? n[s] = jg(n[s], c, t.arrayLimit, t.plainObjects) : l && t.duplicates !== "last" || (n[s] = c);
	}
	return n;
}, Lg = function(e, t, n, r) {
	let i = r ? t : Fg(t, n);
	for (let t = e.length - 1; t >= 0; --t) {
		let r, a = e[t];
		if (a === "[]" && n.parseArrays) r = Sg(i) ? i : n.allowEmptyArrays && (i === "" || n.strictNullHandling && i === null) ? [] : jg([], i, n.arrayLimit, n.plainObjects);
		else {
			r = n.plainObjects ? Object.create(null) : {};
			let e = a.charAt(0) === "[" && a.charAt(a.length - 1) === "]" ? a.slice(1, -1) : a, t = n.decodeDotInKeys ? e.replace(/%2E/g, ".") : e, o = parseInt(t, 10), s = !isNaN(o) && a !== t && String(o) === t && o >= 0 && n.parseArrays;
			!n.parseArrays && t === "" ? r = { 0: i } : s && o <= n.arrayLimit ? (r = [], r[o] = i) : s ? (r[o] = i, xg(r, o)) : t !== "__proto__" && (r[t] = i);
		}
		i = r;
	}
	return i;
}, Rg = function(e, t, n, r) {
	if (!e) return;
	let i = n.allowDots ? e.replace(/\.([^.[]+)/g, "[$1]") : e, a = /(\[[^[\]]*])/, o = /(\[[^[\]]*])/g, s = n.depth > 0 && a.exec(i), c = s ? i.slice(0, s.index) : i, l = [];
	if (c) {
		if (!n.plainObjects && Ng.call(Object.prototype, c) && !n.allowPrototypes) return;
		l.push(c);
	}
	let u = 0;
	for (; n.depth > 0 && (s = o.exec(i)) !== null && u < n.depth;) {
		if (u += 1, !n.plainObjects && Ng.call(Object.prototype, s[1].slice(1, -1)) && !n.allowPrototypes) return;
		l.push(s[1]);
	}
	return s && l.push("[" + i.slice(s.index) + "]"), Lg(l, t, n, r);
}, zg = function(e) {
	if (!e) return Y;
	if (e.allowEmptyArrays !== void 0 && typeof e.allowEmptyArrays != "boolean") throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
	if (e.decodeDotInKeys !== void 0 && typeof e.decodeDotInKeys != "boolean") throw TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
	if (e.decoder !== null && e.decoder !== void 0 && typeof e.decoder != "function") throw TypeError("Decoder has to be a function.");
	let t = e.duplicates === void 0 ? Y.duplicates : e.duplicates;
	if (t !== "combine" && t !== "first" && t !== "last") throw TypeError("The duplicates option must be either combine, first, or last");
	return {
		allowDots: e.allowDots === void 0 ? e.decodeDotInKeys === !0 || Y.allowDots : !!e.allowDots,
		allowEmptyArrays: typeof e.allowEmptyArrays == "boolean" ? !!e.allowEmptyArrays : Y.allowEmptyArrays,
		allowPrototypes: typeof e.allowPrototypes == "boolean" ? e.allowPrototypes : Y.allowPrototypes,
		allowSparse: typeof e.allowSparse == "boolean" ? e.allowSparse : Y.allowSparse,
		arrayLimit: typeof e.arrayLimit == "number" ? e.arrayLimit : Y.arrayLimit,
		comma: typeof e.comma == "boolean" ? e.comma : Y.comma,
		decodeDotInKeys: typeof e.decodeDotInKeys == "boolean" ? e.decodeDotInKeys : Y.decodeDotInKeys,
		decoder: typeof e.decoder == "function" ? e.decoder : Y.decoder,
		delimiter: typeof e.delimiter == "string" || Ag(e.delimiter) ? e.delimiter : Y.delimiter,
		depth: typeof e.depth == "number" || e.depth === !1 ? +e.depth : Y.depth,
		duplicates: t,
		ignoreQueryPrefix: e.ignoreQueryPrefix === !0,
		parameterLimit: typeof e.parameterLimit == "number" ? e.parameterLimit : Y.parameterLimit,
		parseArrays: e.parseArrays !== !1,
		plainObjects: typeof e.plainObjects == "boolean" ? e.plainObjects : Y.plainObjects,
		strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : Y.strictNullHandling
	};
};
function Bg(e, t) {
	let n = zg(t);
	if (e === "" || e == null) return n.plainObjects ? Object.create(null) : {};
	let r = typeof e == "string" ? Ig(e, n) : e, i = n.plainObjects ? Object.create(null) : {}, a = Object.keys(r);
	for (let t = 0; t < a.length; ++t) {
		let o = a[t], s = Rg(o, r[o], n, typeof e == "string");
		i = Dg(i, s, n);
	}
	return n.allowSparse === !0 ? i : kg(i);
}
var Vg = () => /* @__PURE__ */ eh(/* @__PURE__ */ Rm([/* @__PURE__ */ q(), /* @__PURE__ */ fm()]), /* @__PURE__ */ G(Number), /* @__PURE__ */ od()), Hg = () => /* @__PURE__ */ eh(/* @__PURE__ */ Rm([/* @__PURE__ */ q(), /* @__PURE__ */ jp()]), /* @__PURE__ */ G((e) => e === !0 || e === "true")), Ug = () => /* @__PURE__ */ eh(/* @__PURE__ */ Rm([/* @__PURE__ */ q(), /* @__PURE__ */ Pp()]), /* @__PURE__ */ G((e) => e instanceof Date ? e : new Date(e)), /* @__PURE__ */ G((e) => e && gg(e, "yyyy-MM-dd"))), Wg = () => /* @__PURE__ */ eh(/* @__PURE__ */ Rm([/* @__PURE__ */ q(), /* @__PURE__ */ Pp()]), /* @__PURE__ */ G((e) => e && (e === "null" ? null : (typeof e == "string" && (e = new Date(e)), gg(e, "yyyy-MM-dd HH:mm"))))), Gg = (e = /* @__PURE__ */ Ep()) => /* @__PURE__ */ eh(/* @__PURE__ */ Rm([/* @__PURE__ */ q(), /* @__PURE__ */ Dp(/* @__PURE__ */ q())]), /* @__PURE__ */ G((e) => Array.isArray(e) ? e : e.split(",")), /* @__PURE__ */ Dp(e)), Kg = () => /* @__PURE__ */ eh(/* @__PURE__ */ Rm([
	/* @__PURE__ */ q(),
	/* @__PURE__ */ fm(),
	/* @__PURE__ */ Dp(/* @__PURE__ */ q()),
	/* @__PURE__ */ Dp(/* @__PURE__ */ fm())
]), /* @__PURE__ */ G((e) => Array.isArray(e) ? e.map(Number) : typeof e == "string" ? e.split(",").map(Number) : [Number(e)]), /* @__PURE__ */ G((e) => e.map(Number))), qg = () => /* @__PURE__ */ eh(/* @__PURE__ */ Rm([/* @__PURE__ */ q(), /* @__PURE__ */ xm(/* @__PURE__ */ q(), /* @__PURE__ */ Ep())]), /* @__PURE__ */ G((e) => typeof e == "string" ? Bg(e) : e), /* @__PURE__ */ G((e) => {
	let t = {};
	for (let n in e) _n(t, n, bn(e, n));
	return t;
}));
function Jg() {
	return qg();
}
Jg.number = Vg, Jg.boolean = Hg, Jg.date = Ug, Jg.datetime = Wg, Jg.array = Gg, Jg.arrayNumber = Kg, Jg.object = qg;
var Yg = () => /* @__PURE__ */ eh(/* @__PURE__ */ q(), /* @__PURE__ */ G((e) => {
	let t = e.split(/[;\n]/).filter(Boolean).filter((e) => e.includes("=")).map((e) => e.trim().split("=")), n = Object.fromEntries(t), r = {};
	for (let [e, t] of Object.entries(n)) {
		let n = t;
		t.startsWith("bool:") && (n = t.replace("bool:", "").trim() === "true"), _n(r, e, n);
	}
	return r;
})), Xg = (e = {}) => /* @__PURE__ */ pm({
	page: /* @__PURE__ */ _m(Jg.number(), 1),
	limit: /* @__PURE__ */ _m(Jg.number(), e.maxLimit || 100),
	orderBy: /* @__PURE__ */ um(e.orderFields ? Jg.array(/* @__PURE__ */ ym(e.orderFields)) : Jg.array(/* @__PURE__ */ q()), []),
	orderDirection: /* @__PURE__ */ um(Jg.array(/* @__PURE__ */ Rm([/* @__PURE__ */ Kp("asc"), /* @__PURE__ */ Kp("desc")])), [])
});
function Zg(e = {}) {
	return Xg(e);
}
Zg.base = Xg;
var Qg = /* @__PURE__ */ T({
	array: () => uh,
	arrayNumber: () => Kg,
	base: () => Xg,
	boolean: () => Hg,
	date: () => Ug,
	datetime: () => Wg,
	keyValue: () => Yg,
	ms: () => fh,
	number: () => Vg,
	object: () => qg,
	pagination: () => Zg,
	url: () => Jg
}), $g = class {
	static __container_entry_key = "ValidatorService";
	v = {
		...$c,
		extras: Qg
	};
	create(e) {
		return e(this.v);
	}
	validate(e, t) {
		let { output: n, issues: r, success: i } = /* @__PURE__ */ ih(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ mp(r), t = [];
			e.root && t.push(...e.root), e.nested && Object.entries(e.nested).forEach((e) => {
				let [n, r] = e;
				t.push(...r.map((e) => `${n}: ${e}`));
			});
			let n = new Le(t.length ? t.join(", ") : "Validation failed", 422);
			throw n.name = "ValidationError", Object.assign(n, { messages: t }), n;
		}
		return n;
	}
	async validateAsync(e, t) {
		let { output: n, issues: r, success: i } = await /* @__PURE__ */ ah(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ Error("Validation failed"), t = /* @__PURE__ */ mp(r), n = {
				...t.root,
				...t.nested
			};
			throw Object.assign(e, { details: n }), e;
		}
		return n;
	}
	isValid(e, t) {
		let { success: n } = /* @__PURE__ */ ih(typeof t == "function" ? t(this.v) : t, e);
		return n;
	}
}, e_ = (e) => e !== null && !!e && typeof e == "object" && !Array.isArray(e);
function t_(e) {
	return Number(e) >= 0;
}
function n_(e) {
	return typeof e == "object" && !!e;
}
function r_(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
function i_(e) {
	if (!n_(e) || r_(e) !== "[object Object]") return !1;
	if (Object.getPrototypeOf(e) === null) return !0;
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
function a_(e, t) {
	return Object.keys(t).forEach((n) => {
		i_(t[n]) && i_(e[n]) ? (e[n] || (e[n] = {}), a_(e[n], t[n])) : e[n] = t[n];
	}), e;
}
function o_(e) {
	let t = e.split(".");
	if (!t.length) return "";
	let n = String(t[0]);
	for (let e = 1; e < t.length; e++) t_(t[e]) ? n += `[${t[e]}]` : n += `.${t[e]}`;
	return n;
}
function s_(e, t) {
	return {
		__type: "VVTypedSchema",
		async parse(n) {
			let r = await /* @__PURE__ */ ah(e, n, t);
			if (r.success) return {
				value: r.output,
				errors: []
			};
			let i = {};
			return c_(r.issues, i), { errors: Object.values(i) };
		},
		cast(n) {
			if (e.async) return n;
			let r = /* @__PURE__ */ ih(e, n, t);
			if (r.success) return r.output;
			let i = /* @__PURE__ */ K(/* @__PURE__ */ _m(e));
			return e_(i) && e_(n) ? a_(i, n) : n;
		},
		describe(t) {
			try {
				if (!t) return {
					required: !u_(e),
					exists: !0
				};
				let n = l_(t, e);
				return n ? {
					required: !u_(n),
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
function c_(e, t) {
	e.forEach((e) => {
		let n = o_(/* @__PURE__ */ Pl(e) || "");
		e.issues && (c_(e.issues.flatMap((e) => e.issues || []), t), !n) || (t[n] || (t[n] = {
			errors: [],
			path: n
		}), t[n].errors.push(e.message));
	});
}
function l_(e, t) {
	if (p_(t) || m_(t)) return t.options.map((t) => l_(e, t)).find(Boolean) ?? null;
	if (!f_(t)) return null;
	if (g(e)) return t.entries[h(e)];
	let n = (e || "").split(/\.|\[(\d+)\]/).filter(Boolean), r = t;
	for (let e = 0; e <= n.length; e++) {
		let t = n[e];
		if (!t || !r) return r;
		p_(r) && (r = r.options.find((e) => f_(e) && e.entries[t]) ?? r), m_(r) && (r = r.options.find((e) => f_(e) && e.entries[t]) ?? r), f_(r) ? r = r.entries[t] || null : t_(t) && d_(r) && (r = r.item);
	}
	return null;
}
function u_(e) {
	return e.type === "optional";
}
function d_(e) {
	return e_(e) && "item" in e;
}
function f_(e) {
	return e_(e) && "entries" in e;
}
function p_(e) {
	return e.type === "intersect";
}
function m_(e) {
	return e.type === "variant";
}
function h_(e, t = {}) {
	return _({
		...t,
		validationSchema: s_(e)
	});
}
var g_ = h_;
z.proxy(xo), l(/* @__PURE__ */ new Map());
var __ = z.proxy("route");
z.proxy(Wc), typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
function v_() {
	return z.get("theme");
}
function y_() {
	let e = v_();
	return Zc() ? e.dark : e.light;
}
var b_ = class {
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
}, x_ = class extends Le {
	constructor(e) {
		super(`Guard ${String(e)} is not available`, 500);
	}
}, S_ = class {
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
			if (!a) throw new x_(r);
			let [o, s] = await Ie(() => a(e, ...i));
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
}, C_ = class {
	static __container_key = "ServiceRegistry";
	guards;
	components;
	constructor() {
		this.guards = new S_(), this.components = new b_();
	}
}, w_ = z.proxy(C_);
function T_(e, ...t) {
	return async (n, r) => await w_.guards.create({
		to: n,
		from: r
	})(e, ...t);
}
T_.required = function(e, ...t) {
	return async (n, r) => w_.guards.create({
		to: n,
		from: r
	}, { required: !0 })(e, ...t);
}, z.proxy(Vc), z.proxy(Uc);
function E_(e) {
	return e;
}
function D_(e, t, n) {
	return {
		event: e,
		listener: t,
		options: n
	};
}
function O_(e) {
	let t = e;
	for (let [e, n] of Object.entries(__.params)) {
		let r = `:${e}`;
		t = t.replace(r, String(n));
	}
	return t;
}
function k_(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = k_(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function A_() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = k_(e)) && (r && (r += " "), r += t);
	return r;
}
var j_ = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, M_ = (e, t) => ({
	classGroupId: e,
	validator: t
}), N_ = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), P_ = "-", F_ = [], I_ = "arbitrary..", L_ = (e) => {
	let t = B_(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return z_(e);
			let n = e.split(P_);
			return R_(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? j_(i, t) : t : i || F_;
			}
			return n[e] || F_;
		}
	};
}, R_ = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = R_(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(P_) : e.slice(t).join(P_), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, z_ = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? I_ + r : void 0;
})(), B_ = (e) => {
	let { theme: t, classGroups: n } = e;
	return V_(n, t);
}, V_ = (e, t) => {
	let n = N_();
	for (let r in e) H_(e[r], n, r, t);
	return n;
}, H_ = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) U_(e[a], t, n, r);
}, U_ = (e, t, n, r) => {
	typeof e == "string" ? W_(e, t, n) : typeof e == "function" ? G_(e, t, n, r) : K_(e, t, n, r);
}, W_ = (e, t, n) => {
	let r = e === "" ? t : q_(t, e);
	r.classGroupId = n;
}, G_ = (e, t, n, r) => {
	J_(e) ? H_(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(M_(n, e)));
}, K_ = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		H_(o, q_(t, a), n, r);
	}
}, q_ = (e, t) => {
	let n = e, r = t.split(P_), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = N_(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, J_ = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Y_ = (e) => {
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
}, X_ = "!", Z_ = ":", Q_ = [], $_ = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), e1 = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === Z_) {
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
		s.endsWith(X_) ? (c = s.slice(0, -1), l = !0) : s.startsWith(X_) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return $_(t, l, c, u);
	};
	if (t) {
		let e = t + Z_, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : $_(Q_, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, t1 = (e) => {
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
}, n1 = (e) => ({
	cache: Y_(e.cacheSize),
	parseClassName: e1(e),
	sortModifiers: t1(e),
	postfixLookupClassGroupIds: r1(e),
	...L_(e)
}), r1 = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, i1 = /\s+/, a1 = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(i1), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + X_ : _, y = v + g;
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
}, o1 = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = s1(n)) && (i && (i += " "), i += r);
	return i;
}, s1 = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = s1(e[r])) && (n && (n += " "), n += t);
	return n;
}, c1 = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = n1(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = a1(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(o1(...e));
}, l1 = [], X = (e) => {
	let t = (t) => t[e] || l1;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, u1 = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, d1 = /^\((?:(\w[\w-]*):)?(.+)\)$/i, f1 = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, p1 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, m1 = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, h1 = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/, g1 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, _1 = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, v1 = (e) => f1.test(e), Z = (e) => !!e && !Number.isNaN(Number(e)), y1 = (e) => !!e && Number.isInteger(Number(e)), b1 = (e) => e.endsWith("%") && Z(e.slice(0, -1)), x1 = (e) => p1.test(e), S1 = () => !0, C1 = (e) => m1.test(e) && !h1.test(e), w1 = () => !1, T1 = (e) => g1.test(e), E1 = (e) => _1.test(e), D1 = (e) => !Q(e) && !$(e), O1 = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), k1 = (e) => W1(e, J1, w1), Q = (e) => u1.test(e), A1 = (e) => W1(e, Y1, C1), j1 = (e) => W1(e, X1, Z), M1 = (e) => W1(e, Q1, S1), N1 = (e) => W1(e, Z1, w1), P1 = (e) => W1(e, K1, w1), F1 = (e) => W1(e, q1, E1), I1 = (e) => W1(e, $1, T1), $ = (e) => d1.test(e), L1 = (e) => G1(e, Y1), R1 = (e) => G1(e, Z1), z1 = (e) => G1(e, K1), B1 = (e) => G1(e, J1), V1 = (e) => G1(e, q1), H1 = (e) => G1(e, $1, !0), U1 = (e) => G1(e, Q1, !0), W1 = (e, t, n) => {
	let r = u1.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, G1 = (e, t, n = !1) => {
	let r = d1.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, K1 = (e) => e === "position" || e === "percentage", q1 = (e) => e === "image" || e === "url", J1 = (e) => e === "length" || e === "size" || e === "bg-size", Y1 = (e) => e === "length", X1 = (e) => e === "number", Z1 = (e) => e === "family-name", Q1 = (e) => e === "number" || e === "weight", $1 = (e) => e === "shadow", e0 = /*#__PURE__*/ c1(() => {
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
		v1,
		"full",
		"auto",
		...w()
	], E = () => [
		y1,
		"none",
		"subgrid",
		$,
		Q
	], D = () => [
		"auto",
		{ span: [
			"full",
			y1,
			$,
			Q
		] },
		y1,
		$,
		Q
	], O = () => [
		y1,
		"auto",
		$,
		Q
	], k = () => [
		"auto",
		"min",
		"max",
		"fr",
		$,
		Q
	], A = () => [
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
	], j = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], M = () => ["auto", ...w()], N = () => [
		v1,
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
	], ee = () => [
		s,
		v1,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], te = () => [
		v1,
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
	], P = () => [
		e,
		$,
		Q
	], ne = () => [
		...b(),
		z1,
		P1,
		{ position: [$, Q] }
	], re = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], F = () => [
		"auto",
		"cover",
		"contain",
		B1,
		k1,
		{ size: [$, Q] }
	], ie = () => [
		b1,
		L1,
		A1
	], I = () => [
		"",
		"none",
		"full",
		l,
		$,
		Q
	], L = () => [
		"",
		Z,
		L1,
		A1
	], ae = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], oe = () => [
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
	], R = () => [
		Z,
		b1,
		z1,
		P1
	], se = () => [
		"",
		"none",
		m,
		$,
		Q
	], ce = () => [
		"none",
		Z,
		$,
		Q
	], le = () => [
		"none",
		Z,
		$,
		Q
	], ue = () => [
		Z,
		$,
		Q
	], de = () => [
		v1,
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
			blur: [x1],
			breakpoint: [x1],
			color: [S1],
			container: [x1],
			"drop-shadow": [x1],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [D1],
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
			"inset-shadow": [x1],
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
			radius: [x1],
			shadow: [x1],
			spacing: ["px", Z],
			text: [x1],
			"text-shadow": [x1],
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
				v1,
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
			"container-named": [O1],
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
				y1,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				v1,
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
				v1,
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
				y1,
				"first",
				"last",
				"none",
				$,
				Q
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: D() }],
			"col-start": [{ "col-start": O() }],
			"col-end": [{ "col-end": O() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: D() }],
			"row-start": [{ "row-start": O() }],
			"row-end": [{ "row-end": O() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": k() }],
			"auto-rows": [{ "auto-rows": k() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...A(), "normal"] }],
			"justify-items": [{ "justify-items": [...j(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...j()] }],
			"align-content": [{ content: ["normal", ...A()] }],
			"align-items": [{ items: [...j(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...j(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": A() }],
			"place-items": [{ "place-items": [...j(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...j()] }],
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
			m: [{ m: M() }],
			mx: [{ mx: M() }],
			my: [{ my: M() }],
			ms: [{ ms: M() }],
			me: [{ me: M() }],
			mbs: [{ mbs: M() }],
			mbe: [{ mbe: M() }],
			mt: [{ mt: M() }],
			mr: [{ mr: M() }],
			mb: [{ mb: M() }],
			ml: [{ ml: M() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: N() }],
			"inline-size": [{ inline: ["auto", ...ee()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ee()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ee()] }],
			"block-size": [{ block: ["auto", ...te()] }],
			"min-block-size": [{ "min-block": ["auto", ...te()] }],
			"max-block-size": [{ "max-block": ["none", ...te()] }],
			w: [{ w: [
				s,
				"screen",
				...N()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...N()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...N()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...N()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...N()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...N()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				L1,
				A1
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				U1,
				M1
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
				b1,
				Q
			] }],
			"font-family": [{ font: [
				R1,
				N1,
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
				j1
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
			"placeholder-color": [{ placeholder: P() }],
			"text-color": [{ text: P() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...ae(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				Z,
				"from-font",
				"auto",
				$,
				A1
			] }],
			"text-decoration-color": [{ decoration: P() }],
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
				y1,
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
			"bg-position": [{ bg: ne() }],
			"bg-repeat": [{ bg: re() }],
			"bg-size": [{ bg: F() }],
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
						y1,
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
						y1,
						$,
						Q
					]
				},
				V1,
				F1
			] }],
			"bg-color": [{ bg: P() }],
			"gradient-from-pos": [{ from: ie() }],
			"gradient-via-pos": [{ via: ie() }],
			"gradient-to-pos": [{ to: ie() }],
			"gradient-from": [{ from: P() }],
			"gradient-via": [{ via: P() }],
			"gradient-to": [{ to: P() }],
			rounded: [{ rounded: I() }],
			"rounded-s": [{ "rounded-s": I() }],
			"rounded-e": [{ "rounded-e": I() }],
			"rounded-t": [{ "rounded-t": I() }],
			"rounded-r": [{ "rounded-r": I() }],
			"rounded-b": [{ "rounded-b": I() }],
			"rounded-l": [{ "rounded-l": I() }],
			"rounded-ss": [{ "rounded-ss": I() }],
			"rounded-se": [{ "rounded-se": I() }],
			"rounded-ee": [{ "rounded-ee": I() }],
			"rounded-es": [{ "rounded-es": I() }],
			"rounded-tl": [{ "rounded-tl": I() }],
			"rounded-tr": [{ "rounded-tr": I() }],
			"rounded-br": [{ "rounded-br": I() }],
			"rounded-bl": [{ "rounded-bl": I() }],
			"border-w": [{ border: L() }],
			"border-w-x": [{ "border-x": L() }],
			"border-w-y": [{ "border-y": L() }],
			"border-w-s": [{ "border-s": L() }],
			"border-w-e": [{ "border-e": L() }],
			"border-w-bs": [{ "border-bs": L() }],
			"border-w-be": [{ "border-be": L() }],
			"border-w-t": [{ "border-t": L() }],
			"border-w-r": [{ "border-r": L() }],
			"border-w-b": [{ "border-b": L() }],
			"border-w-l": [{ "border-l": L() }],
			"divide-x": [{ "divide-x": L() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": L() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...ae(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...ae(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: P() }],
			"border-color-x": [{ "border-x": P() }],
			"border-color-y": [{ "border-y": P() }],
			"border-color-s": [{ "border-s": P() }],
			"border-color-e": [{ "border-e": P() }],
			"border-color-bs": [{ "border-bs": P() }],
			"border-color-be": [{ "border-be": P() }],
			"border-color-t": [{ "border-t": P() }],
			"border-color-r": [{ "border-r": P() }],
			"border-color-b": [{ "border-b": P() }],
			"border-color-l": [{ "border-l": P() }],
			"divide-color": [{ divide: P() }],
			"outline-style": [{ outline: [
				...ae(),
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
				L1,
				A1
			] }],
			"outline-color": [{ outline: P() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				H1,
				I1
			] }],
			"shadow-color": [{ shadow: P() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				H1,
				I1
			] }],
			"inset-shadow-color": [{ "inset-shadow": P() }],
			"ring-w": [{ ring: L() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: P() }],
			"ring-offset-w": [{ "ring-offset": [Z, A1] }],
			"ring-offset-color": [{ "ring-offset": P() }],
			"inset-ring-w": [{ "inset-ring": L() }],
			"inset-ring-color": [{ "inset-ring": P() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				H1,
				I1
			] }],
			"text-shadow-color": [{ "text-shadow": P() }],
			opacity: [{ opacity: [
				Z,
				$,
				Q
			] }],
			"mix-blend": [{ "mix-blend": [
				...oe(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": oe() }],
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
			"mask-image-linear-from-pos": [{ "mask-linear-from": R() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": R() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": P() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": P() }],
			"mask-image-t-from-pos": [{ "mask-t-from": R() }],
			"mask-image-t-to-pos": [{ "mask-t-to": R() }],
			"mask-image-t-from-color": [{ "mask-t-from": P() }],
			"mask-image-t-to-color": [{ "mask-t-to": P() }],
			"mask-image-r-from-pos": [{ "mask-r-from": R() }],
			"mask-image-r-to-pos": [{ "mask-r-to": R() }],
			"mask-image-r-from-color": [{ "mask-r-from": P() }],
			"mask-image-r-to-color": [{ "mask-r-to": P() }],
			"mask-image-b-from-pos": [{ "mask-b-from": R() }],
			"mask-image-b-to-pos": [{ "mask-b-to": R() }],
			"mask-image-b-from-color": [{ "mask-b-from": P() }],
			"mask-image-b-to-color": [{ "mask-b-to": P() }],
			"mask-image-l-from-pos": [{ "mask-l-from": R() }],
			"mask-image-l-to-pos": [{ "mask-l-to": R() }],
			"mask-image-l-from-color": [{ "mask-l-from": P() }],
			"mask-image-l-to-color": [{ "mask-l-to": P() }],
			"mask-image-x-from-pos": [{ "mask-x-from": R() }],
			"mask-image-x-to-pos": [{ "mask-x-to": R() }],
			"mask-image-x-from-color": [{ "mask-x-from": P() }],
			"mask-image-x-to-color": [{ "mask-x-to": P() }],
			"mask-image-y-from-pos": [{ "mask-y-from": R() }],
			"mask-image-y-to-pos": [{ "mask-y-to": R() }],
			"mask-image-y-from-color": [{ "mask-y-from": P() }],
			"mask-image-y-to-color": [{ "mask-y-to": P() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": R() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": R() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": P() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": P() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [Z] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": R() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": R() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": P() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": P() }],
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
			"mask-position": [{ mask: ne() }],
			"mask-repeat": [{ mask: re() }],
			"mask-size": [{ mask: F() }],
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
			blur: [{ blur: se() }],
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
				H1,
				I1
			] }],
			"drop-shadow-color": [{ "drop-shadow": P() }],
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
			"backdrop-blur": [{ "backdrop-blur": se() }],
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
			rotate: [{ rotate: ce() }],
			"rotate-x": [{ "rotate-x": ce() }],
			"rotate-y": [{ "rotate-y": ce() }],
			"rotate-z": [{ "rotate-z": ce() }],
			scale: [{ scale: le() }],
			"scale-x": [{ "scale-x": le() }],
			"scale-y": [{ "scale-y": le() }],
			"scale-z": [{ "scale-z": le() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: ue() }],
			"skew-x": [{ "skew-x": ue() }],
			"skew-y": [{ "skew-y": ue() }],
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
			translate: [{ translate: de() }],
			"translate-x": [{ "translate-x": de() }],
			"translate-y": [{ "translate-y": de() }],
			"translate-z": [{ "translate-z": de() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				y1,
				$,
				Q
			] }],
			accent: [{ accent: P() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: P() }],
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
			"scrollbar-thumb-color": [{ "scrollbar-thumb": P() }],
			"scrollbar-track-color": [{ "scrollbar-track": P() }],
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
			fill: [{ fill: ["none", ...P()] }],
			"stroke-w": [{ stroke: [
				Z,
				L1,
				A1,
				j1
			] }],
			stroke: [{ stroke: ["none", ...P()] }],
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
function t0(...e) {
	return e0(A_(e));
}
function n0(e, t) {
	let n = typeof e == "string" && !t ? `${e}Context` : t, r = Symbol(n);
	return [(t) => {
		let n = i(r, t);
		if (n || n === null) return n;
		throw Error(`Injection \`${r.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
	}, (e) => (c(r, e), e)];
}
var [r0, i0] = n0("Command"), [a0, o0] = n0("CommandGroup");
(function() {
	try {
		if (typeof document < "u") {
			var e = document.createElement("style");
			e.nonce = document.head.querySelector("meta[property=csp-nonce]")?.content, e.appendChild(document.createTextNode("[data-vaul-drawer]{touch-action:none;will-change:transform;transition:transform .5s cubic-bezier(.32,.72,0,1);animation-duration:.5s;animation-timing-function:cubic-bezier(.32,.72,0,1)}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=bottom][data-state=open]{animation-name:slideFromBottom}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=bottom][data-state=closed]{animation-name:slideToBottom}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=top][data-state=open]{animation-name:slideFromTop}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=top][data-state=closed]{animation-name:slideToTop}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=left][data-state=open]{animation-name:slideFromLeft}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=left][data-state=closed]{animation-name:slideToLeft}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=right][data-state=open]{animation-name:slideFromRight}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=right][data-state=closed]{animation-name:slideToRight}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=bottom]{transform:translate3d(0,var(--initial-transform, 100%),0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=top]{transform:translate3d(0,calc(var(--initial-transform, 100%) * -1),0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=left]{transform:translate3d(calc(var(--initial-transform, 100%) * -1),0,0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=right]{transform:translate3d(var(--initial-transform, 100%),0,0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=top],[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=bottom]{transform:translate3d(0,var(--snap-point-height, 0),0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=left],[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=right]{transform:translate3d(var(--snap-point-height, 0),0,0)}[data-vaul-overlay][data-vaul-snap-points=false]{animation-duration:.5s;animation-timing-function:cubic-bezier(.32,.72,0,1)}[data-vaul-overlay][data-vaul-snap-points=false][data-state=open]{animation-name:fadeIn}[data-vaul-overlay][data-state=closed]{animation-name:fadeOut}[data-vaul-animate=false]{animation:none!important}[data-vaul-overlay][data-vaul-snap-points=true]{opacity:0;transition:opacity .5s cubic-bezier(.32,.72,0,1)}[data-vaul-overlay][data-vaul-snap-points=true]{opacity:1}[data-vaul-drawer]:not([data-vaul-custom-container=true]):after{content:\"\";position:absolute;background:inherit;background-color:inherit}[data-vaul-drawer][data-vaul-drawer-direction=top]:after{top:initial;bottom:100%;left:0;right:0;height:200%}[data-vaul-drawer][data-vaul-drawer-direction=bottom]:after{top:100%;bottom:initial;left:0;right:0;height:200%}[data-vaul-drawer][data-vaul-drawer-direction=left]:after{left:initial;right:100%;top:0;bottom:0;width:200%}[data-vaul-drawer][data-vaul-drawer-direction=right]:after{left:100%;right:initial;top:0;bottom:0;width:200%}[data-vaul-overlay][data-vaul-snap-points=true]:not([data-vaul-snap-points-overlay=true]):not([data-state=closed]){opacity:0}[data-vaul-overlay][data-vaul-snap-points-overlay=true]{opacity:1}[data-vaul-handle]{display:block;position:relative;opacity:.7;background:#e2e2e4;margin-left:auto;margin-right:auto;height:5px;width:32px;border-radius:1rem;touch-action:pan-y}[data-vaul-handle]:hover,[data-vaul-handle]:active{opacity:1}[data-vaul-handle-hitarea]{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(100%,2.75rem);height:max(100%,2.75rem);touch-action:inherit}@media (hover: hover) and (pointer: fine){[data-vaul-drawer]{-webkit-user-select:none;user-select:none}}@media (pointer: fine){[data-vaul-handle-hitarea]:{width:100%;height:100%}}@keyframes fadeIn{0%{opacity:0}to{opacity:1}}@keyframes fadeOut{to{opacity:0}}@keyframes slideFromBottom{0%{transform:translate3d(0,var(--initial-transform, 100%),0)}to{transform:translateZ(0)}}@keyframes slideToBottom{to{transform:translate3d(0,var(--initial-transform, 100%),0)}}@keyframes slideFromTop{0%{transform:translate3d(0,calc(var(--initial-transform, 100%) * -1),0)}to{transform:translateZ(0)}}@keyframes slideToTop{to{transform:translate3d(0,calc(var(--initial-transform, 100%) * -1),0)}}@keyframes slideFromLeft{0%{transform:translate3d(calc(var(--initial-transform, 100%) * -1),0,0)}to{transform:translateZ(0)}}@keyframes slideToLeft{to{transform:translate3d(calc(var(--initial-transform, 100%) * -1),0,0)}}@keyframes slideFromRight{0%{transform:translate3d(var(--initial-transform, 100%),0,0)}to{transform:translateZ(0)}}@keyframes slideToRight{to{transform:translate3d(var(--initial-transform, 100%),0,0)}}")), document.head.appendChild(e);
		}
	} catch (e) {
		console.error("vite-plugin-css-injected-by-js", e);
	}
})(), typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var [s0, c0] = n0("DrawerRoot"), [l0, u0] = n0("Sidebar");
new $g().v;
function d0(e = {}) {
	let t = new URL("/api/reloader", window.location.origin), n = y_();
	t.searchParams.append("redirect_to", e.redirectTo || window.location.href), t.searchParams.append("delay", e.delay?.toString() || "3000");
	for (let [e, r] of Object.entries(n)) t.searchParams.append(`colors[${e}]`, r);
	window.location.href = t.toString();
}
export { O_ as a, g_ as c, Be as d, Yc as f, Qc as i, Ni as l, T_ as m, d0 as n, t0 as o, yo as p, D_ as r, bo as s, z as t, E_ as u };

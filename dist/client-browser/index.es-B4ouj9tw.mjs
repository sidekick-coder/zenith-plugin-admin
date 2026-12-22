import * as e from "vue";
import { Comment as t, Fragment as n, Teleport as r, camelize as i, cloneVNode as a, computed as o, createBlock as s, createCommentVNode as c, createElementBlock as l, createElementVNode as u, createSlots as d, createTextVNode as f, createVNode as p, customRef as m, defineComponent as h, effectScope as g, getCurrentInstance as _, getCurrentScope as v, guardReactiveProps as y, h as b, hasInjectionContext as x, inject as S, isRef as C, isVNode as w, markRaw as T, mergeDefaults as E, mergeModels as D, mergeProps as O, nextTick as k, normalizeClass as A, normalizeProps as j, normalizeStyle as M, onBeforeUnmount as ee, onMounted as N, onScopeDispose as te, onUnmounted as P, onUpdated as ne, openBlock as F, provide as re, reactive as ie, ref as I, renderList as L, renderSlot as R, resolveComponent as ae, resolveDynamicComponent as oe, shallowReadonly as se, shallowRef as ce, toDisplayString as z, toHandlerKey as le, toHandlers as ue, toRef as de, toRefs as fe, toValue as B, triggerRef as pe, unref as V, useAttrs as me, useModel as he, vModelText as ge, vShow as _e, watch as H, watchEffect as ve, watchPostEffect as ye, watchSyncEffect as be, withAsyncContext as xe, withCtx as U, withDirectives as Se, withKeys as Ce, withMemo as we, withModifiers as Te } from "vue";
import { n as Ee } from "./shared-DaItbAM8.mjs";
import { ErrorMessage as De, Field as Oe, FieldContextKey as ke, cleanupNonNestedPath as Ae, isNotNestedPath as je, useField as Me, useFieldError as Ne, useForm as Pe, useIsFieldDirty as Fe, useIsFieldTouched as Ie, useIsFieldValid as Le } from "vee-validate";
import { createMemoryHistory as Re, createRouter as ze, createWebHistory as Be, useRoute as Ve, useRouter as He } from "vue-router";
// node_modules/@sidekick-coder/zenith-kit/dist/components/index.es.js
var Ue = Object.create, We = Object.defineProperty, Ge = Object.getOwnPropertyDescriptor, Ke = Object.getOwnPropertyNames, qe = Object.getPrototypeOf, Je = Object.prototype.hasOwnProperty, W = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), Ye = (e, t) => {
	let n = {};
	for (var r in e) We(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || We(n, Symbol.toStringTag, { value: "Module" }), n;
}, Xe = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = Ke(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !Je.call(e, s) && s !== n && We(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = Ge(t, s)) || r.enumerable
	});
	return e;
}, Ze = (e, t, n) => (n = e == null ? {} : Ue(qe(e)), Xe(t || !e || !e.__esModule || !Je.call(e, "default") ? We(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), Qe = class e extends Error {
	status = 500;
	constructor(e, t = 500) {
		super(e), this.name = "BaseException", this.status = t;
	}
	static fromError(t) {
		return new e(t.message, 500);
	}
}, $e = class {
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
		if (!this.entries.has(t)) throw new Qe(`Entry with key "${String(t)}" not found in container.`);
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
}, et = globalThis.clientContainer || new $e();
globalThis.clientContainer = et;
var tt = class extends Ee {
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
}, nt = et.proxy(tt);
function rt(e, t) {
	return v() ? (te(e, t), !0) : !1;
}
function it() {
	let e = /* @__PURE__ */ new Set(), t = (t) => {
		e.delete(t);
	};
	return {
		on: (n) => {
			e.add(n);
			let r = () => t(n);
			return rt(r), { off: r };
		},
		off: t,
		trigger: (...t) => Promise.all(Array.from(e).map((e) => e(...t))),
		clear: () => {
			e.clear();
		}
	};
}
function at(e) {
	let t = !1, n, r = g(!0);
	return ((...i) => (t ||= (n = r.run(() => e(...i)), !0), n));
}
var ot = /* @__PURE__ */ new WeakMap(), st = (...e) => {
	let t = e[0], n = _()?.proxy ?? v();
	if (n == null && !x()) throw Error("injectLocal must be called in setup");
	return n && ot.has(n) && t in ot.get(n) ? ot.get(n)[t] : S(...e);
}, ct = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var lt = (e) => e !== void 0, ut = Object.prototype.toString, dt = (e) => ut.call(e) === "[object Object]", ft = () => {}, pt = /* @__PURE__ */ mt();
function mt() {
	var e, t;
	return ct && !!((e = window) != null && (e = e.navigator) != null && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) == null || (t = t.navigator) == null ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test(window?.navigator.userAgent));
}
function ht(e, t) {
	function n(...n) {
		return new Promise((r, i) => {
			Promise.resolve(e(() => t.apply(this, n), {
				fn: t,
				thisArg: this,
				args: n
			})).then(r).catch(i);
		});
	}
	return n;
}
var gt = (e) => e();
function _t(e, t = {}) {
	let n, r, i = ft, a = (e) => {
		clearTimeout(e), i(), i = ft;
	}, o;
	return (s) => {
		let c = B(e), l = B(t.maxWait);
		return n && a(n), c <= 0 || l !== void 0 && l <= 0 ? (r &&= (a(r), void 0), Promise.resolve(s())) : new Promise((e, u) => {
			i = t.rejectOnCancel ? u : e, o = s, l && !r && (r = setTimeout(() => {
				n && a(n), r = void 0, e(o());
			}, l)), n = setTimeout(() => {
				r && a(r), r = void 0, e(s());
			}, c);
		});
	};
}
function vt(e, t) {
	if (typeof e == "number") return e + t;
	let n = e.match(/^-?\d+\.?\d*/)?.[0] || "", r = e.slice(n.length), i = Number.parseFloat(n) + t;
	return Number.isNaN(i) ? e : i + r;
}
function yt(e) {
	return e.endsWith("rem") ? Number.parseFloat(e) * 16 : Number.parseFloat(e);
}
function bt(e) {
	return Array.isArray(e) ? e : [e];
}
function xt(e) {
	return e || _();
}
function St(e) {
	if (!ct) return e;
	let t = 0, n, r, i = () => {
		--t, r && t <= 0 && (r.stop(), n = void 0, r = void 0);
	};
	return ((...a) => (t += 1, r || (r = g(!0), n = r.run(() => e(...a))), rt(i), n));
}
function Ct(e) {
	return C(e) ? ie(new Proxy({}, {
		get(t, n, r) {
			return V(Reflect.get(e.value, n, r));
		},
		set(t, n, r) {
			return C(e.value[n]) && !C(r) ? e.value[n].value = r : e.value[n] = r, !0;
		},
		deleteProperty(t, n) {
			return Reflect.deleteProperty(e.value, n);
		},
		has(t, n) {
			return Reflect.has(e.value, n);
		},
		ownKeys() {
			return Object.keys(e.value);
		},
		getOwnPropertyDescriptor() {
			return {
				enumerable: !0,
				configurable: !0
			};
		}
	})) : ie(e);
}
function wt(e) {
	return Ct(o(e));
}
function G(e, ...t) {
	let n = t.flat(), r = n[0];
	return wt(() => Object.fromEntries(typeof r == "function" ? Object.entries(fe(e)).filter(([e, t]) => !r(B(t), e)) : Object.entries(fe(e)).filter((e) => !n.includes(e[0]))));
}
function Tt(e, t = 1e4) {
	return m((n, r) => {
		let i = B(e), a, o = () => setTimeout(() => {
			i = B(e), r();
		}, B(t));
		return rt(() => {
			clearTimeout(a);
		}), {
			get() {
				return n(), i;
			},
			set(e) {
				i = e, r(), clearTimeout(a), a = o();
			}
		};
	});
}
function Et(e, t, n = {}) {
	let { eventFilter: r = gt, ...i } = n;
	return H(e, ht(r, t), i);
}
function Dt(e, t) {
	xt(t) && ee(e, t);
}
function Ot(e, t = !0, n) {
	xt(n) ? N(e, n) : t ? e() : k(e);
}
function kt(e, t, n = {}) {
	let { immediate: r = !0, immediateCallback: i = !1 } = n, a = ce(!1), o;
	function s() {
		o &&= (clearTimeout(o), void 0);
	}
	function c() {
		a.value = !1, s();
	}
	function l(...n) {
		i && e(), s(), a.value = !0, o = setTimeout(() => {
			a.value = !1, o = void 0, e(...n);
		}, B(t));
	}
	return r && (a.value = !0, ct && l()), rt(c), {
		isPending: se(a),
		start: l,
		stop: c
	};
}
function At(e, t, n = {}) {
	let { debounce: r = 0, maxWait: i = void 0, ...a } = n;
	return Et(e, t, {
		...a,
		eventFilter: _t(r, { maxWait: i })
	});
}
function jt(e, t, n) {
	return H(e, t, {
		...n,
		immediate: !0
	});
}
var Mt = ct ? window : void 0;
ct && window.document, ct && window.navigator, ct && window.location;
function Nt(e) {
	let t = B(e);
	return t?.$el ?? t;
}
function Pt(...e) {
	let t = (e, t, n, r) => (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r)), n = o(() => {
		let t = bt(B(e[0])).filter((e) => e != null);
		return t.every((e) => typeof e != "string") ? t : void 0;
	});
	return jt(() => [
		n.value?.map((e) => Nt(e)) ?? [Mt].filter((e) => e != null),
		bt(B(n.value ? e[1] : e[0])),
		bt(V(n.value ? e[2] : e[1])),
		B(n.value ? e[3] : e[2])
	], ([e, n, r, i], a, o) => {
		if (!e?.length || !n?.length || !r?.length) return;
		let s = dt(i) ? { ...i } : i, c = e.flatMap((e) => n.flatMap((n) => r.map((r) => t(e, n, r, s))));
		o(() => {
			c.forEach((e) => e());
		});
	}, { flush: "post" });
}
function Ft() {
	let e = ce(!1), t = _();
	return t && N(() => {
		e.value = !0;
	}, t), e;
}
/* @__NO_SIDE_EFFECTS__ */
function It(e) {
	let t = Ft();
	return o(() => (t.value, !!e()));
}
function Lt(e) {
	return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function Rt(...e) {
	let t, n, r = {};
	e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
	let { target: i = Mt, eventName: a = "keydown", passive: o = !1, dedupe: s = !1 } = r, c = Lt(t);
	return Pt(i, a, (e) => {
		e.repeat && B(s) || c(e) && n(e);
	}, o);
}
var zt = Symbol("vueuse-ssr-width");
/* @__NO_SIDE_EFFECTS__ */
function Bt() {
	let e = x() ? st(zt, null) : null;
	return typeof e == "number" ? e : void 0;
}
function Vt(e, t = {}) {
	let { window: n = Mt, ssrWidth: r = /* @__PURE__ */ Bt() } = t, i = /* @__PURE__ */ It(() => n && "matchMedia" in n && typeof n.matchMedia == "function"), a = ce(typeof r == "number"), s = ce(), c = ce(!1);
	return ve(() => {
		a.value ? (a.value = !i.value, c.value = B(e).split(",").some((e) => {
			let t = e.includes("not all"), n = e.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/), i = e.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/), a = !!(n || i);
			return n && a && (a = r >= yt(n[1])), i && a && (a = r <= yt(i[1])), t ? !a : a;
		})) : i.value && (s.value = n.matchMedia(B(e)), c.value = s.value.matches);
	}), Pt(s, "change", (e) => {
		c.value = e.matches;
	}, { passive: !0 }), o(() => c.value);
}
var Ht = {
	sm: 640,
	md: 768,
	lg: 1024,
	xl: 1280,
	"2xl": 1536
};
function Ut(e, t = {}) {
	function n(t, n) {
		let r = B(e[B(t)]);
		return n != null && (r = vt(r, n)), typeof r == "number" && (r = `${r}px`), r;
	}
	let { window: r = Mt, strategy: i = "min-width", ssrWidth: a = /* @__PURE__ */ Bt() } = t, s = typeof a == "number", c = s ? ce(!1) : { value: !0 };
	s && Ot(() => c.value = !!r);
	function l(e, t) {
		return !c.value && s ? e === "min" ? a >= yt(t) : a <= yt(t) : r ? r.matchMedia(`(${e}-width: ${t})`).matches : !1;
	}
	let u = (e) => Vt(() => `(min-width: ${n(e)})`, t), d = (e) => Vt(() => `(max-width: ${n(e)})`, t), f = Object.keys(e).reduce((e, t) => (Object.defineProperty(e, t, {
		get: () => i === "min-width" ? u(t) : d(t),
		enumerable: !0,
		configurable: !0
	}), e), {});
	function p() {
		let t = Object.keys(e).map((e) => [
			e,
			f[e],
			yt(n(e))
		]).sort((e, t) => e[2] - t[2]);
		return o(() => t.filter(([, e]) => e.value).map(([e]) => e));
	}
	return Object.assign(f, {
		greaterOrEqual: u,
		smallerOrEqual: d,
		greater(e) {
			return Vt(() => `(min-width: ${n(e, .1)})`, t);
		},
		smaller(e) {
			return Vt(() => `(max-width: ${n(e, -.1)})`, t);
		},
		between(e, r) {
			return Vt(() => `(min-width: ${n(e)}) and (max-width: ${n(r, -.1)})`, t);
		},
		isGreater(e) {
			return l("min", n(e, .1));
		},
		isGreaterOrEqual(e) {
			return l("min", n(e));
		},
		isSmaller(e) {
			return l("max", n(e, -.1));
		},
		isSmallerOrEqual(e) {
			return l("max", n(e));
		},
		isInBetween(e, t) {
			return l("min", n(e)) && l("max", n(t, -.1));
		},
		current: p,
		active() {
			let e = p();
			return o(() => e.value.length === 0 ? "" : e.value.at(i === "min-width" ? -1 : 0));
		}
	});
}
function Wt(e) {
	return JSON.parse(JSON.stringify(e));
}
function Gt(e, t, n = {}) {
	let { window: r = Mt, ...i } = n, a, s = /* @__PURE__ */ It(() => r && "ResizeObserver" in r), c = () => {
		a &&= (a.disconnect(), void 0);
	}, l = H(o(() => {
		let t = B(e);
		return Array.isArray(t) ? t.map((e) => Nt(e)) : [Nt(t)];
	}), (e) => {
		if (c(), s.value && r) {
			a = new ResizeObserver(t);
			for (let t of e) t && a.observe(t, i);
		}
	}, {
		immediate: !0,
		flush: "post"
	}), u = () => {
		c(), l();
	};
	return rt(u), {
		isSupported: s,
		stop: u
	};
}
function Kt(e, t, n, r = {}) {
	var i, a;
	let { clone: s = !1, passive: c = !1, eventName: l, deep: u = !1, defaultValue: d, shouldEmit: f } = r, p = _(), m = n || p?.emit || (p == null || (i = p.$emit) == null ? void 0 : i.bind(p)) || (p == null || (a = p.proxy) == null || (a = a.$emit) == null ? void 0 : a.bind(p?.proxy)), h = l;
	t ||= "modelValue", h ||= `update:${t.toString()}`;
	let g = (e) => s ? typeof s == "function" ? s(e) : Wt(e) : e, v = () => lt(e[t]) ? g(e[t]) : d, y = (e) => {
		f ? f(e) && m(h, e) : m(h, e);
	};
	if (c) {
		let n = I(v()), r = !1;
		return H(() => e[t], (e) => {
			r || (r = !0, n.value = g(e), k(() => r = !1));
		}), H(n, (n) => {
			!r && (n !== e[t] || u) && y(n);
		}, { deep: u }), n;
	}
	return o({
		get() {
			return v();
		},
		set(e) {
			y(e);
		}
	});
}
function qt() {
	return Ut(Ht);
}
function Jt(e) {
	let t = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)/.exec(e);
	if (!t) throw Error("Invalid RGB color format: " + e);
	return {
		r: parseInt(t[1]),
		g: parseInt(t[2]),
		b: parseInt(t[3])
	};
}
function Yt(e) {
	let t = /rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/.exec(e);
	return t ? {
		r: parseInt(t[1]),
		g: parseInt(t[2]),
		b: parseInt(t[3]),
		a: parseFloat(t[4])
	} : {
		...Jt(e),
		a: 1
	};
}
function Xt(e) {
	let t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
	if (!t) throw Error("Invalid HEX color format: " + e);
	return {
		r: parseInt(t[1], 16),
		g: parseInt(t[2], 16),
		b: parseInt(t[3], 16)
	};
}
function Zt(e) {
	let t = /hsla?\((\d+),\s*(\d+)%,\s*(\d+)%(?:,\s*[\d.]+)?\)/.exec(e);
	if (!t) throw Error("Invalid HSL color format: " + e);
	let n = parseInt(t[1]) / 360, r = parseInt(t[2]) / 100, i = parseInt(t[3]) / 100, a, o, s;
	if (r === 0) a = o = s = i;
	else {
		let e = (e, t, n) => (n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e), t = i < .5 ? i * (1 + r) : i + r - i * r, c = 2 * i - t;
		a = e(c, t, n + 1 / 3), o = e(c, t, n), s = e(c, t, n - 1 / 3);
	}
	return {
		r: Math.round(a * 255),
		g: Math.round(o * 255),
		b: Math.round(s * 255)
	};
}
function Qt(e, t, n) {
	e /= 255, t /= 255, n /= 255;
	let r = Math.max(e, t, n), i = Math.min(e, t, n), a = (r + i) / 2;
	if (r === i) return {
		h: 0,
		s: 0,
		l: Math.round(a * 100)
	};
	let o = r - i, s = a > .5 ? o / (2 - r - i) : o / (r + i), c = 0;
	switch (r) {
		case e:
			c = ((t - n) / o + (t < n ? 6 : 0)) * 60;
			break;
		case t:
			c = ((n - e) / o + 2) * 60;
			break;
		case n: c = ((e - t) / o + 4) * 60;
	}
	return {
		h: Math.round(c),
		s: Math.round(s * 100),
		l: Math.round(a * 100)
	};
}
function en(e, t, n) {
	let r = (e) => {
		let t = e.toString(16);
		return t.length === 1 ? "0" + t : t;
	};
	return `#${r(e)}${r(t)}${r(n)}`;
}
function tn(e) {
	let t = /oklch\(([\d.]+)\s+([\d.]+)\s+([\d.]+)\)/.exec(e);
	if (!t) throw Error("Invalid OKLCH color format: " + e);
	return {
		l: parseFloat(t[1]),
		c: parseFloat(t[2]),
		h: parseFloat(t[3])
	};
}
function nn(e) {
	let { l: t, c: n, h: r } = tn(e), i = r * Math.PI / 180, a = n * Math.cos(i), o = n * Math.sin(i), s = t + .3963377774 * a + .2158037573 * o, c = t - .1055613458 * a - .0638541728 * o, l = t - .0894841775 * a - 1.291485548 * o, u = s * s * s, d = c * c * c, f = l * l * l, p = 4.0767416621 * u - 3.3077115913 * d + .2309699292 * f, m = -1.2684380046 * u + 2.6097574011 * d - .3413193965 * f, h = -.0041960863 * u - .7034186147 * d + 1.707614701 * f, g = (e) => e >= .0031308 ? 1.055 * e ** (1 / 2.4) - .055 : 12.92 * e;
	return p = g(p), m = g(m), h = g(h), {
		r: Math.round(Math.max(0, Math.min(1, p)) * 255),
		g: Math.round(Math.max(0, Math.min(1, m)) * 255),
		b: Math.round(Math.max(0, Math.min(1, h)) * 255)
	};
}
function rn(e, t, n) {
	e /= 255, t /= 255, n /= 255;
	let r = (e) => e >= .04045 ? ((e + .055) / 1.055) ** 2.4 : e / 12.92;
	e = r(e), t = r(t), n = r(n);
	let i = .4122214708 * e + .5363325363 * t + .0514459929 * n, a = .2119034982 * e + .6806995451 * t + .1073969566 * n, o = .0883024619 * e + .2817188376 * t + .6299787005 * n, s = Math.cbrt(i), c = Math.cbrt(a), l = Math.cbrt(o), u = .2104542553 * s + .793617785 * c - .0040720468 * l, d = 1.9779984951 * s - 2.428592205 * c + .4505937099 * l, f = .0259040371 * s + .7827717662 * c - .808675766 * l, p = Math.sqrt(d * d + f * f), m = 180 / Math.PI * Math.atan2(f, d);
	return m < 0 && (m += 360), {
		l: Math.round(u * 1e3) / 1e3,
		c: Math.round(p * 1e3) / 1e3,
		h: Math.round(m * 1e3) / 1e3
	};
}
function an(e) {
	let t = C(e) ? e : I(B(e));
	return o({
		get() {
			return t.value ? t.value.startsWith("#") ? "hex" : /^rgba/.test(t.value) ? "rgba" : /^rgb/.test(t.value) ? "rgb" : /^oklch/.test(t.value) ? "oklch" : /^hsla/.test(t.value) ? "hsla" : /^hsl/.test(t.value) ? "hsl" : "unknown" : null;
		},
		set(e) {
			if (!t.value || !e) return;
			let n = on(t).value;
			if (n) {
				if (e === "hex") t.value = en(n.r, n.g, n.b);
				else if (e === "rgb") t.value = `rgb(${n.r}, ${n.g}, ${n.b})`;
				else if (e === "rgba") t.value = `rgba(${n.r}, ${n.g}, ${n.b}, 1)`;
				else if (e === "hsl") {
					let e = Qt(n.r, n.g, n.b);
					t.value = `hsl(${e.h}, ${e.s}%, ${e.l}%)`;
				} else if (e === "hsla") {
					let e = Qt(n.r, n.g, n.b);
					t.value = `hsla(${e.h}, ${e.s}%, ${e.l}%)`;
				} else if (e === "oklch") {
					let e = rn(n.r, n.g, n.b);
					t.value = `oklch(${e.l} ${e.c} ${e.h})`;
				}
			}
		}
	});
}
function on(e) {
	let t = C(e) ? e : I(B(e)), n = an(t);
	return o({
		get() {
			if (!t.value) return null;
			if (n.value === "rgba") {
				let e = Yt(t.value);
				return {
					r: e.r,
					g: e.g,
					b: e.b
				};
			}
			return n.value === "rgb" ? Jt(t.value) : n.value === "hex" && t.value.length === 7 ? Xt(t.value) : n.value === "hsl" ? Zt(t.value) : n.value === "oklch" ? nn(t.value) : null;
		},
		set() {
			if (t.value) {
				if (n.value === "rgb") {
					let e = Jt(t.value);
					t.value = `rgb(${e.r}, ${e.g}, ${e.b})`;
				}
				if (n.value === "rgba") {
					let e = Yt(t.value);
					t.value = `rgba(${e.r}, ${e.g}, ${e.b}, ${e.a})`;
				}
			}
		}
	});
}
function sn(e) {
	let t = C(e) ? e : I(B(e)), n = an(t), r = on(t);
	return o({
		get() {
			return r.value ? n.value === "rgba" ? Yt(t.value) : {
				...r.value,
				a: 1
			} : null;
		},
		set(e) {
			e && t.value && (n.value === "rgba" ? t.value = `rgba(${e.r}, ${e.g}, ${e.b}, ${e.a})` : n.value === "rgb" && (t.value = `rgb(${e.r}, ${e.g}, ${e.b})`));
		}
	});
}
function cn(e) {
	let t = C(e) ? e : I(B(e)), n = an(t), r = on(t);
	return o({
		get() {
			return r.value ? Qt(r.value.r, r.value.g, r.value.b) : null;
		},
		set(e) {
			if (e && t.value) {
				if (n.value === "hsl") t.value = `hsl(${e.h}, ${e.s}%, ${e.l}%)`;
				else if (n.value === "hsla") t.value = `hsla(${e.h}, ${e.s}%, ${e.l}%)`;
				else if (n.value === "hex") {
					let n = Zt(`hsl(${e.h}, ${e.s}%, ${e.l}%)`);
					t.value = en(n.r, n.g, n.b);
				} else if (n.value === "rgba") {
					let n = Zt(`hsl(${e.h}, ${e.s}%, ${e.l}%)`);
					t.value = `rgba(${n.r}, ${n.g}, ${n.b}, 1)`;
				} else if (n.value === "rgb") {
					let n = Zt(`hsl(${e.h}, ${e.s}%, ${e.l}%)`);
					t.value = `rgb(${n.r}, ${n.g}, ${n.b})`;
				} else if (n.value === "oklch") {
					let n = Zt(`hsl(${e.h}, ${e.s}%, ${e.l}%)`), r = rn(n.r, n.g, n.b);
					t.value = `oklch(${r.l} ${r.c} ${r.h})`;
				}
			}
		}
	});
}
function ln(e) {
	let t = C(e) ? e : I(B(e)), n = an(t), r = on(t);
	return o({
		get() {
			return r.value ? en(r.value.r, r.value.g, r.value.b) : null;
		},
		set(e) {
			e && n.value === "hex" && (t.value = e.startsWith("#") ? e : `#${e}`);
		}
	});
}
function un(e) {
	let t = C(e) ? e : I(B(e)), n = an(t), r = ln(t), i = on(t), a = sn(t);
	return {
		type: n,
		color: t,
		hex: r,
		rgb: i,
		hsl: cn(t),
		oklch: o({
			get() {
				return i.value ? rn(i.value.r, i.value.g, i.value.b) : null;
			},
			set(e) {
				if (!e) return;
				if (n.value === "oklch") {
					t.value = `oklch(${e.l} ${e.c} ${e.h})`;
					return;
				}
				let r = nn(`oklch(${e.l} ${e.c} ${e.h})`);
				n.value === "hex" ? t.value = en(r.r, r.g, r.b) : n.value === "rgb" && (t.value = `rgb(${r.r}, ${r.g}, ${r.b})`);
			}
		}),
		rgba: a
	};
}
var dn = typeof global == "object" && global && global.Object === Object && global, fn = typeof self == "object" && self && self.Object === Object && self, pn = dn || fn || Function("return this")(), mn = pn.Symbol, hn = Object.prototype, gn = hn.hasOwnProperty, _n = hn.toString, vn = mn ? mn.toStringTag : void 0;
function yn(e) {
	var t = gn.call(e, vn), n = e[vn];
	try {
		e[vn] = void 0;
		var r = !0;
	} catch {}
	var i = _n.call(e);
	return r && (t ? e[vn] = n : delete e[vn]), i;
}
var bn = Object.prototype.toString;
function xn(e) {
	return bn.call(e);
}
var Sn = "[object Null]", Cn = "[object Undefined]", wn = mn ? mn.toStringTag : void 0;
function Tn(e) {
	return e == null ? e === void 0 ? Cn : Sn : wn && wn in Object(e) ? yn(e) : xn(e);
}
function En(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
var Dn = "[object AsyncFunction]", On = "[object Function]", kn = "[object GeneratorFunction]", An = "[object Proxy]";
function jn(e) {
	if (!En(e)) return !1;
	var t = Tn(e);
	return t == On || t == kn || t == Dn || t == An;
}
var Mn = pn["__core-js_shared__"], Nn = function() {
	var e = /[^.]+$/.exec(Mn && Mn.keys && Mn.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function Pn(e) {
	return !!Nn && Nn in e;
}
var Fn = Function.prototype.toString;
function In(e) {
	if (e != null) {
		try {
			return Fn.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
var Ln = /[\\^$.*+?()[\]{}|]/g, Rn = /^\[object .+?Constructor\]$/, zn = Function.prototype, Bn = Object.prototype, Vn = zn.toString, Hn = Bn.hasOwnProperty, Un = RegExp("^" + Vn.call(Hn).replace(Ln, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function Wn(e) {
	return !En(e) || Pn(e) ? !1 : (jn(e) ? Un : Rn).test(In(e));
}
function Gn(e, t) {
	return e?.[t];
}
function Kn(e, t) {
	var n = Gn(e, t);
	return Wn(n) ? n : void 0;
}
var qn = function() {
	try {
		var e = Kn(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}();
function Jn(e, t, n) {
	t == "__proto__" && qn ? qn(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
function Yn(e, t) {
	return e === t || e !== e && t !== t;
}
var Xn = Object.prototype.hasOwnProperty;
function Zn(e, t, n) {
	var r = e[t];
	(!(Xn.call(e, t) && Yn(r, n)) || n === void 0 && !(t in e)) && Jn(e, t, n);
}
var Qn = Array.isArray;
function $n(e) {
	return typeof e == "object" && !!e;
}
var er = "[object Symbol]";
function tr(e) {
	return typeof e == "symbol" || $n(e) && Tn(e) == er;
}
var nr = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, rr = /^\w*$/;
function ir(e, t) {
	if (Qn(e)) return !1;
	var n = typeof e;
	return n == "number" || n == "symbol" || n == "boolean" || e == null || tr(e) ? !0 : rr.test(e) || !nr.test(e) || t != null && e in Object(t);
}
var ar = Kn(Object, "create"), or = "__lodash_hash_undefined__", sr = Object.prototype.hasOwnProperty, cr = Object.prototype.hasOwnProperty, lr = "__lodash_hash_undefined__";
function ur(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
ur.prototype.clear = function() {
	this.__data__ = ar ? ar(null) : {}, this.size = 0;
}, ur.prototype.delete = function(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}, ur.prototype.get = function(e) {
	var t = this.__data__;
	if (ar) {
		var n = t[e];
		return n === or ? void 0 : n;
	}
	return sr.call(t, e) ? t[e] : void 0;
}, ur.prototype.has = function(e) {
	var t = this.__data__;
	return ar ? t[e] !== void 0 : cr.call(t, e);
}, ur.prototype.set = function(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = ar && t === void 0 ? lr : t, this;
};
function dr(e, t) {
	for (var n = e.length; n--;) if (Yn(e[n][0], t)) return n;
	return -1;
}
var fr = Array.prototype.splice;
function pr(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
pr.prototype.clear = function() {
	this.__data__ = [], this.size = 0;
}, pr.prototype.delete = function(e) {
	var t = this.__data__, n = dr(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : fr.call(t, n, 1), --this.size, !0);
}, pr.prototype.get = function(e) {
	var t = this.__data__, n = dr(t, e);
	return n < 0 ? void 0 : t[n][1];
}, pr.prototype.has = function(e) {
	return dr(this.__data__, e) > -1;
}, pr.prototype.set = function(e, t) {
	var n = this.__data__, r = dr(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
};
var mr = Kn(pn, "Map");
function hr(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
function gr(e, t) {
	var n = e.__data__;
	return hr(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
function _r(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
_r.prototype.clear = function() {
	this.size = 0, this.__data__ = {
		hash: new ur(),
		map: new (mr || pr)(),
		string: new ur()
	};
}, _r.prototype.delete = function(e) {
	var t = gr(this, e).delete(e);
	return this.size -= +!!t, t;
}, _r.prototype.get = function(e) {
	return gr(this, e).get(e);
}, _r.prototype.has = function(e) {
	return gr(this, e).has(e);
}, _r.prototype.set = function(e, t) {
	var n = gr(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
};
var vr = "Expected a function";
function yr(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(vr);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (yr.Cache || _r)(), n;
}
yr.Cache = _r;
var br = 500;
function xr(e) {
	var t = yr(e, function(e) {
		return n.size === br && n.clear(), e;
	}), n = t.cache;
	return t;
}
var Sr = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, Cr = /\\(\\)?/g, wr = xr(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(Sr, function(e, n, r, i) {
		t.push(r ? i.replace(Cr, "$1") : n || e);
	}), t;
});
function Tr(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
var Er = 1 / 0, Dr = mn ? mn.prototype : void 0, Or = Dr ? Dr.toString : void 0;
function kr(e) {
	if (typeof e == "string") return e;
	if (Qn(e)) return Tr(e, kr) + "";
	if (tr(e)) return Or ? Or.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -Er ? "-0" : t;
}
function Ar(e) {
	return e == null ? "" : kr(e);
}
function jr(e, t) {
	return Qn(e) ? e : ir(e, t) ? [e] : wr(Ar(e));
}
var Mr = 0x1fffffffffffff, Nr = /^(?:0|[1-9]\d*)$/;
function Pr(e, t) {
	var n = typeof e;
	return t ??= Mr, !!t && (n == "number" || n != "symbol" && Nr.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
var Fr = 1 / 0;
function Ir(e) {
	if (typeof e == "string" || tr(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -Fr ? "-0" : t;
}
function Lr(e, t, n, r) {
	if (!En(e)) return e;
	t = jr(t, e);
	for (var i = -1, a = t.length, o = a - 1, s = e; s != null && ++i < a;) {
		var c = Ir(t[i]), l = n;
		if (c === "__proto__" || c === "constructor" || c === "prototype") return e;
		if (i != o) {
			var u = s[c];
			l = r ? r(u, c, s) : void 0, l === void 0 && (l = En(u) ? u : Pr(t[i + 1]) ? [] : {});
		}
		Zn(s, c, l), s = s[c];
	}
	return e;
}
function Rr(e, t, n) {
	return e == null ? e : Lr(e, t, n);
}
function zr(e, t = "", n = {}) {
	for (let [r, i] of Object.entries(e)) {
		let e = /^\d+$/.test(r) ? `${t}[${r}]` : t ? `${t}.${r}` : r;
		i && typeof i == "object" ? zr(i, e, n) : n[e] = i;
	}
	return n;
}
function Br(e, t) {
	t = jr(t, e);
	for (var n = 0, r = t.length; e != null && n < r;) e = e[Ir(t[n++])];
	return n && n == r ? e : void 0;
}
function Vr(e, t, n) {
	var r = e == null ? void 0 : Br(e, t);
	return r === void 0 ? n : r;
}
var Hr = Object.prototype.hasOwnProperty;
function Ur(e, t) {
	return e != null && Hr.call(e, t);
}
var Wr = "[object Arguments]";
function Gr(e) {
	return $n(e) && Tn(e) == Wr;
}
var Kr = Object.prototype, qr = Kr.hasOwnProperty, Jr = Kr.propertyIsEnumerable, Yr = Gr(function() {
	return arguments;
}()) ? Gr : function(e) {
	return $n(e) && qr.call(e, "callee") && !Jr.call(e, "callee");
}, Xr = 0x1fffffffffffff;
function Zr(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Xr;
}
function Qr(e, t, n) {
	t = jr(t, e);
	for (var r = -1, i = t.length, a = !1; ++r < i;) {
		var o = Ir(t[r]);
		if (!(a = e != null && n(e, o))) break;
		e = e[o];
	}
	return a || ++r != i ? a : (i = e == null ? 0 : e.length, !!i && Zr(i) && Pr(o, i) && (Qn(e) || Yr(e)));
}
function $r(e, t) {
	return e != null && Qr(e, t, Ur);
}
function ei(e) {
	var t = e == null ? 0 : e.length;
	return t ? e[t - 1] : void 0;
}
function ti(e, t, n) {
	var r = -1, i = e.length;
	t < 0 && (t = -t > i ? 0 : i + t), n = n > i ? i : n, n < 0 && (n += i), i = t > n ? 0 : n - t >>> 0, t >>>= 0;
	for (var a = Array(i); ++r < i;) a[r] = e[r + t];
	return a;
}
function ni(e, t) {
	return t.length < 2 ? e : Br(e, ti(t, 0, -1));
}
var ri = Object.prototype.hasOwnProperty;
function ii(e, t) {
	t = jr(t, e);
	var n = -1, r = t.length;
	if (!r) return !0;
	for (; ++n < r;) {
		var i = Ir(t[n]);
		if (i === "__proto__" && !ri.call(e, "__proto__") || (i === "constructor" || i === "prototype") && n < r - 1) return !1;
	}
	var a = ni(e, t);
	return a == null || delete a[Ir(ei(t))];
}
function ai(e, t) {
	return e == null || ii(e, t);
}
function oi(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
	return e;
}
function si(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? Jn(n, s, c) : Zn(n, s, c);
	}
	return n;
}
function ci(e) {
	return e;
}
function li(e, t, n) {
	switch (n.length) {
		case 0: return e.call(t);
		case 1: return e.call(t, n[0]);
		case 2: return e.call(t, n[0], n[1]);
		case 3: return e.call(t, n[0], n[1], n[2]);
	}
	return e.apply(t, n);
}
var ui = Math.max;
function di(e, t, n) {
	return t = ui(t === void 0 ? e.length - 1 : t, 0), function() {
		for (var r = arguments, i = -1, a = ui(r.length - t, 0), o = Array(a); ++i < a;) o[i] = r[t + i];
		i = -1;
		for (var s = Array(t + 1); ++i < t;) s[i] = r[i];
		return s[t] = n(o), li(e, this, s);
	};
}
function fi(e) {
	return function() {
		return e;
	};
}
var pi = qn ? function(e, t) {
	return qn(e, "toString", {
		configurable: !0,
		enumerable: !1,
		value: fi(t),
		writable: !0
	});
} : ci, mi = 800, hi = 16, gi = Date.now;
function _i(e) {
	var t = 0, n = 0;
	return function() {
		var r = gi(), i = hi - (r - n);
		if (n = r, i > 0) {
			if (++t >= mi) return arguments[0];
		} else t = 0;
		return e.apply(void 0, arguments);
	};
}
var vi = _i(pi);
function yi(e, t) {
	return vi(di(e, t, ci), e + "");
}
function bi(e) {
	return e != null && Zr(e.length) && !jn(e);
}
function xi(e, t, n) {
	if (!En(n)) return !1;
	var r = typeof t;
	return (r == "number" ? bi(n) && Pr(t, n.length) : r == "string" && t in n) ? Yn(n[t], e) : !1;
}
function Si(e) {
	return yi(function(t, n) {
		var r = -1, i = n.length, a = i > 1 ? n[i - 1] : void 0, o = i > 2 ? n[2] : void 0;
		for (a = e.length > 3 && typeof a == "function" ? (i--, a) : void 0, o && xi(n[0], n[1], o) && (a = i < 3 ? void 0 : a, i = 1), t = Object(t); ++r < i;) {
			var s = n[r];
			s && e(t, s, r, a);
		}
		return t;
	});
}
function Ci(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
function wi() {
	return !1;
}
var Ti = typeof exports == "object" && exports && !exports.nodeType && exports, Ei = Ti && typeof module == "object" && module && !module.nodeType && module, Di = Ei && Ei.exports === Ti ? pn.Buffer : void 0, Oi = (Di ? Di.isBuffer : void 0) || wi, ki = "[object Arguments]", Ai = "[object Array]", ji = "[object Boolean]", Mi = "[object Date]", Ni = "[object Error]", Pi = "[object Function]", Fi = "[object Map]", Ii = "[object Number]", Li = "[object Object]", Ri = "[object RegExp]", zi = "[object Set]", Bi = "[object String]", Vi = "[object WeakMap]", Hi = "[object ArrayBuffer]", Ui = "[object DataView]", Wi = "[object Float32Array]", Gi = "[object Float64Array]", Ki = "[object Int8Array]", qi = "[object Int16Array]", Ji = "[object Int32Array]", Yi = "[object Uint8Array]", Xi = "[object Uint8ClampedArray]", Zi = "[object Uint16Array]", Qi = "[object Uint32Array]", $i = {};
$i[Wi] = $i[Gi] = $i[Ki] = $i[qi] = $i[Ji] = $i[Yi] = $i[Xi] = $i[Zi] = $i[Qi] = !0, $i[ki] = $i[Ai] = $i[Hi] = $i[ji] = $i[Ui] = $i[Mi] = $i[Ni] = $i[Pi] = $i[Fi] = $i[Ii] = $i[Li] = $i[Ri] = $i[zi] = $i[Bi] = $i[Vi] = !1;
function ea(e) {
	return $n(e) && Zr(e.length) && !!$i[Tn(e)];
}
function ta(e) {
	return function(t) {
		return e(t);
	};
}
var na = typeof exports == "object" && exports && !exports.nodeType && exports, ra = na && typeof module == "object" && module && !module.nodeType && module, ia = ra && ra.exports === na && dn.process, aa = function() {
	try {
		return ra && ra.require && ra.require("util").types || ia && ia.binding && ia.binding("util");
	} catch {}
}(), oa = aa && aa.isTypedArray, sa = oa ? ta(oa) : ea, ca = Object.prototype.hasOwnProperty;
function la(e, t) {
	var n = Qn(e), r = !n && Yr(e), i = !n && !r && Oi(e), a = !n && !r && !i && sa(e), o = n || r || i || a, s = o ? Ci(e.length, String) : [], c = s.length;
	for (var l in e) (t || ca.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || Pr(l, c))) && s.push(l);
	return s;
}
var ua = Object.prototype;
function da(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || ua);
}
function fa(e, t) {
	return function(n) {
		return e(t(n));
	};
}
var pa = fa(Object.keys, Object), ma = Object.prototype.hasOwnProperty;
function ha(e) {
	if (!da(e)) return pa(e);
	var t = [];
	for (var n in Object(e)) ma.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
function ga(e) {
	return bi(e) ? la(e) : ha(e);
}
var _a = Si(function(e, t, n, r) {
	si(t, ga(t), e, r);
}), va = fa(Object.getPrototypeOf, Object), ya = "[object Object]", ba = Function.prototype, xa = Object.prototype, Sa = ba.toString, Ca = xa.hasOwnProperty, wa = Sa.call(Object);
function Ta(e) {
	if (!$n(e) || Tn(e) != ya) return !1;
	var t = va(e);
	if (t === null) return !0;
	var n = Ca.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && Sa.call(n) == wa;
}
var Ea = "[object DOMException]", Da = "[object Error]";
function Oa(e) {
	if (!$n(e)) return !1;
	var t = Tn(e);
	return t == Da || t == Ea || typeof e.message == "string" && typeof e.name == "string" && !Ta(e);
}
var ka = yi(function(e, t) {
	try {
		return li(e, void 0, t);
	} catch (e) {
		return Oa(e) ? e : Error(e);
	}
});
function Aa(e, t) {
	return Tr(t, function(t) {
		return e[t];
	});
}
var ja = Object.prototype, Ma = ja.hasOwnProperty;
function Na(e, t, n, r) {
	return e === void 0 || Yn(e, ja[n]) && !Ma.call(r, n) ? t : e;
}
var Pa = {
	"\\": "\\",
	"'": "'",
	"\n": "n",
	"\r": "r",
	"\u2028": "u2028",
	"\u2029": "u2029"
};
function Fa(e) {
	return "\\" + Pa[e];
}
var Ia = /<%=([\s\S]+?)%>/g;
function La(e) {
	return function(t) {
		return e?.[t];
	};
}
var Ra = La({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}), za = /[&<>"']/g, Ba = RegExp(za.source);
function Va(e) {
	return e = Ar(e), e && Ba.test(e) ? e.replace(za, Ra) : e;
}
var Ha = {
	escape: /<%-([\s\S]+?)%>/g,
	evaluate: /<%([\s\S]+?)%>/g,
	interpolate: Ia,
	variable: "",
	imports: { _: { escape: Va } }
}, Ua = "Invalid `variable` option passed into `_.template`", Wa = "Invalid `imports` option passed into `_.template`", Ga = /\b__p \+= '';/g, Ka = /\b(__p \+=) '' \+/g, qa = /(__e\(.*?\)|\b__t\)) \+\n'';/g, Ja = /[()=,{}\[\]\/\s]/, Ya = /\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g, Xa = /($^)/, Za = /['\n\r\u2028\u2029\\]/g, Qa = Object.prototype.hasOwnProperty;
function $a(e, t, n) {
	var r = Ha.imports._.templateSettings || Ha;
	n && xi(e, t, n) && (t = void 0), e = Ar(e), t = _a({}, t, r, Na);
	var i = _a({}, t.imports, r.imports, Na), a = ga(i), o = Aa(i, a);
	oi(a, function(e) {
		if (Ja.test(e)) throw Error(Wa);
	});
	var s, c, l = 0, u = t.interpolate || Xa, d = "__p += '", f = RegExp((t.escape || Xa).source + "|" + u.source + "|" + (u === Ia ? Ya : Xa).source + "|" + (t.evaluate || Xa).source + "|$", "g"), p = Qa.call(t, "sourceURL") ? "//# sourceURL=" + (t.sourceURL + "").replace(/\s/g, " ") + "\n" : "";
	e.replace(f, function(t, n, r, i, a, o) {
		return r ||= i, d += e.slice(l, o).replace(Za, Fa), n && (s = !0, d += "' +\n__e(" + n + ") +\n'"), a && (c = !0, d += "';\n" + a + ";\n__p += '"), r && (d += "' +\n((__t = (" + r + ")) == null ? '' : __t) +\n'"), l = o + t.length, t;
	}), d += "';\n";
	var m = Qa.call(t, "variable") && t.variable;
	if (!m) d = "with (obj) {\n" + d + "\n}\n";
	else if (Ja.test(m)) throw Error(Ua);
	d = (c ? d.replace(Ga, "") : d).replace(Ka, "$1").replace(qa, "$1;"), d = "function(" + (m || "obj") + ") {\n" + (m ? "" : "obj || (obj = {});\n") + "var __t, __p = ''" + (s ? ", __e = _.escape" : "") + (c ? ", __j = Array.prototype.join;\nfunction print() { __p += __j.call(arguments, '') }\n" : ";\n") + d + "return __p\n}";
	var h = ka(function() {
		return Function(a, p + "return " + d).apply(void 0, o);
	});
	if (h.source = d, Oa(h)) throw h;
	return h;
}
var eo = class {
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
		return typeof r != "object" || Array.isArray(r) ? !1 : $r(r, e.substring(t.length + 1));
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
		return typeof a != "object" || Array.isArray(a) ? t : Vr(a, e.substring(r.length + 1), t);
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
		(typeof i != "object" || Array.isArray(i)) && (i = {}), Rr(i, e.substring(r.length + 1), t), this.entries.set(r, {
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
		n && (typeof n != "object" || Array.isArray(n) || (ai(n, e.substring(t.length + 1)), this.entries.set(t, {
			key: t,
			source: "runtime",
			value: n
		})));
	}
	clear() {
		this.entries.clear();
	}
	dump() {
		return zr(this.toRecord());
	}
	evaluate(e, t) {
		try {
			return $a(e, { interpolate: /\${{([\s\S]+?)}}/g })(t);
		} catch (t) {
			throw new Qe(`Failed to evaluate template: ${e}. ${t}`);
		}
	}
	evaluateConfig(e) {
		let t = this.toRecord();
		for (let [n, r] of Object.entries(zr(t))) if (typeof r == "string") {
			let t = this.evaluate(r, e);
			this.set(n, t, "evaluated");
		}
	}
};
et.proxy(eo);
var to = /* @__PURE__ */ W(((e, t) => {
	t.exports = TypeError;
})), no = /* @__PURE__ */ W(((e, t) => {
	t.exports = {};
})), ro = /* @__PURE__ */ W(((e, t) => {
	var n = typeof Map == "function" && Map.prototype, r = Object.getOwnPropertyDescriptor && n ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null, i = n && r && typeof r.get == "function" ? r.get : null, a = n && Map.prototype.forEach, o = typeof Set == "function" && Set.prototype, s = Object.getOwnPropertyDescriptor && o ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null, c = o && s && typeof s.get == "function" ? s.get : null, l = o && Set.prototype.forEach, u = typeof WeakMap == "function" && WeakMap.prototype ? WeakMap.prototype.has : null, d = typeof WeakSet == "function" && WeakSet.prototype ? WeakSet.prototype.has : null, f = typeof WeakRef == "function" && WeakRef.prototype ? WeakRef.prototype.deref : null, p = Boolean.prototype.valueOf, m = Object.prototype.toString, h = Function.prototype.toString, g = String.prototype.match, _ = String.prototype.slice, v = String.prototype.replace, y = String.prototype.toUpperCase, b = String.prototype.toLowerCase, x = RegExp.prototype.test, S = Array.prototype.concat, C = Array.prototype.join, w = Array.prototype.slice, T = Math.floor, E = typeof BigInt == "function" ? BigInt.prototype.valueOf : null, D = Object.getOwnPropertySymbols, O = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? Symbol.prototype.toString : null, k = typeof Symbol == "function" && typeof Symbol.iterator == "object", A = typeof Symbol == "function" && Symbol.toStringTag ? Symbol.toStringTag : null, j = Object.prototype.propertyIsEnumerable, M = (typeof Reflect == "function" ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function(e) {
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
	var N = no(), te = N.custom, P = le(te) ? te : null, ne = {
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
		if (fe(s, "quoteStyle") && !fe(ne, s.quoteStyle)) throw TypeError("option \"quoteStyle\" must be \"single\" or \"double\"");
		if (fe(s, "maxStringLength") && (typeof s.maxStringLength == "number" ? s.maxStringLength < 0 && s.maxStringLength !== 1e400 : s.maxStringLength !== null)) throw TypeError("option \"maxStringLength\", if provided, must be a positive integer, Infinity, or `null`");
		var u = !fe(s, "customInspect") || s.customInspect;
		if (typeof u != "boolean" && u !== "symbol") throw TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
		if (fe(s, "indent") && s.indent !== null && s.indent !== "	" && !(parseInt(s.indent, 10) === s.indent && s.indent > 0)) throw TypeError("option \"indent\" must be \"\\t\", an integer > 0, or `null`");
		if (fe(s, "numericSeparator") && typeof s.numericSeparator != "boolean") throw TypeError("option \"numericSeparator\", if provided, must be `true` or `false`");
		var d = s.numericSeparator;
		if (t === void 0) return "undefined";
		if (t === null) return "null";
		if (typeof t == "boolean") return t ? "true" : "false";
		if (typeof t == "string") return ye(t, s);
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
		if (r === void 0 && (r = 0), r >= h && h > 0 && typeof t == "object") return L(t) ? "[Array]" : "[Object]";
		var g = we(s, r);
		if (o === void 0) o = [];
		else if (V(o, t) >= 0) return "[Circular]";
		function y(t, n, i) {
			if (n && (o = w.call(o), o.push(n)), i) {
				var a = { depth: s.depth };
				return fe(s, "quoteStyle") && (a.quoteStyle = s.quoteStyle), e(t, a, r + 1, o);
			}
			return e(t, s, r + 1, o);
		}
		if (typeof t == "function" && !ae(t)) {
			var x = pe(t), T = Ee(t, y);
			return "[Function" + (x ? ": " + x : " (anonymous)") + "]" + (T.length > 0 ? " { " + C.call(T, ", ") + " }" : "");
		}
		if (le(t)) {
			var D = k ? v.call(String(t), /^(Symbol\(.*\))_[^)]*$/, "$1") : O.call(t);
			return typeof t == "object" && !k ? xe(D) : D;
		}
		if (ve(t)) {
			for (var te = "<" + b.call(String(t.nodeName)), F = t.attributes || [], I = 0; I < F.length; I++) te += " " + F[I].name + "=" + re(ie(F[I].value), "double", s);
			return te += ">", t.childNodes && t.childNodes.length && (te += "..."), te += "</" + b.call(String(t.nodeName)) + ">", te;
		}
		if (L(t)) {
			if (t.length === 0) return "[]";
			var de = Ee(t, y);
			return g && !Ce(de) ? "[" + Te(de, g) + "]" : "[ " + C.call(de, ", ") + " ]";
		}
		if (oe(t)) {
			var be = Ee(t, y);
			return !("cause" in Error.prototype) && "cause" in t && !j.call(t, "cause") ? "{ [" + String(t) + "] " + C.call(S.call("[cause]: " + y(t.cause), be), ", ") + " }" : be.length === 0 ? "[" + String(t) + "]" : "{ [" + String(t) + "] " + C.call(be, ", ") + " }";
		}
		if (typeof t == "object" && u) {
			if (P && typeof t[P] == "function" && N) return N(t, { depth: h - r });
			if (u !== "symbol" && typeof t.inspect == "function") return t.inspect();
		}
		if (me(t)) {
			var De = [];
			return a && a.call(t, function(e, n) {
				De.push(y(n, t, !0) + " => " + y(e, t));
			}), Se("Map", i.call(t), De, g);
		}
		if (_e(t)) {
			var Oe = [];
			return l && l.call(t, function(e) {
				Oe.push(y(e, t));
			}), Se("Set", c.call(t), Oe, g);
		}
		if (he(t)) return U("WeakMap");
		if (H(t)) return U("WeakSet");
		if (ge(t)) return U("WeakRef");
		if (ce(t)) return xe(y(Number(t)));
		if (ue(t)) return xe(y(E.call(t)));
		if (z(t)) return xe(p.call(t));
		if (se(t)) return xe(y(String(t)));
		if (typeof window < "u" && t === window) return "{ [object Window] }";
		if (typeof globalThis < "u" && t === globalThis || typeof global < "u" && t === global) return "{ [object globalThis] }";
		if (!R(t) && !ae(t)) {
			var ke = Ee(t, y), Ae = M ? M(t) === Object.prototype : t instanceof Object || t.constructor === Object, je = t instanceof Object ? "" : "null prototype", Me = !Ae && A && Object(t) === t && A in t ? _.call(B(t), 8, -1) : je ? "Object" : "", Ne = (Ae || typeof t.constructor != "function" ? "" : t.constructor.name ? t.constructor.name + " " : "") + (Me || je ? "[" + C.call(S.call([], Me || [], je || []), ": ") + "] " : "");
			return ke.length === 0 ? Ne + "{}" : g ? Ne + "{" + Te(ke, g) + "}" : Ne + "{ " + C.call(ke, ", ") + " }";
		}
		return String(t);
	};
	function re(e, t, n) {
		var r = ne[n.quoteStyle || t];
		return r + e + r;
	}
	function ie(e) {
		return v.call(String(e), /"/g, "&quot;");
	}
	function I(e) {
		return !A || !(typeof e == "object" && (A in e || e[A] !== void 0));
	}
	function L(e) {
		return B(e) === "[object Array]" && I(e);
	}
	function R(e) {
		return B(e) === "[object Date]" && I(e);
	}
	function ae(e) {
		return B(e) === "[object RegExp]" && I(e);
	}
	function oe(e) {
		return B(e) === "[object Error]" && I(e);
	}
	function se(e) {
		return B(e) === "[object String]" && I(e);
	}
	function ce(e) {
		return B(e) === "[object Number]" && I(e);
	}
	function z(e) {
		return B(e) === "[object Boolean]" && I(e);
	}
	function le(e) {
		if (k) return e && typeof e == "object" && e instanceof Symbol;
		if (typeof e == "symbol") return !0;
		if (!e || typeof e != "object" || !O) return !1;
		try {
			return O.call(e), !0;
		} catch {}
		return !1;
	}
	function ue(e) {
		if (!e || typeof e != "object" || !E) return !1;
		try {
			return E.call(e), !0;
		} catch {}
		return !1;
	}
	var de = Object.prototype.hasOwnProperty || function(e) {
		return e in this;
	};
	function fe(e, t) {
		return de.call(e, t);
	}
	function B(e) {
		return m.call(e);
	}
	function pe(e) {
		if (e.name) return e.name;
		var t = g.call(h.call(e), /^function\s*([\w$]+)/);
		return t ? t[1] : null;
	}
	function V(e, t) {
		if (e.indexOf) return e.indexOf(t);
		for (var n = 0, r = e.length; n < r; n++) if (e[n] === t) return n;
		return -1;
	}
	function me(e) {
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
	function he(e) {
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
	function ge(e) {
		if (!f || !e || typeof e != "object") return !1;
		try {
			return f.call(e), !0;
		} catch {}
		return !1;
	}
	function _e(e) {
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
	function H(e) {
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
	function ve(e) {
		return !e || typeof e != "object" ? !1 : typeof HTMLElement < "u" && e instanceof HTMLElement || typeof e.nodeName == "string" && typeof e.getAttribute == "function";
	}
	function ye(e, t) {
		if (e.length > t.maxStringLength) {
			var n = e.length - t.maxStringLength, r = "... " + n + " more character" + (n > 1 ? "s" : "");
			return ye(_.call(e, 0, t.maxStringLength), t) + r;
		}
		var i = F[t.quoteStyle || "single"];
		return i.lastIndex = 0, re(v.call(v.call(e, i, "\\$1"), /[\x00-\x1f]/g, be), "single", t);
	}
	function be(e) {
		var t = e.charCodeAt(0), n = {
			8: "b",
			9: "t",
			10: "n",
			12: "f",
			13: "r"
		}[t];
		return n ? "\\" + n : "\\x" + (t < 16 ? "0" : "") + y.call(t.toString(16));
	}
	function xe(e) {
		return "Object(" + e + ")";
	}
	function U(e) {
		return e + " { ? }";
	}
	function Se(e, t, n, r) {
		var i = r ? Te(n, r) : C.call(n, ", ");
		return e + " (" + t + ") {" + i + "}";
	}
	function Ce(e) {
		for (var t = 0; t < e.length; t++) if (V(e[t], "\n") >= 0) return !1;
		return !0;
	}
	function we(e, t) {
		var n;
		if (e.indent === "	") n = "	";
		else if (typeof e.indent == "number" && e.indent > 0) n = C.call(Array(e.indent + 1), " ");
		else return null;
		return {
			base: n,
			prev: C.call(Array(t + 1), n)
		};
	}
	function Te(e, t) {
		if (e.length === 0) return "";
		var n = "\n" + t.prev + t.base;
		return n + C.call(e, "," + n) + "\n" + t.prev;
	}
	function Ee(e, t) {
		var n = L(e), r = [];
		if (n) {
			r.length = e.length;
			for (var i = 0; i < e.length; i++) r[i] = fe(e, i) ? t(e[i], e) : "";
		}
		var a = typeof D == "function" ? D(e) : [], o;
		if (k) {
			o = {};
			for (var s = 0; s < a.length; s++) o["$" + a[s]] = a[s];
		}
		for (var c in e) fe(e, c) && (n && String(Number(c)) === c && c < e.length || k && o["$" + c] instanceof Symbol || (x.call(/[^\w$]/, c) ? r.push(t(c, e) + ": " + t(e[c], e)) : r.push(c + ": " + t(e[c], e))));
		if (typeof D == "function") for (var l = 0; l < a.length; l++) j.call(e, a[l]) && r.push("[" + t(a[l]) + "]: " + t(e[a[l]], e));
		return r;
	}
})), io = /* @__PURE__ */ W(((e, t) => {
	var n = ro(), r = to(), i = function(e, t, n) {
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
})), ao = /* @__PURE__ */ W(((e, t) => {
	t.exports = Object;
})), oo = /* @__PURE__ */ W(((e, t) => {
	t.exports = Error;
})), so = /* @__PURE__ */ W(((e, t) => {
	t.exports = EvalError;
})), co = /* @__PURE__ */ W(((e, t) => {
	t.exports = RangeError;
})), lo = /* @__PURE__ */ W(((e, t) => {
	t.exports = ReferenceError;
})), uo = /* @__PURE__ */ W(((e, t) => {
	t.exports = SyntaxError;
})), fo = /* @__PURE__ */ W(((e, t) => {
	t.exports = URIError;
})), po = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.abs;
})), mo = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.floor;
})), ho = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.max;
})), go = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.min;
})), _o = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.pow;
})), vo = /* @__PURE__ */ W(((e, t) => {
	t.exports = Math.round;
})), yo = /* @__PURE__ */ W(((e, t) => {
	t.exports = Number.isNaN || function(e) {
		return e !== e;
	};
})), bo = /* @__PURE__ */ W(((e, t) => {
	var n = yo();
	t.exports = function(e) {
		return n(e) || e === 0 ? e : e < 0 ? -1 : 1;
	};
})), xo = /* @__PURE__ */ W(((e, t) => {
	t.exports = Object.getOwnPropertyDescriptor;
})), So = /* @__PURE__ */ W(((e, t) => {
	var n = xo();
	if (n) try {
		n([], "length");
	} catch {
		n = null;
	}
	t.exports = n;
})), Co = /* @__PURE__ */ W(((e, t) => {
	var n = Object.defineProperty || !1;
	if (n) try {
		n({}, "a", { value: 1 });
	} catch {
		n = !1;
	}
	t.exports = n;
})), wo = /* @__PURE__ */ W(((e, t) => {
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
})), To = /* @__PURE__ */ W(((e, t) => {
	var n = typeof Symbol < "u" && Symbol, r = wo();
	t.exports = function() {
		return typeof n != "function" || typeof Symbol != "function" || typeof n("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : r();
	};
})), Eo = /* @__PURE__ */ W(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect.getPrototypeOf || null;
})), Do = /* @__PURE__ */ W(((e, t) => {
	t.exports = ao().getPrototypeOf || null;
})), Oo = /* @__PURE__ */ W(((e, t) => {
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
})), ko = /* @__PURE__ */ W(((e, t) => {
	var n = Oo();
	t.exports = Function.prototype.bind || n;
})), Ao = /* @__PURE__ */ W(((e, t) => {
	t.exports = Function.prototype.call;
})), jo = /* @__PURE__ */ W(((e, t) => {
	t.exports = Function.prototype.apply;
})), Mo = /* @__PURE__ */ W(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect && Reflect.apply;
})), No = /* @__PURE__ */ W(((e, t) => {
	var n = ko(), r = jo(), i = Ao();
	t.exports = Mo() || n.call(i, r);
})), Po = /* @__PURE__ */ W(((e, t) => {
	var n = ko(), r = to(), i = Ao(), a = No();
	t.exports = function(e) {
		if (e.length < 1 || typeof e[0] != "function") throw new r("a function is required");
		return a(n, i, e);
	};
})), Fo = /* @__PURE__ */ W(((e, t) => {
	var n = Po(), r = So(), i;
	try {
		i = [].__proto__ === Array.prototype;
	} catch (e) {
		if (!e || typeof e != "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") throw e;
	}
	var a = !!i && r && r(Object.prototype, "__proto__"), o = Object, s = o.getPrototypeOf;
	t.exports = a && typeof a.get == "function" ? n([a.get]) : typeof s == "function" && function(e) {
		return s(e == null ? e : o(e));
	};
})), Io = /* @__PURE__ */ W(((e, t) => {
	var n = Eo(), r = Do(), i = Fo();
	t.exports = n ? function(e) {
		return n(e);
	} : r ? function(e) {
		if (!e || typeof e != "object" && typeof e != "function") throw TypeError("getProto: not an object");
		return r(e);
	} : i ? function(e) {
		return i(e);
	} : null;
})), Lo = /* @__PURE__ */ W(((e, t) => {
	var n = Function.prototype.call, r = Object.prototype.hasOwnProperty;
	t.exports = ko().call(n, r);
})), Ro = /* @__PURE__ */ W(((e, t) => {
	var n, r = ao(), i = oo(), a = so(), o = co(), s = lo(), c = uo(), l = to(), u = fo(), d = po(), f = mo(), p = ho(), m = go(), h = _o(), g = vo(), _ = bo(), v = Function, y = function(e) {
		try {
			return v("\"use strict\"; return (" + e + ").constructor;")();
		} catch {}
	}, b = So(), x = Co(), S = function() {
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
	}() : S, w = To()(), T = Io(), E = Do(), D = Eo(), O = jo(), k = Ao(), A = {}, j = typeof Uint8Array > "u" || !T ? n : T(Uint8Array), M = {
		__proto__: null,
		"%AggregateError%": typeof AggregateError > "u" ? n : AggregateError,
		"%Array%": Array,
		"%ArrayBuffer%": typeof ArrayBuffer > "u" ? n : ArrayBuffer,
		"%ArrayIteratorPrototype%": w && T ? T([][Symbol.iterator]()) : n,
		"%AsyncFromSyncIteratorPrototype%": n,
		"%AsyncFunction%": A,
		"%AsyncGenerator%": A,
		"%AsyncGeneratorFunction%": A,
		"%AsyncIteratorPrototype%": A,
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
		"%GeneratorFunction%": A,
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
		"%TypedArray%": j,
		"%TypeError%": l,
		"%Uint8Array%": typeof Uint8Array > "u" ? n : Uint8Array,
		"%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? n : Uint8ClampedArray,
		"%Uint16Array%": typeof Uint16Array > "u" ? n : Uint16Array,
		"%Uint32Array%": typeof Uint32Array > "u" ? n : Uint32Array,
		"%URIError%": u,
		"%WeakMap%": typeof WeakMap > "u" ? n : WeakMap,
		"%WeakRef%": typeof WeakRef > "u" ? n : WeakRef,
		"%WeakSet%": typeof WeakSet > "u" ? n : WeakSet,
		"%Function.prototype.call%": k,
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
		M["%Error.prototype%"] = T(T(e));
	}
	var ee = function e(t) {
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
		return M[t] = n, n;
	}, N = {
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
	}, te = ko(), P = Lo(), ne = te.call(k, Array.prototype.concat), F = te.call(O, Array.prototype.splice), re = te.call(k, String.prototype.replace), ie = te.call(k, String.prototype.slice), I = te.call(k, RegExp.prototype.exec), L = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, R = /\\(\\)?/g, ae = function(e) {
		var t = ie(e, 0, 1), n = ie(e, -1);
		if (t === "%" && n !== "%") throw new c("invalid intrinsic syntax, expected closing `%`");
		if (n === "%" && t !== "%") throw new c("invalid intrinsic syntax, expected opening `%`");
		var r = [];
		return re(e, L, function(e, t, n, i) {
			r[r.length] = n ? re(i, R, "$1") : t || e;
		}), r;
	}, oe = function(e, t) {
		var n = e, r;
		if (P(N, n) && (r = N[n], n = "%" + r[0] + "%"), P(M, n)) {
			var i = M[n];
			if (i === A && (i = ee(n)), i === void 0 && !t) throw new l("intrinsic " + e + " exists, but is not available. Please file an issue!");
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
		if (I(/^%?[^%]*%?$/, e) === null) throw new c("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
		var n = ae(e), r = n.length > 0 ? n[0] : "", i = oe("%" + r + "%", t), a = i.name, o = i.value, s = !1, u = i.alias;
		u && (r = u[0], F(n, ne([0, 1], u)));
		for (var d = 1, f = !0; d < n.length; d += 1) {
			var p = n[d], m = ie(p, 0, 1), h = ie(p, -1);
			if ((m === "\"" || m === "'" || m === "`" || h === "\"" || h === "'" || h === "`") && m !== h) throw new c("property names with quotes must have matching quotes");
			if (p !== "constructor" && f || (s = !0), r += "." + p, a = "%" + r + "%", P(M, a)) o = M[a];
			else if (o != null) {
				if (!(p in o)) {
					if (!t) throw new l("base intrinsic for " + e + " exists, but the property is not available.");
					return;
				}
				if (b && d + 1 >= n.length) {
					var g = b(o, p);
					f = !!g, o = f && "get" in g && !("originalValue" in g.get) ? g.get : o[p];
				} else f = P(o, p), o = o[p];
				f && !s && (M[a] = o);
			}
		}
		return o;
	};
})), zo = /* @__PURE__ */ W(((e, t) => {
	var n = Ro(), r = Po(), i = r([n("%String.prototype.indexOf%")]);
	t.exports = function(e, t) {
		var a = n(e, !!t);
		return typeof a == "function" && i(e, ".prototype.") > -1 ? r([a]) : a;
	};
})), Bo = /* @__PURE__ */ W(((e, t) => {
	var n = Ro(), r = zo(), i = ro(), a = to(), o = n("%Map%", !0), s = r("Map.prototype.get", !0), c = r("Map.prototype.set", !0), l = r("Map.prototype.has", !0), u = r("Map.prototype.delete", !0), d = r("Map.prototype.size", !0);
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
})), Vo = /* @__PURE__ */ W(((e, t) => {
	var n = Ro(), r = zo(), i = ro(), a = Bo(), o = to(), s = n("%WeakMap%", !0), c = r("WeakMap.prototype.get", !0), l = r("WeakMap.prototype.set", !0), u = r("WeakMap.prototype.has", !0), d = r("WeakMap.prototype.delete", !0);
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
})), Ho = /* @__PURE__ */ W(((e, t) => {
	var n = to(), r = ro(), i = io(), a = Bo(), o = Vo() || a || i;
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
})), Uo = /* @__PURE__ */ W(((e, t) => {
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
})), Wo = /* @__PURE__ */ W(((e, t) => {
	var n = Uo(), r = Ho(), i = Co(), a = Object.prototype.hasOwnProperty, o = Array.isArray, s = r(), c = function(e, t) {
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
})), Go = /* @__PURE__ */ W(((e, t) => {
	var n = Ho(), r = Wo(), i = Uo(), a = Object.prototype.hasOwnProperty, o = {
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
		var ee = [];
		if (O === void 0) return ee;
		var N;
		if (a === "comma" && s(O)) C && g && (O = r.maybeMap(O, function(e) {
			return e == null ? e : g(e, f.encoder, w, "value", x);
		})), N = [{ value: O.length > 0 ? r.toCoercible(O).join(",") || null : void 0 }];
		else if (s(_)) N = _;
		else {
			var te = Object.keys(O);
			N = v ? te.sort(v) : te;
		}
		var P = String(i), ne = o && s(O) && O.length === 1 ? P + "[]" : P;
		if (c && s(O) && O.length === 0 && Object.keys(O).length === 0) return S(g && !C ? g(ne, f.encoder, w, "key", x) : ne) + "[]";
		for (var F = 0; F < N.length; ++F) {
			var re = N[F], ie = typeof re == "object" && re && re.value !== void 0 ? re.value : O[re];
			if (!(d && ie === null)) {
				var I = y && h ? String(re).replace(/\./g, "%2E") : String(re), L = s(O) ? typeof a == "function" ? a(ne, I) : ne : ne + (y ? "." + I : "[" + I + "]");
				T.set(t, A);
				var R = n();
				R.set(m, T), l(ee, e(ie, L, a, o, c, u, d, h, a === "comma" && C && s(O) ? null : g, _, v, y, b, x, S, C, w, R, E, D + 1));
			}
		}
		return ee;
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
})), Ko = /* @__PURE__ */ W(((e, t) => {
	var n = Ho(), r = Wo(), i = Object.prototype.hasOwnProperty, a = Array.isArray, o = Object.getPrototypeOf, s = String.fromCharCode, c = function(e) {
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
})), qo = /* @__PURE__ */ Ze((/* @__PURE__ */ W(((e, t) => {
	var n = Go(), r = Ko();
	t.exports = {
		formats: Uo(),
		parse: r,
		stringify: n
	};
})))(), 1);
async function Jo(e) {
	try {
		return [null, await e()];
	} catch (e) {
		return [e, null];
	}
}
Jo.sync = function(e) {
	try {
		return [null, e()];
	} catch (e) {
		return [e, null];
	}
};
var Yo = class {
	static __container_entry_key = "ToastService";
	success(e, t) {
		console.log("Success:", e, t);
	}
	error(e, t) {
		console.error("Error:", e, t);
	}
}, Xo = et.proxy(Yo), Zo = class {
	static __container_entry_key = "FetchService";
	async handleError(e) {
		if (e.headers.get("Content-Type")?.includes("json")) {
			let t = await e.json().catch(() => ({ message: $t("Internal Server Error") }));
			return t.message && Xo.error(t.message), t;
		}
		return Xo.error($t("Internal Server Error")), { message: $t("Internal Server Error") };
	}
	buildUrl(e, t) {
		if (!t) return e;
		let n = qo.default.stringify(t, { arrayFormat: "brackets" });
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
		return Jo(() => this.fetch(e, t));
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
}, Qo = et.proxy(Zo), $o = class e {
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
};
function es(e, t, n, r) {
	var i = -1, a = e == null ? 0 : e.length;
	for (r && a && (n = e[++i]); ++i < a;) n = t(n, e[i], i, e);
	return n;
}
var ts = La({
	À: "A",
	Á: "A",
	Â: "A",
	Ã: "A",
	Ä: "A",
	Å: "A",
	à: "a",
	á: "a",
	â: "a",
	ã: "a",
	ä: "a",
	å: "a",
	Ç: "C",
	ç: "c",
	Ð: "D",
	ð: "d",
	È: "E",
	É: "E",
	Ê: "E",
	Ë: "E",
	è: "e",
	é: "e",
	ê: "e",
	ë: "e",
	Ì: "I",
	Í: "I",
	Î: "I",
	Ï: "I",
	ì: "i",
	í: "i",
	î: "i",
	ï: "i",
	Ñ: "N",
	ñ: "n",
	Ò: "O",
	Ó: "O",
	Ô: "O",
	Õ: "O",
	Ö: "O",
	Ø: "O",
	ò: "o",
	ó: "o",
	ô: "o",
	õ: "o",
	ö: "o",
	ø: "o",
	Ù: "U",
	Ú: "U",
	Û: "U",
	Ü: "U",
	ù: "u",
	ú: "u",
	û: "u",
	ü: "u",
	Ý: "Y",
	ý: "y",
	ÿ: "y",
	Æ: "Ae",
	æ: "ae",
	Þ: "Th",
	þ: "th",
	ß: "ss",
	Ā: "A",
	Ă: "A",
	Ą: "A",
	ā: "a",
	ă: "a",
	ą: "a",
	Ć: "C",
	Ĉ: "C",
	Ċ: "C",
	Č: "C",
	ć: "c",
	ĉ: "c",
	ċ: "c",
	č: "c",
	Ď: "D",
	Đ: "D",
	ď: "d",
	đ: "d",
	Ē: "E",
	Ĕ: "E",
	Ė: "E",
	Ę: "E",
	Ě: "E",
	ē: "e",
	ĕ: "e",
	ė: "e",
	ę: "e",
	ě: "e",
	Ĝ: "G",
	Ğ: "G",
	Ġ: "G",
	Ģ: "G",
	ĝ: "g",
	ğ: "g",
	ġ: "g",
	ģ: "g",
	Ĥ: "H",
	Ħ: "H",
	ĥ: "h",
	ħ: "h",
	Ĩ: "I",
	Ī: "I",
	Ĭ: "I",
	Į: "I",
	İ: "I",
	ĩ: "i",
	ī: "i",
	ĭ: "i",
	į: "i",
	ı: "i",
	Ĵ: "J",
	ĵ: "j",
	Ķ: "K",
	ķ: "k",
	ĸ: "k",
	Ĺ: "L",
	Ļ: "L",
	Ľ: "L",
	Ŀ: "L",
	Ł: "L",
	ĺ: "l",
	ļ: "l",
	ľ: "l",
	ŀ: "l",
	ł: "l",
	Ń: "N",
	Ņ: "N",
	Ň: "N",
	Ŋ: "N",
	ń: "n",
	ņ: "n",
	ň: "n",
	ŋ: "n",
	Ō: "O",
	Ŏ: "O",
	Ő: "O",
	ō: "o",
	ŏ: "o",
	ő: "o",
	Ŕ: "R",
	Ŗ: "R",
	Ř: "R",
	ŕ: "r",
	ŗ: "r",
	ř: "r",
	Ś: "S",
	Ŝ: "S",
	Ş: "S",
	Š: "S",
	ś: "s",
	ŝ: "s",
	ş: "s",
	š: "s",
	Ţ: "T",
	Ť: "T",
	Ŧ: "T",
	ţ: "t",
	ť: "t",
	ŧ: "t",
	Ũ: "U",
	Ū: "U",
	Ŭ: "U",
	Ů: "U",
	Ű: "U",
	Ų: "U",
	ũ: "u",
	ū: "u",
	ŭ: "u",
	ů: "u",
	ű: "u",
	ų: "u",
	Ŵ: "W",
	ŵ: "w",
	Ŷ: "Y",
	ŷ: "y",
	Ÿ: "Y",
	Ź: "Z",
	Ż: "Z",
	Ž: "Z",
	ź: "z",
	ż: "z",
	ž: "z",
	Ĳ: "IJ",
	ĳ: "ij",
	Œ: "Oe",
	œ: "oe",
	ŉ: "'n",
	ſ: "s"
}), ns = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g, rs = RegExp("[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]", "g");
function is(e) {
	return e = Ar(e), e && e.replace(ns, ts).replace(rs, "");
}
var as = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g;
function os(e) {
	return e.match(as) || [];
}
var ss = /[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/;
function cs(e) {
	return ss.test(e);
}
var ls = "\\ud800-\\udfff", us = "\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff", ds = "\\u2700-\\u27bf", fs = "a-z\\xdf-\\xf6\\xf8-\\xff", ps = "\\xac\\xb1\\xd7\\xf7", ms = "\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf", hs = "\\u2000-\\u206f", gs = " \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000", _s = "A-Z\\xc0-\\xd6\\xd8-\\xde", vs = "\\ufe0e\\ufe0f", ys = ps + ms + hs + gs, bs = "['’]", xs = "[" + ys + "]", Ss = "[" + us + "]", Cs = "\\d+", ws = "[" + ds + "]", Ts = "[" + fs + "]", Es = "[^" + ls + ys + Cs + ds + fs + _s + "]", Ds = "(?:" + Ss + "|\\ud83c[\\udffb-\\udfff])", Os = "[^" + ls + "]", ks = "(?:\\ud83c[\\udde6-\\uddff]){2}", As = "[\\ud800-\\udbff][\\udc00-\\udfff]", js = "[" + _s + "]", Ms = "\\u200d", Ns = "(?:" + Ts + "|" + Es + ")", Ps = "(?:" + js + "|" + Es + ")", Fs = "(?:" + bs + "(?:d|ll|m|re|s|t|ve))?", Is = "(?:" + bs + "(?:D|LL|M|RE|S|T|VE))?", Ls = Ds + "?", Rs = "[" + vs + "]?", zs = "(?:" + Ms + "(?:" + [
	Os,
	ks,
	As
].join("|") + ")" + Rs + Ls + ")*", Bs = "\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])", Vs = "\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])", Hs = Rs + Ls + zs, Us = "(?:" + [
	ws,
	ks,
	As
].join("|") + ")" + Hs, Ws = RegExp([
	js + "?" + Ts + "+" + Fs + "(?=" + [
		xs,
		js,
		"$"
	].join("|") + ")",
	Ps + "+" + Is + "(?=" + [
		xs,
		js + Ns,
		"$"
	].join("|") + ")",
	js + "?" + Ns + "+" + Fs,
	js + "+" + Is,
	Vs,
	Bs,
	Cs,
	Us
].join("|"), "g");
function Gs(e) {
	return e.match(Ws) || [];
}
function Ks(e, t, n) {
	return e = Ar(e), t = n ? void 0 : t, t === void 0 ? cs(e) ? Gs(e) : os(e) : e.match(t) || [];
}
var qs = RegExp("['’]", "g");
function Js(e) {
	return function(t) {
		return es(Ks(is(t).replace(qs, "")), e, "");
	};
}
var Ys = Js(function(e, t, n) {
	return e + (n ? "-" : "") + t.toLowerCase();
}), Xs = Object.prototype.hasOwnProperty, Zs = Array.isArray, Qs = /* @__PURE__ */ new WeakMap(), $s = function(e, t) {
	return Qs.set(e, t), e;
};
function ec(e) {
	return Qs.has(e);
}
var tc = function(e) {
	return Qs.get(e);
}, nc = function(e, t) {
	Qs.set(e, t);
};
(function() {
	let e = [];
	for (let t = 0; t < 256; ++t) e.push("%" + ((t < 16 ? "0" : "") + t.toString(16)).toUpperCase());
	return e;
})();
var rc = function(e) {
	for (; e.length > 1;) {
		let t = e.pop(), n = t.obj[t.prop];
		if (Zs(n)) {
			let e = [];
			for (let t = 0; t < n.length; ++t) n[t] !== void 0 && e.push(n[t]);
			t.obj[t.prop] = e;
		}
	}
}, ic = function(e, t) {
	let n = t && t.plainObjects ? Object.create(null) : {};
	for (let t = 0; t < e.length; ++t) e[t] !== void 0 && (n[t] = e[t]);
	return n;
}, ac = function e(t, n, r) {
	if (!n) return t;
	if (typeof n != "object") {
		if (Zs(t)) t.push(n);
		else if (t && typeof t == "object") {
			if (ec(t)) {
				var i = tc(t) + 1;
				t[i] = n, nc(t, i);
			} else (r && (r.plainObjects || r.allowPrototypes) || !Xs.call(Object.prototype, n)) && (t[n] = !0);
		} else return [t, n];
		return t;
	}
	if (!t || typeof t != "object") {
		if (ec(n)) {
			for (var a = Object.keys(n), o = r && r.plainObjects ? {
				__proto__: null,
				0: t
			} : { 0: t }, s = 0; s < a.length; s++) {
				var c = parseInt(a[s], 10);
				o[c + 1] = n[a[s]];
			}
			return $s(o, tc(n) + 1);
		}
		return [t].concat(n);
	}
	let l = t;
	return Zs(t) && !Zs(n) && (l = ic(t, r)), Zs(t) && Zs(n) ? (n.forEach(function(n, i) {
		if (Xs.call(t, i)) {
			let a = t[i];
			a && typeof a == "object" && n && typeof n == "object" ? t[i] = e(a, n, r) : t.push(n);
		} else t[i] = n;
	}), t) : Object.keys(n).reduce(function(t, i) {
		let a = n[i];
		if (Xs.call(t, i) && (a = e(t[i], a, r)), i === "__proto__" ? Object.defineProperty(t, i, {
			configurable: !0,
			enumerable: !0,
			value: a,
			writable: !0
		}) : t[i] = a, ec(n) && !ec(t) && $s(t, tc(n)), ec(t)) {
			let e = parseInt(i, 10);
			String(e) === i && e >= 0 && e > tc(t) && nc(t, e);
		}
		return t;
	}, l);
}, oc = function(e) {
	let t = e.replace(/\+/g, " ");
	try {
		return decodeURIComponent(t);
	} catch {
		return t;
	}
}, sc = function(e) {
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
	return rc(t), e;
}, cc = function(e) {
	return Object.prototype.toString.call(e) === "[object RegExp]";
}, lc = function(e, t, n, r) {
	if (ec(e)) {
		var i = tc(e) + 1;
		return e[i] = t, nc(e, i), e;
	}
	var a = [].concat(e, t);
	return a.length > n ? $s(ic(a, { plainObjects: r }), a.length - 1) : a;
}, uc = function(e, t) {
	if (Zs(e)) {
		let n = [];
		for (let r = 0; r < e.length; r += 1) n.push(t(e[r]));
		return n;
	}
	return t(e);
}, dc = Object.prototype.hasOwnProperty, fc = Array.isArray, pc = {
	allowDots: !1,
	allowEmptyArrays: !1,
	allowPrototypes: !1,
	allowSparse: !1,
	arrayLimit: 20,
	comma: !1,
	decodeDotInKeys: !1,
	decoder: oc,
	delimiter: "&",
	depth: 5,
	duplicates: "combine",
	ignoreQueryPrefix: !1,
	parameterLimit: 1e3,
	parseArrays: !0,
	plainObjects: !1,
	strictNullHandling: !1
}, mc = function(e, t) {
	return e && typeof e == "string" && t.comma && e.indexOf(",") > -1 ? e.split(",") : e;
}, hc = function(e, t) {
	let n = { __proto__: null }, r = t.ignoreQueryPrefix ? e.replace(/^\?/, "") : e, i = t.parameterLimit === 1e400 ? void 0 : t.parameterLimit, a = r.split(t.delimiter, i), o = 0;
	for (; o < a.length; ++o) {
		let e = a[o], r = e.indexOf("]="), i = r === -1 ? e.indexOf("=") : r + 1, s, c;
		i === -1 ? (s = t.decoder(e, pc.decoder, "key"), c = t.strictNullHandling ? null : "") : (s = t.decoder(e.slice(0, i), pc.decoder, "key"), c = uc(mc(e.slice(i + 1), t), function(e) {
			return t.decoder(e, pc.decoder, "value");
		})), e.indexOf("[]=") > -1 && (c = fc(c) ? [c] : c), t.comma && fc(c) && c.length > t.arrayLimit && (c = lc([], c, t.arrayLimit, t.plainObjects));
		let l = dc.call(n, s);
		l && t.duplicates === "combine" ? n[s] = lc(n[s], c, t.arrayLimit, t.plainObjects) : l && t.duplicates !== "last" || (n[s] = c);
	}
	return n;
}, gc = function(e, t, n, r) {
	let i = r ? t : mc(t, n);
	for (let t = e.length - 1; t >= 0; --t) {
		let r, a = e[t];
		if (a === "[]" && n.parseArrays) r = ec(i) ? i : n.allowEmptyArrays && (i === "" || n.strictNullHandling && i === null) ? [] : lc([], i, n.arrayLimit, n.plainObjects);
		else {
			r = n.plainObjects ? Object.create(null) : {};
			let e = a.charAt(0) === "[" && a.charAt(a.length - 1) === "]" ? a.slice(1, -1) : a, t = n.decodeDotInKeys ? e.replace(/%2E/g, ".") : e, o = parseInt(t, 10), s = !isNaN(o) && a !== t && String(o) === t && o >= 0 && n.parseArrays;
			!n.parseArrays && t === "" ? r = { 0: i } : s && o <= n.arrayLimit ? (r = [], r[o] = i) : s ? (r[o] = i, $s(r, o)) : t !== "__proto__" && (r[t] = i);
		}
		i = r;
	}
	return i;
}, _c = function(e, t, n, r) {
	if (!e) return;
	let i = n.allowDots ? e.replace(/\.([^.[]+)/g, "[$1]") : e, a = /(\[[^[\]]*])/, o = /(\[[^[\]]*])/g, s = n.depth > 0 && a.exec(i), c = s ? i.slice(0, s.index) : i, l = [];
	if (c) {
		if (!n.plainObjects && dc.call(Object.prototype, c) && !n.allowPrototypes) return;
		l.push(c);
	}
	let u = 0;
	for (; n.depth > 0 && (s = o.exec(i)) !== null && u < n.depth;) {
		if (u += 1, !n.plainObjects && dc.call(Object.prototype, s[1].slice(1, -1)) && !n.allowPrototypes) return;
		l.push(s[1]);
	}
	return s && l.push("[" + i.slice(s.index) + "]"), gc(l, t, n, r);
}, vc = function(e) {
	if (!e) return pc;
	if (e.allowEmptyArrays !== void 0 && typeof e.allowEmptyArrays != "boolean") throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
	if (e.decodeDotInKeys !== void 0 && typeof e.decodeDotInKeys != "boolean") throw TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
	if (e.decoder !== null && e.decoder !== void 0 && typeof e.decoder != "function") throw TypeError("Decoder has to be a function.");
	let t = e.duplicates === void 0 ? pc.duplicates : e.duplicates;
	if (t !== "combine" && t !== "first" && t !== "last") throw TypeError("The duplicates option must be either combine, first, or last");
	return {
		allowDots: e.allowDots === void 0 ? e.decodeDotInKeys === !0 || pc.allowDots : !!e.allowDots,
		allowEmptyArrays: typeof e.allowEmptyArrays == "boolean" ? !!e.allowEmptyArrays : pc.allowEmptyArrays,
		allowPrototypes: typeof e.allowPrototypes == "boolean" ? e.allowPrototypes : pc.allowPrototypes,
		allowSparse: typeof e.allowSparse == "boolean" ? e.allowSparse : pc.allowSparse,
		arrayLimit: typeof e.arrayLimit == "number" ? e.arrayLimit : pc.arrayLimit,
		comma: typeof e.comma == "boolean" ? e.comma : pc.comma,
		decodeDotInKeys: typeof e.decodeDotInKeys == "boolean" ? e.decodeDotInKeys : pc.decodeDotInKeys,
		decoder: typeof e.decoder == "function" ? e.decoder : pc.decoder,
		delimiter: typeof e.delimiter == "string" || cc(e.delimiter) ? e.delimiter : pc.delimiter,
		depth: typeof e.depth == "number" || e.depth === !1 ? +e.depth : pc.depth,
		duplicates: t,
		ignoreQueryPrefix: e.ignoreQueryPrefix === !0,
		parameterLimit: typeof e.parameterLimit == "number" ? e.parameterLimit : pc.parameterLimit,
		parseArrays: e.parseArrays !== !1,
		plainObjects: typeof e.plainObjects == "boolean" ? e.plainObjects : pc.plainObjects,
		strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : pc.strictNullHandling
	};
};
function yc(e, t) {
	let n = vc(t);
	if (e === "" || e == null) return n.plainObjects ? Object.create(null) : {};
	let r = typeof e == "string" ? hc(e, n) : e, i = n.plainObjects ? Object.create(null) : {}, a = Object.keys(r);
	for (let t = 0; t < a.length; ++t) {
		let o = a[t], s = _c(o, r[o], n, typeof e == "string");
		i = ac(i, s, n);
	}
	return n.allowSparse === !0 ? i : sc(i);
}
var bc = /* @__PURE__ */ Ye({
	BASE64_REGEX: () => dl,
	BIC_REGEX: () => fl,
	CUID2_REGEX: () => pl,
	DECIMAL_REGEX: () => ml,
	DIGITS_REGEX: () => hl,
	DOMAIN_REGEX: () => gl,
	EMAIL_REGEX: () => _l,
	EMOJI_REGEX: () => vl,
	HEXADECIMAL_REGEX: () => yl,
	HEX_COLOR_REGEX: () => bl,
	IMEI_REGEX: () => xl,
	IPV4_REGEX: () => Sl,
	IPV6_REGEX: () => Cl,
	IP_REGEX: () => wl,
	ISO_DATE_REGEX: () => Tl,
	ISO_DATE_TIME_REGEX: () => El,
	ISO_DATE_TIME_SECOND_REGEX: () => Dl,
	ISO_TIMESTAMP_REGEX: () => Al,
	ISO_TIME_REGEX: () => Ol,
	ISO_TIME_SECOND_REGEX: () => kl,
	ISO_WEEK_REGEX: () => jl,
	ISRC_REGEX: () => Nl,
	JWS_COMPACT_REGEX: () => Ml,
	KSUID_REGEX: () => Pl,
	MAC48_REGEX: () => Fl,
	MAC64_REGEX: () => Il,
	MAC_REGEX: () => Ll,
	NANO_ID_REGEX: () => Rl,
	OCTAL_REGEX: () => zl,
	RFC_EMAIL_REGEX: () => Bl,
	SLUG_REGEX: () => Vl,
	ULID_REGEX: () => Hl,
	UUID_REGEX: () => Ul,
	ValiError: () => ol,
	_addIssue: () => K,
	_cloneDataset: () => zc,
	_formatCase: () => Bc,
	_getByteCount: () => Hc,
	_getCodePointCount: () => Uc,
	_getGraphemeCount: () => Gc,
	_getLastMetadata: () => Kc,
	_getWordCount: () => Jc,
	_isLuhnAlgo: () => Xc,
	_isSameValueZero: () => Zc,
	_isValidObjectKey: () => Qc,
	_isValueMatch: () => $c,
	_joinExpects: () => el,
	_standardSchema: () => q,
	_stringify: () => Rc,
	any: () => Zf,
	args: () => cl,
	argsAsync: () => ll,
	array: () => Qf,
	arrayAsync: () => $f,
	assert: () => Af,
	awaitAsync: () => ul,
	base64: () => Wl,
	bic: () => Gl,
	bigint: () => ep,
	blob: () => tp,
	boolean: () => np,
	brand: () => Kl,
	bytes: () => ql,
	cache: () => Mf,
	cacheAsync: () => Nf,
	check: () => Jl,
	checkAsync: () => Yl,
	checkItems: () => Xl,
	checkItemsAsync: () => Zl,
	codePoints: () => Ql,
	config: () => Pf,
	creditCard: () => nu,
	cuid2: () => ru,
	custom: () => rp,
	customAsync: () => ip,
	date: () => ap,
	decimal: () => iu,
	deleteGlobalConfig: () => Tc,
	deleteGlobalMessage: () => kc,
	deleteSchemaMessage: () => Nc,
	deleteSpecificMessage: () => Lc,
	description: () => au,
	digits: () => ou,
	domain: () => su,
	email: () => cu,
	emoji: () => lu,
	empty: () => uu,
	endsWith: () => du,
	entries: () => fu,
	entriesFromList: () => tl,
	entriesFromObjects: () => nl,
	enum: () => op,
	enum_: () => op,
	everyItem: () => pu,
	exactOptional: () => sp,
	exactOptionalAsync: () => cp,
	examples: () => mu,
	excludes: () => hu,
	fallback: () => If,
	fallbackAsync: () => Lf,
	file: () => lp,
	filterItems: () => gu,
	findItem: () => _u,
	finite: () => vu,
	flatten: () => Rf,
	flavor: () => yu,
	forward: () => zf,
	forwardAsync: () => Bf,
	function: () => up,
	function_: () => up,
	getDefault: () => Vf,
	getDefaults: () => Hf,
	getDefaultsAsync: () => Uf,
	getDescription: () => Wf,
	getDotPath: () => rl,
	getExamples: () => Gf,
	getFallback: () => Ff,
	getFallbacks: () => Kf,
	getFallbacksAsync: () => qf,
	getGlobalConfig: () => wc,
	getGlobalMessage: () => Oc,
	getMetadata: () => Jf,
	getSchemaMessage: () => Mc,
	getSpecificMessage: () => Ic,
	getTitle: () => Yf,
	graphemes: () => bu,
	gtValue: () => xu,
	guard: () => Su,
	hash: () => wu,
	hexColor: () => Eu,
	hexadecimal: () => Tu,
	imei: () => Du,
	includes: () => Ou,
	instance: () => dp,
	integer: () => ku,
	intersect: () => pp,
	intersectAsync: () => mp,
	ip: () => Au,
	ipv4: () => ju,
	ipv6: () => Mu,
	is: () => Xf,
	isOfKind: () => il,
	isOfType: () => al,
	isValiError: () => sl,
	isbn: () => Ru,
	isoDate: () => Bu,
	isoDateTime: () => Vu,
	isoDateTimeSecond: () => Hu,
	isoTime: () => Uu,
	isoTimeSecond: () => Wu,
	isoTimestamp: () => Gu,
	isoWeek: () => Ku,
	isrc: () => zu,
	jwsCompact: () => qu,
	keyof: () => gm,
	ksuid: () => Ju,
	lazy: () => hp,
	lazyAsync: () => gp,
	length: () => Yu,
	literal: () => _p,
	looseObject: () => vp,
	looseObjectAsync: () => yp,
	looseTuple: () => bp,
	looseTupleAsync: () => xp,
	ltValue: () => Xu,
	mac: () => Zu,
	mac48: () => Qu,
	mac64: () => $u,
	map: () => Sp,
	mapAsync: () => Cp,
	mapItems: () => ed,
	maxBytes: () => td,
	maxCodePoints: () => nd,
	maxEntries: () => rd,
	maxGraphemes: () => id,
	maxLength: () => ad,
	maxSize: () => od,
	maxValue: () => sd,
	maxWords: () => cd,
	message: () => _m,
	metadata: () => ld,
	mimeType: () => ud,
	minBytes: () => dd,
	minCodePoints: () => fd,
	minEntries: () => pd,
	minGraphemes: () => md,
	minLength: () => hd,
	minSize: () => gd,
	minValue: () => _d,
	minWords: () => vd,
	multipleOf: () => yd,
	nan: () => wp,
	nanoid: () => bd,
	never: () => Tp,
	nonEmpty: () => xd,
	nonNullable: () => Ep,
	nonNullableAsync: () => Dp,
	nonNullish: () => Op,
	nonNullishAsync: () => kp,
	nonOptional: () => Ap,
	nonOptionalAsync: () => jp,
	normalize: () => Sd,
	notBytes: () => Cd,
	notCodePoints: () => wd,
	notEntries: () => Td,
	notGraphemes: () => Ed,
	notLength: () => Dd,
	notSize: () => Od,
	notValue: () => kd,
	notValues: () => Ad,
	notWords: () => jd,
	null: () => Mp,
	null_: () => Mp,
	nullable: () => Np,
	nullableAsync: () => Pp,
	nullish: () => Fp,
	nullishAsync: () => Ip,
	number: () => Lp,
	object: () => Rp,
	objectAsync: () => zp,
	objectWithRest: () => Bp,
	objectWithRestAsync: () => Vp,
	octal: () => Md,
	omit: () => vm,
	optional: () => Hp,
	optionalAsync: () => Up,
	parse: () => ym,
	parseAsync: () => bm,
	parseBoolean: () => Fd,
	parseJson: () => Id,
	parser: () => xm,
	parserAsync: () => Sm,
	partial: () => Cm,
	partialAsync: () => wm,
	partialCheck: () => Rd,
	partialCheckAsync: () => zd,
	pick: () => Tm,
	picklist: () => Wp,
	pipe: () => Em,
	pipeAsync: () => Dm,
	promise: () => Gp,
	rawCheck: () => Bd,
	rawCheckAsync: () => Vd,
	rawTransform: () => Hd,
	rawTransformAsync: () => Ud,
	readonly: () => Wd,
	record: () => Kp,
	recordAsync: () => qp,
	reduceItems: () => Gd,
	regex: () => Kd,
	required: () => Om,
	requiredAsync: () => km,
	returns: () => qd,
	returnsAsync: () => Jd,
	rfcEmail: () => Yd,
	safeInteger: () => Xd,
	safeParse: () => Am,
	safeParseAsync: () => jm,
	safeParser: () => Mm,
	safeParserAsync: () => Nm,
	set: () => Jp,
	setAsync: () => Yp,
	setGlobalConfig: () => Cc,
	setGlobalMessage: () => Dc,
	setSchemaMessage: () => jc,
	setSpecificMessage: () => Fc,
	size: () => Zd,
	slug: () => Qd,
	someItem: () => $d,
	sortItems: () => ef,
	startsWith: () => tf,
	strictObject: () => Xp,
	strictObjectAsync: () => Zp,
	strictTuple: () => Qp,
	strictTupleAsync: () => $p,
	string: () => em,
	stringifyJson: () => nf,
	summarize: () => Pm,
	symbol: () => tm,
	title: () => rf,
	toBigint: () => af,
	toBoolean: () => of,
	toCamelCase: () => sf,
	toDate: () => cf,
	toKebabCase: () => lf,
	toLowerCase: () => uf,
	toMaxValue: () => df,
	toMinValue: () => ff,
	toNumber: () => pf,
	toPascalCase: () => mf,
	toSnakeCase: () => hf,
	toString: () => gf,
	toUpperCase: () => _f,
	transform: () => vf,
	transformAsync: () => yf,
	trim: () => bf,
	trimEnd: () => xf,
	trimStart: () => Sf,
	tuple: () => nm,
	tupleAsync: () => rm,
	tupleWithRest: () => im,
	tupleWithRestAsync: () => am,
	ulid: () => Cf,
	undefined: () => om,
	undefined_: () => om,
	undefinedable: () => sm,
	undefinedableAsync: () => cm,
	union: () => um,
	unionAsync: () => dm,
	unknown: () => fm,
	unwrap: () => Fm,
	url: () => wf,
	uuid: () => Tf,
	value: () => Ef,
	values: () => Df,
	variant: () => pm,
	variantAsync: () => mm,
	void: () => hm,
	void_: () => hm,
	words: () => Of
}), xc, Sc = {
	lang: void 0,
	message: void 0,
	abortEarly: void 0,
	abortPipeEarly: void 0
};
function Cc(e) {
	xc = {
		...xc,
		...e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wc(e) {
	return !e && !xc ? Sc : {
		lang: e?.lang ?? xc?.lang,
		message: e?.message,
		abortEarly: e?.abortEarly ?? xc?.abortEarly,
		abortPipeEarly: e?.abortPipeEarly ?? xc?.abortPipeEarly
	};
}
function Tc() {
	xc = void 0;
}
var Ec;
function Dc(e, t) {
	Ec ||= /* @__PURE__ */ new Map(), Ec.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function Oc(e) {
	return Ec?.get(e);
}
function kc(e) {
	Ec?.delete(e);
}
var Ac;
function jc(e, t) {
	Ac ||= /* @__PURE__ */ new Map(), Ac.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function Mc(e) {
	return Ac?.get(e);
}
function Nc(e) {
	Ac?.delete(e);
}
var Pc;
function Fc(e, t, n) {
	Pc ||= /* @__PURE__ */ new Map(), Pc.get(e) || Pc.set(e, /* @__PURE__ */ new Map()), Pc.get(e).set(n, t);
}
/* @__NO_SIDE_EFFECTS__ */
function Ic(e, t) {
	return Pc?.get(e)?.get(t);
}
function Lc(e, t) {
	Pc?.get(e)?.delete(t);
}
/* @__NO_SIDE_EFFECTS__ */
function Rc(e) {
	let t = typeof e;
	return t === "string" ? `"${e}"` : t === "number" || t === "bigint" || t === "boolean" ? `${e}` : t === "object" || t === "function" ? (e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null" : t;
}
function K(e, t, n, r, i) {
	let a = i && "input" in i ? i.input : n.value, o = i?.expected ?? e.expects ?? null, s = i?.received ?? /* @__PURE__ */ Rc(a), c = {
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
	}, l = e.kind === "schema", u = i?.message ?? e.message ?? /* @__PURE__ */ Ic(e.reference, c.lang) ?? (l ? /* @__PURE__ */ Mc(c.lang) : null) ?? r.message ?? /* @__PURE__ */ Oc(c.lang);
	u !== void 0 && (c.message = typeof u == "function" ? u(c) : u), l && (n.typed = !1), n.issues ? n.issues.push(c) : n.issues = [c];
}
/* @__NO_SIDE_EFFECTS__ */
function zc(e) {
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
function Bc(e, t, n, r) {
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
var Vc;
/* @__NO_SIDE_EFFECTS__ */
function Hc(e) {
	return Vc ||= new TextEncoder(), Vc.encode(e).length;
}
/* @__NO_SIDE_EFFECTS__ */
function Uc(e) {
	let t = e.length, n = e.length - 1;
	for (let r = 0; r < n;) e.codePointAt(r) <= 65535 ? r++ : (r += 2, t--);
	return t;
}
var Wc;
/* @__NO_SIDE_EFFECTS__ */
function Gc(e) {
	Wc ||= new Intl.Segmenter();
	let t = Wc.segment(e), n = 0;
	for (let e of t) n++;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function Kc(e, t) {
	if ("pipe" in e) {
		let n = [];
		for (let r = e.pipe.length - 1; r >= 0; r--) {
			let i = e.pipe[r];
			if (i.kind === "schema" && "pipe" in i) n.push(i);
			else if (i.kind === "metadata" && i.type === t) return i[t];
		}
		for (let e of n) {
			let n = /* @__PURE__ */ Kc(e, t);
			if (n !== void 0) return n;
		}
	}
}
var qc;
/* @__NO_SIDE_EFFECTS__ */
function Jc(e, t) {
	qc ||= /* @__PURE__ */ new Map();
	let n = String(e), r = qc.get(n);
	r || (r = new Intl.Segmenter(e, { granularity: "word" }), qc.set(n, r));
	let i = r.segment(t), a = 0;
	for (let e of i) e.isWordLike && a++;
	return a;
}
var Yc = /\D/gu;
/* @__NO_SIDE_EFFECTS__ */
function Xc(e) {
	let t = e.replace(Yc, ""), n = t.length, r = 1, i = 0;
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
function Zc(e, t) {
	return e === t || Number.isNaN(e) && Number.isNaN(t);
}
/* @__NO_SIDE_EFFECTS__ */
function Qc(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) && t !== "__proto__" && t !== "prototype" && t !== "constructor";
}
/* @__NO_SIDE_EFFECTS__ */
function $c(e, t) {
	return Number.isNaN(e) && Number.isNaN(t) || e <= t && e >= t;
}
/* @__NO_SIDE_EFFECTS__ */
function el(e, t) {
	let n = [...new Set(e)];
	return n.length > 1 ? `(${n.join(` ${t} `)})` : n[0] ?? "never";
}
function q(e) {
	return e["~standard"] = {
		version: 1,
		vendor: "valibot",
		validate: (t) => e["~run"]({ value: t }, /* @__PURE__ */ wc())
	}, e;
}
/* @__NO_SIDE_EFFECTS__ */
function tl(e, t) {
	let n = {};
	for (let r of e) n[r] = t;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function nl(e) {
	let t = {};
	for (let n of e) Object.assign(t, n.entries);
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function rl(e) {
	if (e.path) {
		let t = "";
		for (let n of e.path) if (typeof n.key == "string" || typeof n.key == "number") t += t ? `.${n.key}` : n.key;
		else return null;
		return t;
	}
	return null;
}
/* @__NO_SIDE_EFFECTS__ */
function il(e, t) {
	return t.kind === e;
}
/* @__NO_SIDE_EFFECTS__ */
function al(e, t) {
	return t.type === e;
}
var ol = class extends Error {
	constructor(e) {
		super(e[0].message), this.name = "ValiError", this.issues = e;
	}
};
/* @__NO_SIDE_EFFECTS__ */
function sl(e) {
	return e instanceof ol;
}
/* @__NO_SIDE_EFFECTS__ */
function cl(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: cl,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: e }, t);
				if (r.issues) throw new ol(r.issues);
				return n(...r.value);
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ll(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: ll,
		async: !1,
		schema: e,
		"~run"(t, n) {
			let r = t.value;
			return t.value = async (...t) => {
				let i = await e["~run"]({ value: t }, n);
				if (i.issues) throw new ol(i.issues);
				return r(...i.value);
			}, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ul() {
	return {
		kind: "transformation",
		type: "await",
		reference: ul,
		async: !0,
		async "~run"(e) {
			return e.value = await e.value, e;
		}
	};
}
var dl = /^(?:[\da-z+/]{4})*(?:[\da-z+/]{2}==|[\da-z+/]{3}=)?$/iu, fl = /^[A-Z]{6}(?!00)[\dA-Z]{2}(?:[\dA-Z]{3})?$/u, pl = /^[a-z][\da-z]*$/u, ml = /^[+-]?(?:\d*\.)?\d+$/u, hl = /^\d+$/u, gl = /^(?=.{1,253}$)(?:(?![Xx][Nn]--)[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/u, _l = /^[\w+-]+(?:\.[\w+-]+)*@[\da-zA-Z]+(?:[.-][\da-zA-Z]+)*\.[a-zA-Z]{2,}$/u, vl = /^(?:[\u{1F1E6}-\u{1F1FF}]{2}|\u{1F3F4}[\u{E0061}-\u{E007A}]{2}[\u{E0030}-\u{E0039}\u{E0061}-\u{E007A}]{1,3}\u{E007F}|(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation})(?:\u200D(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation}))*)+$/u, yl = /^(?:0[hx])?[\da-fA-F]+$/u, bl = /^#(?:[\da-fA-F]{3,4}|[\da-fA-F]{6}|[\da-fA-F]{8})$/u, xl = /^\d{15}$|^\d{2}-\d{6}-\d{6}-\d$/u, Sl = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$/u, Cl = /^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, wl = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$|^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, Tl = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])$/u, El = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3]):[0-5]\d$/u, Dl = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, Ol = /^(?:0\d|1\d|2[0-3]):[0-5]\d$/u, kl = /^(?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, Al = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}(?:\.\d{1,9})?(?:Z| ?[+-](?:0\d|1\d|2[0-3])(?::?[0-5]\d)?)$/u, jl = /^\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])$/u, Ml = /^(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?$/u, Nl = /^(?:[A-Z]{2}[A-Z\d]{3}\d{7}|[A-Z]{2}-[A-Z\d]{3}-\d{2}-\d{5})$/u, Pl = /^[a-zA-Z0-9]{27}$/u, Fl = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$/u, Il = /^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, Ll = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$|^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, Rl = /^[\w-]+$/u, zl = /^(?:0o)?[0-7]+$/u, Bl = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, Vl = /^[\da-z]+(?:[-_][\da-z]+)*$/u, Hl = /^[0-7][\da-hjkmnp-tv-zA-HJKMNP-TV-Z]{25}$/u, Ul = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;
/* @__NO_SIDE_EFFECTS__ */
function Wl(e) {
	return {
		kind: "validation",
		type: "base64",
		reference: Wl,
		async: !1,
		expects: null,
		requirement: dl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "Base64", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Gl(e) {
	return {
		kind: "validation",
		type: "bic",
		reference: Gl,
		async: !1,
		expects: null,
		requirement: fl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "BIC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Kl(e) {
	return {
		kind: "transformation",
		type: "brand",
		reference: Kl,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ql(e, t) {
	return {
		kind: "validation",
		type: "bytes",
		reference: ql,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Hc(e.value);
				n !== this.requirement && K(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Jl(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: Jl,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "input", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yl(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: Yl,
		async: !0,
		expects: null,
		requirement: e,
		message: t,
		async "~run"(e, t) {
			return e.typed && !await this.requirement(e.value) && K(this, "input", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xl(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: Xl,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) for (let n = 0; n < e.value.length; n++) {
				let r = e.value[n];
				this.requirement(r, n, e.value) || K(this, "item", e, t, {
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
function Zl(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: Zl,
		async: !0,
		expects: null,
		requirement: e,
		message: t,
		async "~run"(e, t) {
			if (e.typed) {
				let n = await Promise.all(e.value.map(this.requirement));
				for (let r = 0; r < e.value.length; r++) if (!n[r]) {
					let n = e.value[r];
					K(this, "item", e, t, {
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
function Ql(e, t) {
	return {
		kind: "validation",
		type: "code_points",
		reference: Ql,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Uc(e.value);
				n !== this.requirement && K(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var $l = /^(?:\d{13,19}|\d{4}(?: \d{3,6}){2,4}|\d{4}(?:-\d{3,6}){2,4})$/u, eu = /[- ]/gu, tu = [
	/^3[47]\d{13}$/u,
	/^3(?:0[0-5]|[68]\d)\d{11,13}$/u,
	/^6(?:011|5\d{2})\d{12,15}$/u,
	/^(?:2131|1800|35\d{3})\d{11}$/u,
	/^(?:5[1-5]\d{2}|222\d|22[3-9]\d|2[3-6]\d{2}|27[01]\d|2720)\d{12}$/u,
	/^(?:6[27]\d{14,17}|81\d{14,17})$/u,
	/^4\d{12}(?:\d{3,6})?$/u
];
/* @__NO_SIDE_EFFECTS__ */
function nu(e) {
	return {
		kind: "validation",
		type: "credit_card",
		reference: nu,
		async: !1,
		expects: null,
		requirement(e) {
			let t;
			return $l.test(e) && (t = e.replace(eu, "")) && tu.some((e) => e.test(t)) && /* @__PURE__ */ Xc(t);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "credit card", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ru(e) {
	return {
		kind: "validation",
		type: "cuid2",
		reference: ru,
		async: !1,
		expects: null,
		requirement: pl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "Cuid2", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function iu(e) {
	return {
		kind: "validation",
		type: "decimal",
		reference: iu,
		async: !1,
		expects: null,
		requirement: ml,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "decimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function au(e) {
	return {
		kind: "metadata",
		type: "description",
		reference: au,
		description: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ou(e) {
	return {
		kind: "validation",
		type: "digits",
		reference: ou,
		async: !1,
		expects: null,
		requirement: hl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "digits", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function su(e) {
	return {
		kind: "validation",
		type: "domain",
		reference: su,
		expects: null,
		async: !1,
		requirement: gl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "domain", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function cu(e) {
	return {
		kind: "validation",
		type: "email",
		reference: cu,
		expects: null,
		async: !1,
		requirement: _l,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function lu(e) {
	return {
		kind: "validation",
		type: "emoji",
		reference: lu,
		async: !1,
		expects: null,
		requirement: vl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "emoji", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function uu(e) {
	return {
		kind: "validation",
		type: "empty",
		reference: uu,
		async: !1,
		expects: "0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length > 0 && K(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function du(e, t) {
	return {
		kind: "validation",
		type: "ends_with",
		reference: du,
		async: !1,
		expects: `"${e}"`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.endsWith(this.requirement) && K(this, "end", e, t, { received: `"${e.value.slice(-this.requirement.length)}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function fu(e, t) {
	return {
		kind: "validation",
		type: "entries",
		reference: fu,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n !== this.requirement && K(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function pu(e, t) {
	return {
		kind: "validation",
		type: "every_item",
		reference: pu,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.every(this.requirement) && K(this, "item", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function mu(e) {
	return {
		kind: "metadata",
		type: "examples",
		reference: mu,
		examples: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function hu(e, t) {
	let n = /* @__PURE__ */ Rc(e);
	return {
		kind: "validation",
		type: "excludes",
		reference: hu,
		async: !1,
		expects: `!${n}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.includes(this.requirement) && K(this, "content", e, t, { received: n }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function gu(e) {
	return {
		kind: "transformation",
		type: "filter_items",
		reference: gu,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.filter(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _u(e) {
	return {
		kind: "transformation",
		type: "find_item",
		reference: _u,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.find(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function vu(e) {
	return {
		kind: "validation",
		type: "finite",
		reference: vu,
		async: !1,
		expects: null,
		requirement: Number.isFinite,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "finite", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function yu(e) {
	return {
		kind: "transformation",
		type: "flavor",
		reference: yu,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function bu(e, t) {
	return {
		kind: "validation",
		type: "graphemes",
		reference: bu,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Gc(e.value);
				n !== this.requirement && K(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xu(e, t) {
	return {
		kind: "validation",
		type: "gt_value",
		reference: xu,
		async: !1,
		expects: `>${e instanceof Date ? e.toJSON() : /* @__PURE__ */ Rc(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value > this.requirement) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ Rc(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Su(e, t) {
	return {
		kind: "transformation",
		type: "guard",
		reference: Su,
		async: !1,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && (K(this, "input", e, t), e.typed = !1), e;
		}
	};
}
var Cu = {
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
function wu(e, t) {
	return {
		kind: "validation",
		type: "hash",
		reference: wu,
		expects: null,
		async: !1,
		requirement: RegExp(e.map((e) => `^[a-fA-F0-9]{${Cu[e]}}$`).join("|"), "u"),
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "hash", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Tu(e) {
	return {
		kind: "validation",
		type: "hexadecimal",
		reference: Tu,
		async: !1,
		expects: null,
		requirement: yl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "hexadecimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Eu(e) {
	return {
		kind: "validation",
		type: "hex_color",
		reference: Eu,
		async: !1,
		expects: null,
		requirement: bl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "hex color", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Du(e) {
	return {
		kind: "validation",
		type: "imei",
		reference: Du,
		async: !1,
		expects: null,
		requirement(e) {
			return xl.test(e) && /* @__PURE__ */ Xc(e);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "IMEI", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ou(e, t) {
	let n = /* @__PURE__ */ Rc(e);
	return {
		kind: "validation",
		type: "includes",
		reference: Ou,
		async: !1,
		expects: n,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.includes(this.requirement) && K(this, "content", e, t, { received: `!${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ku(e) {
	return {
		kind: "validation",
		type: "integer",
		reference: ku,
		async: !1,
		expects: null,
		requirement: Number.isInteger,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "integer", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Au(e) {
	return {
		kind: "validation",
		type: "ip",
		reference: Au,
		async: !1,
		expects: null,
		requirement: wl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "IP", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ju(e) {
	return {
		kind: "validation",
		type: "ipv4",
		reference: ju,
		async: !1,
		expects: null,
		requirement: Sl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "IPv4", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Mu(e) {
	return {
		kind: "validation",
		type: "ipv6",
		reference: Mu,
		async: !1,
		expects: null,
		requirement: Cl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "IPv6", e, t), e;
		}
	};
}
function Nu(e) {
	let t = e.split("").map((e) => e === "X" ? 10 : parseInt(e)), n = 0;
	for (let e = 0; e < 10; e++) n += t[e] * (10 - e);
	return n % 11 == 0;
}
function Pu(e) {
	let t = e.split("").map((e) => parseInt(e)), n = 0;
	for (let e = 0; e < 13; e++) n += t[e] * (e % 2 == 0 ? 1 : 3);
	return n % 10 == 0;
}
var Fu = /[- ]/gu, Iu = /^\d{9}[\dX]$/u, Lu = /^\d{13}$/u;
/* @__NO_SIDE_EFFECTS__ */
function Ru(e) {
	return {
		kind: "validation",
		type: "isbn",
		reference: Ru,
		async: !1,
		expects: null,
		requirement(e) {
			let t = e.replace(Fu, "");
			return Iu.test(t) ? Nu(t) : Lu.test(t) ? Pu(t) : !1;
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "ISBN", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zu(e) {
	return {
		kind: "validation",
		type: "isrc",
		reference: zu,
		async: !1,
		expects: null,
		requirement: Nl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "ISRC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bu(e) {
	return {
		kind: "validation",
		type: "iso_date",
		reference: Bu,
		async: !1,
		expects: null,
		requirement: Tl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "date", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vu(e) {
	return {
		kind: "validation",
		type: "iso_date_time",
		reference: Vu,
		async: !1,
		expects: null,
		requirement: El,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "date-time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hu(e) {
	return {
		kind: "validation",
		type: "iso_date_time_second",
		reference: Hu,
		async: !1,
		expects: null,
		requirement: Dl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "date-time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Uu(e) {
	return {
		kind: "validation",
		type: "iso_time",
		reference: Uu,
		async: !1,
		expects: null,
		requirement: Ol,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wu(e) {
	return {
		kind: "validation",
		type: "iso_time_second",
		reference: Wu,
		async: !1,
		expects: null,
		requirement: kl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Gu(e) {
	return {
		kind: "validation",
		type: "iso_timestamp",
		reference: Gu,
		async: !1,
		expects: null,
		requirement: Al,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "timestamp", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ku(e) {
	return {
		kind: "validation",
		type: "iso_week",
		reference: Ku,
		async: !1,
		expects: null,
		requirement: jl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "week", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qu(e) {
	return {
		kind: "validation",
		type: "jws_compact",
		reference: qu,
		async: !1,
		expects: null,
		requirement: Ml,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "JWS compact", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ju(e) {
	return {
		kind: "validation",
		type: "ksuid",
		reference: Ju,
		async: !1,
		expects: null,
		requirement: Pl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "KSUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yu(e, t) {
	return {
		kind: "validation",
		type: "length",
		reference: Yu,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length !== this.requirement && K(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xu(e, t) {
	return {
		kind: "validation",
		type: "lt_value",
		reference: Xu,
		async: !1,
		expects: `<${e instanceof Date ? e.toJSON() : /* @__PURE__ */ Rc(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value < this.requirement) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ Rc(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zu(e) {
	return {
		kind: "validation",
		type: "mac",
		reference: Zu,
		async: !1,
		expects: null,
		requirement: Ll,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qu(e) {
	return {
		kind: "validation",
		type: "mac48",
		reference: Qu,
		async: !1,
		expects: null,
		requirement: Fl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "48-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $u(e) {
	return {
		kind: "validation",
		type: "mac64",
		reference: $u,
		async: !1,
		expects: null,
		requirement: Il,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "64-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ed(e) {
	return {
		kind: "transformation",
		type: "map_items",
		reference: ed,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.map(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function td(e, t) {
	return {
		kind: "validation",
		type: "max_bytes",
		reference: td,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Hc(e.value);
				n > this.requirement && K(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function nd(e, t) {
	return {
		kind: "validation",
		type: "max_code_points",
		reference: nd,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Uc(e.value);
				n > this.requirement && K(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function rd(e, t) {
	return {
		kind: "validation",
		type: "max_entries",
		reference: rd,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n > this.requirement && K(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function id(e, t) {
	return {
		kind: "validation",
		type: "max_graphemes",
		reference: id,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Gc(e.value);
				n > this.requirement && K(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ad(e, t) {
	return {
		kind: "validation",
		type: "max_length",
		reference: ad,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length > this.requirement && K(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function od(e, t) {
	return {
		kind: "validation",
		type: "max_size",
		reference: od,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size > this.requirement && K(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function sd(e, t) {
	return {
		kind: "validation",
		type: "max_value",
		reference: sd,
		async: !1,
		expects: `<=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ Rc(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value <= this.requirement) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ Rc(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function cd(e, t, n) {
	return {
		kind: "validation",
		type: "max_words",
		reference: cd,
		async: !1,
		expects: `<=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Jc(this.locales, e.value);
				n > this.requirement && K(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ld(e) {
	return {
		kind: "metadata",
		type: "metadata",
		reference: ld,
		metadata: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ud(e, t) {
	return {
		kind: "validation",
		type: "mime_type",
		reference: ud,
		async: !1,
		expects: /* @__PURE__ */ el(e.map((e) => `"${e}"`), "|"),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.includes(e.value.type) && K(this, "MIME type", e, t, { received: `"${e.value.type}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function dd(e, t) {
	return {
		kind: "validation",
		type: "min_bytes",
		reference: dd,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Hc(e.value);
				n < this.requirement && K(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function fd(e, t) {
	return {
		kind: "validation",
		type: "min_code_points",
		reference: fd,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Uc(e.value);
				n < this.requirement && K(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function pd(e, t) {
	return {
		kind: "validation",
		type: "min_entries",
		reference: pd,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n < this.requirement && K(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function md(e, t) {
	return {
		kind: "validation",
		type: "min_graphemes",
		reference: md,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Gc(e.value);
				n < this.requirement && K(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function hd(e, t) {
	return {
		kind: "validation",
		type: "min_length",
		reference: hd,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length < this.requirement && K(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function gd(e, t) {
	return {
		kind: "validation",
		type: "min_size",
		reference: gd,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size < this.requirement && K(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _d(e, t) {
	return {
		kind: "validation",
		type: "min_value",
		reference: _d,
		async: !1,
		expects: `>=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ Rc(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value >= this.requirement) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ Rc(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function vd(e, t, n) {
	return {
		kind: "validation",
		type: "min_words",
		reference: vd,
		async: !1,
		expects: `>=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Jc(this.locales, e.value);
				n < this.requirement && K(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function yd(e, t) {
	return {
		kind: "validation",
		type: "multiple_of",
		reference: yd,
		async: !1,
		expects: `%${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value % this.requirement != 0 && K(this, "multiple", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function bd(e) {
	return {
		kind: "validation",
		type: "nanoid",
		reference: bd,
		async: !1,
		expects: null,
		requirement: Rl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "Nano ID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xd(e) {
	return {
		kind: "validation",
		type: "non_empty",
		reference: xd,
		async: !1,
		expects: "!0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length === 0 && K(this, "length", e, t, { received: "0" }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Sd(e) {
	return {
		kind: "transformation",
		type: "normalize",
		reference: Sd,
		async: !1,
		form: e,
		"~run"(e) {
			return e.value = e.value.normalize(this.form), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Cd(e, t) {
	return {
		kind: "validation",
		type: "not_bytes",
		reference: Cd,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Hc(e.value);
				n === this.requirement && K(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wd(e, t) {
	return {
		kind: "validation",
		type: "not_code_points",
		reference: wd,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Uc(e.value);
				n === this.requirement && K(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Td(e, t) {
	return {
		kind: "validation",
		type: "not_entries",
		reference: Td,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n === this.requirement && K(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ed(e, t) {
	return {
		kind: "validation",
		type: "not_graphemes",
		reference: Ed,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Gc(e.value);
				n === this.requirement && K(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Dd(e, t) {
	return {
		kind: "validation",
		type: "not_length",
		reference: Dd,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length === this.requirement && K(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Od(e, t) {
	return {
		kind: "validation",
		type: "not_size",
		reference: Od,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size === this.requirement && K(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function kd(e, t) {
	return {
		kind: "validation",
		type: "not_value",
		reference: kd,
		async: !1,
		expects: e instanceof Date ? `!${e.toJSON()}` : `!${/* @__PURE__ */ Rc(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && /* @__PURE__ */ $c(this.requirement, e.value) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ Rc(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ad(e, t) {
	return {
		kind: "validation",
		type: "not_values",
		reference: Ad,
		async: !1,
		expects: `!${/* @__PURE__ */ el(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ Rc(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && this.requirement.some((t) => /* @__PURE__ */ $c(t, e.value)) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ Rc(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function jd(e, t, n) {
	return {
		kind: "validation",
		type: "not_words",
		reference: jd,
		async: !1,
		expects: `!${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Jc(this.locales, e.value);
				n === this.requirement && K(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Md(e) {
	return {
		kind: "validation",
		type: "octal",
		reference: Md,
		async: !1,
		expects: null,
		requirement: zl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "octal", e, t), e;
		}
	};
}
var Nd = [
	!0,
	1,
	"true",
	"1",
	"yes",
	"y",
	"on",
	"enabled"
], Pd = [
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
function Fd(e, t) {
	let n = (e) => typeof e == "string" ? e.toLowerCase() : e, r = e?.truthy ?? Nd, i = e?.falsy ?? Pd, a = e?.truthy ? e.truthy.map(n) : Nd, o = e?.falsy ? e.falsy.map(n) : Pd;
	return {
		kind: "transformation",
		type: "parse_boolean",
		reference: Fd,
		expects: /* @__PURE__ */ el([...r, ...i].map(Rc), "|"),
		config: e,
		message: t,
		async: !1,
		"~run"(e, t) {
			let r = n(e.value);
			return a.includes(r) ? e.value = !0 : o.includes(r) ? e.value = !1 : (K(this, "boolean", e, t), e.typed = !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Id(e, t) {
	return {
		kind: "transformation",
		type: "parse_json",
		reference: Id,
		config: e,
		message: t,
		async: !1,
		"~run"(e, t) {
			try {
				e.value = JSON.parse(e.value, this.config?.reviver);
			} catch (n) {
				if (n instanceof Error) K(this, "JSON", e, t, { received: `"${n.message}"` }), e.typed = !1;
				else throw n;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ld(e, t) {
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
function Rd(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: Rd,
		async: !1,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		"~run"(t, n) {
			return (t.typed || /* @__PURE__ */ Ld(t, e)) && !this.requirement(t.value) && K(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zd(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: zd,
		async: !0,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		async "~run"(t, n) {
			return (t.typed || /* @__PURE__ */ Ld(t, e)) && !await this.requirement(t.value) && K(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bd(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: Bd,
		async: !1,
		expects: null,
		"~run"(t, n) {
			return e({
				dataset: t,
				config: n,
				addIssue: (e) => K(this, e?.label ?? "input", t, n, e)
			}), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vd(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: Vd,
		async: !0,
		expects: null,
		async "~run"(t, n) {
			return await e({
				dataset: t,
				config: n,
				addIssue: (e) => K(this, e?.label ?? "input", t, n, e)
			}), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hd(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: Hd,
		async: !1,
		"~run"(t, n) {
			let r = e({
				dataset: t,
				config: n,
				addIssue: (e) => K(this, e?.label ?? "input", t, n, e),
				NEVER: null
			});
			return t.issues ? t.typed = !1 : t.value = r, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ud(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: Ud,
		async: !0,
		async "~run"(t, n) {
			let r = await e({
				dataset: t,
				config: n,
				addIssue: (e) => K(this, e?.label ?? "input", t, n, e),
				NEVER: null
			});
			return t.issues ? t.typed = !1 : t.value = r, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wd() {
	return {
		kind: "transformation",
		type: "readonly",
		reference: Wd,
		async: !1,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Gd(e, t) {
	return {
		kind: "transformation",
		type: "reduce_items",
		reference: Gd,
		async: !1,
		operation: e,
		initial: t,
		"~run"(e) {
			return e.value = e.value.reduce(this.operation, this.initial), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Kd(e, t) {
	return {
		kind: "validation",
		type: "regex",
		reference: Kd,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "format", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qd(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: qd,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: n(...e) }, t);
				if (r.issues) throw new ol(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Jd(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: Jd,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = async (...e) => {
				let r = await this.schema["~run"]({ value: await n(...e) }, t);
				if (r.issues) throw new ol(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yd(e) {
	return {
		kind: "validation",
		type: "rfc_email",
		reference: Yd,
		expects: null,
		async: !1,
		requirement: Bl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xd(e) {
	return {
		kind: "validation",
		type: "safe_integer",
		reference: Xd,
		async: !1,
		expects: null,
		requirement: Number.isSafeInteger,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && K(this, "safe integer", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zd(e, t) {
	return {
		kind: "validation",
		type: "size",
		reference: Zd,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size !== this.requirement && K(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qd(e) {
	return {
		kind: "validation",
		type: "slug",
		reference: Qd,
		async: !1,
		expects: null,
		requirement: Vl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "slug", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $d(e, t) {
	return {
		kind: "validation",
		type: "some_item",
		reference: $d,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.some(this.requirement) && K(this, "item", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ef(e) {
	return {
		kind: "transformation",
		type: "sort_items",
		reference: ef,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.sort(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function tf(e, t) {
	return {
		kind: "validation",
		type: "starts_with",
		reference: tf,
		async: !1,
		expects: `"${e}"`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.startsWith(this.requirement) && K(this, "start", e, t, { received: `"${e.value.slice(0, this.requirement.length)}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function nf(e, t) {
	return {
		kind: "transformation",
		type: "stringify_json",
		reference: nf,
		message: t,
		config: e,
		async: !1,
		"~run"(e, t) {
			try {
				let n = JSON.stringify(e.value, this.config?.replacer, this.config?.space);
				n === void 0 ? (K(this, "JSON", e, t), e.typed = !1) : e.value = n;
			} catch (n) {
				if (n instanceof Error) K(this, "JSON", e, t, { received: `"${n.message}"` }), e.typed = !1;
				else throw n;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function rf(e) {
	return {
		kind: "metadata",
		type: "title",
		reference: rf,
		title: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function af(e) {
	return {
		kind: "transformation",
		type: "to_bigint",
		reference: af,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = BigInt(e.value);
			} catch {
				K(this, "bigint", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function of() {
	return {
		kind: "transformation",
		type: "to_boolean",
		reference: of,
		async: !1,
		"~run"(e) {
			return e.value = !!e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function sf() {
	return {
		kind: "transformation",
		type: "to_camel_case",
		reference: sf,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ Bc(e.value, "", !1, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function cf(e) {
	return {
		kind: "transformation",
		type: "to_date",
		reference: cf,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = new Date(e.value), isNaN(e.value) && (K(this, "date", e, t, { received: "\"Invalid Date\"" }), e.typed = !1);
			} catch {
				K(this, "date", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function lf() {
	return {
		kind: "transformation",
		type: "to_kebab_case",
		reference: lf,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ Bc(e.value, "-", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function uf() {
	return {
		kind: "transformation",
		type: "to_lower_case",
		reference: uf,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toLowerCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function df(e) {
	return {
		kind: "transformation",
		type: "to_max_value",
		reference: df,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value > this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ff(e) {
	return {
		kind: "transformation",
		type: "to_min_value",
		reference: ff,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value < this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function pf(e) {
	return {
		kind: "transformation",
		type: "to_number",
		reference: pf,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = Number(e.value), isNaN(e.value) && (K(this, "number", e, t), e.typed = !1);
			} catch {
				K(this, "number", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function mf() {
	return {
		kind: "transformation",
		type: "to_pascal_case",
		reference: mf,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ Bc(e.value, "", !0, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function hf() {
	return {
		kind: "transformation",
		type: "to_snake_case",
		reference: hf,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ Bc(e.value, "_", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function gf(e) {
	return {
		kind: "transformation",
		type: "to_string",
		reference: gf,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = String(e.value);
			} catch {
				K(this, "string", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _f() {
	return {
		kind: "transformation",
		type: "to_upper_case",
		reference: _f,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toUpperCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function vf(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: vf,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function yf(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: yf,
		async: !0,
		operation: e,
		async "~run"(e) {
			return e.value = await this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function bf() {
	return {
		kind: "transformation",
		type: "trim",
		reference: bf,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trim(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xf() {
	return {
		kind: "transformation",
		type: "trim_end",
		reference: xf,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimEnd(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Sf() {
	return {
		kind: "transformation",
		type: "trim_start",
		reference: Sf,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimStart(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Cf(e) {
	return {
		kind: "validation",
		type: "ulid",
		reference: Cf,
		async: !1,
		expects: null,
		requirement: Hl,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "ULID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wf(e) {
	return {
		kind: "validation",
		type: "url",
		reference: wf,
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
			return e.typed && !this.requirement(e.value) && K(this, "URL", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Tf(e) {
	return {
		kind: "validation",
		type: "uuid",
		reference: Tf,
		async: !1,
		expects: null,
		requirement: Ul,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && K(this, "UUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ef(e, t) {
	return {
		kind: "validation",
		type: "value",
		reference: Ef,
		async: !1,
		expects: e instanceof Date ? e.toJSON() : /* @__PURE__ */ Rc(e),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !/* @__PURE__ */ $c(this.requirement, e.value) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ Rc(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Df(e, t) {
	return {
		kind: "validation",
		type: "values",
		reference: Df,
		async: !1,
		expects: `${/* @__PURE__ */ el(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ Rc(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.some((t) => /* @__PURE__ */ $c(t, e.value)) && K(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ Rc(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Of(e, t, n) {
	return {
		kind: "validation",
		type: "words",
		reference: Of,
		async: !1,
		expects: `${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Jc(this.locales, e.value);
				n !== this.requirement && K(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var kf = { abortEarly: !0 };
function Af(e, t) {
	let n = e["~run"]({ value: t }, kf).issues;
	if (n) throw new ol(n);
}
var jf = class {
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
function Mf(e, t) {
	return q({
		...e,
		cacheConfig: t,
		cache: new jf(t),
		"~run"(t, n) {
			let r = this.cache.key(t.value, n), i = this.cache.get(r);
			return i || this.cache.set(r, i = e["~run"](t, n)), /* @__PURE__ */ zc(i);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Nf(e, t) {
	let n;
	return q({
		...e,
		async: !0,
		cacheConfig: t,
		cache: new jf(t),
		async "~run"(t, r) {
			let i = this.cache.key(t.value, r), a = this.cache.get(i);
			if (a) return /* @__PURE__ */ zc(a);
			let o = n?.get(i);
			o || (n ??= /* @__PURE__ */ new Map(), o = Promise.resolve(e["~run"](t, r)), n.set(i, o));
			try {
				let e = await o;
				return this.cache.set(i, e), /* @__PURE__ */ zc(e);
			} finally {
				n?.delete(i);
			}
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Pf(e, t) {
	return q({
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
function Ff(e, t, n) {
	return typeof e.fallback == "function" ? e.fallback(t, n) : e.fallback;
}
/* @__NO_SIDE_EFFECTS__ */
function If(e, t) {
	return q({
		...e,
		fallback: t,
		"~run"(t, n) {
			let r = e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: /* @__PURE__ */ Ff(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Lf(e, t) {
	return q({
		...e,
		fallback: t,
		async: !0,
		async "~run"(t, n) {
			let r = await e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: await /* @__PURE__ */ Ff(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Rf(e) {
	let t = {};
	for (let n of e) if (n.path) {
		let e = /* @__PURE__ */ rl(n);
		e ? (t.nested ||= {}, Object.prototype.hasOwnProperty.call(t.nested, e) ? t.nested[e].push(n.message) : t.nested[e] = [n.message]) : t.other ? t.other.push(n.message) : t.other = [n.message];
	} else t.root ? t.root.push(n.message) : t.root = [n.message];
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function zf(e, t) {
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
function Bf(e, t) {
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
function Vf(e, t, n) {
	return typeof e.default == "function" ? e.default(t, n) : e.default;
}
/* @__NO_SIDE_EFFECTS__ */
function Hf(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ Hf(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(Hf) : /* @__PURE__ */ Vf(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function Uf(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ Uf(t)]))) : "items" in e ? Promise.all(e.items.map(Uf)) : /* @__PURE__ */ Vf(e);
}
/* @__NO_SIDE_EFFECTS__ */
function Wf(e) {
	return /* @__PURE__ */ Kc(e, "description");
}
/* @__NO_SIDE_EFFECTS__ */
function Gf(e) {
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
function Kf(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ Kf(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(Kf) : /* @__PURE__ */ Ff(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function qf(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ qf(t)]))) : "items" in e ? Promise.all(e.items.map(qf)) : /* @__PURE__ */ Ff(e);
}
/* @__NO_SIDE_EFFECTS__ */
function Jf(e) {
	let t = {};
	function n(e) {
		if ("pipe" in e) for (let r of e.pipe) r.kind === "schema" && "pipe" in r ? n(r) : r.kind === "metadata" && r.type === "metadata" && Object.assign(t, r.metadata);
	}
	return n(e), t;
}
/* @__NO_SIDE_EFFECTS__ */
function Yf(e) {
	return /* @__PURE__ */ Kc(e, "title");
}
/* @__NO_SIDE_EFFECTS__ */
function Xf(e, t) {
	return !e["~run"]({ value: t }, kf).issues;
}
/* @__NO_SIDE_EFFECTS__ */
function Zf() {
	return q({
		kind: "schema",
		type: "any",
		reference: Zf,
		expects: "any",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Qf(e, t) {
	return q({
		kind: "schema",
		type: "array",
		reference: Qf,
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function $f(e, t) {
	return q({
		kind: "schema",
		type: "array",
		reference: $f,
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ep(e) {
	return q({
		kind: "schema",
		type: "bigint",
		reference: ep,
		expects: "bigint",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "bigint" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function tp(e) {
	return q({
		kind: "schema",
		type: "blob",
		reference: tp,
		expects: "Blob",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Blob ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function np(e) {
	return q({
		kind: "schema",
		type: "boolean",
		reference: np,
		expects: "boolean",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "boolean" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function rp(e, t) {
	return q({
		kind: "schema",
		type: "custom",
		reference: rp,
		expects: "unknown",
		async: !1,
		check: e,
		message: t,
		"~run"(e, t) {
			return this.check(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ip(e, t) {
	return q({
		kind: "schema",
		type: "custom",
		reference: ip,
		expects: "unknown",
		async: !0,
		check: e,
		message: t,
		async "~run"(e, t) {
			return await this.check(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ap(e) {
	return q({
		kind: "schema",
		type: "date",
		reference: ap,
		expects: "Date",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Date ? isNaN(e.value) ? K(this, "type", e, t, { received: "\"Invalid Date\"" }) : e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function op(e, t) {
	let n = [];
	for (let t in e) `${+t}` === t && typeof e[t] == "string" && Object.is(e[e[t]], +t) || n.push(e[t]);
	return q({
		kind: "schema",
		type: "enum",
		reference: op,
		expects: /* @__PURE__ */ el(n.map(Rc), "|"),
		async: !1,
		enum: e,
		options: n,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function sp(e, t) {
	return q({
		kind: "schema",
		type: "exact_optional",
		reference: sp,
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
function cp(e, t) {
	return q({
		kind: "schema",
		type: "exact_optional",
		reference: cp,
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
function lp(e) {
	return q({
		kind: "schema",
		type: "file",
		reference: lp,
		expects: "File",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof File ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function up(e) {
	return q({
		kind: "schema",
		type: "function",
		reference: up,
		expects: "Function",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "function" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function dp(e, t) {
	return q({
		kind: "schema",
		type: "instance",
		reference: dp,
		expects: e.name,
		async: !1,
		class: e,
		message: t,
		"~run"(e, t) {
			return e.value instanceof this.class ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function fp(e, t) {
	if (typeof e == typeof t) {
		if (/* @__PURE__ */ Zc(e, t) || e instanceof Date && t instanceof Date && /* @__PURE__ */ Zc(+e, +t)) return { value: e };
		if (e && t && e.constructor === Object && t.constructor === Object) {
			let n = {
				...e,
				...t
			};
			for (let r in t) if (Object.prototype.hasOwnProperty.call(e, r) && Object.prototype.hasOwnProperty.call(t, r)) {
				let i = /* @__PURE__ */ fp(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
		if (Array.isArray(e) && Array.isArray(t) && e.length === t.length) {
			let n = [...e];
			for (let r = 0; r < e.length; r++) {
				let i = /* @__PURE__ */ fp(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
	}
	return { issue: !0 };
}
/* @__NO_SIDE_EFFECTS__ */
function pp(e, t) {
	return q({
		kind: "schema",
		type: "intersect",
		reference: pp,
		expects: /* @__PURE__ */ el(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ fp(e.value, r[n]);
						if (i.issue) {
							K(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = i.value;
					}
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function mp(e, t) {
	return q({
		kind: "schema",
		type: "intersect",
		reference: mp,
		expects: /* @__PURE__ */ el(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ fp(e.value, r[n]);
						if (i.issue) {
							K(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = i.value;
					}
				}
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function hp(e) {
	return q({
		kind: "schema",
		type: "lazy",
		reference: hp,
		expects: "unknown",
		async: !1,
		getter: e,
		"~run"(e, t) {
			return this.getter(e.value)["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function gp(e) {
	return q({
		kind: "schema",
		type: "lazy",
		reference: gp,
		expects: "unknown",
		async: !0,
		getter: e,
		async "~run"(e, t) {
			return (await this.getter(e.value))["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function _p(e, t) {
	return q({
		kind: "schema",
		type: "literal",
		reference: _p,
		expects: /* @__PURE__ */ Rc(e),
		async: !1,
		literal: e,
		message: t,
		"~run"(e, t) {
			return /* @__PURE__ */ Zc(e.value, this.literal) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function vp(e, t) {
	return q({
		kind: "schema",
		type: "loose_object",
		reference: vp,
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
						let a = r in n ? n[r] : /* @__PURE__ */ Vf(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ Ff(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (K(this, "key", e, t, {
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ Qc(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function yp(e, t) {
	return q({
		kind: "schema",
		type: "loose_object",
		reference: yp,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ Vf(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ Ff(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (K(this, "key", e, t, {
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ Qc(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function bp(e, t) {
	return q({
		kind: "schema",
		type: "loose_tuple",
		reference: bp,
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function xp(e, t) {
	return q({
		kind: "schema",
		type: "loose_tuple",
		reference: xp,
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Sp(e, t, n) {
	return q({
		kind: "schema",
		type: "map",
		reference: Sp,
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Cp(e, t, n) {
	return q({
		kind: "schema",
		type: "map",
		reference: Cp,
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function wp(e) {
	return q({
		kind: "schema",
		type: "nan",
		reference: wp,
		expects: "NaN",
		async: !1,
		message: e,
		"~run"(e, t) {
			return Number.isNaN(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Tp(e) {
	return q({
		kind: "schema",
		type: "never",
		reference: Tp,
		expects: "never",
		async: !1,
		message: e,
		"~run"(e, t) {
			return K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ep(e, t) {
	return q({
		kind: "schema",
		type: "non_nullable",
		reference: Ep,
		expects: "!null",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== null && (e = this.wrapped["~run"](e, t)), e.value === null && K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Dp(e, t) {
	return q({
		kind: "schema",
		type: "non_nullable",
		reference: Dp,
		expects: "!null",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== null && (e = await this.wrapped["~run"](e, t)), e.value === null && K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Op(e, t) {
	return q({
		kind: "schema",
		type: "non_nullish",
		reference: Op,
		expects: "(!null & !undefined)",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== null && e.value !== void 0 && (e = this.wrapped["~run"](e, t)), (e.value === null || e.value === void 0) && K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function kp(e, t) {
	return q({
		kind: "schema",
		type: "non_nullish",
		reference: kp,
		expects: "(!null & !undefined)",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== null && e.value !== void 0 && (e = await this.wrapped["~run"](e, t)), (e.value === null || e.value === void 0) && K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ap(e, t) {
	return q({
		kind: "schema",
		type: "non_optional",
		reference: Ap,
		expects: "!undefined",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== void 0 && (e = this.wrapped["~run"](e, t)), e.value === void 0 && K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function jp(e, t) {
	return q({
		kind: "schema",
		type: "non_optional",
		reference: jp,
		expects: "!undefined",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== void 0 && (e = await this.wrapped["~run"](e, t)), e.value === void 0 && K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Mp(e) {
	return q({
		kind: "schema",
		type: "null",
		reference: Mp,
		expects: "null",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === null ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Np(e, t) {
	return q({
		kind: "schema",
		type: "nullable",
		reference: Np,
		expects: `(${e.expects} | null)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = /* @__PURE__ */ Vf(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Pp(e, t) {
	return q({
		kind: "schema",
		type: "nullable",
		reference: Pp,
		expects: `(${e.expects} | null)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = await /* @__PURE__ */ Vf(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Fp(e, t) {
	return q({
		kind: "schema",
		type: "nullish",
		reference: Fp,
		expects: `(${e.expects} | null | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = /* @__PURE__ */ Vf(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ip(e, t) {
	return q({
		kind: "schema",
		type: "nullish",
		reference: Ip,
		expects: `(${e.expects} | null | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = await /* @__PURE__ */ Vf(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Lp(e) {
	return q({
		kind: "schema",
		type: "number",
		reference: Lp,
		expects: "number",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "number" && !isNaN(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Rp(e, t) {
	return q({
		kind: "schema",
		type: "object",
		reference: Rp,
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
						let a = r in n ? n[r] : /* @__PURE__ */ Vf(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ Ff(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (K(this, "key", e, t, {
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function zp(e, t) {
	return q({
		kind: "schema",
		type: "object",
		reference: zp,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ Vf(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ Ff(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (K(this, "key", e, t, {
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Bp(e, t, n) {
	return q({
		kind: "schema",
		type: "object_with_rest",
		reference: Bp,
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
						let a = r in n ? n[r] : /* @__PURE__ */ Vf(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ Ff(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (K(this, "key", e, t, {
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
					for (let r in n) if (/* @__PURE__ */ Qc(n, r) && !Object.prototype.hasOwnProperty.call(this.entries, r)) {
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Vp(e, t, n) {
	return q({
		kind: "schema",
		type: "object_with_rest",
		reference: Vp,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ Vf(r);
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
				})), Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ Qc(n, e) && !Object.prototype.hasOwnProperty.call(this.entries, e)).map(async ([e, n]) => [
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ Ff(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (K(this, "key", e, t, {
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Hp(e, t) {
	return q({
		kind: "schema",
		type: "optional",
		reference: Hp,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ Vf(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Up(e, t) {
	return q({
		kind: "schema",
		type: "optional",
		reference: Up,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ Vf(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Wp(e, t) {
	return q({
		kind: "schema",
		type: "picklist",
		reference: Wp,
		expects: /* @__PURE__ */ el(e.map(Rc), "|"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Gp(e) {
	return q({
		kind: "schema",
		type: "promise",
		reference: Gp,
		expects: "Promise",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Promise ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Kp(e, t, n) {
	return q({
		kind: "schema",
		type: "record",
		reference: Kp,
		expects: "Object",
		async: !1,
		key: e,
		value: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in n) if (/* @__PURE__ */ Qc(n, r)) {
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function qp(e, t, n) {
	return q({
		kind: "schema",
		type: "record",
		reference: qp,
		expects: "Object",
		async: !0,
		key: e,
		value: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let r = await Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ Qc(n, e)).map(([e, n]) => Promise.all([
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Jp(e, t) {
	return q({
		kind: "schema",
		type: "set",
		reference: Jp,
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Yp(e, t) {
	return q({
		kind: "schema",
		type: "set",
		reference: Yp,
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Xp(e, t) {
	return q({
		kind: "schema",
		type: "strict_object",
		reference: Xp,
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
						let a = r in n ? n[r] : /* @__PURE__ */ Vf(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ Ff(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (K(this, "key", e, t, {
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
						K(this, "key", e, t, {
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Zp(e, t) {
	return q({
		kind: "schema",
		type: "strict_object",
		reference: Zp,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ Vf(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ Ff(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (K(this, "key", e, t, {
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
						K(this, "key", e, t, {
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Qp(e, t) {
	return q({
		kind: "schema",
		type: "strict_tuple",
		reference: Qp,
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
				!(e.issues && t.abortEarly) && this.items.length < n.length && K(this, "type", e, t, {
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function $p(e, t) {
	return q({
		kind: "schema",
		type: "strict_tuple",
		reference: $p,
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
				!(e.issues && t.abortEarly) && this.items.length < n.length && K(this, "type", e, t, {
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function em(e) {
	return q({
		kind: "schema",
		type: "string",
		reference: em,
		expects: "string",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "string" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function tm(e) {
	return q({
		kind: "schema",
		type: "symbol",
		reference: tm,
		expects: "symbol",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "symbol" ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function nm(e, t) {
	return q({
		kind: "schema",
		type: "tuple",
		reference: nm,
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function rm(e, t) {
	return q({
		kind: "schema",
		type: "tuple",
		reference: rm,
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function im(e, t, n) {
	return q({
		kind: "schema",
		type: "tuple_with_rest",
		reference: im,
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function am(e, t, n) {
	return q({
		kind: "schema",
		type: "tuple_with_rest",
		reference: am,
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
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function om(e) {
	return q({
		kind: "schema",
		type: "undefined",
		reference: om,
		expects: "undefined",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function sm(e, t) {
	return q({
		kind: "schema",
		type: "undefinedable",
		reference: sm,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ Vf(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function cm(e, t) {
	return q({
		kind: "schema",
		type: "undefinedable",
		reference: cm,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ Vf(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function lm(e) {
	let t;
	if (e) for (let n of e) if (t) for (let e of n.issues) t.push(e);
	else t = n.issues;
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function um(e, t) {
	return q({
		kind: "schema",
		type: "union",
		reference: um,
		expects: /* @__PURE__ */ el(e.map((e) => e.expects), "|"),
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
				K(this, "type", e, t, { issues: /* @__PURE__ */ lm(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else K(this, "type", e, t, { issues: /* @__PURE__ */ lm(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function dm(e, t) {
	return q({
		kind: "schema",
		type: "union",
		reference: dm,
		expects: /* @__PURE__ */ el(e.map((e) => e.expects), "|"),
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
				K(this, "type", e, t, { issues: /* @__PURE__ */ lm(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else K(this, "type", e, t, { issues: /* @__PURE__ */ lm(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function fm() {
	return q({
		kind: "schema",
		type: "unknown",
		reference: fm,
		expects: "unknown",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function pm(e, t, n) {
	return q({
		kind: "schema",
		type: "variant",
		reference: pm,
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
								}, kf).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
				K(this, "type", e, t, {
					input: n[a],
					expected: /* @__PURE__ */ el(o, "|"),
					path: [{
						type: "object",
						origin: "value",
						input: n,
						key: a,
						value: n[a]
					}]
				});
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function mm(e, t, n) {
	return q({
		kind: "schema",
		type: "variant",
		reference: mm,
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
								}, kf)).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
				K(this, "type", e, t, {
					input: n[a],
					expected: /* @__PURE__ */ el(o, "|"),
					path: [{
						type: "object",
						origin: "value",
						input: n,
						key: a,
						value: n[a]
					}]
				});
			} else K(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function hm(e) {
	return q({
		kind: "schema",
		type: "void",
		reference: hm,
		expects: "void",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : K(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function gm(e, t) {
	return /* @__PURE__ */ Wp(Object.keys(e.entries), t);
}
/* @__NO_SIDE_EFFECTS__ */
function _m(e, t) {
	return q({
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
function vm(e, t) {
	let n = { ...e.entries };
	for (let e of t) delete n[e];
	return q({
		...e,
		entries: n
	});
}
function ym(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ wc(n));
	if (r.issues) throw new ol(r.issues);
	return r.value;
}
async function bm(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ wc(n));
	if (r.issues) throw new ol(r.issues);
	return r.value;
}
/* @__NO_SIDE_EFFECTS__ */
function xm(e, t) {
	let n = (n) => ym(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function Sm(e, t) {
	let n = (n) => bm(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function Cm(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ Hp(e.entries[r]) : e.entries[r];
	return q({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function wm(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ Up(e.entries[r]) : e.entries[r];
	return q({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Tm(e, t) {
	let n = {};
	for (let r of t) n[r] = e.entries[r];
	return q({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Em(...e) {
	return q({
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
function Dm(...e) {
	return q({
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
function Om(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ Ap(e.entries[t], i) : e.entries[t];
	return q({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function km(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ jp(e.entries[t], i) : e.entries[t];
	return q({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Am(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ wc(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
async function jm(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ wc(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Mm(e, t) {
	let n = (n) => /* @__PURE__ */ Am(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function Nm(e, t) {
	let n = (n) => /* @__PURE__ */ jm(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function Pm(e) {
	let t = "";
	for (let n of e) {
		t && (t += "\n"), t += `× ${n.message}`;
		let e = /* @__PURE__ */ rl(n);
		e && (t += `\n  → at ${e}`);
	}
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function Fm(e) {
	return e.wrapped;
}
function Im(e = /* @__PURE__ */ Zf()) {
	return /* @__PURE__ */ Em(/* @__PURE__ */ Zf(), /* @__PURE__ */ vf((e) => Array.isArray(e) ? e : [e]), /* @__PURE__ */ Qf(e));
}
Im.number = () => Im(/* @__PURE__ */ Lp());
var Lm = (/* @__PURE__ */ Ze((/* @__PURE__ */ W(((e, t) => {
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
function Rm() {
	return /* @__PURE__ */ Em(/* @__PURE__ */ em(), /* @__PURE__ */ vf((e) => e));
}
Rm.milliseconds = () => /* @__PURE__ */ Em(Rm(), /* @__PURE__ */ vf(Lm)), Rm.futureDate = () => /* @__PURE__ */ Em(Rm(), /* @__PURE__ */ vf(Lm), /* @__PURE__ */ vf((e) => new Date(Date.now() + e)));
var zm = 6048e5, Bm = 864e5, Vm = Symbol.for("constructDateFrom");
function Hm(e, t) {
	return typeof e == "function" ? e(t) : e && typeof e == "object" && Vm in e ? e[Vm](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
function Um(e, t) {
	return Hm(t || e, e);
}
var Wm = {};
function Gm() {
	return Wm;
}
function Km(e, t) {
	let n = Gm(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = Um(e, t?.in), a = i.getDay(), o = (a < r ? 7 : 0) + a - r;
	return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
function qm(e, t) {
	return Km(e, {
		...t,
		weekStartsOn: 1
	});
}
function Jm(e, t) {
	let n = Um(e, t?.in), r = n.getFullYear(), i = Hm(n, 0);
	i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
	let a = qm(i), o = Hm(n, 0);
	o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
	let s = qm(o);
	return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
function Ym(e) {
	let t = Um(e), n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
	return n.setUTCFullYear(t.getFullYear()), +e - n;
}
function Xm(e, ...t) {
	let n = Hm.bind(null, e || t.find((e) => typeof e == "object"));
	return t.map(n);
}
function Zm(e, t) {
	let n = Um(e, t?.in);
	return n.setHours(0, 0, 0, 0), n;
}
function Qm(e, t, n) {
	let [r, i] = Xm(n?.in, e, t), a = Zm(r), o = Zm(i), s = +a - Ym(a), c = +o - Ym(o);
	return Math.round((s - c) / Bm);
}
function $m(e, t) {
	let n = Jm(e, t), r = Hm(t?.in || e, 0);
	return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), qm(r);
}
function eh(e) {
	return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
function th(e) {
	return !(!eh(e) && typeof e != "number" || isNaN(+Um(e)));
}
function nh(e, t) {
	let n = Um(e, t?.in);
	return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
var rh = {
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
}, ih = (e, t, n) => {
	let r, i = rh[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
function ah(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
var oh = {
	date: ah({
		formats: {
			full: "EEEE, MMMM do, y",
			long: "MMMM do, y",
			medium: "MMM d, y",
			short: "MM/dd/yyyy"
		},
		defaultWidth: "full"
	}),
	time: ah({
		formats: {
			full: "h:mm:ss a zzzz",
			long: "h:mm:ss a z",
			medium: "h:mm:ss a",
			short: "h:mm a"
		},
		defaultWidth: "full"
	}),
	dateTime: ah({
		formats: {
			full: "{{date}} 'at' {{time}}",
			long: "{{date}} 'at' {{time}}",
			medium: "{{date}}, {{time}}",
			short: "{{date}}, {{time}}"
		},
		defaultWidth: "full"
	})
}, sh = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
}, ch = (e, t, n, r) => sh[e];
function lh(e) {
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
var uh = {
	ordinalNumber: (e, t) => {
		let n = Number(e), r = n % 100;
		if (r > 20 || r < 10) switch (r % 10) {
			case 1: return n + "st";
			case 2: return n + "nd";
			case 3: return n + "rd";
		}
		return n + "th";
	},
	era: lh({
		values: {
			narrow: ["B", "A"],
			abbreviated: ["BC", "AD"],
			wide: ["Before Christ", "Anno Domini"]
		},
		defaultWidth: "wide"
	}),
	quarter: lh({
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
	month: lh({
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
	day: lh({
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
	dayPeriod: lh({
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
function dh(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? ph(s, (e) => e.test(o)) : fh(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
function fh(e, t) {
	for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function ph(e, t) {
	for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
function mh(e) {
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
var hh = {
	code: "en-US",
	formatDistance: ih,
	formatLong: oh,
	formatRelative: ch,
	localize: uh,
	match: {
		ordinalNumber: mh({
			matchPattern: /^(\d+)(th|st|nd|rd)?/i,
			parsePattern: /\d+/i,
			valueCallback: (e) => parseInt(e, 10)
		}),
		era: dh({
			matchPatterns: {
				narrow: /^(b|a)/i,
				abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
				wide: /^(before christ|before common era|anno domini|common era)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [/^b/i, /^(a|c)/i] },
			defaultParseWidth: "any"
		}),
		quarter: dh({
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
		month: dh({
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
		day: dh({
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
		dayPeriod: dh({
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
function gh(e, t) {
	let n = Um(e, t?.in);
	return Qm(n, nh(n)) + 1;
}
function _h(e, t) {
	let n = Um(e, t?.in), r = +qm(n) - $m(n);
	return Math.round(r / zm) + 1;
}
function vh(e, t) {
	let n = Um(e, t?.in), r = n.getFullYear(), i = Gm(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1, o = Hm(t?.in || e, 0);
	o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
	let s = Km(o, t), c = Hm(t?.in || e, 0);
	c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
	let l = Km(c, t);
	return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
function yh(e, t) {
	let n = Gm(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, i = vh(e, t), a = Hm(t?.in || e, 0);
	return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), Km(a, t);
}
function bh(e, t) {
	let n = Um(e, t?.in), r = +Km(n, t) - yh(n, t);
	return Math.round(r / zm) + 1;
}
function xh(e, t) {
	return (e < 0 ? "-" : "") + Math.abs(e).toString().padStart(t, "0");
}
var Sh = {
	y(e, t) {
		let n = e.getFullYear(), r = n > 0 ? n : 1 - n;
		return xh(t === "yy" ? r % 100 : r, t.length);
	},
	M(e, t) {
		let n = e.getMonth();
		return t === "M" ? String(n + 1) : xh(n + 1, 2);
	},
	d(e, t) {
		return xh(e.getDate(), t.length);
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
		return xh(e.getHours() % 12 || 12, t.length);
	},
	H(e, t) {
		return xh(e.getHours(), t.length);
	},
	m(e, t) {
		return xh(e.getMinutes(), t.length);
	},
	s(e, t) {
		return xh(e.getSeconds(), t.length);
	},
	S(e, t) {
		let n = t.length, r = e.getMilliseconds();
		return xh(Math.trunc(r * 10 ** (n - 3)), t.length);
	}
}, Ch = {
	am: "am",
	pm: "pm",
	midnight: "midnight",
	noon: "noon",
	morning: "morning",
	afternoon: "afternoon",
	evening: "evening",
	night: "night"
}, wh = {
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
		return Sh.y(e, t);
	},
	Y: function(e, t, n, r) {
		let i = vh(e, r), a = i > 0 ? i : 1 - i;
		return t === "YY" ? xh(a % 100, 2) : t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : xh(a, t.length);
	},
	R: function(e, t) {
		return xh(Jm(e), t.length);
	},
	u: function(e, t) {
		return xh(e.getFullYear(), t.length);
	},
	Q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "Q": return String(r);
			case "QQ": return xh(r, 2);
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
			case "qq": return xh(r, 2);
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
			case "MM": return Sh.M(e, t);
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
			case "LL": return xh(r + 1, 2);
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
		let i = bh(e, r);
		return t === "wo" ? n.ordinalNumber(i, { unit: "week" }) : xh(i, t.length);
	},
	I: function(e, t, n) {
		let r = _h(e);
		return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : xh(r, t.length);
	},
	d: function(e, t, n) {
		return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : Sh.d(e, t);
	},
	D: function(e, t, n) {
		let r = gh(e);
		return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : xh(r, t.length);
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
			case "ee": return xh(a, 2);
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
			case "cc": return xh(a, t.length);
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
			case "ii": return xh(i, t.length);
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
		switch (i = r === 12 ? Ch.noon : r === 0 ? Ch.midnight : r / 12 >= 1 ? "pm" : "am", t) {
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
		switch (i = r >= 17 ? Ch.evening : r >= 12 ? Ch.afternoon : r >= 4 ? Ch.morning : Ch.night, t) {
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
		return Sh.h(e, t);
	},
	H: function(e, t, n) {
		return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : Sh.H(e, t);
	},
	K: function(e, t, n) {
		let r = e.getHours() % 12;
		return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : xh(r, t.length);
	},
	k: function(e, t, n) {
		let r = e.getHours();
		return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : xh(r, t.length);
	},
	m: function(e, t, n) {
		return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : Sh.m(e, t);
	},
	s: function(e, t, n) {
		return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : Sh.s(e, t);
	},
	S: function(e, t) {
		return Sh.S(e, t);
	},
	X: function(e, t, n) {
		let r = e.getTimezoneOffset();
		if (r === 0) return "Z";
		switch (t) {
			case "X": return Eh(r);
			case "XXXX":
			case "XX": return Dh(r);
			default: return Dh(r, ":");
		}
	},
	x: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "x": return Eh(r);
			case "xxxx":
			case "xx": return Dh(r);
			default: return Dh(r, ":");
		}
	},
	O: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "O":
			case "OO":
			case "OOO": return "GMT" + Th(r, ":");
			default: return "GMT" + Dh(r, ":");
		}
	},
	z: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "z":
			case "zz":
			case "zzz": return "GMT" + Th(r, ":");
			default: return "GMT" + Dh(r, ":");
		}
	},
	t: function(e, t, n) {
		return xh(Math.trunc(e / 1e3), t.length);
	},
	T: function(e, t, n) {
		return xh(+e, t.length);
	}
};
function Th(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), a = r % 60;
	return a === 0 ? n + String(i) : n + String(i) + t + xh(a, 2);
}
function Eh(e, t) {
	return e % 60 == 0 ? (e > 0 ? "-" : "+") + xh(Math.abs(e) / 60, 2) : Dh(e, t);
}
function Dh(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = xh(Math.trunc(r / 60), 2), a = xh(r % 60, 2);
	return n + i + t + a;
}
var Oh = (e, t) => {
	switch (e) {
		case "P": return t.date({ width: "short" });
		case "PP": return t.date({ width: "medium" });
		case "PPP": return t.date({ width: "long" });
		default: return t.date({ width: "full" });
	}
}, kh = (e, t) => {
	switch (e) {
		case "p": return t.time({ width: "short" });
		case "pp": return t.time({ width: "medium" });
		case "ppp": return t.time({ width: "long" });
		default: return t.time({ width: "full" });
	}
}, Ah = {
	p: kh,
	P: (e, t) => {
		let n = e.match(/(P+)(p+)?/) || [], r = n[1], i = n[2];
		if (!i) return Oh(e, t);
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
		return a.replace("{{date}}", Oh(r, t)).replace("{{time}}", kh(i, t));
	}
}, jh = /^D+$/, Mh = /^Y+$/, Nh = [
	"D",
	"DD",
	"YY",
	"YYYY"
];
function Ph(e) {
	return jh.test(e);
}
function Fh(e) {
	return Mh.test(e);
}
function Ih(e, t, n) {
	let r = Lh(e, t, n);
	if (console.warn(r), Nh.includes(e)) throw RangeError(r);
}
function Lh(e, t, n) {
	let r = e[0] === "Y" ? "years" : "days of the month";
	return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
var Rh = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, zh = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, Bh = /^'([^]*?)'?$/, Vh = /''/g, Hh = /[a-zA-Z]/;
function Uh(e, t, n) {
	let r = Gm(), i = n?.locale ?? r.locale ?? hh, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, o = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, s = Um(e, n?.in);
	if (!th(s)) throw RangeError("Invalid time value");
	let c = t.match(zh).map((e) => {
		let t = e[0];
		return t === "p" || t === "P" ? (0, Ah[t])(e, i.formatLong) : e;
	}).join("").match(Rh).map((e) => {
		if (e === "''") return {
			isToken: !1,
			value: "'"
		};
		let t = e[0];
		if (t === "'") return {
			isToken: !1,
			value: Wh(e)
		};
		if (wh[t]) return {
			isToken: !0,
			value: e
		};
		if (t.match(Hh)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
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
		return (!n?.useAdditionalWeekYearTokens && Fh(a) || !n?.useAdditionalDayOfYearTokens && Ph(a)) && Ih(a, t, String(e)), (0, wh[a[0]])(s, a, i.localize, l);
	}).join("");
}
function Wh(e) {
	let t = e.match(Bh);
	return t ? t[1].replace(Vh, "'") : e;
}
var Gh = () => /* @__PURE__ */ Em(/* @__PURE__ */ um([/* @__PURE__ */ em(), /* @__PURE__ */ Lp()]), /* @__PURE__ */ vf(Number), /* @__PURE__ */ ku()), Kh = () => /* @__PURE__ */ Em(/* @__PURE__ */ um([/* @__PURE__ */ em(), /* @__PURE__ */ np()]), /* @__PURE__ */ vf((e) => e === !0 || e === "true")), qh = () => /* @__PURE__ */ Em(/* @__PURE__ */ um([/* @__PURE__ */ em(), /* @__PURE__ */ ap()]), /* @__PURE__ */ vf((e) => e instanceof Date ? e : new Date(e)), /* @__PURE__ */ vf((e) => e && Uh(e, "yyyy-MM-dd"))), Jh = () => /* @__PURE__ */ Em(/* @__PURE__ */ um([/* @__PURE__ */ em(), /* @__PURE__ */ ap()]), /* @__PURE__ */ vf((e) => e && (e === "null" ? null : (typeof e == "string" && (e = new Date(e)), Uh(e, "yyyy-MM-dd HH:mm"))))), Yh = (e = /* @__PURE__ */ Zf()) => /* @__PURE__ */ Em(/* @__PURE__ */ um([/* @__PURE__ */ em(), /* @__PURE__ */ Qf(/* @__PURE__ */ em())]), /* @__PURE__ */ vf((e) => Array.isArray(e) ? e : e.split(",")), /* @__PURE__ */ Qf(e)), Xh = () => /* @__PURE__ */ Em(/* @__PURE__ */ um([
	/* @__PURE__ */ em(),
	/* @__PURE__ */ Lp(),
	/* @__PURE__ */ Qf(/* @__PURE__ */ em()),
	/* @__PURE__ */ Qf(/* @__PURE__ */ Lp())
]), /* @__PURE__ */ vf((e) => Array.isArray(e) ? e.map(Number) : typeof e == "string" ? e.split(",").map(Number) : [Number(e)]), /* @__PURE__ */ vf((e) => e.map(Number))), Zh = () => /* @__PURE__ */ Em(/* @__PURE__ */ um([/* @__PURE__ */ em(), /* @__PURE__ */ Kp(/* @__PURE__ */ em(), /* @__PURE__ */ Zf())]), /* @__PURE__ */ vf((e) => typeof e == "string" ? yc(e) : e), /* @__PURE__ */ vf((e) => {
	let t = {};
	for (let n in e) Rr(t, n, Vr(e, n));
	return t;
}));
function Qh() {
	return Zh();
}
Qh.number = Gh, Qh.boolean = Kh, Qh.date = qh, Qh.datetime = Jh, Qh.array = Yh, Qh.arrayNumber = Xh, Qh.object = Zh;
var $h = () => /* @__PURE__ */ Em(/* @__PURE__ */ em(), /* @__PURE__ */ vf((e) => {
	let t = e.split(/[;\n]/).filter(Boolean).filter((e) => e.includes("=")).map((e) => e.trim().split("=")), n = Object.fromEntries(t), r = {};
	for (let [e, t] of Object.entries(n)) {
		let n = t;
		t.startsWith("bool:") && (n = t.replace("bool:", "").trim() === "true"), Rr(r, e, n);
	}
	return r;
})), eg = (e = {}) => /* @__PURE__ */ Rp({
	page: /* @__PURE__ */ Hp(Qh.number(), 1),
	limit: /* @__PURE__ */ Hp(Qh.number(), e.maxLimit || 100),
	orderBy: /* @__PURE__ */ Fp(e.orderFields ? Qh.array(/* @__PURE__ */ Wp(e.orderFields)) : Qh.array(/* @__PURE__ */ em()), []),
	orderDirection: /* @__PURE__ */ Fp(Qh.array(/* @__PURE__ */ um([/* @__PURE__ */ _p("asc"), /* @__PURE__ */ _p("desc")])), [])
});
function tg(e = {}) {
	return eg(e);
}
tg.base = eg;
var ng = /* @__PURE__ */ Ye({
	array: () => Im,
	arrayNumber: () => Xh,
	base: () => eg,
	boolean: () => Kh,
	date: () => qh,
	datetime: () => Jh,
	keyValue: () => $h,
	ms: () => Rm,
	number: () => Gh,
	object: () => Zh,
	pagination: () => tg,
	url: () => Qh
}), rg = class {
	static __container_entry_key = "ValidatorService";
	v = {
		...bc,
		extras: ng
	};
	create(e) {
		return e(this.v);
	}
	validate(e, t) {
		let { output: n, issues: r, success: i } = /* @__PURE__ */ Am(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ Rf(r), t = [];
			e.root && t.push(...e.root), e.nested && Object.entries(e.nested).forEach((e) => {
				let [n, r] = e;
				t.push(...r.map((e) => `${n}: ${e}`));
			});
			let n = new Qe(t.length ? t.join(", ") : "Validation failed", 422);
			throw n.name = "ValidationError", Object.assign(n, { messages: t }), n;
		}
		return n;
	}
	async validateAsync(e, t) {
		let { output: n, issues: r, success: i } = await /* @__PURE__ */ jm(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ Error("Validation failed"), t = /* @__PURE__ */ Rf(r), n = {
				...t.root,
				...t.nested
			};
			throw Object.assign(e, { details: n }), e;
		}
		return n;
	}
	isValid(e, t) {
		let { success: n } = /* @__PURE__ */ Am(typeof t == "function" ? t(this.v) : t, e);
		return n;
	}
};
function ig(...e) {
	return e.reduce((e, t) => t(e), class {});
}
var ag = Symbol("NOT_RESOLVED");
function og(e, t) {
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
function sg(e, t) {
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
function cg(e, t) {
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
var lg = og("tag:yaml.org,2002:str", {
	resolve: (e) => e,
	identify: (e) => typeof e == "string"
}), ug = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], dg = og("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => ug.indexOf(e) === -1 ? ag : null,
	identify: (e) => e === null,
	represent: () => "null"
}), fg = og("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: ["n"],
	resolve: (e, t) => e === "null" || t && e === "" ? null : ag,
	identify: (e) => e === null,
	represent: () => "null"
}), pg = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], mg = og("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => pg.indexOf(e) === -1 ? ag : null,
	identify: (e) => e === null,
	represent: () => "null"
}), hg = [
	"true",
	"True",
	"TRUE"
], gg = [
	"false",
	"False",
	"FALSE"
], _g = og("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"t",
		"T",
		"f",
		"F"
	],
	resolve: (e) => hg.indexOf(e) !== -1 || gg.indexOf(e) === -1 && ag,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), vg = ["true"], yg = ["false"], bg = og("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: ["t", "f"],
	resolve: (e) => vg.indexOf(e) !== -1 || yg.indexOf(e) === -1 && ag,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), xg = [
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
], Sg = [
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
], Cg = og("tag:yaml.org,2002:bool", {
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
	resolve: (e) => xg.indexOf(e) !== -1 || Sg.indexOf(e) === -1 && ag,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), wg = /* @__PURE__ */ RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$"), Tg = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function Eg(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function Dg(e, t) {
	if (t) {
		if (!Tg.test(e)) return ag;
	} else if (!wg.test(e)) return ag;
	let n = Eg(e);
	return Number.isFinite(n) ? n : ag;
}
var Og = og("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: Dg,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), kg = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)$"), Ag = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function jg(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function Mg(e, t) {
	if (t) {
		if (!Ag.test(e)) return ag;
	} else if (!kg.test(e)) return ag;
	let n = jg(e);
	return Number.isFinite(n) ? n : ag;
}
var Ng = og("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: Mg,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), Pg = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
function Fg(e) {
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
function Ig(e) {
	if (!Pg.test(e)) return ag;
	let t = Fg(e);
	return Number.isFinite(t) ? t : ag;
}
var Lg = og("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: Ig,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), Rg = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), zg = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Bg(e) {
	if (!Rg.test(e)) return ag;
	let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = n * parseFloat(t);
	return Number.isFinite(r) || zg.test(e) ? r : ag;
}
function Vg(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var Hg = og("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: Bg,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Vg
}), Ug = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$"), Wg = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Gg(e, t) {
	if (t) {
		if (!Wg.test(e)) return ag;
		let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
		if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
		if (t === ".nan") return NaN;
		let r = n * parseFloat(t);
		return Number.isFinite(r) ? r : ag;
	}
	if (!Ug.test(e)) return ag;
	let n = Number(e);
	return Number.isFinite(n) ? n : ag;
}
function Kg(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var qg = og("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: Gg,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Kg
}), Jg = /* @__PURE__ */ RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), Yg = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Xg(e) {
	if (!Jg.test(e)) return ag;
	let t = e.toLowerCase().replace(/_/g, ""), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? 1e400 : -1e400;
	if (t === ".nan") return NaN;
	let r = 0;
	if (t.includes(":")) {
		for (let e of t.split(":")) r = r * 60 + Number(e);
		r *= n;
	} else r = n * parseFloat(t);
	return Number.isFinite(r) || Yg.test(e) ? r : ag;
}
function Zg(e) {
	if (isNaN(e)) return ".nan";
	if (e === 1e400) return ".inf";
	if (e === -1e400) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var Qg = og("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: Xg,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Zg
}), $g = og("tag:yaml.org,2002:merge", {
	implicit: !0,
	implicitFirstChars: ["<"],
	resolve: (e, t) => e === "<<" || t && e === "" ? "<<" : ag,
	identify: () => !1
}), e_ = /^[A-Za-z0-9+/]*={0,2}$/;
function t_(e) {
	let t = e.replace(/\s/g, "");
	if (t.length % 4 != 0 || !e_.test(t)) return ag;
	let n = atob(t), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return r;
}
function n_(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return btoa(t);
}
var r_ = og("tag:yaml.org,2002:binary", {
	resolve: t_,
	identify: (e) => Object.prototype.toString.call(e) === "[object Uint8Array]",
	represent: n_
}), i_ = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), a_ = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
function o_(e, t, n, r = 0, i = 0, a = 0, o = 0) {
	let s = new Date(Date.UTC(e, t, n, r, i, a, o));
	return s.setUTCFullYear(e, t, n), s;
}
function s_(e) {
	let t = i_.exec(e);
	if (t === null && (t = a_.exec(e)), t === null) return ag;
	let n = +t[1], r = t[2] - 1, i = +t[3];
	if (!t[4]) {
		let e = o_(n, r, i);
		return e.getUTCFullYear() !== n || e.getUTCMonth() !== r || e.getUTCDate() !== i ? ag : e;
	}
	let a = +t[4], o = +t[5], s = +t[6], c = 0;
	if (a > 23 || o > 59 || s > 59) return ag;
	if (t[7]) {
		let e = t[7].slice(0, 3);
		for (; e.length < 3;) e += "0";
		c = +e;
	}
	let l = o_(n, r, i, a, o, s, c);
	if (l.getUTCFullYear() !== n || l.getUTCMonth() !== r || l.getUTCDate() !== i) return ag;
	if (t[9]) {
		let e = +t[10], n = +(t[11] || 0);
		if (e > 23 || n > 59) return ag;
		let r = (e * 60 + n) * 6e4;
		l.setTime(l.getTime() - (t[9] === "-" ? -r : r));
	}
	return l;
}
var c_ = og("tag:yaml.org,2002:timestamp", {
	implicit: !0,
	implicitFirstChars: [..."0123456789"],
	resolve: s_,
	identify: (e) => e instanceof Date,
	represent: (e) => e.toISOString()
}), l_ = sg("tag:yaml.org,2002:seq", {
	create: () => [],
	addItem: (e, t) => {
		e.push(t);
	},
	identify: Array.isArray
});
function u_(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || t === Object.prototype;
}
var d_ = sg("tag:yaml.org,2002:omap", {
	create: () => ({
		list: [],
		seen: /* @__PURE__ */ new Set()
	}),
	addItem: (e, t) => {
		let n;
		if (t instanceof Map) {
			if (t.size !== 1) return "cannot resolve an ordered map item";
			n = t.keys().next().value;
		} else if (u_(t)) {
			let e = Object.keys(t);
			if (e.length !== 1) return "cannot resolve an ordered map item";
			n = e[0];
		} else return "cannot resolve an ordered map item";
		return e.seen.has(n) ? "duplicate key in ordered map" : (e.seen.add(n), e.list.push(t), "");
	},
	finalize: (e) => e.list,
	identify: () => !1
}), f_ = sg("tag:yaml.org,2002:pairs", {
	create: () => [],
	addItem: (e, t) => {
		if (t instanceof Map) return t.size === 1 ? (e.push(t.entries().next().value), "") : "cannot resolve a pairs item";
		if (Object.prototype.toString.call(t) !== "[object Object]") return "cannot resolve a pairs item";
		let n = t, r = Object.keys(n);
		return r.length === 1 ? (e.push([r[0], n[r[0]]]), "") : "cannot resolve a pairs item";
	},
	identify: () => !1
}), p_ = cg("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: u_,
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
}), m_ = cg("tag:yaml.org,2002:set", {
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
function h_() {
	return {
		scalar: Object.create(null),
		sequence: Object.create(null),
		mapping: Object.create(null)
	};
}
function g_() {
	return {
		scalar: [],
		sequence: [],
		mapping: []
	};
}
function __(e) {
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
var v_ = class e {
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
		let t = __(e), n = [], r = h_(), i = g_();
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
			if (t !== ag) return {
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
}, y_ = new v_([
	lg,
	l_,
	p_
]);
new v_([
	...y_.tags,
	fg,
	bg,
	Ng,
	qg
]);
var b_ = new v_([
	...y_.tags,
	dg,
	_g,
	Og,
	Hg
]);
new v_([
	...y_.tags,
	mg,
	Cg,
	Lg,
	Qg,
	c_,
	$g,
	r_,
	d_,
	f_,
	m_
]).withTags({
	...Lg,
	resolve: (e, t, n) => {
		let r = Lg.resolve(e, t, n);
		return r === ag ? Og.resolve(e, t, n) : r;
	}
}, {
	...Qg,
	resolve: (e, t, n) => {
		let r = Qg.resolve(e, t, n);
		return r === ag ? Hg.resolve(e, t, n) : r;
	}
}), cg("tag:yaml.org,2002:map", {
	create: () => /* @__PURE__ */ new Map(),
	addPair: (e, t, n) => (e.set(t, n), ""),
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: (e, t) => e.get(t),
	identify: (e) => e instanceof Map || u_(e),
	represent: (e) => {
		if (e instanceof Map) return e;
		let t = /* @__PURE__ */ new Map(), n = e;
		for (let e of Object.keys(n)) t.set(e, n[e]);
		return t;
	}
});
function x_(e) {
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
cg("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: u_,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		let r = x_(t);
		return r === null ? "nested arrays are not supported inside keys" : (r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "");
	},
	has: (e, t) => {
		let n = x_(t);
		return n !== null && Object.prototype.hasOwnProperty.call(e, n);
	},
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
});
var S_ = {
	DOCUMENT: 1,
	SEQUENCE: 2,
	MAPPING: 3,
	SCALAR: 4,
	ALIAS: 5,
	POP: 6
}, C_ = {
	PLAIN: 1,
	SINGLE_QUOTED: 2,
	DOUBLE_QUOTED: 3,
	LITERAL_BLOCK: 4,
	FOLDED_BLOCK: 5
}, w_ = {
	BLOCK: 1,
	FLOW: 2
}, T_ = {
	CLIP: 1,
	STRIP: 2,
	KEEP: 3
};
function E_(e) {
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
var D_ = Array(256), O_ = Array(256);
for (let e = 0; e < 256; e++) D_[e] = +!!E_(e), O_[e] = E_(e);
Object.assign(Object.create(null), {
	"!": "!",
	"!!": "tag:yaml.org,2002:"
});
var k_ = {
	filename: "",
	schema: b_,
	json: !1,
	maxTotalMergeKeys: 1e4,
	maxAliases: -1
}, A_ = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`, j_ = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`;
RegExp(`^(?:${A_})*$`), RegExp(`^(?:${j_})+$`), RegExp(`^(?:!(?:${A_})*|${j_}(?:${A_})*)$`), { ...k_ };
function M_(e, t) {
	return !!(e & 1 << t);
}
var N_ = {
	applyQuoteFlowKeysOption: F_,
	doubleQuoteForInvisibles: I_,
	doubleQuoteWhitespaceOnly: L_,
	applyForceQuotesOption: R_,
	tryLongOrMultilineAsBlock: z_,
	quoteInvalidPlain: B_,
	fallbackToDoubleQuoted: V_
};
function P_(e) {
	return e.presenterOptions.quoteStyle === "single" && M_(e.allowedStylesMask, C_.SINGLE_QUOTED) ? C_.SINGLE_QUOTED : C_.DOUBLE_QUOTED;
}
function F_(e) {
	e.presenterOptions.quoteFlowKeys && e.isKey && e.flowOnly && e.style === C_.PLAIN && (e.style = C_.DOUBLE_QUOTED);
}
function I_(e) {
	e.style === C_.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value) && (e.style = C_.DOUBLE_QUOTED);
}
function L_(e) {
	e.style === C_.PLAIN && /^\s+$/.test(e.node.value) && (e.style = C_.DOUBLE_QUOTED);
}
function R_(e) {
	e.presenterOptions.forceQuotes && (e.isKey || e.style !== C_.PLAIN || e.node.tag === e.presenterOptions.schema.defaultScalarTag.tagName && (e.style = e.node.value.includes("\n") ? C_.DOUBLE_QUOTED : P_(e)));
}
function z_(e) {
	if (e.style !== C_.PLAIN || e.isKey) return;
	let t = e.node.value, n = t.indexOf("\n") !== -1;
	if (!M_(e.allowedStylesMask, C_.LITERAL_BLOCK)) {
		n && (e.style = C_.DOUBLE_QUOTED);
		return;
	}
	let r = e.presenterOptions.lineWidth;
	if (r === -1) {
		n && (e.style = C_.LITERAL_BLOCK);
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
	o ? e.style = C_.FOLDED_BLOCK : n && (e.style = C_.LITERAL_BLOCK);
}
function B_(e) {
	e.style === C_.PLAIN && !M_(e.allowedStylesMask, C_.PLAIN) && (e.style = P_(e));
}
function V_(e) {
	M_(e.allowedStylesMask, e.style) || (e.style = C_.DOUBLE_QUOTED);
}
var H_ = "[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]", U_ = "[\\n\\r]", W_ = "\\uFEFF", G_ = "[ \\t]", K_ = `(?:(?!(?:${U_}|${W_}))${H_})`, q_ = `(?:(?!${G_})${K_})`, J_ = "[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]", Y_ = "[-?:,\\[\\]{}#&*!|>'\"%@`]", X_ = "[,\\[\\]{}]", Z_ = q_, Q_ = `(?:(?!${X_})${q_})`, $_ = `(?:(?:(?!${Y_})${q_})|[?:-](?=${Z_}))`, e1 = `(?:(?:(?!${Y_})${q_})|[?:-](?=${Q_}))`, t1 = `(?:(?:(?![:#])${Z_})|:(?=${Z_}))#*`, n1 = `(?:(?:(?![:#])${Q_})|:(?=${Q_}))#*`, r1 = `(?:${G_}*${t1})*`, i1 = `(?:${G_}*${n1})*`, a1 = `${$_}#*${r1}`, o1 = `${e1}#*${i1}`, s1 = a1, c1 = o1, l1 = `\\n+${t1}${r1}`, u1 = `\\n+${n1}${i1}`, d1 = `${a1}(?:${l1})*`, f1 = `${o1}(?:${u1})*`;
RegExp(`^(?:${d1})$`, "u"), RegExp(`^(?:${f1})$`, "u"), RegExp(`^(?:${s1})$`, "u"), RegExp(`^(?:${c1})$`, "u"), RegExp(`^(?:${J_})*$`, "u"), RegExp(`^(?:${J_}|\\n)*$`, "u"), RegExp(`^(?:${K_}|\\n)*$`, "u"), Object.keys(N_).map((e) => Reflect.get(N_, e)), S_.DOCUMENT, S_.SEQUENCE, S_.MAPPING, S_.SCALAR, S_.ALIAS, S_.POP, C_.PLAIN, C_.SINGLE_QUOTED, C_.DOUBLE_QUOTED, C_.LITERAL_BLOCK, C_.FOLDED_BLOCK, w_.BLOCK, w_.FLOW, T_.CLIP, T_.STRIP, T_.KEEP;
var p1 = new rg();
p1.v;
var m1 = p1.v, h1 = m1.object({
	branch: m1.string(),
	main: m1.optional(m1.boolean())
});
m1.pipe(m1.union([m1.string(), h1]), m1.transform((e) => typeof e == "string" ? { branch: e } : e));
var g1 = class extends Qe {
	constructor(e) {
		super(`Guard ${String(e)} is not available`, 500);
	}
};
function _1(e) {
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
ig(_1);
var v1 = et.proxy($o), y1 = (e) => e !== null && !!e && typeof e == "object" && !Array.isArray(e);
function b1(e) {
	return Number(e) >= 0;
}
function x1(e) {
	return typeof e == "object" && !!e;
}
function S1(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
function C1(e) {
	if (!x1(e) || S1(e) !== "[object Object]") return !1;
	if (Object.getPrototypeOf(e) === null) return !0;
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
function w1(e, t) {
	return Object.keys(t).forEach((n) => {
		C1(t[n]) && C1(e[n]) ? (e[n] || (e[n] = {}), w1(e[n], t[n])) : e[n] = t[n];
	}), e;
}
function T1(e) {
	let t = e.split(".");
	if (!t.length) return "";
	let n = String(t[0]);
	for (let e = 1; e < t.length; e++) b1(t[e]) ? n += `[${t[e]}]` : n += `.${t[e]}`;
	return n;
}
function E1(e, t) {
	return {
		__type: "VVTypedSchema",
		async parse(n) {
			let r = await /* @__PURE__ */ jm(e, n, t);
			if (r.success) return {
				value: r.output,
				errors: []
			};
			let i = {};
			return D1(r.issues, i), { errors: Object.values(i) };
		},
		cast(n) {
			if (e.async) return n;
			let r = /* @__PURE__ */ Am(e, n, t);
			if (r.success) return r.output;
			let i = /* @__PURE__ */ Vf(/* @__PURE__ */ Hp(e));
			return y1(i) && y1(n) ? w1(i, n) : n;
		},
		describe(t) {
			try {
				if (!t) return {
					required: !k1(e),
					exists: !0
				};
				let n = O1(t, e);
				return n ? {
					required: !k1(n),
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
function D1(e, t) {
	e.forEach((e) => {
		let n = T1(/* @__PURE__ */ rl(e) || "");
		e.issues && (D1(e.issues.flatMap((e) => e.issues || []), t), !n) || (t[n] || (t[n] = {
			errors: [],
			path: n
		}), t[n].errors.push(e.message));
	});
}
function O1(e, t) {
	if (M1(t) || N1(t)) return t.options.map((t) => O1(e, t)).find(Boolean) ?? null;
	if (!j1(t)) return null;
	if (je(e)) return t.entries[Ae(e)];
	let n = (e || "").split(/\.|\[(\d+)\]/).filter(Boolean), r = t;
	for (let e = 0; e <= n.length; e++) {
		let t = n[e];
		if (!t || !r) return r;
		M1(r) && (r = r.options.find((e) => j1(e) && e.entries[t]) ?? r), N1(r) && (r = r.options.find((e) => j1(e) && e.entries[t]) ?? r), j1(r) ? r = r.entries[t] || null : b1(t) && A1(r) && (r = r.item);
	}
	return null;
}
function k1(e) {
	return e.type === "optional";
}
function A1(e) {
	return y1(e) && "item" in e;
}
function j1(e) {
	return y1(e) && "entries" in e;
}
function M1(e) {
	return e.type === "intersect";
}
function N1(e) {
	return e.type === "variant";
}
var P1 = class {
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
		if (!t) throw new Qe(`Layout ${e} not found`);
		return t;
	}
	getOptions() {
		return this.options;
	}
	getCurrent() {
		return this.currendId ? this.get(this.currendId) : null;
	}
	setCurrent(e) {
		this.currendId = e, nt.emit("layout:change", e);
	}
	setOptions(e = {}) {
		this.options = e, nt.emit("layout:set-options", e);
	}
};
et.proxy(P1), I(/* @__PURE__ */ new Map());
var F1 = et.proxy("route"), I1 = class {
	static __container_entry_key = "RouterClientService";
	vueRouter;
	constructor(e = {}) {
		let t = e.ssr ?? !1, n = ze({
			history: t ? Re() : Be(),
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
			typeof d == "function" && u.push(d), Array.isArray(d) && u.push(...d), e.layout && typeof e.layout == "string" && Rr(l, "meta.layout", e.layout), e.layout && typeof e.layout == "function" && Rr(l, "meta.layout", e.layout(l)), u.length && (l.beforeEnter = u), e.transform && e.transform(l), i.push(l);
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
}, L1 = et.proxy(I1);
function R1(e, t) {
	return v() ? (te(e, t), !0) : !1;
}
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var z1 = /* @__PURE__ */ new WeakMap();
function B1(e, t, n = {}) {
	let { mode: r = "replace", route: i = Ve(), router: a = He(), transform: o } = n, s = (e) => e, c = (e) => e;
	typeof o == "function" ? s = o : o && (o.get && (s = o.get), o.set && (c = o.set)), z1.has(a) || z1.set(a, /* @__PURE__ */ new Map());
	let l = z1.get(a), u = i.query[e];
	R1(() => {
		u = void 0;
	});
	let d, f = m((n, o) => (d = o, {
		get() {
			return n(), s(u === void 0 ? B(t) : u);
		},
		set(n) {
			n = c(n), u !== n && (u = n === B(t) ? void 0 : n, l.set(e, n === B(t) ? void 0 : n), o(), k(() => {
				if (l.size === 0) return;
				let e = Object.fromEntries(l.entries());
				l.clear();
				let { params: t, query: n, hash: o } = i;
				a[B(r)]({
					params: t,
					query: {
						...n,
						...e
					},
					hash: o
				});
			}));
		}
	}));
	return H(() => i.query[e], (e) => {
		u !== s(e) && (u = e, d());
	}, { flush: "sync" }), f;
}
var V1 = (e, t, n) => B1(e, t, {
	route: Ve() || F1,
	router: He() || L1,
	...n
});
function H1(e) {
	return typeof e == "string" ? `'${e}'` : new U1().serialize(e);
}
var U1 = /*@__PURE__*/ function() {
	class e {
		#e = /* @__PURE__ */ new Map();
		compare(e, t) {
			let n = typeof e, r = typeof t;
			return n === "string" && r === "string" ? e.localeCompare(t) : n === "number" && r === "number" ? e - t : String.prototype.localeCompare.call(this.serialize(e, !0), this.serialize(t, !0));
		}
		serialize(e, t) {
			if (e === null) return "null";
			switch (typeof e) {
				case "string": return t ? e : `'${e}'`;
				case "bigint": return `${e}n`;
				case "object": return this.$object(e);
				case "function": return this.$function(e);
			}
			return String(e);
		}
		serializeObject(e) {
			let t = Object.prototype.toString.call(e);
			if (t !== "[object Object]") return this.serializeBuiltInType(t.length < 10 ? `unknown:${t}` : t.slice(8, -1), e);
			let n = e.constructor, r = n === Object || n === void 0 ? "" : n.name;
			if (r !== "" && globalThis[r] === n) return this.serializeBuiltInType(r, e);
			if (typeof e.toJSON == "function") {
				let t = e.toJSON();
				return r + (typeof t == "object" && t ? this.$object(t) : `(${this.serialize(t)})`);
			}
			return this.serializeObjectEntries(r, Object.entries(e));
		}
		serializeBuiltInType(e, t) {
			let n = this["$" + e];
			if (n) return n.call(this, t);
			if (typeof t?.entries == "function") return this.serializeObjectEntries(e, t.entries());
			throw Error(`Cannot serialize ${e}`);
		}
		serializeObjectEntries(e, t) {
			let n = Array.from(t).sort((e, t) => this.compare(e[0], t[0])), r = `${e}{`;
			for (let e = 0; e < n.length; e++) {
				let [t, i] = n[e];
				r += `${this.serialize(t, !0)}:${this.serialize(i)}`, e < n.length - 1 && (r += ",");
			}
			return r + "}";
		}
		$object(e) {
			let t = this.#e.get(e);
			return t === void 0 && (this.#e.set(e, `#${this.#e.size}`), t = this.serializeObject(e), this.#e.set(e, t)), t;
		}
		$function(e) {
			let t = Function.prototype.toString.call(e);
			return t.slice(-15) === "[native code] }" ? `${e.name || ""}()[native]` : `${e.name}(${e.length})${t.replace(/\s*\n\s*/g, "")}`;
		}
		$Array(e) {
			let t = "[";
			for (let n = 0; n < e.length; n++) t += this.serialize(e[n]), n < e.length - 1 && (t += ",");
			return t + "]";
		}
		$Date(e) {
			try {
				return `Date(${e.toISOString()})`;
			} catch {
				return "Date(null)";
			}
		}
		$ArrayBuffer(e) {
			return `ArrayBuffer[${new Uint8Array(e).join(",")}]`;
		}
		$Set(e) {
			return `Set${this.$Array(Array.from(e).sort((e, t) => this.compare(e, t)))}`;
		}
		$Map(e) {
			return this.serializeObjectEntries("Map", e.entries());
		}
	}
	for (let t of [
		"Error",
		"RegExp",
		"URL"
	]) e.prototype["$" + t] = function(e) {
		return `${t}(${e})`;
	};
	for (let t of [
		"Int8Array",
		"Uint8Array",
		"Uint8ClampedArray",
		"Int16Array",
		"Uint16Array",
		"Int32Array",
		"Uint32Array",
		"Float32Array",
		"Float64Array"
	]) e.prototype["$" + t] = function(e) {
		return `${t}[${e.join(",")}]`;
	};
	for (let t of ["BigInt64Array", "BigUint64Array"]) e.prototype["$" + t] = function(e) {
		return `${t}[${e.join("n,")}${e.length > 0 ? "n" : ""}]`;
	};
	return e;
}();
function W1(e, t) {
	return e === t || H1(e) === H1(t);
}
function G1(e, t, n) {
	let r = e.findIndex((e) => W1(e, t)), i = e.findIndex((e) => W1(e, n));
	if (r === -1 || i === -1) return [];
	let [a, o] = [r, i].sort((e, t) => e - t);
	return e.slice(a, o + 1);
}
function K1(e, t = -1e400, n = 1e400) {
	return Math.min(n, Math.max(t, e));
}
function J(e, t) {
	let n = typeof e == "string" && !t ? `${e}Context` : t, r = Symbol(n);
	return [(t) => {
		let n = S(r, t);
		if (n || n === null) return n;
		throw Error(`Injection \`${r.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
	}, (e) => (re(r, e), e)];
}
function q1() {
	let e = document.activeElement;
	if (e == null) return null;
	for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null;) e = e.shadowRoot.activeElement;
	return e;
}
function J1(e, t, n) {
	let r = n.originalEvent.target, i = new CustomEvent(e, {
		bubbles: !1,
		cancelable: !0,
		detail: n
	});
	t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(i);
}
function Y1(e) {
	return e == null;
}
function X1(e, t) {
	return Y1(e) ? !1 : Array.isArray(e) ? e.some((e) => W1(e, t)) : W1(e, t);
}
function Z1(e) {
	return e ? e.flatMap((e) => e.type === n ? Z1(e.children) : [e]) : [];
}
var Q1 = ["INPUT", "TEXTAREA"];
function $1(e, t, n, r = {}) {
	if (!t || r.enableIgnoredElement && Q1.includes(t.nodeName)) return null;
	let { arrowKeyOptions: i = "both", attributeName: a = "[data-reka-collection-item]", itemsArray: o = [], loop: s = !0, dir: c = "ltr", preventScroll: l = !0, focus: u = !1 } = r, [d, f, p, m, h, g] = [
		e.key === "ArrowRight",
		e.key === "ArrowLeft",
		e.key === "ArrowUp",
		e.key === "ArrowDown",
		e.key === "Home",
		e.key === "End"
	], _ = p || m, v = d || f;
	if (!h && !g && (!_ && !v || i === "vertical" && v || i === "horizontal" && _)) return null;
	let y = n ? Array.from(n.querySelectorAll(a)) : o;
	if (!y.length) return null;
	l && e.preventDefault();
	let b = null;
	return v || _ ? b = e0(y, t, {
		goForward: _ ? m : c === "ltr" ? d : f,
		loop: s
	}) : h ? b = y.at(0) || null : g && (b = y.at(-1) || null), u && b?.focus(), b;
}
function e0(e, t, n, r = e.includes(t) ? e.length : e.length + 1) {
	if (--r === 0) return null;
	let i = e.indexOf(t), a;
	if (a = i === -1 ? n.goForward ? 0 : e.length - 1 : n.goForward ? i + 1 : i - 1, !n.loop && (a < 0 || a >= e.length)) return null;
	let o = e[(a + e.length) % e.length];
	return o ? o.hasAttribute("disabled") && o.getAttribute("disabled") !== "false" ? e0(e, o, n, r) : o : null;
}
var [t0, n0] = /*#__PURE__*/ J("ConfigProvider"), r0 = /* @__PURE__ */ new WeakMap();
function i0(e, t) {
	let n = r0.get(e);
	n || (n = {
		owners: /* @__PURE__ */ new Set(),
		original: e.body.style.pointerEvents
	}, r0.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function a0(e, t) {
	let n = r0.get(e);
	n?.owners.delete(t) && n.owners.size === 0 && (r0.delete(e), e.body.style.pointerEvents = n.original);
}
function o0(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null || Symbol.iterator in e ? !1 : Symbol.toStringTag in e ? Object.prototype.toString.call(e) === "[object Module]" : !0;
}
function s0(e, t, n = ".", r) {
	if (!o0(t)) return s0(e, {}, n, r);
	let i = { ...t };
	for (let t of Object.keys(e)) {
		if (t === "__proto__" || t === "constructor") continue;
		let a = e[t];
		a != null && (r && r(i, t, a, n) || (i[t] = Array.isArray(a) && Array.isArray(i[t]) ? [...a, ...i[t]] : o0(a) && o0(i[t]) ? s0(a, i[t], (n ? `${n}.` : "") + t.toString(), r) : a));
	}
	return i;
}
function c0(e) {
	return (...t) => t.reduce((t, n) => s0(t, n, "", e), {});
}
var l0 = c0(), u0 = Symbol("useBodyScrollLock"), d0 = St(() => {
	let e = I(/* @__PURE__ */ new Map()), t = I(), n = o(() => {
		for (let t of e.value.values()) if (t) return !0;
		return !1;
	}), r = t0({ scrollBody: I(!0) }), i = null, a = () => {
		document.body.style.paddingRight = "", document.body.style.marginRight = "", a0(document, u0), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", pt && i?.(), t.value = void 0;
	};
	return H(n, (e, o) => {
		if (!ct) return;
		if (!e) {
			o && a();
			return;
		}
		t.value === void 0 && (t.value = document.body.style.overflow);
		let s = window.innerWidth - document.documentElement.clientWidth, c = {
			padding: s,
			margin: 0
		}, l = r.scrollBody?.value ? typeof r.scrollBody.value == "object" ? l0({
			padding: r.scrollBody.value.padding === !0 ? s : r.scrollBody.value.padding,
			margin: r.scrollBody.value.margin === !0 ? s : r.scrollBody.value.margin
		}, c) : c : {
			padding: 0,
			margin: 0
		};
		s > 0 && (document.body.style.paddingRight = typeof l.padding == "number" ? `${l.padding}px` : String(l.padding), document.body.style.marginRight = typeof l.margin == "number" ? `${l.margin}px` : String(l.margin), document.documentElement.style.setProperty("--scrollbar-width", `${s}px`), document.body.style.overflow = "hidden"), pt && (i = Pt(document, "touchmove", (e) => m0(e), { passive: !1 })), k(() => {
			n.value && (i0(document, u0), document.body.style.overflow = "hidden");
		});
	}, {
		immediate: !0,
		flush: "sync"
	}), e;
});
function f0(e) {
	let t = Math.random().toString(36).substring(2, 7), n = d0();
	n.value.set(t, e ?? !1);
	let r = o({
		get: () => n.value.get(t) ?? !1,
		set: (e) => n.value.set(t, e)
	});
	return Dt(() => {
		n.value.delete(t);
	}), r;
}
function p0(e) {
	let t = window.getComputedStyle(e);
	if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
	{
		let t = e.parentNode;
		return !(t instanceof Element) || t.tagName === "BODY" ? !1 : p0(t);
	}
}
function m0(e) {
	let t = e || window.event, n = t.target;
	return n instanceof Element && p0(n) ? !1 : t.touches.length > 1 || (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
function h0(e, t) {
	return e - t * Math.floor(e / t);
}
var g0 = 1721426;
function _0(e, t, n, r) {
	t = y0(e, t);
	let i = t - 1, a = -2;
	return n <= 2 ? a = 0 : v0(t) && (a = -1), 1721425 + 365 * i + Math.floor(i / 4) - Math.floor(i / 100) + Math.floor(i / 400) + Math.floor((367 * n - 362) / 12 + a + r);
}
function v0(e) {
	return e % 4 == 0 && (e % 100 != 0 || e % 400 == 0);
}
function y0(e, t) {
	return e === "BC" ? 1 - t : t;
}
function b0(e) {
	let t = "AD";
	return e <= 0 && (t = "BC", e = 1 - e), [t, e];
}
var x0 = {
	standard: [
		31,
		28,
		31,
		30,
		31,
		30,
		31,
		31,
		30,
		31,
		30,
		31
	],
	leapyear: [
		31,
		29,
		31,
		30,
		31,
		30,
		31,
		31,
		30,
		31,
		30,
		31
	]
}, S0 = class {
	fromJulianDay(e) {
		let t = e, n = t - g0, r = Math.floor(n / 146097), i = h0(n, 146097), a = Math.floor(i / 36524), o = h0(i, 36524), s = Math.floor(o / 1461), c = h0(o, 1461), l = Math.floor(c / 365), [u, d] = b0(r * 400 + a * 100 + s * 4 + l + +(a !== 4 && l !== 4)), f = t - _0(u, d, 1, 1), p = 2;
		t < _0(u, d, 3, 1) ? p = 0 : v0(d) && (p = 1);
		let m = Math.floor(((f + p) * 12 + 373) / 367);
		return new zv(u, d, m, t - _0(u, d, m, 1) + 1);
	}
	toJulianDay(e) {
		return _0(e.era, e.year, e.month, e.day);
	}
	getDaysInMonth(e) {
		return x0[v0(e.year) ? "leapyear" : "standard"][e.month - 1];
	}
	getMonthsInYear(e) {
		return 12;
	}
	getDaysInYear(e) {
		return v0(e.year) ? 366 : 365;
	}
	getMaximumMonthsInYear() {
		return 12;
	}
	getMaximumDaysInMonth() {
		return 31;
	}
	getYearsInEra(e) {
		return 9999;
	}
	getEras() {
		return ["BC", "AD"];
	}
	isInverseEra(e) {
		return e.era === "BC";
	}
	balanceDate(e) {
		e.year <= 0 && (e.era = e.era === "BC" ? "AD" : "BC", e.year = 1 - e.year);
	}
	constructor() {
		this.identifier = "gregory";
	}
}, C0 = {
	"001": 1,
	AD: 1,
	AE: 6,
	AF: 6,
	AI: 1,
	AL: 1,
	AM: 1,
	AN: 1,
	AR: 1,
	AT: 1,
	AU: 1,
	AX: 1,
	AZ: 1,
	BA: 1,
	BE: 1,
	BG: 1,
	BH: 6,
	BM: 1,
	BN: 1,
	BY: 1,
	CH: 1,
	CL: 1,
	CM: 1,
	CN: 1,
	CR: 1,
	CY: 1,
	CZ: 1,
	DE: 1,
	DJ: 6,
	DK: 1,
	DZ: 6,
	EC: 1,
	EE: 1,
	EG: 6,
	ES: 1,
	FI: 1,
	FJ: 1,
	FO: 1,
	FR: 1,
	GB: 1,
	GE: 1,
	GF: 1,
	GP: 1,
	GR: 1,
	HR: 1,
	HU: 1,
	IE: 1,
	IQ: 6,
	IR: 6,
	IS: 1,
	IT: 1,
	JO: 6,
	KG: 1,
	KW: 6,
	KZ: 1,
	LB: 1,
	LI: 1,
	LK: 1,
	LT: 1,
	LU: 1,
	LV: 1,
	LY: 6,
	MC: 1,
	MD: 1,
	ME: 1,
	MK: 1,
	MN: 1,
	MQ: 1,
	MV: 5,
	MY: 1,
	NL: 1,
	NO: 1,
	NZ: 1,
	OM: 6,
	PL: 1,
	QA: 6,
	RE: 1,
	RO: 1,
	RS: 1,
	RU: 1,
	SD: 6,
	SE: 1,
	SI: 1,
	SK: 1,
	SM: 1,
	SY: 6,
	TJ: 1,
	TM: 1,
	TR: 1,
	UA: 1,
	UY: 1,
	UZ: 1,
	VA: 1,
	VN: 1,
	XK: 1
};
function w0(e, t) {
	return t = sv(t, e.calendar), e.era === t.era && e.year === t.year && e.month === t.month && e.day === t.day;
}
function T0(e, t) {
	return t = sv(t, e.calendar), e = V0(e), t = V0(t), e.era === t.era && e.year === t.year && e.month === t.month;
}
function E0(e, t) {
	return O0(e.calendar, t.calendar) && w0(e, t);
}
function D0(e, t) {
	return O0(e.calendar, t.calendar) && T0(e, t);
}
function O0(e, t) {
	return e.isEqual?.(t) ?? t.isEqual?.(e) ?? e.identifier === t.identifier;
}
function k0(e, t) {
	return w0(e, N0(t));
}
var A0 = {
	sun: 0,
	mon: 1,
	tue: 2,
	wed: 3,
	thu: 4,
	fri: 5,
	sat: 6
};
function j0(e, t, n) {
	let r = e.calendar.toJulianDay(e), i = n ? A0[n] : K0(t), a = Math.ceil(r + 1 - i) % 7;
	return a < 0 && (a += 7), a;
}
function M0(e) {
	return rv(Date.now(), e);
}
function N0(e) {
	return av(M0(e));
}
function P0(e, t) {
	return e.calendar.toJulianDay(e) - t.calendar.toJulianDay(t);
}
function F0(e, t) {
	return I0(e) - I0(t);
}
function I0(e) {
	return e.hour * 36e5 + e.minute * 6e4 + e.second * 1e3 + e.millisecond;
}
var L0 = null, R0 = !1;
function z0() {
	return L0 ??= new Intl.DateTimeFormat().resolvedOptions().timeZone, L0;
}
function B0() {
	return R0;
}
function V0(e) {
	return e.subtract({ days: e.day - 1 });
}
function H0(e) {
	return e.add({ days: e.calendar.getDaysInMonth(e) - e.day });
}
var U0 = /* @__PURE__ */ new Map(), W0 = /* @__PURE__ */ new Map();
function G0(e) {
	if (Intl.Locale) {
		let t = U0.get(e);
		return t || (t = new Intl.Locale(e).maximize().region, t && U0.set(e, t)), t;
	}
	let t = e.split("-")[1];
	return t === "u" ? void 0 : t;
}
function K0(e) {
	let t = W0.get(e);
	if (!t) {
		if (Intl.Locale) {
			let n = new Intl.Locale(e);
			if ("getWeekInfo" in n && (t = n.getWeekInfo(), t)) return W0.set(e, t), t.firstDay;
		}
		let n = G0(e);
		if (e.includes("-fw-")) {
			let n = e.split("-fw-")[1].split("-")[0];
			t = n === "mon" ? { firstDay: 1 } : n === "tue" ? { firstDay: 2 } : n === "wed" ? { firstDay: 3 } : n === "thu" ? { firstDay: 4 } : n === "fri" ? { firstDay: 5 } : n === "sat" ? { firstDay: 6 } : { firstDay: 0 };
		} else t = e.includes("-ca-iso8601") ? { firstDay: 1 } : { firstDay: n && C0[n] || 0 };
		W0.set(e, t);
	}
	return t.firstDay;
}
function q0(e) {
	return e = sv(e, new S0()), J0(y0(e.era, e.year), e.month, e.day, e.hour, e.minute, e.second, e.millisecond);
}
function J0(e, t, n, r, i, a, o) {
	let s = /* @__PURE__ */ new Date();
	return s.setUTCHours(r, i, a, o), s.setUTCFullYear(e, t - 1, n), s.getTime();
}
function Y0(e, t) {
	if (t === "UTC") return 0;
	if (e > 0 && t === z0() && !B0()) return new Date(e).getTimezoneOffset() * -6e4;
	let { year: n, month: r, day: i, hour: a, minute: o, second: s } = Z0(e, t);
	return J0(n, r, i, a, o, s, 0) - Math.floor(e / 1e3) * 1e3;
}
var X0 = /* @__PURE__ */ new Map();
function Z0(e, t) {
	let n = X0.get(t);
	n || (n = new Intl.DateTimeFormat("en-US", {
		timeZone: t,
		hour12: !1,
		era: "short",
		year: "numeric",
		month: "numeric",
		day: "numeric",
		hour: "numeric",
		minute: "numeric",
		second: "numeric"
	}), X0.set(t, n));
	let r = n.formatToParts(new Date(e)), i = {};
	for (let e of r) e.type !== "literal" && (i[e.type] = e.value);
	return {
		year: i.era === "BC" || i.era === "B" ? -i.year + 1 : +i.year,
		month: +i.month,
		day: +i.day,
		hour: i.hour === "24" ? 0 : +i.hour,
		minute: +i.minute,
		second: +i.second
	};
}
var Q0 = 864e5;
function $0(e, t, n, r) {
	return (n === r ? [n] : [n, r]).filter((n) => ev(e, t, n));
}
function ev(e, t, n) {
	let r = Z0(n, t);
	return e.year === r.year && e.month === r.month && e.day === r.day && e.hour === r.hour && e.minute === r.minute && e.second === r.second;
}
function tv(e, t, n = "compatible") {
	let r = ov(e);
	if (t === "UTC") return q0(r);
	if (t === z0() && n === "compatible" && !B0()) {
		r = sv(r, new S0());
		let e = /* @__PURE__ */ new Date(), t = y0(r.era, r.year);
		return e.setFullYear(t, r.month - 1, r.day), e.setHours(r.hour, r.minute, r.second, r.millisecond), e.getTime();
	}
	let i = q0(r), a = Y0(i - Q0, t), o = Y0(i + Q0, t), s = $0(r, t, i - a, i - o);
	if (s.length === 1) return s[0];
	if (s.length > 1) switch (n) {
		case "compatible":
		case "earlier": return s[0];
		case "later": return s[s.length - 1];
		case "reject": throw RangeError("Multiple possible absolute times found");
	}
	switch (n) {
		case "earlier": return Math.min(i - a, i - o);
		case "compatible":
		case "later": return Math.max(i - a, i - o);
		case "reject": throw RangeError("No such absolute time found");
	}
}
function nv(e, t, n = "compatible") {
	return new Date(tv(e, t, n));
}
function rv(e, t) {
	let n = Y0(e, t), r = new Date(e + n), i = r.getUTCFullYear(), a = r.getUTCMonth() + 1, o = r.getUTCDate(), s = r.getUTCHours(), c = r.getUTCMinutes(), l = r.getUTCSeconds(), u = r.getUTCMilliseconds();
	return new Vv(i < 1 ? "BC" : "AD", i < 1 ? -i + 1 : i, a, o, t, n, s, c, l, u);
}
function iv(e, t) {
	return rv(e.getTime(), t);
}
function av(e) {
	return new zv(e.calendar, e.era, e.year, e.month, e.day);
}
function ov(e, t) {
	let n = 0, r = 0, i = 0, a = 0;
	if ("timeZone" in e) ({hour: n, minute: r, second: i, millisecond: a} = e);
	else if ("hour" in e && !t) return e;
	return t && ({hour: n, minute: r, second: i, millisecond: a} = t), new Bv(e.calendar, e.era, e.year, e.month, e.day, n, r, i, a);
}
function sv(e, t) {
	if (O0(e.calendar, t)) return e;
	let n = t.fromJulianDay(e.calendar.toJulianDay(e)), r = e.copy();
	return r.calendar = t, r.era = n.era, r.year = n.year, r.month = n.month, r.day = n.day, _v(r), r;
}
function cv(e, t, n) {
	return e instanceof Vv ? e.timeZone === t ? e : uv(e, t) : rv(tv(e, t, n), t);
}
function lv(e) {
	let t = q0(e) - e.offset;
	return new Date(t);
}
function uv(e, t) {
	return sv(rv(q0(e) - e.offset, t), e.calendar);
}
var dv = 36e5;
function fv(e, t) {
	let n = e.copy(), r = "hour" in n ? Tv(n, t) : 0;
	pv(n, t.years || 0), n.calendar.balanceYearMonth && n.calendar.balanceYearMonth(n, e), n.month += t.months || 0, mv(n), gv(n), n.day += (t.weeks || 0) * 7, n.day += t.days || 0, n.day += r, hv(n), n.calendar.balanceDate && n.calendar.balanceDate(n), n.year < 1 && (n.year = 1, n.month = 1, n.day = 1);
	let i = n.calendar.getYearsInEra(n);
	if (n.year > i) {
		let e = n.calendar.isInverseEra?.(n);
		n.year = i, n.month = e ? 1 : n.calendar.getMonthsInYear(n), n.day = e ? 1 : n.calendar.getDaysInMonth(n);
	}
	n.month < 1 && (n.month = 1, n.day = 1);
	let a = n.calendar.getMonthsInYear(n);
	return n.month > a && (n.month = a, n.day = n.calendar.getDaysInMonth(n)), n.day = Math.max(1, Math.min(n.calendar.getDaysInMonth(n), n.day)), n;
}
function pv(e, t) {
	e.calendar.isInverseEra?.(e) && (t = -t), e.year += t;
}
function mv(e) {
	for (; e.month < 1;) pv(e, -1), e.month += e.calendar.getMonthsInYear(e);
	let t = 0;
	for (; e.month > (t = e.calendar.getMonthsInYear(e));) e.month -= t, pv(e, 1);
}
function hv(e) {
	for (; e.day < 1;) e.month--, mv(e), e.day += e.calendar.getDaysInMonth(e);
	for (; e.day > e.calendar.getDaysInMonth(e);) e.day -= e.calendar.getDaysInMonth(e), e.month++, mv(e);
}
function gv(e) {
	e.month = Math.max(1, Math.min(e.calendar.getMonthsInYear(e), e.month)), e.day = Math.max(1, Math.min(e.calendar.getDaysInMonth(e), e.day));
}
function _v(e) {
	e.calendar.constrainDate && e.calendar.constrainDate(e), e.year = Math.max(1, Math.min(e.calendar.getYearsInEra(e), e.year)), gv(e);
}
function vv(e) {
	let t = {};
	for (let n in e) typeof e[n] == "number" && (t[n] = -e[n]);
	return t;
}
function yv(e, t) {
	return fv(e, vv(t));
}
function bv(e, t) {
	let n = e.copy();
	return t.era != null && (n.era = t.era), t.year != null && (n.year = t.year), t.month != null && (n.month = t.month), t.day != null && (n.day = t.day), _v(n), n;
}
function xv(e, t) {
	let n = e.copy();
	return t.hour != null && (n.hour = t.hour), t.minute != null && (n.minute = t.minute), t.second != null && (n.second = t.second), t.millisecond != null && (n.millisecond = t.millisecond), Cv(n), n;
}
function Sv(e) {
	e.second += Math.floor(e.millisecond / 1e3), e.millisecond = wv(e.millisecond, 1e3), e.minute += Math.floor(e.second / 60), e.second = wv(e.second, 60), e.hour += Math.floor(e.minute / 60), e.minute = wv(e.minute, 60);
	let t = Math.floor(e.hour / 24);
	return e.hour = wv(e.hour, 24), t;
}
function Cv(e) {
	e.millisecond = Math.max(0, Math.min(e.millisecond, 1e3)), e.second = Math.max(0, Math.min(e.second, 59)), e.minute = Math.max(0, Math.min(e.minute, 59)), e.hour = Math.max(0, Math.min(e.hour, 23));
}
function wv(e, t) {
	let n = e % t;
	return n < 0 && (n += t), n;
}
function Tv(e, t) {
	return e.hour += t.hours || 0, e.minute += t.minutes || 0, e.second += t.seconds || 0, e.millisecond += t.milliseconds || 0, Sv(e);
}
function Ev(e, t, n, r) {
	let i = e.copy();
	switch (t) {
		case "era": {
			let t = e.calendar.getEras(), a = t.indexOf(e.era);
			if (a < 0) throw Error("Invalid era: " + e.era);
			a = Ov(a, n, 0, t.length - 1, r?.round), i.era = t[a], _v(i);
			break;
		}
		case "year":
			i.calendar.isInverseEra?.(i) && (n = -n), i.year = Ov(e.year, n, -1e400, 9999, r?.round), i.year === -1e400 && (i.year = 1), i.calendar.balanceYearMonth && i.calendar.balanceYearMonth(i, e);
			break;
		case "month":
			i.month = Ov(e.month, n, 1, e.calendar.getMonthsInYear(e), r?.round);
			break;
		case "day":
			i.day = Ov(e.day, n, 1, e.calendar.getDaysInMonth(e), r?.round);
			break;
		default: throw Error("Unsupported field " + t);
	}
	return e.calendar.balanceDate && e.calendar.balanceDate(i), _v(i), i;
}
function Dv(e, t, n, r) {
	let i = e.copy();
	switch (t) {
		case "hour": {
			let t = e.hour, a = 0, o = 23;
			if (r?.hourCycle === 12) {
				let e = t >= 12;
				a = e ? 12 : 0, o = e ? 23 : 11;
			}
			i.hour = Ov(t, n, a, o, r?.round);
			break;
		}
		case "minute":
			i.minute = Ov(e.minute, n, 0, 59, r?.round);
			break;
		case "second":
			i.second = Ov(e.second, n, 0, 59, r?.round);
			break;
		case "millisecond":
			i.millisecond = Ov(e.millisecond, n, 0, 999, r?.round);
			break;
		default: throw Error("Unsupported field " + t);
	}
	return i;
}
function Ov(e, t, n, r, i = !1) {
	if (i) {
		e += Math.sign(t), e < n && (e = r);
		let i = Math.abs(t);
		e = t > 0 ? Math.ceil(e / i) * i : Math.floor(e / i) * i, e > r && (e = n);
	} else e += t, e < n ? e = r - (n - e - 1) : e > r && (e = n + (e - r - 1));
	return e;
}
function kv(e, t) {
	let n;
	return n = t.years != null && t.years !== 0 || t.months != null && t.months !== 0 || t.weeks != null && t.weeks !== 0 || t.days != null && t.days !== 0 ? tv(fv(ov(e), {
		years: t.years,
		months: t.months,
		weeks: t.weeks,
		days: t.days
	}), e.timeZone) : q0(e) - e.offset, n += t.milliseconds || 0, n += (t.seconds || 0) * 1e3, n += (t.minutes || 0) * 6e4, n += (t.hours || 0) * 36e5, sv(rv(n, e.timeZone), e.calendar);
}
function Av(e, t) {
	return kv(e, vv(t));
}
function jv(e, t, n, r) {
	switch (t) {
		case "hour": {
			let t = 0, i = 23;
			if (r?.hourCycle === 12) {
				let n = e.hour >= 12;
				t = n ? 12 : 0, i = n ? 23 : 11;
			}
			let a = ov(e), o = sv(xv(a, { hour: t }), new S0()), s = [tv(o, e.timeZone, "earlier"), tv(o, e.timeZone, "later")].filter((t) => rv(t, e.timeZone).day === o.day)[0], c = sv(xv(a, { hour: i }), new S0()), l = [tv(c, e.timeZone, "earlier"), tv(c, e.timeZone, "later")].filter((t) => rv(t, e.timeZone).day === c.day).pop(), u = q0(e) - e.offset, d = Math.floor(u / dv), f = u % dv;
			return u = Ov(d, n, Math.floor(s / dv), Math.floor(l / dv), r?.round) * dv + f, sv(rv(u, e.timeZone), e.calendar);
		}
		case "minute":
		case "second":
		case "millisecond": return Dv(e, t, n, r);
		case "era":
		case "year":
		case "month":
		case "day": return sv(rv(tv(Ev(ov(e), t, n, r), e.timeZone), e.timeZone), e.calendar);
		default: throw Error("Unsupported field " + t);
	}
}
function Mv(e, t, n) {
	let r = ov(e), i = xv(bv(r, t), t);
	return i.compare(r) === 0 ? e : sv(rv(tv(i, e.timeZone, n), e.timeZone), e.calendar);
}
function Nv(e) {
	return `${String(e.hour).padStart(2, "0")}:${String(e.minute).padStart(2, "0")}:${String(e.second).padStart(2, "0")}${e.millisecond ? String(e.millisecond / 1e3).slice(1) : ""}`;
}
function Pv(e) {
	let t = sv(e, new S0()), n;
	return n = t.era === "BC" ? t.year === 1 ? "0000" : "-" + String(Math.abs(1 - t.year)).padStart(6, "00") : String(t.year).padStart(4, "0"), `${n}-${String(t.month).padStart(2, "0")}-${String(t.day).padStart(2, "0")}`;
}
function Fv(e) {
	return `${Pv(e)}T${Nv(e)}`;
}
function Iv(e) {
	let t = Math.sign(e) < 0 ? "-" : "+";
	e = Math.abs(e);
	let n = Math.floor(e / 36e5), r = Math.floor(e % 36e5 / 6e4), i = Math.floor(e % 36e5 % 6e4 / 1e3), a = `${t}${String(n).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
	return i !== 0 && (a += `:${String(i).padStart(2, "0")}`), a;
}
function Lv(e) {
	return `${Fv(e)}${Iv(e.offset)}[${e.timeZone}]`;
}
function Rv(e) {
	let t = typeof e[0] == "object" ? e.shift() : new S0(), n;
	if (typeof e[0] == "string") n = e.shift();
	else {
		let e = t.getEras();
		n = e[e.length - 1];
	}
	let r = e.shift(), i = e.shift(), a = e.shift();
	return [
		t,
		n,
		r,
		i,
		a
	];
}
var zv = class e {
	constructor(...e) {
		let [t, n, r, i, a] = Rv(e);
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, _v(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day) : new e(this.calendar, this.year, this.month, this.day);
	}
	add(e) {
		return fv(this, e);
	}
	subtract(e) {
		return yv(this, e);
	}
	set(e) {
		return bv(this, e);
	}
	cycle(e, t, n) {
		return Ev(this, e, t, n);
	}
	toDate(e) {
		return nv(this, e);
	}
	toString() {
		return Pv(this);
	}
	compare(e) {
		return P0(this, e);
	}
}, Bv = class e {
	constructor(...e) {
		let [t, n, r, i, a] = Rv(e);
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, this.hour = e.shift() || 0, this.minute = e.shift() || 0, this.second = e.shift() || 0, this.millisecond = e.shift() || 0, _v(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond) : new e(this.calendar, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return fv(this, e);
	}
	subtract(e) {
		return yv(this, e);
	}
	set(e) {
		return bv(xv(this, e), e);
	}
	cycle(e, t, n) {
		switch (e) {
			case "era":
			case "year":
			case "month":
			case "day": return Ev(this, e, t, n);
			default: return Dv(this, e, t, n);
		}
	}
	toDate(e, t) {
		return nv(this, e, t);
	}
	toString() {
		return Fv(this);
	}
	compare(e) {
		let t = P0(this, e);
		return t === 0 ? F0(this, ov(e)) : t;
	}
}, Vv = class e {
	constructor(...e) {
		let [t, n, r, i, a] = Rv(e), o = e.shift(), s = e.shift();
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, this.timeZone = o, this.offset = s, this.hour = e.shift() || 0, this.minute = e.shift() || 0, this.second = e.shift() || 0, this.millisecond = e.shift() || 0, _v(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond) : new e(this.calendar, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return kv(this, e);
	}
	subtract(e) {
		return Av(this, e);
	}
	set(e, t) {
		return Mv(this, e, t);
	}
	cycle(e, t, n) {
		return jv(this, e, t, n);
	}
	toDate() {
		return lv(this);
	}
	toString() {
		return Lv(this);
	}
	toAbsoluteString() {
		return this.toDate().toISOString();
	}
	compare(e) {
		return this.toDate().getTime() - cv(e, this.timeZone).toDate().getTime();
	}
}, Hv = [
	[
		1868,
		9,
		8
	],
	[
		1912,
		7,
		30
	],
	[
		1926,
		12,
		25
	],
	[
		1989,
		1,
		8
	],
	[
		2019,
		5,
		1
	]
], Uv = [
	[
		1912,
		7,
		29
	],
	[
		1926,
		12,
		24
	],
	[
		1989,
		1,
		7
	],
	[
		2019,
		4,
		30
	]
], Wv = [
	1867,
	1911,
	1925,
	1988,
	2018
], Gv = [
	"meiji",
	"taisho",
	"showa",
	"heisei",
	"reiwa"
];
function Kv(e) {
	let t = Hv.findIndex(([t, n, r]) => e.year < t || e.year === t && e.month < n || e.year === t && e.month === n && e.day < r);
	return t === -1 ? Hv.length - 1 : t === 0 ? 0 : t - 1;
}
function qv(e) {
	let t = Wv[Gv.indexOf(e.era)];
	if (!t) throw Error("Unknown era: " + e.era);
	return new zv(e.year + t, e.month, e.day);
}
var Jv = class extends S0 {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = Kv(t);
		return new zv(this, Gv[n], t.year - Wv[n], t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(qv(e));
	}
	balanceDate(e) {
		let t = qv(e), n = Kv(t);
		Gv[n] !== e.era && (e.era = Gv[n], e.year = t.year - Wv[n]), this.constrainDate(e);
	}
	constrainDate(e) {
		let t = Gv.indexOf(e.era), n = Uv[t];
		if (n != null) {
			let [r, i, a] = n, o = r - Wv[t];
			e.year = Math.max(1, Math.min(o, e.year)), e.year === o && (e.month = Math.min(i, e.month), e.month === i && (e.day = Math.min(a, e.day)));
		}
		if (e.year === 1 && t >= 0) {
			let [, n, r] = Hv[t];
			e.month = Math.max(n, e.month), e.month === n && (e.day = Math.max(r, e.day));
		}
	}
	getEras() {
		return Gv;
	}
	getYearsInEra(e) {
		let t = Gv.indexOf(e.era), n = Hv[t], r = Hv[t + 1];
		if (r == null) return 9999 - n[0] + 1;
		let i = r[0] - n[0];
		return (e.month < r[1] || e.month === r[1] && e.day < r[2]) && i++, i;
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(qv(e));
	}
	getMinimumMonthInYear(e) {
		let t = Yv(e);
		return t ? t[1] : 1;
	}
	getMinimumDayInMonth(e) {
		let t = Yv(e);
		return t && e.month === t[1] ? t[2] : 1;
	}
	constructor(...e) {
		super(...e), this.identifier = "japanese";
	}
};
function Yv(e) {
	if (e.year === 1) return Hv[Gv.indexOf(e.era)];
}
var Xv = -543, Zv = class extends S0 {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = y0(t.era, t.year);
		return new zv(this, n - Xv, t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(Qv(e));
	}
	getEras() {
		return ["BE"];
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(Qv(e));
	}
	balanceDate() {}
	constructor(...e) {
		super(...e), this.identifier = "buddhist";
	}
};
function Qv(e) {
	let [t, n] = b0(e.year + Xv);
	return new zv(t, n, e.month, e.day);
}
var $v = 1911;
function ey(e) {
	return e.era === "minguo" ? e.year + $v : 1 - e.year + $v;
}
function ty(e) {
	let t = e - $v;
	return t > 0 ? ["minguo", t] : ["before_minguo", 1 - t];
}
var ny = class extends S0 {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), [n, r] = ty(y0(t.era, t.year));
		return new zv(this, n, r, t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(ry(e));
	}
	getEras() {
		return ["before_minguo", "minguo"];
	}
	balanceDate(e) {
		let [t, n] = ty(ey(e));
		e.era = t, e.year = n;
	}
	isInverseEra(e) {
		return e.era === "before_minguo";
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(ry(e));
	}
	getYearsInEra(e) {
		return e.era === "before_minguo" ? 9999 : 8088;
	}
	constructor(...e) {
		super(...e), this.identifier = "roc";
	}
};
function ry(e) {
	let [t, n] = b0(ey(e));
	return new zv(t, n, e.month, e.day);
}
var iy = 1948320, ay = [
	0,
	31,
	62,
	93,
	124,
	155,
	186,
	216,
	246,
	276,
	306,
	336
], oy = class {
	fromJulianDay(e) {
		let t = e - iy, n = 1 + Math.floor((33 * t + 3) / 12053), r = t - (365 * (n - 1) + Math.floor((8 * n + 21) / 33)), i = Math.floor(r < 216 ? r / 31 : (r - 6) / 30), a = r - ay[i] + 1;
		return new zv(this, n, i + 1, a);
	}
	toJulianDay(e) {
		let t = 1948319 + 365 * (e.year - 1) + Math.floor((8 * e.year + 21) / 33);
		return t += ay[e.month - 1], t += e.day, t;
	}
	getMonthsInYear() {
		return 12;
	}
	getDaysInMonth(e) {
		return e.month <= 6 ? 31 : e.month <= 11 || h0(25 * e.year + 11, 33) < 8 ? 30 : 29;
	}
	getMaximumMonthsInYear() {
		return 12;
	}
	getMaximumDaysInMonth() {
		return 31;
	}
	getEras() {
		return ["AP"];
	}
	getYearsInEra() {
		return 9377;
	}
	constructor() {
		this.identifier = "persian";
	}
}, sy = 78, cy = 80, ly = class extends S0 {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = t.year - sy, r = e - _0(t.era, t.year, 1, 1), i;
		r < cy ? (n--, i = v0(t.year - 1) ? 31 : 30, r += i + 155 + 90 + 10) : (i = v0(t.year) ? 31 : 30, r -= cy);
		let a, o;
		if (r < i) a = 1, o = r + 1;
		else {
			let e = r - i;
			e < 155 ? (a = Math.floor(e / 31) + 2, o = e % 31 + 1) : (e -= 155, a = Math.floor(e / 30) + 7, o = e % 30 + 1);
		}
		return new zv(this, n, a, o);
	}
	toJulianDay(e) {
		let [t, n] = b0(e.year + sy), r, i;
		return v0(n) ? (r = 31, i = _0(t, n, 3, 21)) : (r = 30, i = _0(t, n, 3, 22)), e.month === 1 ? i + e.day - 1 : (i += r + Math.min(e.month - 2, 5) * 31, e.month >= 8 && (i += (e.month - 7) * 30), i += e.day - 1, i);
	}
	getDaysInMonth(e) {
		return e.month === 1 && v0(e.year + sy) || e.month >= 2 && e.month <= 6 ? 31 : 30;
	}
	getYearsInEra() {
		return 9919;
	}
	getEras() {
		return ["saka"];
	}
	balanceDate() {}
	constructor(...e) {
		super(...e), this.identifier = "indian";
	}
}, uy = 1948440, dy = 1948439, fy = 1300, py = 1600, my = 460322;
function hy(e, t, n, r) {
	return r + Math.ceil(29.5 * (n - 1)) + (t - 1) * 354 + Math.floor((3 + 11 * t) / 30) + e - 1;
}
function gy(e, t, n) {
	let r = Math.floor((30 * (n - t) + 10646) / 10631), i = Math.min(12, Math.ceil((n - (29 + hy(t, r, 1, 1))) / 29.5) + 1);
	return new zv(e, r, i, n - hy(t, r, i, 1) + 1);
}
function _y(e) {
	return (14 + 11 * e) % 30 < 11;
}
var vy = class {
	fromJulianDay(e) {
		return gy(this, uy, e);
	}
	toJulianDay(e) {
		return hy(uy, e.year, e.month, e.day);
	}
	getDaysInMonth(e) {
		let t = 29 + e.month % 2;
		return e.month === 12 && _y(e.year) && t++, t;
	}
	getMonthsInYear() {
		return 12;
	}
	getDaysInYear(e) {
		return _y(e.year) ? 355 : 354;
	}
	getMaximumMonthsInYear() {
		return 12;
	}
	getMaximumDaysInMonth() {
		return 30;
	}
	getYearsInEra() {
		return 9665;
	}
	getEras() {
		return ["AH"];
	}
	constructor() {
		this.identifier = "islamic-civil";
	}
}, yy = class extends vy {
	fromJulianDay(e) {
		return gy(this, dy, e);
	}
	toJulianDay(e) {
		return hy(dy, e.year, e.month, e.day);
	}
	constructor(...e) {
		super(...e), this.identifier = "islamic-tbla";
	}
}, by = "qgpUDckO1AbqBmwDrQpVBakGkgepC9QF2gpcBS0NlQZKB1QLagutBa4ETwoXBYsGpQbVCtYCWwmdBE0KJg2VDawFtgm6AlsKKwWVCsoG6Qr0AnYJtgJWCcoKpAvSC9kF3AJtCU0FpQpSC6ULtAW2CVcFlwJLBaMGUgdlC2oFqworBZUMSg2lDcoF1gpXCasESwmlClILagt1BXYCtwhbBFUFqQW0BdoJ3QRuAjYJqgpUDbIN1QXaAlsJqwRVCkkLZAtxC7QFtQpVCiUNkg7JDtQG6QprCasEkwpJDaQNsg25CroEWworBZUKKgtVC1wFvQQ9Ah0JlQpKC1oLbQW2AjsJmwRVBqkGVAdqC2wFrQpVBSkLkgupC9QF2gpaBasKlQVJB2QHqgu1BbYCVgpNDiULUgtqC60FrgIvCZcESwalBqwG1gpdBZ0ETQoWDZUNqgW1BdoCWwmtBJUFygbkBuoK9QS2AlYJqgpUC9IL2QXqAm0JrQSVCkoLpQuyBbUJ1gSXCkcFkwZJB1ULagVrCisFiwpGDaMNygXWCtsEawJLCaUKUgtpC3UFdgG3CFsCKwVlBbQF2gntBG0BtgimClINqQ3UBdoKWwmrBFMGKQdiB6kLsgW1ClUFJQuSDckO0gbpCmsFqwRVCikNVA2qDbUJugQ7CpsETQqqCtUK2gJdCV4ELgqaDFUNsga5BroEXQotBZUKUguoC7QLuQXaAloJSgukDdEO6AZqC20FNQWVBkoNqA3UDdoGWwWdAisGFQtKC5ULqgWuCi4JjwwnBZUGqgbWCl0FnQI=", xy, Sy;
function Cy(e) {
	return my + Sy[e - fy];
}
function wy(e, t) {
	let n = e - fy, r = 1 << 11 - (t - 1);
	return (xy[n] & r) === 0 ? 29 : 30;
}
function Ty(e, t) {
	let n = Cy(e);
	for (let r = 1; r < t; r++) n += wy(e, r);
	return n;
}
function Ey(e) {
	return Sy[e + 1 - fy] - Sy[e - fy];
}
var Dy = class extends vy {
	constructor() {
		if (super(), this.identifier = "islamic-umalqura", xy ||= new Uint16Array(Uint8Array.from(atob(by), (e) => e.charCodeAt(0)).buffer), !Sy) {
			Sy = /* @__PURE__ */ new Uint32Array(301);
			let e = 0;
			for (let t = fy; t <= py; t++) {
				Sy[t - fy] = e;
				for (let n = 1; n <= 12; n++) e += wy(t, n);
			}
		}
	}
	fromJulianDay(e) {
		let t = e - uy, n = Cy(fy), r = Cy(py);
		if (t < n || t > r) return super.fromJulianDay(e);
		{
			let e = 1299, n = 1, r = 1;
			for (; r > 0;) {
				e++, r = t - Cy(e) + 1;
				let i = Ey(e);
				if (r === i) {
					n = 12;
					break;
				}
				if (r < i) {
					let t = wy(e, n);
					for (n = 1; r > t;) r -= t, n++, t = wy(e, n);
					break;
				}
			}
			return new zv(this, e, n, t - Ty(e, n) + 1);
		}
	}
	toJulianDay(e) {
		return e.year < fy || e.year > py ? super.toJulianDay(e) : uy + Ty(e.year, e.month) + (e.day - 1);
	}
	getDaysInMonth(e) {
		return e.year < fy || e.year > py ? super.getDaysInMonth(e) : wy(e.year, e.month);
	}
	getDaysInYear(e) {
		return e.year < fy || e.year > py ? super.getDaysInYear(e) : Ey(e.year);
	}
}, Oy = 347997, ky = 25920, Ay = 765433;
function jy(e) {
	return h0(e * 7 + 1, 19) < 7;
}
function My(e) {
	let t = Math.floor((235 * e - 234) / 19), n = 12084 + 13753 * t, r = t * 29 + Math.floor(n / 25920);
	return h0(3 * (r + 1), 7) < 3 && (r += 1), r;
}
function Ny(e) {
	let t = My(e - 1), n = My(e);
	return My(e + 1) - n === 356 ? 2 : +(n - t === 382);
}
function Py(e) {
	return My(e) + Ny(e);
}
function Fy(e) {
	return Py(e + 1) - Py(e);
}
function Iy(e) {
	let t = Fy(e);
	switch (t > 380 && (t -= 30), t) {
		case 353: return 0;
		case 354: return 1;
		case 355: return 2;
	}
}
function Ly(e, t) {
	if (t >= 6 && !jy(e) && t++, t === 4 || t === 7 || t === 9 || t === 11 || t === 13) return 29;
	let n = Iy(e);
	return t === 2 ? n === 2 ? 30 : 29 : t === 3 ? n === 0 ? 29 : 30 : t === 6 ? jy(e) ? 30 : 0 : 30;
}
var Ry = class {
	fromJulianDay(e) {
		let t = e - Oy, n = t * ky / Ay, r = Math.floor((19 * n + 234) / 235) + 1, i = Py(r), a = Math.floor(t - i);
		for (; a < 1;) r--, i = Py(r), a = Math.floor(t - i);
		let o = 1, s = 0;
		for (; s < a;) s += Ly(r, o), o++;
		o--, s -= Ly(r, o);
		let c = a - s;
		return new zv(this, r, o, c);
	}
	toJulianDay(e) {
		let t = Py(e.year);
		for (let n = 1; n < e.month; n++) t += Ly(e.year, n);
		return t + e.day + Oy;
	}
	getDaysInMonth(e) {
		return Ly(e.year, e.month);
	}
	getMonthsInYear(e) {
		return jy(e.year) ? 13 : 12;
	}
	getDaysInYear(e) {
		return Fy(e.year);
	}
	getMaximumMonthsInYear() {
		return 13;
	}
	getMaximumDaysInMonth() {
		return 30;
	}
	getYearsInEra() {
		return 9999;
	}
	getEras() {
		return ["AM"];
	}
	balanceYearMonth(e, t) {
		t.year !== e.year && (jy(t.year) && !jy(e.year) && t.month > 6 ? e.month-- : !jy(t.year) && jy(e.year) && t.month > 6 && e.month++);
	}
	constructor() {
		this.identifier = "hebrew";
	}
}, zy = 1723856, By = 1824665, Vy = 5500;
function Hy(e, t, n, r) {
	return e + 365 * t + Math.floor(t / 4) + 30 * (n - 1) + r - 1;
}
function Uy(e, t) {
	let n = Math.floor(4 * (t - e) / 1461), r = 1 + Math.floor((t - Hy(e, n, 1, 1)) / 30);
	return [
		n,
		r,
		t + 1 - Hy(e, n, r, 1)
	];
}
function Wy(e) {
	return Math.floor(e % 4 / 3);
}
function Gy(e, t) {
	return t % 13 == 0 ? Wy(e) + 5 : 30;
}
var Ky = class {
	fromJulianDay(e) {
		let [t, n, r] = Uy(zy, e), i = "AM";
		return t <= 0 && (i = "AA", t += Vy), new zv(this, i, t, n, r);
	}
	toJulianDay(e) {
		let t = e.year;
		return e.era === "AA" && (t -= Vy), Hy(zy, t, e.month, e.day);
	}
	getDaysInMonth(e) {
		return Gy(e.year, e.month);
	}
	getMonthsInYear() {
		return 13;
	}
	getDaysInYear(e) {
		return 365 + Wy(e.year);
	}
	getMaximumMonthsInYear() {
		return 13;
	}
	getMaximumDaysInMonth() {
		return 30;
	}
	getYearsInEra(e) {
		return e.era === "AA" ? 9999 : 9991;
	}
	getEras() {
		return ["AA", "AM"];
	}
	constructor() {
		this.identifier = "ethiopic";
	}
}, qy = class extends Ky {
	fromJulianDay(e) {
		let [t, n, r] = Uy(zy, e);
		return t += Vy, new zv(this, "AA", t, n, r);
	}
	getEras() {
		return ["AA"];
	}
	getYearsInEra() {
		return 9999;
	}
	constructor(...e) {
		super(...e), this.identifier = "ethioaa";
	}
}, Jy = class extends Ky {
	fromJulianDay(e) {
		let [t, n, r] = Uy(By, e), i = "CE";
		return t <= 0 && (i = "BCE", t = 1 - t), new zv(this, i, t, n, r);
	}
	toJulianDay(e) {
		let t = e.year;
		return e.era === "BCE" && (t = 1 - t), Hy(By, t, e.month, e.day);
	}
	getDaysInMonth(e) {
		let t = e.year;
		return e.era === "BCE" && (t = 1 - t), Gy(t, e.month);
	}
	isInverseEra(e) {
		return e.era === "BCE";
	}
	balanceDate(e) {
		e.year <= 0 && (e.era = e.era === "BCE" ? "CE" : "BCE", e.year = 1 - e.year);
	}
	getEras() {
		return ["BCE", "CE"];
	}
	getYearsInEra(e) {
		return e.era === "BCE" ? 9999 : 9715;
	}
	constructor(...e) {
		super(...e), this.identifier = "coptic";
	}
};
function Yy(e) {
	switch (e) {
		case "buddhist": return new Zv();
		case "ethiopic": return new Ky();
		case "ethioaa": return new qy();
		case "coptic": return new Jy();
		case "hebrew": return new Ry();
		case "indian": return new ly();
		case "islamic-civil": return new vy();
		case "islamic-tbla": return new yy();
		case "islamic-umalqura": return new Dy();
		case "japanese": return new Jv();
		case "persian": return new oy();
		case "roc": return new ny();
		default: return new S0();
	}
}
var Xy = /* @__PURE__ */ new Map(), Zy = class {
	constructor(e, t = {}) {
		this.formatter = $y(e, t), this.options = t;
	}
	format(e) {
		return this.formatter.format(e);
	}
	formatToParts(e) {
		return this.formatter.formatToParts(e);
	}
	formatRange(e, t) {
		if (typeof this.formatter.formatRange == "function") return this.formatter.formatRange(e, t);
		if (t < e) throw RangeError("End date must be >= start date");
		return `${this.formatter.format(e)} \u{2013} ${this.formatter.format(t)}`;
	}
	formatRangeToParts(e, t) {
		if (typeof this.formatter.formatRangeToParts == "function") return this.formatter.formatRangeToParts(e, t);
		if (t < e) throw RangeError("End date must be >= start date");
		let n = this.formatter.formatToParts(e), r = this.formatter.formatToParts(t);
		return [
			...n.map((e) => ({
				...e,
				source: "startRange"
			})),
			{
				type: "literal",
				value: " – ",
				source: "shared"
			},
			...r.map((e) => ({
				...e,
				source: "endRange"
			}))
		];
	}
	resolvedOptions() {
		let e = this.formatter.resolvedOptions();
		return r2() && (this.resolvedHourCycle ||= i2(e.locale, this.options), e.hourCycle = this.resolvedHourCycle, e.hour12 = this.resolvedHourCycle === "h11" || this.resolvedHourCycle === "h12"), e.calendar === "ethiopic-amete-alem" && (e.calendar = "ethioaa"), e;
	}
}, Qy = {
	true: { ja: "h11" },
	false: {}
};
function $y(e, t = {}) {
	if (typeof t.hour12 == "boolean" && t2()) {
		t = { ...t };
		let n = Qy[String(t.hour12)][e.split("-")[0]], r = t.hour12 ? "h12" : "h23";
		t.hourCycle = n ?? r, delete t.hour12;
	}
	let n = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (Xy.has(n)) return Xy.get(n);
	let r = new Intl.DateTimeFormat(e, t);
	return Xy.set(n, r), r;
}
var e2 = null;
function t2() {
	return e2 ??= new Intl.DateTimeFormat("en-US", {
		hour: "numeric",
		hour12: !1
	}).format(new Date(2020, 2, 3, 0)) === "24", e2;
}
var n2 = null;
function r2() {
	return n2 ??= new Intl.DateTimeFormat("fr", {
		hour: "numeric",
		hour12: !1
	}).resolvedOptions().hourCycle === "h12", n2;
}
function i2(e, t) {
	if (!t.timeStyle && !t.hour) return;
	e = e.replace(/(-u-)?-nu-[a-zA-Z0-9]+/, ""), e += (e.includes("-u-") ? "" : "-u") + "-nu-latn";
	let n = $y(e, {
		...t,
		timeZone: void 0
	}), r = parseInt(n.formatToParts(new Date(2020, 2, 3, 0)).find((e) => e.type === "hour").value, 10), i = parseInt(n.formatToParts(new Date(2020, 2, 3, 23)).find((e) => e.type === "hour").value, 10);
	if (r === 0 && i === 23) return "h23";
	if (r === 24 && i === 23) return "h24";
	if (r === 0 && i === 11) return "h11";
	if (r === 12 && i === 11) return "h12";
	throw Error("Unexpected hour cycle result");
}
function a2(e, t = z0()) {
	return s2(e) ? e.toDate() : e.toDate(t);
}
function o2(e) {
	return e instanceof Bv;
}
function s2(e) {
	return e instanceof Vv;
}
function c2(e) {
	return o2(e) || s2(e);
}
function l2(e) {
	if (e instanceof Date) {
		let t = e.getFullYear(), n = e.getMonth() + 1;
		return new Date(t, n, 0).getDate();
	}
	return e.set({ day: 100 }).day;
}
function u2(e, t) {
	return e.compare(t) < 0;
}
function d2(e, t) {
	return e.compare(t) > 0;
}
function f2(e, t, n) {
	let r = j0(e, n, "sun");
	return t > r ? e.subtract({ days: r + 7 - t }) : t === r ? e : e.subtract({ days: r - t });
}
function p2(e, t, n) {
	let r = j0(e, n, "sun"), i = t === 0 ? 6 : t - 1;
	return r === i ? e : r > i ? e.add({ days: 7 - r + i }) : e.add({ days: i - r });
}
function m2(e, t, n) {
	return e === t ? !0 : Array.isArray(e) || Array.isArray(t) ? !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length ? !1 : e.every((e, r) => {
		let i = t[r];
		return !!i && n(e, i);
	}) : !e || !t ? !1 : n(e, t);
}
function h2(e) {
	return Array.isArray(e) ? e.at(-1) : e;
}
function g2(e) {
	let { defaultValue: t, defaultPlaceholder: n, granularity: r = "day", locale: i = "en" } = e;
	if (Array.isArray(t) && t.length) return t.at(-1).copy();
	if (t && !Array.isArray(t)) return t.copy();
	if (n) return n.copy();
	let a = /* @__PURE__ */ new Date(), o = a.getFullYear(), s = a.getMonth() + 1, c = a.getDate(), l = [
		"hour",
		"minute",
		"second"
	], u = Yy(new Zy(i).resolvedOptions().calendar);
	return l.includes(r ?? "day") ? sv(new Bv(o, s, c, 0, 0, 0), u) : sv(new zv(o, s, c), u);
}
function _2(e, t) {
	let n = [];
	for (let r = 0; r < e.length; r += t) n.push(e.slice(r, r + t));
	return n;
}
function v2(e) {
	let t = e.querySelector("[data-selected]");
	if (t) return t.focus();
	let n = e.querySelector("[data-today]");
	if (n) return n.focus();
	let r = e.querySelector("[data-value]:not([data-outside-view]):not([data-disabled])");
	if (r) return r.focus();
}
function y2(e, t) {
	let n = [], r = e.add({ days: 1 }), i = t;
	for (; r.compare(i) < 0;) n.push(r), r = r.add({ days: 1 });
	return n;
}
function b2(e) {
	let { dateObj: t, weekStartsOn: n, fixedWeeks: r, locale: i } = e, a = l2(t), o = Array.from({ length: a }, (e, n) => t.set({ day: n + 1 })), s = V0(t), c = H0(t), l = f2(s, n, i), u = p2(c, n, i), d = y2(l.subtract({ days: 1 }), s), f = y2(c, u.add({ days: 1 })), p = d.length + o.length + f.length;
	if (r && p < 42) {
		let e = 42 - p, n = f.at(-1);
		n ||= H0(t);
		let r = Array.from({ length: e }, (e, t) => {
			let r = t + 1;
			return n.add({ days: r });
		});
		f.push(...r);
	}
	let m = d.concat(o, f);
	return {
		value: t,
		cells: m,
		rows: _2(m, 7)
	};
}
function x2(e) {
	let { numberOfMonths: t, dateObj: n, ...r } = e, i = [];
	if (!t || t === 1) return i.push(b2({
		...r,
		dateObj: n
	})), i;
	i.push(b2({
		...r,
		dateObj: n
	}));
	for (let e = 1; e < t; e++) {
		let t = n.add({ months: e });
		i.push(b2({
			...r,
			dateObj: t
		}));
	}
	return i;
}
function S2(e) {
	return (1 - j0(new zv(2025, 1, 6), e) + 7) % 7;
}
function C2(e) {
	let { baseDate: t, boundary: n, locale: r, weekStartsOn: i } = e, a = n === "start" ? f2(t, i, r) : p2(t, i, r), o = n === "start" ? -1 : 1;
	k2({
		...e,
		target: a,
		directionSign: o,
		allowOutsideView: !0
	});
}
function w2(e) {
	let { baseDate: t, isNext: n, isYear: r, isOutsideVisibleView: i } = e, a = n ? 1 : -1, o = O2(T2(t, r ? "year" : "month", a), e.minValue, e.maxValue), s = (e) => (r ? e.add({ years: a }) : e.add({ months: a })).set({ day: 1 });
	i(o) && (n && !e.isNextButtonDisabled(s) ? e.nextPage(s) : !n && !e.isPrevButtonDisabled(s) && e.prevPage(s)), k2({
		...e,
		target: o,
		directionSign: a
	});
}
function T2(e, t, n) {
	let r = e.add(t === "month" ? { months: n } : { years: n }), i = l2(r), a = Math.min(e.day, i);
	return r.set({ day: a });
}
function E2(e, t) {
	return av(e).compare(av(t));
}
function D2(e, t) {
	let n = sv(av(t), e.calendar);
	return e.set({
		era: n.era,
		year: n.year,
		month: n.month,
		day: n.day
	});
}
function O2(e, t, n) {
	let r = e;
	return t && E2(r, t) < 0 && (r = D2(r, t)), n && E2(r, n) > 0 && (r = D2(r, n)), r;
}
function k2(e) {
	let t = O2(e.target, e.minValue, e.maxValue), n = 0, r = e.minValue && E2(t, e.minValue) === 0, i = e.maxValue && E2(t, e.maxValue) === 0;
	r || i ? r && e.directionSign < 0 ? n = 1 : i && e.directionSign > 0 && (n = -1) : n = e.allowOutsideView ? -e.directionSign : e.directionSign, e.onPlaceholderChange(t), k(() => A2(e.parentElement, t, n, 0, e));
}
function A2(e, t, n, r, i) {
	if (r >= 24) return;
	let a = `[data-value='${t.toString()}']`, o = e.querySelector(`${a}:not([data-outside-view])`) ?? (i.allowOutsideView ? e.querySelector(a) : null);
	if (!o) k(() => A2(e, t, n, r + 1, i));
	else if (o.hasAttribute("data-disabled") || o.hasAttribute("data-unavailable")) {
		if (!n) return;
		let a = O2(t.add({ days: n }), i.minValue, i.maxValue);
		if (a.compare(t) === 0) return;
		i.onPlaceholderChange(a), k(() => A2(e, a, n, r + 1, i));
	} else i.allowOutsideView && o.hasAttribute("data-outside-view") && !o.hasAttribute("tabindex") && o.setAttribute("tabindex", "-1"), o.focus();
}
var j2 = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, M2 = /android/i;
function N2() {
	return typeof navigator < "u" && M2.test(navigator.userAgent);
}
function P2(e) {
	let t = I(!1), n = I(!0), r = I(!1), i = o(() => t.value && n.value);
	function a() {
		t.value = !0, n.value = !0, r.value = !1;
	}
	function s(e) {
		e.data && (j2.test(e.data) ? (n.value = !0, r.value = !0) : N2() && !r.value && (n.value = !1));
	}
	function c(n) {
		k(() => {
			t.value = !1, e?.(n);
		});
	}
	return {
		isComposing: t,
		shouldDeferInput: i,
		handleCompositionStart: a,
		handleCompositionUpdate: s,
		handleCompositionEnd: c
	};
}
function F2(e, t = {}) {
	let n = I(e);
	function r() {
		return n.value;
	}
	function i(e) {
		n.value = e;
	}
	function a(e, r) {
		return new Zy(n.value, {
			...t,
			...r
		}).format(e);
	}
	function o(e, t = !0) {
		return c2(e) && t ? a(a2(e), {
			dateStyle: "long",
			timeStyle: "long"
		}) : a(a2(e), { dateStyle: "long" });
	}
	function s(e, r = {}) {
		return new Zy(n.value, {
			...t,
			month: "long",
			year: "numeric",
			...r
		}).format(e);
	}
	function c(e, r = {}) {
		return new Zy(n.value, {
			...t,
			month: "long",
			...r
		}).format(e);
	}
	function l() {
		let e = N0(z0());
		return [
			1,
			2,
			3,
			4,
			5,
			6,
			7,
			8,
			9,
			10,
			11,
			12
		].map((t) => ({
			label: c(a2(e.set({ month: t }))),
			value: t
		}));
	}
	function u(e, r = {}) {
		return new Zy(n.value, {
			...t,
			year: "numeric",
			...r
		}).format(e);
	}
	function d(e, r) {
		return s2(e) ? new Zy(n.value, {
			...t,
			...r,
			timeZone: e.timeZone
		}).formatToParts(a2(e)) : new Zy(n.value, {
			...t,
			...r
		}).formatToParts(a2(e));
	}
	function f(e, r = "narrow") {
		return new Zy(n.value, {
			...t,
			weekday: r
		}).format(e);
	}
	function p(e, r) {
		let i = new Zy(n.value, {
			...t,
			hour: "numeric",
			hourCycle: "h23",
			hour12: void 0,
			numberingSystem: "latn",
			...r ? { timeZone: r } : {}
		}).formatToParts(e), a = Number(i.find((e) => e.type === "hour")?.value);
		return !Number.isNaN(a) && a >= 12 ? "PM" : "AM";
	}
	let m = {
		year: "numeric",
		month: "numeric",
		day: "numeric",
		hour: "numeric",
		minute: "numeric",
		second: "numeric"
	};
	function h(e, t, n = {}) {
		let r = d(e, {
			...m,
			...n
		}).find((e) => e.type === t);
		return r ? r.value : "";
	}
	return {
		setLocale: i,
		getLocale: r,
		fullMonth: c,
		fullYear: u,
		fullMonthAndYear: s,
		toParts: d,
		custom: a,
		part: h,
		dayPeriod: p,
		selectedDate: o,
		dayOfWeek: f,
		getMonths: l
	};
}
function I2(e) {
	let t = t0({ dir: I("ltr") });
	return o(() => e?.value || t.dir?.value || "ltr");
}
function L2(e) {
	let t = _(), n = t?.type.emits, r = {};
	return n?.length || console.warn(`No emitted event found. Please check component: ${t?.type.__name}`), n?.forEach((t) => {
		r[le(i(t))] = (...n) => e(t, ...n);
	}), r;
}
function R2(e) {
	let t = o(() => V(e)), n = o(() => new Intl.Collator("en", {
		usage: "search",
		...t.value
	}));
	return {
		startsWith: (e, t) => t.length === 0 || (e = e.normalize("NFC"), t = t.normalize("NFC"), n.value.compare(e.slice(0, t.length), t) === 0),
		endsWith: (e, t) => t.length === 0 || (e = e.normalize("NFC"), t = t.normalize("NFC"), n.value.compare(e.slice(-t.length), t) === 0),
		contains: (e, t) => {
			if (t.length === 0) return !0;
			if (e = e.normalize("NFC"), t = t.normalize("NFC"), t.length > e.length) return !1;
			let r = n.value.compare;
			if (e.includes(t)) return !0;
			let i = t.length;
			for (let n = 0; n + i <= e.length; n++) if (r(t, e.slice(n, n + i)) === 0) return !0;
			return !1;
		}
	};
}
var z2 = 0;
function B2() {
	ve((e) => {
		if (!ct) return;
		let t = document.querySelectorAll("[data-reka-focus-guard]");
		document.body.insertAdjacentElement("afterbegin", t[0] ?? V2()), document.body.insertAdjacentElement("beforeend", t[1] ?? V2()), z2++, e(() => {
			z2 === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((e) => e.remove()), z2--;
		});
	});
}
function V2() {
	let e = document.createElement("span");
	return e.setAttribute("data-reka-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
function H2(e) {
	return o(() => !B(e) || !!Nt(e)?.closest("form"));
}
function Y() {
	let e = _(), t = I(), n = o(() => r());
	ne(() => {
		n.value !== r() && pe(t);
	});
	function r() {
		return t.value && "$el" in t.value && ["#text", "#comment"].includes(t.value.$el.nodeName) ? t.value.$el.nextElementSibling : Nt(t);
	}
	let i = Object.assign({}, e.exposed), a = {};
	for (let t in e.props) Object.defineProperty(a, t, {
		enumerable: !0,
		configurable: !0,
		get: () => e.props[t]
	});
	if (Object.keys(i).length > 0) for (let e in i) Object.defineProperty(a, e, {
		enumerable: !0,
		configurable: !0,
		get: () => i[e]
	});
	Object.defineProperty(a, "$el", {
		enumerable: !0,
		configurable: !0,
		get: () => e.vnode.el
	}), e.exposed = a;
	function s(n) {
		if (t.value = n, n && (Object.defineProperty(a, "$el", {
			enumerable: !0,
			configurable: !0,
			get: () => n instanceof Element ? n : n.$el
		}), !(n instanceof Element) && !Object.hasOwn(n, "$el"))) {
			let t = n.$.exposed, r = Object.assign({}, a);
			for (let e in t) Object.defineProperty(r, e, {
				enumerable: !0,
				configurable: !0,
				get: () => t[e]
			});
			e.exposed = r;
		}
	}
	return {
		forwardRef: s,
		currentRef: t,
		currentElement: n
	};
}
function U2(e) {
	let t = _(), n = Object.keys(t?.type.props ?? {}).reduce((e, n) => {
		let r = (t?.type.props[n]).default;
		return r !== void 0 && (e[n] = r), e;
	}, {}), r = de(e);
	return o(() => {
		let e = {}, a = t?.vnode.props ?? {};
		return Object.keys(a).forEach((t) => {
			e[i(t)] = a[t];
		}), Object.keys({
			...n,
			...e
		}).reduce((e, t) => (r.value[t] !== void 0 && (e[t] = r.value[t]), e), {});
	});
}
function W2(e, t) {
	let n = U2(e), r = t ? L2(t) : {};
	return o(() => ({
		...n.value,
		...r
	}));
}
function G2() {
	let e = _()?.vnode?.scopeId;
	return e ? { [e]: "" } : {};
}
function K2(e, t) {
	let n = Tt(!1, 300);
	rt(() => {
		n.value = !1;
	});
	let r = I(null), i = it();
	function a() {
		r.value = null, n.value = !1;
	}
	function o(e, t) {
		if (!t) return;
		let i = e.currentTarget, a = {
			x: e.clientX,
			y: e.clientY
		}, o = J2(a, q2(a, i.getBoundingClientRect()), 1), s = Y2(t.getBoundingClientRect()), c = Z2([...o, ...s]);
		r.value = c, n.value = !0;
	}
	return ve((n) => {
		if (e.value && t.value) {
			let r = e.value, i = t.value, a = (e) => o(e, i), s = (e) => o(e, r);
			r.addEventListener("pointerleave", a), i.addEventListener("pointerleave", s), n(() => {
				r.removeEventListener("pointerleave", a), i.removeEventListener("pointerleave", s);
			});
		}
	}), ve((n) => {
		if (r.value) {
			let o = (n) => {
				if (!r.value || !(n.target instanceof Element)) return;
				let o = n.target, s = {
					x: n.clientX,
					y: n.clientY
				}, c = e.value?.contains(o) || t.value?.contains(o), l = !X2(s, r.value), u = !!o.closest("[data-grace-area-trigger]");
				c ? a() : (l || u) && (a(), i.trigger());
			}, s = e.value?.ownerDocument;
			s?.addEventListener("pointermove", o), n(() => s?.removeEventListener("pointermove", o));
		}
	}), {
		isPointerInTransit: n,
		onPointerExit: i.on
	};
}
function q2(e, t) {
	let n = Math.abs(t.top - e.y), r = Math.abs(t.bottom - e.y), i = Math.abs(t.right - e.x), a = Math.abs(t.left - e.x);
	switch (Math.min(n, r, i, a)) {
		case a: return "left";
		case i: return "right";
		case n: return "top";
		case r: return "bottom";
		default: throw Error("unreachable");
	}
}
function J2(e, t, n = 5) {
	let r = [];
	switch (t) {
		case "top":
			r.push({
				x: e.x - n,
				y: e.y + n
			}, {
				x: e.x + n,
				y: e.y + n
			});
			break;
		case "bottom":
			r.push({
				x: e.x - n,
				y: e.y - n
			}, {
				x: e.x + n,
				y: e.y - n
			});
			break;
		case "left":
			r.push({
				x: e.x + n,
				y: e.y - n
			}, {
				x: e.x + n,
				y: e.y + n
			});
			break;
		case "right": r.push({
			x: e.x - n,
			y: e.y - n
		}, {
			x: e.x - n,
			y: e.y + n
		});
	}
	return r;
}
function Y2(e) {
	let { top: t, right: n, bottom: r, left: i } = e;
	return [
		{
			x: i,
			y: t
		},
		{
			x: n,
			y: t
		},
		{
			x: n,
			y: r
		},
		{
			x: i,
			y: r
		}
	];
}
function X2(e, t) {
	let { x: n, y: r } = e, i = !1;
	for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
		let o = t[e].x, s = t[e].y, c = t[a].x, l = t[a].y;
		s > r != l > r && n < (c - o) * (r - s) / (l - s) + o && (i = !i);
	}
	return i;
}
function Z2(e) {
	let t = e.slice();
	return t.sort((e, t) => e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : +(e.y > t.y)), Q2(t);
}
function Q2(e) {
	if (e.length <= 1) return e.slice();
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (; t.length >= 2;) {
			let e = t.at(-1), n = t[t.length - 2];
			if ((e.x - n.x) * (r.y - n.y) >= (e.y - n.y) * (r.x - n.x)) t.pop();
			else break;
		}
		t.push(r);
	}
	t.pop();
	let n = [];
	for (let t = e.length - 1; t >= 0; t--) {
		let r = e[t];
		for (; n.length >= 2;) {
			let e = n.at(-1), t = n[n.length - 2];
			if ((e.x - t.x) * (r.y - t.y) >= (e.y - t.y) * (r.x - t.x)) n.pop();
			else break;
		}
		n.push(r);
	}
	return n.pop(), t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n);
}
var $2 = function(e) {
	return typeof document > "u" ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
}, e4 = /* @__PURE__ */ new WeakMap(), t4 = /* @__PURE__ */ new WeakMap(), n4 = {}, r4 = 0, i4 = function(e) {
	return e && (e.host || i4(e.parentNode));
}, a4 = function(e, t) {
	return t.map(function(t) {
		if (e.contains(t)) return t;
		var n = i4(t);
		return n && e.contains(n) ? n : (console.error("aria-hidden", t, "in not contained inside", e, ". Doing nothing"), null);
	}).filter(function(e) {
		return !!e;
	});
}, o4 = function(e, t, n, r) {
	var i = a4(t, Array.isArray(e) ? e : [e]);
	n4[n] || (n4[n] = /* @__PURE__ */ new WeakMap());
	var a = n4[n], o = [], s = /* @__PURE__ */ new Set(), c = new Set(i), l = function(e) {
		e && !s.has(e) && (s.add(e), l(e.parentNode));
	};
	i.forEach(l);
	var u = function(e) {
		e && !c.has(e) && Array.prototype.forEach.call(e.children, function(e) {
			if (s.has(e)) u(e);
			else try {
				var t = e.getAttribute(r), i = t !== null && t !== "false", c = (e4.get(e) || 0) + 1, l = (a.get(e) || 0) + 1;
				e4.set(e, c), a.set(e, l), o.push(e), c === 1 && i && t4.set(e, !0), l === 1 && e.setAttribute(n, "true"), i || e.setAttribute(r, "true");
			} catch (t) {
				console.error("aria-hidden: cannot operate on ", e, t);
			}
		});
	};
	return u(t), s.clear(), r4++, function() {
		o.forEach(function(e) {
			var t = e4.get(e) - 1, i = a.get(e) - 1;
			e4.set(e, t), a.set(e, i), t || (t4.has(e) || e.removeAttribute(r), t4.delete(e)), i || e.removeAttribute(n);
		}), r4--, r4 || (e4 = /* @__PURE__ */ new WeakMap(), e4 = /* @__PURE__ */ new WeakMap(), t4 = /* @__PURE__ */ new WeakMap(), n4 = {});
	};
}, s4 = function(e, t, n) {
	n === void 0 && (n = "data-aria-hidden");
	var r = Array.from(Array.isArray(e) ? e : [e]), i = t || $2(e);
	return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), o4(r, i, n, "aria-hidden")) : function() {
		return null;
	};
};
function c4(e) {
	let t;
	H(() => Nt(e), (e) => {
		let n = !1;
		try {
			n = !!e?.closest("[popover]:not(:popover-open)");
		} catch {}
		e && !n ? t = s4(e) : t && t();
	}), P(() => {
		t && t();
	});
}
var l4 = 0;
function u4(t, n = "reka") {
	if (t) return t;
	let r, i = t0({ useId: void 0 });
	return r = i.useId ? i.useId() : "useId" in e ? e.useId?.() : `${++l4}`, n ? `${n}-${r}` : r;
}
function d4() {
	return {
		ALT: "Alt",
		ARROW_DOWN: "ArrowDown",
		ARROW_LEFT: "ArrowLeft",
		ARROW_RIGHT: "ArrowRight",
		ARROW_UP: "ArrowUp",
		BACKSPACE: "Backspace",
		CAPS_LOCK: "CapsLock",
		CONTROL: "Control",
		DELETE: "Delete",
		END: "End",
		ENTER: "Enter",
		ESCAPE: "Escape",
		F1: "F1",
		F10: "F10",
		F11: "F11",
		F12: "F12",
		F2: "F2",
		F3: "F3",
		F4: "F4",
		F5: "F5",
		F6: "F6",
		F7: "F7",
		F8: "F8",
		F9: "F9",
		HOME: "Home",
		META: "Meta",
		PAGE_DOWN: "PageDown",
		PAGE_UP: "PageUp",
		SHIFT: "Shift",
		SPACE: " ",
		TAB: "Tab",
		CTRL: "Control",
		ASTERISK: "*",
		SPACE_CODE: "Space"
	};
}
function f4(e) {
	let t = t0({ locale: I("en") });
	return o(() => e?.value || t.locale?.value || "en");
}
function p4(e) {
	let t = I(), n = o(() => t.value?.width ?? 0), r = o(() => t.value?.height ?? 0), i;
	return N(() => {
		let n = Nt(e);
		n ? (t.value = {
			width: n.offsetWidth,
			height: n.offsetHeight
		}, i = new ResizeObserver((e) => {
			if (!Array.isArray(e) || !e.length) return;
			let r = e[0], i, a;
			if ("borderBoxSize" in r) {
				let e = r.borderBoxSize, t = Array.isArray(e) ? e[0] : e;
				i = t.inlineSize, a = t.blockSize;
			} else i = n.offsetWidth, a = n.offsetHeight;
			t.value = {
				width: i,
				height: a
			};
		}), i.observe(n, { box: "border-box" })) : t.value = void 0;
	}), P(() => {
		i?.disconnect(), i = void 0;
	}), {
		width: n,
		height: r
	};
}
function m4(e, t) {
	let n = I(e);
	function r(e) {
		return t[n.value][e] ?? n.value;
	}
	return {
		state: n,
		dispatch: (e) => {
			n.value = r(e);
		}
	};
}
function h4(e) {
	let t = Tt("", 1e3);
	return {
		search: t,
		handleTypeaheadSearch: (n, r) => {
			if (t.value += n, e) e(n);
			else {
				let e = q1(), n = r.map((e) => ({
					...e,
					textValue: e.value?.textValue ?? e.ref.textContent?.trim() ?? ""
				})), i = n.find((t) => t.ref === e), a = _4(n.map((e) => e.textValue), t.value, i?.textValue), o = n.find((e) => e.textValue === a);
				return o && o.ref.focus(), o?.ref;
			}
		},
		resetTypeahead: () => {
			t.value = "";
		}
	};
}
function g4(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
function _4(e, t, n) {
	let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1, a = g4(e, Math.max(i, 0));
	r.length === 1 && (a = a.filter((e) => e !== n));
	let o = a.find((e) => e.toLowerCase().startsWith(r.toLowerCase()));
	return o === n ? void 0 : o;
}
function v4(e, t) {
	let n = I({}), r = I("none"), i = I(e), a = e.value ? "mounted" : "unmounted", s, c = t.value?.ownerDocument.defaultView ?? Mt, { state: l, dispatch: u } = m4(a, {
		mounted: {
			UNMOUNT: "unmounted",
			ANIMATION_OUT: "unmountSuspended"
		},
		unmountSuspended: {
			MOUNT: "mounted",
			ANIMATION_END: "unmounted"
		},
		unmounted: { MOUNT: "mounted" }
	}), d = (e) => {
		if (ct) {
			let n = new CustomEvent(e, {
				bubbles: !1,
				cancelable: !1
			});
			t.value?.dispatchEvent(n);
		}
	};
	H(e, async (e, i) => {
		let a = i !== e;
		if (await k(), a) {
			let a = r.value, o = y4(t.value);
			e ? (u("MOUNT"), d("enter"), o === "none" && d("after-enter")) : o === "none" || o === "undefined" || n.value?.display === "none" ? (u("UNMOUNT"), d("leave"), d("after-leave")) : i && a !== o ? (u("ANIMATION_OUT"), d("leave")) : (u("UNMOUNT"), d("after-leave"));
		}
	}, { immediate: !0 });
	let f = (e) => {
		if (e.target !== t.value) return;
		let n = y4(t.value), r = n.includes(CSS.escape(e.animationName)), a = l.value === "mounted" ? "enter" : "leave";
		if (r && (d(`after-${a}`), u("ANIMATION_END"), !i.value)) {
			let e = t.value.style.animationFillMode;
			t.value.style.animationFillMode = "forwards", s = c?.setTimeout(() => {
				t.value?.style.animationFillMode === "forwards" && (t.value.style.animationFillMode = e);
			});
		}
		n === "none" && u("ANIMATION_END");
	}, p = (e) => {
		e.target === t.value && (r.value = y4(t.value));
	}, m = H(t, (e, t) => {
		e ? (n.value = getComputedStyle(e), e.addEventListener("animationstart", p), e.addEventListener("animationcancel", f), e.addEventListener("animationend", f)) : (u("ANIMATION_END"), s !== void 0 && c?.clearTimeout(s), t?.removeEventListener("animationstart", p), t?.removeEventListener("animationcancel", f), t?.removeEventListener("animationend", f));
	}, { immediate: !0 }), h = H(l, () => {
		let e = y4(t.value);
		r.value = l.value === "mounted" ? e : "none";
	});
	return P(() => {
		m(), h(), t.value && (t.value.removeEventListener("animationstart", p), t.value.removeEventListener("animationcancel", f), t.value.removeEventListener("animationend", f)), s !== void 0 && c?.clearTimeout(s);
	}), { isPresent: o(() => ["mounted", "unmountSuspended"].includes(l.value)) };
}
function y4(e) {
	return e && getComputedStyle(e).animationName || "none";
}
var b4 = /*#__PURE__*/ h({
	name: "Presence",
	props: {
		present: {
			type: Boolean,
			required: !0
		},
		forceMount: { type: Boolean }
	},
	slots: {},
	setup(e, { slots: t, expose: n }) {
		let { present: r, forceMount: i } = fe(e), a = I(), { isPresent: o } = v4(r, a);
		n({ present: o });
		let s = t.default({ present: o.value });
		s = Z1(s || []);
		let c = _();
		if (s && s?.length > 1) {
			let e = c?.parent?.type.name ? `<${c.parent.type.name} />` : "component";
			throw Error([
				`Detected an invalid children for \`${e}\` for  \`Presence\` component.`,
				"",
				"Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.",
				"You can apply a few solutions:",
				["Provide a single child element so that `presence` directive attach correctly.", "Ensure the first child is an actual element instead of a raw text node or comment node."].map((e) => `  - ${e}`).join("\n")
			].join("\n"));
		}
		return () => i.value || r.value || o.value ? b(t.default({ present: o.value })[0], { ref: (e) => {
			let t = Nt(e);
			return t?.hasAttribute === void 0 || (t?.hasAttribute("data-reka-popper-content-wrapper") ? a.value = t.firstElementChild : a.value = t), t;
		} }) : null;
	}
}), x4 = /*#__PURE__*/ h({
	name: "PrimitiveSlot",
	inheritAttrs: !1,
	setup(e, { attrs: n, slots: r }) {
		return () => {
			if (!r.default) return null;
			let e = Z1(r.default()), i = e.findIndex((e) => e.type !== t);
			if (i === -1) return e;
			let o = e[i];
			delete o.props?.ref;
			let s = o.props ? O(n, o.props) : n, c = a({
				...o,
				props: {}
			}, s);
			return e.length === 1 ? c : (e[i] = c, e);
		};
	}
}), S4 = [
	"area",
	"img",
	"input"
], X = /*#__PURE__*/ h({
	name: "Primitive",
	inheritAttrs: !1,
	props: {
		asChild: {
			type: Boolean,
			default: !1
		},
		as: {
			type: [String, Object],
			default: "div"
		}
	},
	setup(e, { attrs: t, slots: n }) {
		let r = e.asChild ? "template" : e.as;
		return typeof r == "string" && S4.includes(r) ? () => b(r, t) : r === "template" ? () => b(x4, t, { default: n.default }) : () => b(e.as, t, { default: n.default });
	}
});
function C4() {
	let e = I();
	return {
		primitiveElement: e,
		currentElement: o(() => ["#text", "#comment"].includes(e.value?.$el.nodeName) ? e.value?.$el.nextElementSibling : Nt(e))
	};
}
var [w4, T4] = /*#__PURE__*/ J("CollapsibleRoot"), E4 = /* @__PURE__ */ h({
	__name: "CollapsibleRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		unmountOnHide: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["update:open"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = Kt(r, "open", n, {
			defaultValue: r.defaultOpen,
			passive: r.open === void 0
		}), { disabled: a, unmountOnHide: o } = fe(r);
		return T4({
			contentId: "",
			disabled: a,
			open: i,
			unmountOnHide: o,
			onOpenToggle: () => {
				a.value || (i.value = !i.value);
			}
		}), t({ open: i }), Y(), (t, n) => (F(), s(V(X), {
			as: e.as,
			"as-child": r.asChild,
			"data-state": V(i) ? "open" : "closed",
			"data-disabled": V(a) ? "" : void 0
		}, {
			default: U(() => [R(t.$slots, "default", { open: V(i) })]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"data-state",
			"data-disabled"
		]));
	}
}), D4 = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "CollapsibleContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["contentFound"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = w4();
		i.contentId ||= u4(void 0, "reka-collapsible-content");
		let a = I(), { forwardRef: l, currentElement: u } = Y(), d = I(0), f = I(0), m = o(() => i.open.value), h = I(m.value), g = I();
		H(() => [m.value, a.value?.present], async () => {
			await k();
			let e = u.value;
			if (!e) return;
			g.value = g.value || {
				transitionDuration: e.style.transitionDuration,
				animationName: e.style.animationName
			}, e.style.transitionDuration = "0s", e.style.animationName = "none";
			let t = e.getBoundingClientRect();
			f.value = t.height, d.value = t.width, h.value || (e.style.transitionDuration = g.value.transitionDuration, e.style.animationName = g.value.animationName);
		}, { immediate: !0 });
		let _ = o(() => h.value && i.open.value);
		return N(() => {
			requestAnimationFrame(() => {
				h.value = !1;
			});
		}), Pt(u, "beforematch", (e) => {
			requestAnimationFrame(() => {
				i.onOpenToggle(), r("contentFound");
			});
		}), (t, r) => (F(), s(V(b4), {
			ref_key: "presentRef",
			ref: a,
			present: e.forceMount || V(i).open.value,
			"force-mount": !0
		}, {
			default: U(({ present: r }) => [p(V(X), O(t.$attrs, {
				id: V(i).contentId,
				ref: V(l),
				"as-child": n.asChild,
				as: e.as,
				hidden: r ? void 0 : V(i).unmountOnHide.value ? "" : "until-found",
				"data-state": _.value ? void 0 : V(i).open.value ? "open" : "closed",
				"data-disabled": V(i).disabled?.value ? "" : void 0,
				style: {
					"--reka-collapsible-content-height": `${f.value}px`,
					"--reka-collapsible-content-width": `${d.value}px`
				}
			}), {
				default: U(() => [!V(i).unmountOnHide.value || r ? R(t.$slots, "default", {}, void 0, void 0, 0) : c("v-if", !0)]),
				_: 2
			}, 1040, [
				"id",
				"as-child",
				"as",
				"hidden",
				"data-state",
				"data-disabled",
				"style"
			])]),
			_: 3
		}, 8, ["present"]));
	}
}), O4 = /* @__PURE__ */ h({
	__name: "CollapsibleTrigger",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e;
		Y();
		let n = w4();
		return (r, i) => (F(), s(V(X), {
			type: e.as === "button" ? "button" : void 0,
			as: e.as,
			"as-child": t.asChild,
			"aria-controls": V(n).contentId,
			"aria-expanded": V(n).open.value,
			"data-state": V(n).open.value ? "open" : "closed",
			"data-disabled": V(n).disabled?.value ? "" : void 0,
			disabled: V(n).disabled?.value,
			onClick: V(n).onOpenToggle
		}, {
			default: U(() => [R(r.$slots, "default")]),
			_: 3
		}, 8, [
			"type",
			"as",
			"as-child",
			"aria-controls",
			"aria-expanded",
			"data-state",
			"data-disabled",
			"disabled",
			"onClick"
		]));
	}
}), [k4, A4] = /*#__PURE__*/ J("AccordionRoot"), j4 = /* @__PURE__ */ function(e) {
	return e.Open = "open", e.Closed = "closed", e;
}(j4 || {}), [M4, N4] = /*#__PURE__*/ J("AccordionItem"), [P4, F4] = /*#__PURE__*/ J("DialogRoot"), I4 = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "DialogRoot",
	props: {
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !0
		},
		unmountOnHide: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = Kt(n, "open", t, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), i = I(), a = I(), { modal: o, unmountOnHide: s } = fe(n);
		return F4({
			open: r,
			modal: o,
			unmountOnHide: s,
			openModal: () => {
				r.value = !0;
			},
			onOpenChange: (e) => {
				r.value = e;
			},
			onOpenToggle: () => {
				r.value = !r.value;
			},
			contentId: "",
			titleId: "",
			descriptionId: "",
			triggerElement: i,
			contentElement: a
		}), (e, t) => R(e.$slots, "default", {
			open: V(r),
			close: () => r.value = !1
		});
	}
}), L4 = /* @__PURE__ */ h({
	__name: "DialogClose",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e;
		Y();
		let n = P4();
		return (r, i) => (F(), s(V(X), O(t, {
			type: e.as === "button" ? "button" : void 0,
			onClick: i[0] ||= (e) => V(n).onOpenChange(!1)
		}), {
			default: U(() => [R(r.$slots, "default")]),
			_: 3
		}, 16, ["type"]));
	}
}), R4 = "dismissableLayer.pointerDownOutside", z4 = "dismissableLayer.focusOutside";
function B4(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e.ownerDocument?.defaultView;
	return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function V4(e, t) {
	if (!B4(t)) return !1;
	if (e.contains(t)) return !0;
	let n = t.closest("[data-dismissable-layer]"), r = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]"), i = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
	return !!(n && (r === n || i.indexOf(r) < i.indexOf(n)));
}
function H4(e, t, n = !0) {
	let r = I(!1), i = I(() => {});
	return ve((a) => {
		if (!ct || !B(n)) return;
		let o = t?.value?.ownerDocument ?? globalThis.document, s = async (n) => {
			let a = n.target;
			if (t?.value && a) {
				if (V4(t.value, a)) o.removeEventListener("click", i.value), r.value = !1;
				else {
					if (n.target && !r.value) {
						let t = { originalEvent: n };
						function r() {
							J1(R4, e, t);
						}
						n.pointerType === "touch" ? (o.removeEventListener("click", i.value), i.value = r, o.addEventListener("click", i.value, { once: !0 })) : r();
					} else o.removeEventListener("click", i.value);
					r.value = !1;
				}
			}
		}, c = window.setTimeout(() => {
			o.addEventListener("pointerdown", s);
		}, 0);
		a(() => {
			window.clearTimeout(c), o.removeEventListener("pointerdown", s), o.removeEventListener("click", i.value);
		});
	}), { onPointerDownCapture: () => {
		B(n) && (r.value = !0);
	} };
}
function U4(e, t, n = !0) {
	let r = I(!1);
	return ve((i) => {
		if (!ct || !B(n)) return;
		let a = t?.value?.ownerDocument ?? globalThis.document, o = async (n) => {
			if (!t?.value) return;
			await k(), await k();
			let i = n.target;
			t.value && i && !V4(t.value, i) && n.target && !r.value && J1(z4, e, { originalEvent: n });
		};
		a.addEventListener("focusin", o), i(() => a.removeEventListener("focusin", o));
	}), {
		onFocusCapture: () => {
			B(n) && (r.value = !0);
		},
		onBlurCapture: () => {
			B(n) && (r.value = !1);
		}
	};
}
var W4 = /*#__PURE__*/ ie({
	layersRoot: /* @__PURE__ */ new Set(),
	layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
	branches: /* @__PURE__ */ new Set()
}), G4 = /* @__PURE__ */ h({
	__name: "DismissableLayer",
	props: {
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"dismiss"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, { forwardRef: i, currentElement: a } = Y(), c = o(() => a.value?.ownerDocument ?? globalThis.document), l = o(() => W4.layersRoot), u = o(() => a.value ? Array.from(l.value).indexOf(a.value) : -1), d = o(() => W4.layersWithOutsidePointerEventsDisabled.size > 0), f = o(() => {
			let e = Array.from(l.value), [t] = [...W4.layersWithOutsidePointerEventsDisabled].slice(-1), n = e.indexOf(t);
			return u.value >= n;
		}), p = H4(async (e) => {
			let t = [...W4.branches].some((t) => t?.contains(e.target));
			n.present && f.value && !t && (r("pointerDownOutside", e), r("interactOutside", e), await k(), e.defaultPrevented || r("dismiss"));
		}, a, () => n.present), m = U4((e) => {
			let t = [...W4.branches].some((t) => t?.contains(e.target));
			n.present && !t && (r("focusOutside", e), r("interactOutside", e), e.defaultPrevented || r("dismiss"));
		}, a);
		return Rt("Escape", (e) => {
			n.present && u.value === l.value.size - 1 && (r("escapeKeyDown", e), e.defaultPrevented || r("dismiss"));
		}, { target: () => c.value?.defaultView ?? globalThis.window }), H([
			a,
			() => n.disableOutsidePointerEvents,
			() => n.present
		], ([e, t, n], r, i) => {
			if (e && n && t) {
				let t = e.ownerDocument;
				i0(t, e), W4.layersWithOutsidePointerEventsDisabled.add(e), i(() => {
					W4.layersWithOutsidePointerEventsDisabled.delete(e), a0(t, e);
				});
			}
		}, { immediate: !0 }), H([a, () => n.present], ([e, t], n, r) => {
			e && t && (l.value.add(e), r(() => {
				l.value.delete(e);
			}));
		}, { immediate: !0 }), ve((e) => {
			e(() => {
				a.value && (l.value.delete(a.value), W4.layersWithOutsidePointerEventsDisabled.delete(a.value));
			});
		}), (t, n) => (F(), s(V(X), {
			ref: V(i),
			"as-child": e.asChild,
			as: e.as,
			"data-dismissable-layer": "",
			style: M({ pointerEvents: d.value ? f.value ? "auto" : "none" : void 0 }),
			onFocusCapture: V(m).onFocusCapture,
			onBlurCapture: V(m).onBlurCapture,
			onPointerdownCapture: V(p).onPointerDownCapture
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, [
			"as-child",
			"as",
			"style",
			"onFocusCapture",
			"onBlurCapture",
			"onPointerdownCapture"
		]));
	}
}), K4 = at(() => I([]));
function q4() {
	let e = K4();
	return {
		add(t) {
			let n = e.value[0];
			t !== n && n?.pause(), e.value = J4(e.value, t), e.value.unshift(t);
		},
		remove(t) {
			e.value = J4(e.value, t), e.value[0]?.resume();
		}
	};
}
function J4(e, t) {
	let n = [...e], r = n.indexOf(t);
	return r !== -1 && n.splice(r, 1), n;
}
var Y4 = "focusScope.autoFocusOnMount", X4 = "focusScope.autoFocusOnUnmount", Z4 = {
	bubbles: !1,
	cancelable: !0
};
function Q4(e, t) {
	let n = t;
	for (; n;) {
		if (e.contains(n)) return !0;
		n = n.getRootNode().host ?? null;
	}
	return !1;
}
function $4(e, { select: t = !1 } = {}) {
	let n = q1();
	for (let r of e) if (a3(r, { select: t }), q1() !== n) return !0;
}
function e3(e) {
	let t = t3(e);
	return [n3(t, e), n3(t.reverse(), e)];
}
function t3(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => {
		let t = e.tagName === "INPUT" && e.type === "hidden";
		return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	} });
	for (; n.nextNode();) t.push(n.currentNode);
	return t.sort((e, t) => e.tabIndex === t.tabIndex ? 0 : e.tabIndex === 0 ? 1 : t.tabIndex === 0 ? -1 : e.tabIndex - t.tabIndex);
}
function n3(e, t) {
	for (let n of e) if (!r3(n, { upTo: t })) return n;
}
function r3(e, { upTo: t }) {
	if (getComputedStyle(e).visibility === "hidden") return !0;
	for (; e;) {
		if (t !== void 0 && e === t) return !1;
		if (getComputedStyle(e).display === "none") return !0;
		e = e.parentElement;
	}
	return !1;
}
function i3(e) {
	return e instanceof HTMLInputElement && "select" in e;
}
function a3(e, { select: t = !1 } = {}) {
	if (e && e.focus) {
		let n = q1();
		e.focus({ preventScroll: !0 }), e !== n && i3(e) && t && e.select();
	}
}
var o3 = /* @__PURE__ */ h({
	__name: "FocusScope",
	props: {
		loop: {
			type: Boolean,
			required: !1,
			default: !1
		},
		trapped: {
			type: Boolean,
			required: !1,
			default: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["mountAutoFocus", "unmountAutoFocus"],
	setup(e, { emit: t }) {
		let n = e, r = t, { currentRef: i, currentElement: a } = Y(), o = I(null), c = q4(), l = /*#__PURE__*/ ie({
			paused: !1,
			pause() {
				this.paused = !0;
			},
			resume() {
				this.paused = !1;
			}
		});
		ve((e) => {
			if (!ct) return;
			let t = a.value;
			if (!n.trapped) return;
			let r = t?.ownerDocument ?? document, i = t ? t.getRootNode() : r;
			function s(e) {
				if (l.paused || !t) return;
				let n = e.target;
				t.contains(n) ? o.value = n : a3(o.value, { select: !0 });
			}
			function c(e) {
				if (l.paused || !t) return;
				let n = e.relatedTarget;
				n !== null && (t.contains(n) || a3(o.value, { select: !0 }));
			}
			function u(e) {
				let n = o.value;
				if (n === null || !e.some((e) => e.removedNodes.length > 0)) return;
				let r = q1();
				r && t.contains(r) || t.contains(n) || a3(t);
			}
			function d(e) {
				if (l.paused || !t) return;
				let n = e.composedPath()[0];
				Q4(t, n) || a3(o.value, { select: !0 });
			}
			i.addEventListener("focusin", s), i.addEventListener("focusout", c), i !== r && r.addEventListener("focusin", d);
			let f = new MutationObserver(u);
			t && f.observe(t, {
				childList: !0,
				subtree: !0
			}), e(() => {
				i.removeEventListener("focusin", s), i.removeEventListener("focusout", c), i !== r && r.removeEventListener("focusin", d), f.disconnect();
			});
		});
		function u(e, t) {
			let n = new CustomEvent(Y4, Z4), i = (e) => r("mountAutoFocus", e);
			e.addEventListener(Y4, i), e.dispatchEvent(n), e.removeEventListener(Y4, i), n.defaultPrevented || ($4(t3(e), { select: !0 }), q1() === t && a3(e));
		}
		ve(async (e) => {
			let t = a.value;
			if (await k(), !t) return;
			n.present !== !1 && c.add(l);
			let i = q1();
			!t.contains(i) && n.present !== !1 && u(t, i), e(() => {
				let e = new CustomEvent(X4, Z4), n = (e) => {
					r("unmountAutoFocus", e);
				};
				t.addEventListener(X4, n), t.dispatchEvent(e), t.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
					e.defaultPrevented || a3(i ?? document.body, { select: !0 }), t.removeEventListener(X4, n), c.remove(l), t.removeAttribute("data-focus-scope-unmounting");
				}, 0);
			});
		}), H(() => n.present, async (e, t) => {
			if (!ct) return;
			if (e === !1 && t === !0) {
				c.remove(l);
				return;
			}
			if (e !== !0 || t !== !1) return;
			c.add(l), await k();
			let n = a.value;
			if (!n) return;
			let r = q1();
			n.contains(r) || u(n, r);
		});
		function d(e) {
			if (!n.loop && !n.trapped || l.paused) return;
			let t = e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey, r = q1();
			if (t && r) {
				let t = e.currentTarget, [i, a] = e3(t);
				i && a ? !e.shiftKey && r === a ? (e.preventDefault(), n.loop && a3(i, { select: !0 })) : e.shiftKey && r === i && (e.preventDefault(), n.loop && a3(a, { select: !0 })) : r === t && e.preventDefault();
			}
		}
		return (t, n) => (F(), s(V(X), {
			ref_key: "currentRef",
			ref: i,
			tabindex: "-1",
			"as-child": e.asChild,
			as: e.as,
			onKeydown: d
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"]));
	}
}), s3 = "menu.itemSelect", c3 = ["Enter", " "], l3 = [
	"ArrowDown",
	"PageUp",
	"Home"
], u3 = [
	"ArrowUp",
	"PageDown",
	"End"
], d3 = [...l3, ...u3];
[...c3], [...c3];
function f3(e) {
	return e ? "open" : "closed";
}
function p3(e) {
	let { onEntryFocus: t, onEntryFocusOnce: n, ...r } = e;
	return r;
}
function m3(e) {
	let t = q1();
	for (let n of e) if (n === t || (n.focus(), q1() !== t)) return;
}
function h3(e, t) {
	let { x: n, y: r } = e, i = !1;
	for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
		let o = t[e].x, s = t[e].y, c = t[a].x, l = t[a].y;
		s > r != l > r && n < (c - o) * (r - s) / (l - s) + o && (i = !i);
	}
	return i;
}
function g3(e, t) {
	return t ? h3({
		x: e.clientX,
		y: e.clientY
	}, t) : !1;
}
function _3(e) {
	return e.pointerType === "mouse";
}
var v3 = "DialogTitle", y3 = "DialogContent";
function b3({ titleName: e = v3, contentName: t = y3, componentLink: n = "dialog.html#title", titleId: r, descriptionId: i, contentElement: a }) {
	let o = `Warning: \`${t}\` requires a \`${e}\` for the component to be accessible for screen reader users.

If you want to hide the \`${e}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://www.reka-ui.com/docs/components/${n}`, s = `Warning: Missing \`Description\` or \`aria-describedby="undefined"\` for ${t}.`;
	N(() => {
		document.getElementById(r) || console.warn(o);
		let e = a.value?.getAttribute("aria-describedby");
		i && e && (document.getElementById(i) || console.warn(s));
	});
}
var x3 = /* @__PURE__ */ h({
	__name: "DialogContentImpl",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = P4(), { forwardRef: a, currentElement: o } = Y();
		return i.titleId ||= u4(void 0, "reka-dialog-title"), i.descriptionId ||= u4(void 0, "reka-dialog-description"), N(() => {
			i.contentElement = o, q1() !== document.body && (i.triggerElement.value = q1());
		}), process.env.NODE_ENV !== "production" && b3({
			titleName: "DialogTitle",
			contentName: "DialogContent",
			componentLink: "dialog.html#title",
			titleId: i.titleId,
			descriptionId: i.descriptionId,
			contentElement: o
		}), (t, o) => (F(), s(V(o3), {
			"as-child": "",
			loop: "",
			trapped: n.trapFocus,
			present: n.present,
			onMountAutoFocus: o[5] ||= (e) => r("openAutoFocus", e),
			onUnmountAutoFocus: o[6] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: U(() => [p(V(G4), O({
				id: V(i).contentId,
				ref: V(a),
				as: e.as,
				"as-child": e.asChild,
				present: n.present,
				"disable-outside-pointer-events": e.disableOutsidePointerEvents,
				role: "dialog",
				"aria-describedby": V(i).descriptionId,
				"aria-labelledby": V(i).titleId,
				"data-state": V(f3)(V(i).open.value)
			}, t.$attrs, {
				onDismiss: o[0] ||= (e) => V(i).onOpenChange(!1),
				onEscapeKeyDown: o[1] ||= (e) => r("escapeKeyDown", e),
				onFocusOutside: o[2] ||= (e) => r("focusOutside", e),
				onInteractOutside: o[3] ||= (e) => r("interactOutside", e),
				onPointerDownOutside: o[4] ||= (e) => r("pointerDownOutside", e)
			}), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, [
				"id",
				"as",
				"as-child",
				"present",
				"disable-outside-pointer-events",
				"aria-describedby",
				"aria-labelledby",
				"data-state"
			])]),
			_: 3
		}, 8, ["trapped", "present"]));
	}
}), S3 = /* @__PURE__ */ h({
	__name: "DialogContentModal",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !0
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = P4(), a = L2(r), { forwardRef: c, currentElement: l } = Y();
		c4(o(() => n.present ? l.value : void 0));
		let u = o(() => {
			let { present: e, ...t } = n;
			return t;
		});
		return H(() => n.present, (e, t) => {
			!e && t && i.triggerElement.value?.focus();
		}), (t, r) => (F(), s(x3, O({
			...u.value,
			...V(a)
		}, {
			ref: V(c),
			present: e.present,
			"trap-focus": V(i).open.value,
			"disable-outside-pointer-events": n.disableOutsidePointerEvents,
			onCloseAutoFocus: r[0] ||= (e) => {
				e.defaultPrevented || (e.preventDefault(), V(i).triggerElement.value?.focus());
			},
			onPointerDownOutside: r[1] ||= (e) => {
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0;
				(t.button === 2 || n) && e.preventDefault();
			},
			onFocusOutside: r[2] ||= (e) => {
				e.preventDefault();
			}
		}), {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 16, [
			"present",
			"trap-focus",
			"disable-outside-pointer-events"
		]));
	}
}), C3 = /* @__PURE__ */ h({
	__name: "DialogContentNonModal",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !0
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = L2(t);
		Y();
		let i = P4(), a = I(!1), c = I(!1), l = o(() => {
			let { present: e, ...t } = n;
			return t;
		});
		return H(() => n.present, (e, t) => {
			!e && t && (a.value || i.triggerElement.value?.focus(), a.value = !1, c.value = !1);
		}), (t, n) => (F(), s(x3, O({
			...l.value,
			...V(r)
		}, {
			present: e.present,
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			onCloseAutoFocus: n[0] ||= (e) => {
				e.defaultPrevented || (a.value || V(i).triggerElement.value?.focus(), e.preventDefault()), a.value = !1, c.value = !1;
			},
			onInteractOutside: n[1] ||= (e) => {
				e.defaultPrevented || (a.value = !0, e.detail.originalEvent.type === "pointerdown" && (c.value = !0));
				let t = e.target;
				V(i).triggerElement.value?.contains(t) && e.preventDefault(), e.detail.originalEvent.type === "focusin" && c.value && e.preventDefault();
			}
		}), {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 16, ["present"]));
	}
}), w3 = /* @__PURE__ */ h({
	__name: "DialogContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = P4(), a = L2(r), { forwardRef: c } = Y(), l = o(() => n.forceMount || !i.unmountOnHide.value);
		return (t, r) => (F(), s(V(b4), {
			present: V(i).open.value,
			"force-mount": l.value
		}, {
			default: U(({ present: r }) => [V(i).modal.value ? Se((F(), s(S3, O({
				key: 0,
				ref: V(c),
				present: !l.value || r
			}, {
				...n,
				...V(a),
				...t.$attrs
			}), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, ["present"])), [[_e, e.forceMount || V(i).unmountOnHide.value || r]]) : Se((F(), s(C3, O({
				key: 1,
				ref: V(c),
				present: !l.value || r
			}, {
				...n,
				...V(a),
				...t.$attrs
			}), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, ["present"])), [[_e, e.forceMount || V(i).unmountOnHide.value || r]])]),
			_: 3
		}, 8, ["present", "force-mount"]));
	}
}), T3 = /* @__PURE__ */ h({
	__name: "DialogDescription",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "p"
		}
	},
	setup(e) {
		let t = e;
		Y();
		let n = P4();
		return (e, r) => (F(), s(V(X), O(t, { id: V(n).descriptionId }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), E3 = /* @__PURE__ */ h({
	__name: "DialogOverlayImpl",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	setup(e) {
		let t = e, n = P4(), r = f0(t.present);
		return H(() => t.present, (e) => r.value = e), Y(), (t, r) => (F(), s(V(X), {
			as: e.as,
			"as-child": e.asChild,
			"data-state": V(n).open.value ? "open" : "closed",
			style: { "pointer-events": "auto" },
			onPointerdown: r[0] ||= Te(() => {}, [
				"left",
				"self",
				"prevent"
			])
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"data-state"
		]));
	}
}), D3 = /* @__PURE__ */ h({
	__name: "DialogOverlay",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = P4(), { forwardRef: r } = Y(), i = o(() => t.forceMount || !n.unmountOnHide.value);
		return (t, a) => V(n)?.modal.value ? (F(), s(V(b4), {
			key: 0,
			present: V(n).open.value,
			"force-mount": i.value
		}, {
			default: U(({ present: a }) => [Se(p(E3, O(t.$attrs, {
				ref: V(r),
				as: e.as,
				"as-child": e.asChild,
				present: !i.value || a
			}), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, [
				"as",
				"as-child",
				"present"
			]), [[_e, e.forceMount || V(n).unmountOnHide.value || a]])]),
			_: 3
		}, 8, ["present", "force-mount"])) : c("v-if", !0);
	}
}), O3 = /* @__PURE__ */ h({
	__name: "Teleport",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = t0({}), i = o(() => t.to ?? n.teleportTo?.value ?? "body"), a = Ft();
		return (t, n) => V(a) || e.forceMount ? (F(), s(r, {
			key: 0,
			to: i.value,
			disabled: e.disabled,
			defer: e.defer
		}, [R(t.$slots, "default")], 8, [
			"to",
			"disabled",
			"defer"
		])) : c("v-if", !0);
	}
}), k3 = /* @__PURE__ */ h({
	__name: "DialogPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(O3), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), A3 = /* @__PURE__ */ h({
	__name: "DialogTitle",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "h2"
		}
	},
	setup(e) {
		let t = e, n = P4();
		return Y(), (e, r) => (F(), s(V(X), O(t, { id: V(n).titleId }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), j3 = /* @__PURE__ */ h({
	__name: "DialogTrigger",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = P4(), { forwardRef: r, currentElement: i } = Y();
		return n.contentId ||= u4(void 0, "reka-dialog-content"), N(() => {
			n.triggerElement.value = i.value;
		}), (i, a) => (F(), s(V(X), O(t, {
			ref: V(r),
			type: e.as === "button" ? "button" : void 0,
			"aria-haspopup": "dialog",
			"aria-expanded": V(n).open.value || !1,
			"aria-controls": V(n).open.value ? V(n).contentId : void 0,
			"data-state": V(n).open.value ? "open" : "closed",
			onClick: V(n).onOpenToggle
		}), {
			default: U(() => [R(i.$slots, "default")]),
			_: 3
		}, 16, [
			"type",
			"aria-expanded",
			"aria-controls",
			"data-state",
			"onClick"
		]));
	}
}), M3 = /* @__PURE__ */ h({
	__name: "AlertDialogAction",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e;
		return Y(), (e, n) => (F(), s(V(L4), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [N3, P3] = /*#__PURE__*/ J("AlertDialogContent"), F3 = /* @__PURE__ */ h({
	__name: "AlertDialogContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = L2(t);
		Y();
		let i = I();
		return P3({ onCancelElementChange: (e) => {
			i.value = e;
		} }), (e, t) => (F(), s(V(w3), O({
			...n,
			...V(r)
		}, {
			role: "alertdialog",
			onPointerDownOutside: t[0] ||= Te(() => {}, ["prevent"]),
			onInteractOutside: t[1] ||= Te(() => {}, ["prevent"]),
			onOpenAutoFocus: t[2] ||= () => {
				k(() => {
					i.value?.focus({ preventScroll: !0 });
				});
			}
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), I3 = /* @__PURE__ */ h({
	__name: "AlertDialogCancel",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = N3(), { forwardRef: r, currentElement: i } = Y();
		return N(() => {
			n.onCancelElementChange(i.value);
		}), (e, n) => (F(), s(V(L4), O(t, { ref: V(r) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), L3 = /* @__PURE__ */ h({
	__name: "AlertDialogDescription",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "p"
		}
	},
	setup(e) {
		let t = e;
		return Y(), (e, n) => (F(), s(V(T3), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), R3 = /* @__PURE__ */ h({
	__name: "AlertDialogOverlay",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return Y(), (e, n) => (F(), s(V(D3), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), z3 = /* @__PURE__ */ h({
	__name: "AlertDialogPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(O3), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), B3 = /* @__PURE__ */ h({
	__name: "AlertDialogRoot",
	props: {
		open: {
			type: Boolean,
			required: !1
		},
		defaultOpen: {
			type: Boolean,
			required: !1
		},
		unmountOnHide: {
			type: Boolean,
			required: !1
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = W2(e, t);
		return Y(), (e, t) => (F(), s(V(I4), O(V(n), { modal: !0 }), {
			default: U((t) => [R(e.$slots, "default", j(y(t)))]),
			_: 3
		}, 16));
	}
}), V3 = /* @__PURE__ */ h({
	__name: "AlertDialogTitle",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "h2"
		}
	},
	setup(e) {
		let t = e;
		return Y(), (e, n) => (F(), s(V(A3), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), H3 = /* @__PURE__ */ h({
	__name: "AlertDialogTrigger",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e;
		return Y(), (e, n) => (F(), s(V(j3), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), U3 = "data-reka-collection-item";
function W3(e = {}) {
	let { key: t = "", isProvider: n = !1 } = e, r = `${t}CollectionProvider`, i;
	if (n) {
		let e = I(/* @__PURE__ */ new Map());
		i = {
			collectionRef: I(),
			itemMap: e
		}, re(r, i);
	} else i = S(r);
	let a = (e, t = !1) => {
		if (!i.collectionRef.value) return;
		let n = i.itemMap.value.get(e);
		return n && (t || n.ref.dataset.disabled !== "") ? n : void 0;
	}, s = (e = !1) => {
		let t = i.collectionRef.value;
		if (!t) return [];
		let n = Array.from(t.querySelectorAll(`[${U3}]`)), r = new Map(n.map((e, t) => [e, t])), a = Array.from(i.itemMap.value.values()).sort((e, t) => (r.get(e.ref) ?? -1) - (r.get(t.ref) ?? -1));
		return e ? a : a.filter((e) => e.ref.dataset.disabled !== "");
	}, c = /*#__PURE__*/ h({
		name: "CollectionSlot",
		inheritAttrs: !1,
		setup(e, { slots: t, attrs: n }) {
			let { primitiveElement: r, currentElement: a } = C4();
			return H(a, () => {
				i.collectionRef.value = a.value;
			}), () => b(x4, {
				ref: r,
				...n
			}, t);
		}
	}), l = /*#__PURE__*/ h({
		name: "CollectionItem",
		inheritAttrs: !1,
		props: { value: { validator: () => !0 } },
		setup(e, { slots: t, attrs: n }) {
			let { primitiveElement: r, currentElement: a } = C4();
			return ve((t) => {
				if (a.value) {
					let n = T(a.value);
					i.itemMap.value.set(n, {
						ref: a.value,
						value: e.value
					}), t(() => i.itemMap.value.delete(n));
				}
			}), () => b(x4, {
				...n,
				[U3]: "",
				ref: r
			}, t);
		}
	});
	return {
		getItems: s,
		getItem: a,
		reactiveItems: o(() => Array.from(i.itemMap.value.values())),
		itemMapSize: o(() => i.itemMap.value.size),
		CollectionSlot: c,
		CollectionItem: l
	};
}
var G3 = /* @__PURE__ */ h({
	__name: "VisuallyHidden",
	props: {
		feature: {
			type: String,
			required: !1,
			default: "focusable"
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		return (t, n) => (F(), s(V(X), {
			as: e.as,
			"as-child": e.asChild,
			"aria-hidden": e.feature === "fully-hidden" ? "true" : void 0,
			"data-hidden": e.feature === "fully-hidden" ? "" : void 0,
			tabindex: e.feature === "fully-hidden" ? "-1" : void 0,
			style: {
				position: "absolute",
				border: 0,
				width: "1px",
				height: "1px",
				padding: 0,
				margin: "-1px",
				overflow: "hidden",
				clip: "rect(0, 0, 0, 0)",
				clipPath: "inset(50%)",
				whiteSpace: "nowrap",
				wordWrap: "normal",
				top: "-1px",
				left: "-1px"
			}
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"aria-hidden",
			"data-hidden",
			"tabindex"
		]));
	}
}), K3 = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "VisuallyHiddenInputBubble",
	props: {
		name: {
			type: String,
			required: !0
		},
		value: {
			type: null,
			required: !0
		},
		checked: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		required: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		feature: {
			type: String,
			required: !1,
			default: "fully-hidden"
		}
	},
	setup(e) {
		let t = e, { primitiveElement: n, currentElement: r } = C4(), i = o(() => t.checked ?? t.value);
		return H(i, (e, t) => {
			if (!r.value) return;
			let n = r.value, i = window.HTMLInputElement.prototype, a = Object.getOwnPropertyDescriptor(i, "value").set;
			if (a && e !== t) {
				let t = new Event("input", { bubbles: !0 }), r = new Event("change", { bubbles: !0 });
				a.call(n, e), n.dispatchEvent(t), n.dispatchEvent(r);
			}
		}), (e, r) => (F(), s(G3, O({
			ref_key: "primitiveElement",
			ref: n
		}, {
			...t,
			...e.$attrs
		}, { as: "input" }), null, 16));
	}
}), q3 = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "VisuallyHiddenInput",
	props: {
		name: {
			type: String,
			required: !0
		},
		value: {
			type: null,
			required: !0
		},
		checked: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		required: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		feature: {
			type: String,
			required: !1,
			default: "fully-hidden"
		}
	},
	setup(e) {
		let t = e, r = o(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), i = o(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
			name: t.name,
			value: t.value
		}] : typeof t.value == "object" && Array.isArray(t.value) ? t.value.flatMap((e, n) => typeof e == "object" ? Object.entries(e).map(([e, r]) => ({
			name: `${t.name}[${n}][${e}]`,
			value: r
		})) : {
			name: `${t.name}[${n}]`,
			value: e
		}) : t.value !== null && typeof t.value == "object" && !Array.isArray(t.value) ? Object.entries(t.value).map(([e, n]) => ({
			name: `${t.name}[${e}]`,
			value: n
		})) : []);
		return (a, o) => (F(), l(n, null, [c(" We render single input if it's required "), r.value ? (F(), s(K3, O({ key: e.name }, {
			...t,
			...a.$attrs
		}, {
			name: e.name,
			value: e.value
		}), null, 16, ["name", "value"])) : (F(!0), l(n, { key: 1 }, L(i.value, (e) => (F(), s(K3, O({ key: e.name }, { ref_for: !0 }, {
			...t,
			...a.$attrs
		}, {
			name: e.name,
			value: e.value
		}), null, 16, ["name", "value"]))), 128))], 2112));
	}
});
function J3(e, t, n) {
	return e === void 0 ? !1 : Array.isArray(e) ? e.some((e) => Y3(e, t, n)) : Y3(e, t, n);
}
function Y3(e, t, n) {
	return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? e?.[n] === t?.[n] : W1(e, t);
}
var X3 = "rovingFocusGroup.onEntryFocus", Z3 = {
	bubbles: !1,
	cancelable: !0
}, Q3 = {
	ArrowLeft: "prev",
	ArrowUp: "prev",
	ArrowRight: "next",
	ArrowDown: "next",
	PageUp: "first",
	Home: "first",
	PageDown: "last",
	End: "last"
};
function $3(e, t) {
	return t === "rtl" ? e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e : e;
}
function e6(e, t, n) {
	let r = $3(e.key, n);
	if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r))) return Q3[r];
}
function t6(e, t = !1) {
	let n = q1();
	for (let r of e) if (r === n || (r.focus({ preventScroll: t }), q1() !== n)) return;
}
function n6(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
var [r6, i6] = /*#__PURE__*/ J("ListboxRoot"), [a6, o6] = /*#__PURE__*/ J("ListboxHighlightScroll"), s6 = /* @__PURE__ */ h({
	__name: "ListboxRoot",
	props: {
		modelValue: {
			type: null,
			required: !1
		},
		defaultValue: {
			type: null,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1
		},
		orientation: {
			type: String,
			required: !1,
			default: "vertical"
		},
		dir: {
			type: String,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		selectionBehavior: {
			type: String,
			required: !1,
			default: "toggle"
		},
		highlightOnHover: {
			type: Boolean,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1
		},
		by: {
			type: [String, Function],
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"update:modelValue",
		"highlight",
		"entryFocus",
		"leave"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, { multiple: a, highlightOnHover: o, loop: l, orientation: u, disabled: d, selectionBehavior: f, dir: p } = fe(r), { getItems: m, getItem: h } = W3({ isProvider: !0 }), { handleTypeaheadSearch: g } = h4(), { primitiveElement: _, currentElement: v } = C4(), y = d4(), b = I2(p), x = a6(null);
		o6({
			suppressHighlightScroll: I(!1),
			onHighlightScrollRequest: () => {}
		});
		let S = H2(v), C = I(), w = I(!1), T = I(!0), E = Kt(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? (a.value ? [] : void 0),
			passive: r.modelValue === void 0,
			deep: !0
		});
		function D(e) {
			if (w.value = !0, r.multiple) {
				let t = Array.isArray(E.value) ? [...E.value] : [], n = t.findIndex((t) => Y3(t, e, r.by));
				r.selectionBehavior === "toggle" ? (n === -1 ? t.push(e) : t.splice(n, 1), E.value = t) : (E.value = [e], C.value = e);
			} else r.selectionBehavior === "toggle" && Y3(E.value, e, r.by) ? E.value = void 0 : E.value = e;
			setTimeout(() => {
				w.value = !1;
			}, 1);
		}
		let O = I(null), A = I(null), j = I(!1), M = I(!1), ee = it(), N = it(), te = it();
		function P() {
			return m().map((e) => e.ref).filter((e) => e.dataset.disabled !== "");
		}
		function ne(e, t = !0, n) {
			if (!e) return;
			O.value = e;
			let r = x?.suppressHighlightScroll.value ?? !1;
			(n ?? T.value) && (r ? O.value.focus({ preventScroll: !0 }) : O.value.focus()), r ? x?.onHighlightScrollRequest(t ? () => {
				let e = O.value;
				e?.isConnected && e.scrollIntoView({ block: "nearest" });
			} : void 0) : t && O.value.scrollIntoView({ block: "nearest" });
			let a = h(e);
			i("highlight", a);
		}
		function re(e) {
			if (j.value) te.trigger(e);
			else {
				let t = m().find((t) => Y3(t.value, e, r.by));
				t && (O.value = t.ref, ne(t.ref));
			}
		}
		function ie(e) {
			if (O.value && O.value.isConnected) {
				if (e.ctrlKey || e.metaKey || e.altKey) return;
				e.preventDefault(), e.stopPropagation(), M.value || O.value.click();
			}
		}
		function L(e) {
			if (T.value) {
				if (w.value = !0, j.value) N.trigger(e);
				else {
					let t = e.altKey || e.ctrlKey || e.metaKey;
					if (t && e.key === "a" && a.value) {
						let t = m(), n = t.map((e) => e.value);
						E.value = [...n], e.preventDefault();
						let r = t.at(-1);
						r && ne(r.ref);
					} else if (!t) {
						let t = g(e.key, m());
						t && ne(t);
					}
				}
				setTimeout(() => {
					w.value = !1;
				}, 1);
			}
		}
		function ae() {
			M.value = !0;
		}
		function oe() {
			k(() => {
				M.value = !1;
			});
		}
		function se() {
			k(() => {
				ue(new KeyboardEvent("keydown", { key: "PageUp" }));
			});
		}
		function ce(e) {
			let t = O.value;
			t?.isConnected && (A.value = t), O.value = null, i("leave", e);
		}
		function z(e) {
			let t = new CustomEvent("listbox.entryFocus", {
				bubbles: !1,
				cancelable: !0
			});
			e.currentTarget?.dispatchEvent(t), i("entryFocus", t), t.defaultPrevented || (A.value ? ne(A.value) : ne(P()?.[0]));
		}
		function le(e) {
			let t = m(!0).map((e) => e.ref), n = e === "next" ? t.at(-1) : t[0];
			if (!n) return !1;
			let r = Number(n.getAttribute("aria-posinset")), i = Number(n.getAttribute("aria-setsize"));
			return e === "next" ? r === i : r === 1;
		}
		function ue(e) {
			let t = e6(e, u.value, b.value);
			if (!t) return;
			let n = P();
			if (O.value) {
				if (t === "last") n.reverse();
				else if (t === "prev" || t === "next") {
					t === "prev" && n.reverse();
					let r = n.indexOf(O.value), i = l.value && r === n.length - 1;
					if (i && j.value) {
						if (le(t)) {
							let n = t === "next" ? y.HOME : y.END;
							return N.trigger(new KeyboardEvent("keydown", {
								key: n,
								shiftKey: e.shiftKey
							}));
						}
						n = [];
					} else n = i ? n.slice(0, 1) : n.slice(r + 1);
				}
				de(e, n[0]);
			}
			if (n.length) {
				let e = !O.value && t === "prev" ? n.length - 1 : 0;
				ne(n[e]);
			}
			if (j.value) return N.trigger(e);
		}
		function de(e, t) {
			if (!j.value && r.selectionBehavior === "replace" && a.value && Array.isArray(E.value) && (!e.altKey && !e.ctrlKey && !e.metaKey || e.shiftKey) && e.shiftKey) {
				let n = m().filter((e) => e.ref.dataset.disabled !== ""), r = n.find((e) => e.ref === t)?.value;
				if (e.key === y.END ? r = n.at(-1)?.value : e.key === y.HOME && (r = n[0]?.value), !r || !C.value) return;
				let i = G1(n.map((e) => e.value), C.value, r);
				E.value = i;
			}
		}
		async function B(e, t = !0) {
			if (ct) {
				if (await k(), j.value) ee.trigger({
					event: e,
					scroll: t
				});
				else {
					let e = P(), n = e.find((e) => e.dataset.state === "checked"), r = t ? void 0 : !1;
					n ? ne(n, t, r) : e.length && ne(e[0], t, r);
				}
			}
		}
		let pe = !1;
		return H(E, () => {
			if (!w.value) {
				let e = pe;
				pe = !0, k(() => {
					B(void 0, e);
				});
			}
		}, {
			immediate: !0,
			deep: !0
		}), t({
			highlightedElement: O,
			highlightItem: re,
			highlightFirstItem: se,
			highlightSelected: B,
			getItems: m
		}), i6({
			modelValue: E,
			onValueChange: D,
			multiple: a,
			orientation: u,
			dir: b,
			disabled: d,
			highlightOnHover: o,
			loop: l,
			highlightedElement: O,
			isVirtual: j,
			virtualFocusHook: ee,
			virtualKeydownHook: N,
			virtualHighlightHook: te,
			by: r.by,
			firstValue: C,
			selectionBehavior: f,
			focusable: T,
			onLeave: ce,
			onEnter: z,
			changeHighlight: ne,
			onKeydownEnter: ie,
			onKeydownNavigation: ue,
			onKeydownTypeAhead: L,
			onCompositionStart: ae,
			onCompositionEnd: oe,
			highlightFirstItem: se
		}), (t, n) => (F(), s(V(X), {
			ref_key: "primitiveElement",
			ref: _,
			as: e.as,
			"as-child": e.asChild,
			dir: V(b),
			"data-disabled": V(d) ? "" : void 0,
			onPointerleave: ce,
			onFocusout: n[0] ||= async (e) => {
				let t = e.relatedTarget || e.target;
				await k(), O.value && V(v) && !V(v).contains(t) && ce(e);
			}
		}, {
			default: U(() => [R(t.$slots, "default", { modelValue: V(E) }), V(S) && e.name ? (F(), s(V(q3), {
				key: 0,
				name: e.name,
				value: V(E),
				disabled: V(d),
				required: e.required
			}, null, 8, [
				"name",
				"value",
				"disabled",
				"required"
			])) : c("v-if", !0)]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"dir",
			"data-disabled"
		]));
	}
}), c6 = /* @__PURE__ */ h({
	__name: "ListboxContent",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let { CollectionSlot: t } = W3(), n = r6(), r = Tt(!1, 10);
		return (i, a) => (F(), s(V(t), null, {
			default: U(() => [p(V(X), {
				role: "listbox",
				as: e.as,
				"as-child": e.asChild,
				tabindex: V(n).focusable.value ? V(n).highlightedElement.value ? "-1" : "0" : "-1",
				"aria-orientation": V(n).orientation.value,
				"aria-multiselectable": !!V(n).multiple.value,
				"data-orientation": V(n).orientation.value,
				onMousedown: a[0] ||= Te((e) => r.value = !0, ["left"]),
				onFocus: a[1] ||= (e) => {
					V(r) || V(n).onEnter(e);
				},
				onKeydown: [
					a[2] ||= Ce((e) => {
						(V(n).orientation.value !== "vertical" || e.key !== "ArrowLeft" && e.key !== "ArrowRight") && (V(n).orientation.value !== "horizontal" || e.key !== "ArrowUp" && e.key !== "ArrowDown") && (e.preventDefault(), V(n).focusable.value && V(n).onKeydownNavigation(e));
					}, [
						"down",
						"up",
						"left",
						"right",
						"home",
						"end"
					]),
					Ce(V(n).onKeydownEnter, ["enter"]),
					V(n).onKeydownTypeAhead
				]
			}, {
				default: U(() => [R(i.$slots, "default")]),
				_: 3
			}, 8, [
				"as",
				"as-child",
				"tabindex",
				"aria-orientation",
				"aria-multiselectable",
				"data-orientation",
				"onKeydown"
			])]),
			_: 3
		}));
	}
}), l6 = /* @__PURE__ */ h({
	__name: "ListboxFilter",
	props: {
		modelValue: {
			type: String,
			required: !1
		},
		autoFocus: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "input"
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = Kt(n, "modelValue", t, {
			defaultValue: "",
			passive: n.modelValue === void 0
		}), i = r6(), { primitiveElement: a, currentElement: c } = C4(), l = o(() => n.disabled || i.disabled.value || !1), u = I();
		be(() => u.value = i.highlightedElement.value?.id), N(() => {
			i.focusable.value = !1, setTimeout(() => {
				n.autoFocus && c.value?.focus();
			}, 1);
		}), P(() => {
			i.focusable.value = !0;
		});
		let { isComposing: d, shouldDeferInput: f, handleCompositionStart: p, handleCompositionUpdate: m, handleCompositionEnd: h } = P2((e) => {
			r.value = e.target.value, i.onCompositionEnd(), i.highlightFirstItem();
		});
		function g() {
			i.onCompositionStart(), p();
		}
		function _(e) {
			f.value || (r.value = e.target.value, i.highlightFirstItem());
		}
		function v(e) {
			d.value || (e.preventDefault(), i.onKeydownNavigation(e));
		}
		function y(e) {
			d.value || i.onKeydownEnter(e);
		}
		return (t, n) => (F(), s(V(X), {
			ref_key: "primitiveElement",
			ref: a,
			as: e.as,
			"as-child": e.asChild,
			value: V(r),
			disabled: l.value ? "" : void 0,
			"data-disabled": l.value ? "" : void 0,
			"aria-disabled": l.value ?? void 0,
			"aria-activedescendant": u.value,
			type: "text",
			onKeydown: [Ce(v, [
				"down",
				"up",
				"home",
				"end"
			]), Ce(y, ["enter"])],
			onInput: _,
			onCompositionstart: g,
			onCompositionupdate: V(m),
			onCompositionend: V(h)
		}, {
			default: U(() => [R(t.$slots, "default", { modelValue: V(r) })]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"value",
			"disabled",
			"data-disabled",
			"aria-disabled",
			"aria-activedescendant",
			"onCompositionupdate",
			"onCompositionend"
		]));
	}
}), [u6, d6] = /*#__PURE__*/ J("ListboxGroup"), f6 = /* @__PURE__ */ h({
	__name: "ListboxGroup",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = u4(void 0, "reka-listbox-group");
		return d6({ id: n }), (e, r) => (F(), s(V(X), O({ role: "group" }, t, { "aria-labelledby": V(n) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["aria-labelledby"]));
	}
}), p6 = "listbox.select", [m6, h6] = /*#__PURE__*/ J("ListboxItem"), g6 = /* @__PURE__ */ h({
	__name: "ListboxItem",
	props: {
		value: {
			type: null,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = u4(void 0, "reka-listbox-item"), { CollectionItem: a } = W3(), { forwardRef: c, currentElement: l } = Y(), u = r6(), d = o(() => l.value != null && l.value === u.highlightedElement.value), f = o(() => J3(u.modelValue.value, n.value, u.by)), m = o(() => u.disabled.value || n.disabled);
		async function h(e) {
			r("select", e), e?.defaultPrevented || !m.value && e && (u.onValueChange(n.value), u.changeHighlight(l.value));
		}
		function g(e) {
			J1(p6, h, {
				originalEvent: e,
				value: n.value
			});
		}
		return h6({ isSelected: f }), (t, n) => (F(), s(V(a), { value: e.value }, {
			default: U(() => [we([
				d.value,
				f.value,
				m.value,
				V(u).focusable.value,
				...Object.entries(t.$attrs).flat()
			], () => p(V(X), O({ id: V(i) }, t.$attrs, {
				ref: V(c),
				role: "option",
				tabindex: V(u).focusable.value ? d.value ? "0" : "-1" : -1,
				"aria-selected": f.value,
				as: e.as,
				"as-child": e.asChild,
				disabled: m.value ? "" : void 0,
				"data-disabled": m.value ? "" : void 0,
				"data-highlighted": d.value ? "" : void 0,
				"data-state": f.value ? "checked" : "unchecked",
				onClick: g,
				onKeydown: Ce(Te(g, ["prevent"]), ["space"]),
				onPointermove: n[0] ||= () => {
					V(u).highlightedElement.value !== V(l) && V(u).highlightOnHover.value && V(u).changeHighlight(V(l), !1, !1);
				}
			}), {
				default: U(() => [R(t.$slots, "default", { selected: f.value })]),
				_: 3
			}, 16, [
				"id",
				"tabindex",
				"aria-selected",
				"as",
				"as-child",
				"disabled",
				"data-disabled",
				"data-highlighted",
				"data-state",
				"onKeydown"
			]), n, 1)]),
			_: 3
		}, 8, ["value"]));
	}
}), _6 = /* @__PURE__ */ h({
	__name: "ListboxItemIndicator",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let { forwardRef: t } = Y(), n = m6();
		return (r, i) => (F(), s(V(b4), { present: e.forceMount || V(n).isSelected.value }, {
			default: U(() => [p(V(X), {
				ref: V(t),
				"aria-hidden": "true",
				"data-state": V(n).isSelected.value ? "checked" : "unchecked",
				as: e.as,
				"as-child": e.asChild
			}, {
				default: U(() => [R(r.$slots, "default")]),
				_: 3
			}, 8, [
				"data-state",
				"as",
				"as-child"
			])]),
			_: 3
		}, 8, ["present"]));
	}
}), [v6, y6] = /*#__PURE__*/ J("PopperRoot"), b6 = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "PopperRoot",
	setup(e) {
		let t = I();
		return y6({
			anchor: t,
			onAnchorChange: (e) => t.value = e
		}), (e, t) => R(e.$slots, "default");
	}
}), x6 = /* @__PURE__ */ h({
	__name: "PopperAnchor",
	props: {
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, { forwardRef: n, currentElement: r } = Y(), i = v6();
		return ye(() => {
			i.onAnchorChange(t.reference ?? r.value);
		}), (t, r) => (F(), s(V(X), {
			ref: V(n),
			as: e.as,
			"as-child": e.asChild
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, ["as", "as-child"]));
	}
}), S6 = {
	key: 0,
	d: "M0 0L6 6L12 0"
}, C6 = {
	key: 1,
	d: "M0 0L4.58579 4.58579C5.36683 5.36683 6.63316 5.36684 7.41421 4.58579L12 0"
}, w6 = /* @__PURE__ */ h({
	__name: "Arrow",
	props: {
		width: {
			type: Number,
			required: !1,
			default: 10
		},
		height: {
			type: Number,
			required: !1,
			default: 5
		},
		rounded: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "svg"
		}
	},
	setup(e) {
		let t = e;
		return Y(), (n, r) => (F(), s(V(X), O(t, {
			width: e.width,
			height: e.height,
			viewBox: e.asChild ? void 0 : "0 0 12 6",
			preserveAspectRatio: e.asChild ? void 0 : "none"
		}), {
			default: U(() => [R(n.$slots, "default", {}, () => [e.rounded ? (F(), l("path", C6)) : (F(), l("path", S6))])]),
			_: 3
		}, 16, [
			"width",
			"height",
			"viewBox",
			"preserveAspectRatio"
		]));
	}
});
function T6(e) {
	return e !== null;
}
function E6(e) {
	return {
		name: "transformOrigin",
		options: e,
		fn(t) {
			let { placement: n, rects: r, middlewareData: i } = t, a = i.arrow?.centerOffset !== 0, o = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, l] = D6(n), u = {
				start: e.dir === "rtl" ? "100%" : "0%",
				center: "50%",
				end: e.dir === "rtl" ? "0%" : "100%"
			}[l], d = {
				start: "0%",
				center: "50%",
				end: "100%"
			}[l], f = (i.arrow?.x ?? 0) + o / 2, p = (i.arrow?.y ?? 0) + s / 2, m = "", h = "";
			return c === "bottom" ? (m = a ? u : `${f}px`, h = `${-s}px`) : c === "top" ? (m = a ? u : `${f}px`, h = `${r.floating.height + s}px`) : c === "right" ? (m = `${-s}px`, h = a ? d : `${p}px`) : c === "left" && (m = `${r.floating.width + s}px`, h = a ? d : `${p}px`), { data: {
				x: m,
				y: h
			} };
		}
	};
}
function D6(e) {
	let [t, n = "center"] = e.split("-");
	return [t, n];
}
var O6 = [
	"top",
	"right",
	"bottom",
	"left"
], k6 = Math.min, A6 = Math.max, j6 = Math.round, M6 = Math.floor, N6 = (e) => ({
	x: e,
	y: e
}), P6 = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function F6(e, t, n) {
	return A6(e, k6(t, n));
}
function I6(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function L6(e) {
	return e.split("-")[0];
}
function R6(e) {
	return e.split("-")[1];
}
function z6(e) {
	return e === "x" ? "y" : "x";
}
function B6(e) {
	return e === "y" ? "height" : "width";
}
function V6(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function H6(e) {
	return z6(V6(e));
}
function U6(e, t, n) {
	n === void 0 && (n = !1);
	let r = R6(e), i = H6(e), a = B6(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = Q6(o)), [o, Q6(o)];
}
function W6(e) {
	let t = Q6(e);
	return [
		G6(e),
		t,
		G6(t)
	];
}
function G6(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var K6 = ["left", "right"], q6 = ["right", "left"], J6 = ["top", "bottom"], Y6 = ["bottom", "top"];
function X6(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? q6 : K6 : t ? K6 : q6;
		case "left":
		case "right": return t ? J6 : Y6;
		default: return [];
	}
}
function Z6(e, t, n, r) {
	let i = R6(e), a = X6(L6(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(G6)))), a;
}
function Q6(e) {
	let t = L6(e);
	return P6[t] + e.slice(t.length);
}
function $6(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function eb(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : $6(e);
}
function tb(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
function nb(e, t, n) {
	let { reference: r, floating: i } = e, a = V6(t), o = H6(t), s = B6(o), c = L6(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	let m = R6(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function rb(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = I6(t, e), p = eb(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = tb(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = tb(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var ib = 50, ab = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: rb
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = nb(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < ib && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = nb(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, ob = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = I6(e, t) || {};
		if (l == null) return {};
		let d = eb(u), f = {
			x: n,
			y: r
		}, p = H6(i), m = B6(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l)), C = S ? S[y] : 0;
		C && await (o.isElement == null ? void 0 : o.isElement(S)) || (C = s.floating[y] || a.floating[m]);
		let w = b / 2 - x / 2, T = C / 2 - h[m] / 2 - 1, E = k6(d[_], T), D = k6(d[v], T), O = C - h[m] - D, k = C / 2 - h[m] / 2 + w, A = F6(E, k, O), j = !c.arrow && R6(i) != null && k !== A && a.reference[m] / 2 - (k < E ? E : D) - h[m] / 2 < 0, M = j ? k < E ? k - E : k - O : 0;
		return {
			[p]: f[p] + M,
			data: {
				[p]: A,
				centerOffset: k - A - M,
				...j && { alignmentOffset: M }
			},
			reset: j
		};
	}
}), sb = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = I6(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = L6(r), _ = V6(o), v = L6(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [Q6(o)] : W6(o)), x = p !== "none";
			!d && x && b.push(...Z6(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = U6(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === V6(t) || T.every((e) => V6(e.placement) !== _ || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: T
					},
					reset: { placement: t }
				};
				let n = T.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = T.filter((e) => {
							if (x) {
								let t = V6(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement": n = o;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
};
function cb(e, t) {
	return {
		top: e.top - t.height,
		right: e.right - t.width,
		bottom: e.bottom - t.height,
		left: e.left - t.width
	};
}
function lb(e) {
	return O6.some((t) => e[t] >= 0);
}
var ub = function(e) {
	return e === void 0 && (e = {}), {
		name: "hide",
		options: e,
		async fn(t) {
			let { rects: n, platform: r } = t, { strategy: i = "referenceHidden", ...a } = I6(e, t);
			switch (i) {
				case "referenceHidden": {
					let e = cb(await r.detectOverflow(t, {
						...a,
						elementContext: "reference"
					}), n.reference);
					return { data: {
						referenceHiddenOffsets: e,
						referenceHidden: lb(e)
					} };
				}
				case "escaped": {
					let e = cb(await r.detectOverflow(t, {
						...a,
						altBoundary: !0
					}), n.floating);
					return { data: {
						escapedOffsets: e,
						escaped: lb(e)
					} };
				}
				default: return {};
			}
		}
	};
}, db = /*#__PURE__*/ new Set(["left", "top"]);
async function fb(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = L6(n), s = R6(n), c = V6(n) === "y", l = db.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = I6(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var pb = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await fb(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, mb = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = I6(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = V6(i), p = z6(f), m = u[p], h = u[f], g = (e, t) => F6(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
			o && (m = g(p, m)), s && (h = g(f, h));
			let _ = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				..._,
				data: {
					x: _.x - n,
					y: _.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
}, hb = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = I6(e, t), u = {
				x: n,
				y: r
			}, d = V6(i), f = z6(d), p = u[f], m = u[d], h = I6(s, t), g = typeof h == "number" ? {
				mainAxis: h,
				crossAxis: 0
			} : {
				mainAxis: h.mainAxis ?? 0,
				crossAxis: h.crossAxis ?? 0
			};
			if (c) {
				let e = f === "y" ? "height" : "width", t = a.reference[f] - a.floating[e] + g.mainAxis, n = a.reference[f] + a.reference[e] - g.mainAxis;
				p < t ? p = t : p > n && (p = n);
			}
			if (l) {
				let e = f === "y" ? "width" : "height", t = db.has(L6(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, gb = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = I6(e, t), c = await i.detectOverflow(t, s), l = L6(n), u = R6(n), d = V6(n) === "y", { width: f, height: p } = r.floating, m, h;
			l === "top" || l === "bottom" ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = k6(p - c[m], g), y = k6(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * A6(c.left, c.right) : S = p - 2 * A6(c.top, c.bottom)), await o({
				...t,
				availableWidth: C,
				availableHeight: S
			});
			let w = await i.getDimensions(a.floating);
			return f !== w.width || p !== w.height ? { reset: { rects: !0 } } : {};
		}
	};
};
function _b() {
	return typeof window < "u";
}
function vb(e) {
	return xb(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function yb(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function bb(e) {
	return ((xb(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function xb(e) {
	return _b() ? e instanceof Node || e instanceof yb(e).Node : !1;
}
function Sb(e) {
	return _b() ? e instanceof Element || e instanceof yb(e).Element : !1;
}
function Cb(e) {
	return _b() ? e instanceof HTMLElement || e instanceof yb(e).HTMLElement : !1;
}
function wb(e) {
	return !_b() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof yb(e).ShadowRoot;
}
function Tb(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = Ib(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function Eb(e) {
	return /^(table|td|th)$/.test(vb(e));
}
function Db(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var Ob = /transform|translate|scale|rotate|perspective|filter/, kb = /paint|layout|strict|content/, Ab = (e) => !!e && e !== "none", jb;
function Mb(e) {
	let t = Sb(e) ? Ib(e) : e;
	return Ab(t.transform) || Ab(t.translate) || Ab(t.scale) || Ab(t.rotate) || Ab(t.perspective) || !Pb() && (Ab(t.backdropFilter) || Ab(t.filter)) || Ob.test(t.willChange || "") || kb.test(t.contain || "");
}
function Nb(e) {
	let t = Rb(e);
	for (; Cb(t) && !Fb(t);) {
		if (Mb(t)) return t;
		if (Db(t)) return null;
		t = Rb(t);
	}
	return null;
}
function Pb() {
	return jb ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), jb;
}
function Fb(e) {
	return /^(html|body|#document)$/.test(vb(e));
}
function Ib(e) {
	return yb(e).getComputedStyle(e);
}
function Lb(e) {
	return Sb(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function Rb(e) {
	if (vb(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || wb(e) && e.host || bb(e);
	return wb(t) ? t.host : t;
}
function zb(e) {
	let t = Rb(e);
	return Fb(t) ? (e.ownerDocument || e).body : Cb(t) && Tb(t) ? t : zb(t);
}
function Bb(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = zb(e), i = r === e.ownerDocument?.body, a = yb(r);
	if (i) {
		let e = Vb(a);
		return t.concat(a, a.visualViewport || [], Tb(r) ? r : [], e && n ? Bb(e) : []);
	}
	return t.concat(r, Bb(r, [], n));
}
function Vb(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Hb(e) {
	let t = Ib(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = Cb(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = j6(n) !== a || j6(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function Ub(e) {
	return Sb(e) ? e : e.contextElement;
}
function Wb(e) {
	let t = Ub(e);
	if (!Cb(t)) return N6(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = Hb(t), o = (a ? j6(n.width) : n.width) / r, s = (a ? j6(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var Gb = /*#__PURE__*/ N6(0);
function Kb(e) {
	let t = yb(e);
	return !Pb() || !t.visualViewport ? Gb : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function qb(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === yb(e);
}
function Jb(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = Ub(e), o = N6(1);
	t && (r ? Sb(r) && (o = Wb(r)) : o = Wb(e));
	let s = qb(a, n, r) ? Kb(a) : N6(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = yb(a), t = Sb(r) ? yb(r) : r, n = e, i = Vb(n);
		for (; i && t !== n;) {
			let e = Wb(i), t = i.getBoundingClientRect(), r = Ib(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = yb(i), i = Vb(n);
		}
	}
	return tb({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function Yb(e, t) {
	let n = Lb(e).scrollLeft;
	return t ? t.left + n : Jb(bb(e)).left + n;
}
function Xb(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - Yb(e, n),
		y: n.top + t.scrollTop
	};
}
function Zb(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = bb(r), s = t ? Db(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = N6(1), u = N6(0), d = Cb(r);
	if ((d || !a) && ((vb(r) !== "body" || Tb(o)) && (c = Lb(r)), d)) {
		let e = Jb(r);
		l = Wb(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? Xb(o, c) : N6(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function Qb(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function $b(e) {
	let t = Lb(e), n = e.ownerDocument.body, r = A6(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = A6(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + Yb(e), o = -t.scrollTop;
	return Ib(n).direction === "rtl" && (a += A6(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var e8 = 25;
function t8(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = yb(e), a = bb(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !Pb() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (Yb(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= e8 && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function n8(e, t) {
	let n = Jb(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = Wb(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function r8(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = t8(e, n, t);
	else if (t === "document") r = $b(bb(e));
	else if (Sb(t)) r = n8(t, n);
	else {
		let n = Kb(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return tb(r);
}
function i8(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = Bb(e, [], !1).filter((e) => Sb(e) && vb(e) !== "body"), i = null, a = Ib(e).position === "fixed", o = a ? Rb(e) : e;
	for (; Sb(o) && !Fb(o);) {
		let e = Ib(o), t = Mb(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = Rb(o);
	}
	return t.set(e, r), r;
}
function a8(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? Db(t) ? [] : i8(t, this._c) : [].concat(n), r], o = r8(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = r8(t, a[e], i);
		s = A6(n.top, s), c = k6(n.right, c), l = k6(n.bottom, l), u = A6(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function o8(e) {
	let { width: t, height: n } = Hb(e);
	return {
		width: t,
		height: n
	};
}
function s8(e, t, n) {
	let r = Cb(t), i = bb(t), a = n === "fixed", o = Jb(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = N6(0);
	if ((r || !a) && ((vb(t) !== "body" || Tb(i)) && (s = Lb(t)), r)) {
		let e = Jb(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = Yb(i));
	let l = i && !r && !a ? Xb(i, s) : N6(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function c8(e) {
	return Ib(e).position === "static";
}
function l8(e, t) {
	if (!Cb(e) || Ib(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return bb(e) === n && (n = n.ownerDocument.body), n;
}
function u8(e, t) {
	let n = yb(e);
	if (Db(e)) return n;
	if (!Cb(e)) {
		let t = Rb(e);
		for (; t && !Fb(t);) {
			if (Sb(t) && !c8(t)) return t;
			t = Rb(t);
		}
		return n;
	}
	let r = l8(e, t);
	for (; r && Eb(r) && c8(r);) r = l8(r, t);
	return r && Fb(r) && c8(r) && !Mb(r) ? n : r || Nb(e) || n;
}
var d8 = async function(e) {
	let t = this.getOffsetParent || u8, n = await (0, this.getDimensions)(e.floating);
	return {
		reference: s8(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: n.width,
			height: n.height
		}
	};
};
function f8(e) {
	return Ib(e).direction === "rtl";
}
var p8 = {
	convertOffsetParentRelativeRectToViewportRelativeRect: Zb,
	getDocumentElement: bb,
	getClippingRect: a8,
	getOffsetParent: u8,
	getElementRects: d8,
	getClientRects: Qb,
	getDimensions: o8,
	getScale: Wb,
	isElement: Sb,
	isRTL: f8
};
function m8(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function h8(e, t, n) {
	let r = null, i, a = bb(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = M6(d), h = M6(a.clientWidth - (u + f)), g = M6(a.clientHeight - (d + p)), _ = M6(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: A6(0, k6(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!m8(l, e.getBoundingClientRect())) return s();
			if (n !== c) {
				if (!y) return s();
				n ? s(!1, n) : i = setTimeout(() => {
					s(!1, 1e-7);
				}, 1e3);
			}
			y = !1;
		}
		try {
			r = new IntersectionObserver(b, {
				...v,
				root: a.ownerDocument
			});
		} catch {
			r = new IntersectionObserver(b, v);
		}
		r.observe(e);
	}
	let c = yb(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function g8(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = Ub(e), u = i || a ? [...l ? Bb(l) : [], ...t ? Bb(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? h8(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? Jb(e) : null;
	c && g();
	function g() {
		let t = Jb(e);
		h && !m8(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var _8 = pb, v8 = mb, y8 = sb, b8 = gb, x8 = ub, S8 = ob, C8 = hb, w8 = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...p8,
		...i.platform,
		_c: r
	};
	return ab(e, t, {
		...i,
		platform: a
	});
};
function T8(e) {
	return typeof e == "object" && !!e && "$el" in e;
}
function E8(e) {
	if (T8(e)) {
		let t = e.$el;
		return xb(t) && vb(t) === "#comment" ? null : t;
	}
	return e;
}
function D8(e) {
	return {
		name: "arrow",
		options: e,
		fn(t) {
			let n = E8(B(e.element));
			return n == null ? {} : S8({
				element: n,
				padding: e.padding
			}).fn(t);
		}
	};
}
function O8(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function k8(e, t) {
	let n = O8(e);
	return Math.round(t * n) / n;
}
function A8(e, t, n) {
	n === void 0 && (n = {});
	let r = n.whileElementsMounted, i = o(() => B(n.open) ?? !0), a = o(() => B(n.middleware)), s = o(() => B(n.placement) ?? "bottom"), c = o(() => B(n.strategy) ?? "absolute"), l = o(() => B(n.transform) ?? !0), u = o(() => E8(e.value)), d = o(() => E8(t.value)), f = I(0), p = I(0), m = I(c.value), h = I(s.value), g = ce({}), _ = I(!1), y = o(() => {
		let e = {
			position: m.value,
			left: "0",
			top: "0"
		};
		if (!d.value) return e;
		let t = k8(d.value, f.value), n = k8(d.value, p.value);
		return l.value ? {
			...e,
			transform: "translate(" + t + "px, " + n + "px)",
			...O8(d.value) >= 1.5 && { willChange: "transform" }
		} : {
			position: m.value,
			left: t + "px",
			top: n + "px"
		};
	}), b;
	function x() {
		if (u.value == null || d.value == null) return;
		let e = i.value;
		w8(u.value, d.value, {
			middleware: a.value,
			placement: s.value,
			strategy: c.value
		}).then((t) => {
			f.value = t.x, p.value = t.y, m.value = t.strategy, h.value = t.placement, g.value = t.middlewareData, _.value = e !== !1;
		});
	}
	function S() {
		typeof b == "function" && (b(), b = void 0);
	}
	function C() {
		S(), r === void 0 ? x() : u.value != null && d.value != null && (b = r(u.value, d.value, x));
	}
	function w() {
		i.value || (_.value = !1);
	}
	return H([
		a,
		s,
		c,
		i
	], x, { flush: "sync" }), H([u, d], C, { flush: "sync" }), H(i, w, { flush: "sync" }), v() && te(S), {
		x: se(f),
		y: se(p),
		strategy: se(m),
		placement: se(h),
		middlewareData: se(g),
		isPositioned: se(_),
		floatingStyles: y,
		update: x
	};
}
var j8 = ["dir"], M8 = {
	side: "bottom",
	sideOffset: 0,
	sideFlip: !0,
	align: "center",
	alignOffset: 0,
	alignFlip: !0,
	arrowPadding: 0,
	hideShiftedArrow: !0,
	avoidCollisions: !0,
	collisionBoundary: () => [],
	collisionPadding: 0,
	sticky: "partial",
	hideWhenDetached: !1,
	positionStrategy: "fixed",
	updatePositionStrategy: "optimized",
	prioritizePosition: !1
}, [N8, P8] = /*#__PURE__*/ J("PopperContent"), F8 = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "PopperContent",
	props: /* @__PURE__ */ E({
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	}, { ...M8 }),
	emits: ["placed"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = v6(), { forwardRef: a, currentElement: c } = Y(), u = I2(o(() => n.dir)), d = I(), f = I(), { width: p, height: m } = p4(f), h = o(() => n.side + (n.align === "center" ? "" : `-${n.align}`)), g = o(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
			top: 0,
			right: 0,
			bottom: 0,
			left: 0,
			...n.collisionPadding
		}), _ = o(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), v = o(() => ({
			padding: g.value,
			boundary: _.value.filter(T6),
			altBoundary: _.value.length > 0
		})), y = o(() => ({
			mainAxis: n.sideFlip,
			crossAxis: n.alignFlip
		})), b = o(() => [
			_8({
				mainAxis: n.sideOffset + m.value,
				alignmentAxis: n.alignOffset
			}),
			n.prioritizePosition && n.avoidCollisions && y8({
				...v.value,
				...y.value
			}),
			n.avoidCollisions && v8({
				mainAxis: !0,
				crossAxis: !!n.prioritizePosition,
				limiter: n.sticky === "partial" ? C8() : void 0,
				...v.value
			}),
			!n.prioritizePosition && n.avoidCollisions && y8({
				...v.value,
				...y.value
			}),
			b8({
				...v.value,
				apply: ({ elements: e, rects: t, availableWidth: n, availableHeight: r }) => {
					let { width: i, height: a } = t.reference, o = e.floating.style;
					o.setProperty("--reka-popper-available-width", `${n}px`), o.setProperty("--reka-popper-available-height", `${r}px`), o.setProperty("--reka-popper-anchor-width", `${i}px`), o.setProperty("--reka-popper-anchor-height", `${a}px`);
				}
			}),
			f.value && D8({
				element: f.value,
				padding: n.arrowPadding
			}),
			E6({
				arrowWidth: p.value,
				arrowHeight: m.value,
				dir: u.value
			}),
			n.hideWhenDetached && x8({
				strategy: "referenceHidden",
				...v.value
			})
		]), { floatingStyles: x, placement: S, isPositioned: C, middlewareData: w, update: T } = A8(o(() => n.reference ?? i.anchor.value), d, {
			strategy: n.positionStrategy,
			placement: h,
			whileElementsMounted: (...e) => g8(...e, {
				layoutShift: !n.disableUpdateOnLayoutShift,
				animationFrame: n.updatePositionStrategy === "always"
			}),
			middleware: b
		}), E = o(() => D6(S.value)[0]), D = o(() => D6(S.value)[1]);
		ye(() => {
			C.value && r("placed");
		});
		let k = o(() => {
			let e = w.value.arrow?.centerOffset !== 0;
			return n.hideShiftedArrow && e;
		}), A = I("");
		return ve(() => {
			c.value && (A.value = window.getComputedStyle(c.value).zIndex);
		}), P8({
			placedSide: E,
			onArrowChange: (e) => f.value = e,
			arrowX: o(() => w.value.arrow?.x ?? 0),
			arrowY: o(() => w.value.arrow?.y ?? 0),
			shouldHideArrow: k
		}), (e, t) => (F(), l("div", {
			ref_key: "floatingRef",
			ref: d,
			"data-reka-popper-content-wrapper": "",
			dir: V(u),
			style: M({
				...V(x),
				transform: V(C) ? V(x).transform : "translate(0, -200%)",
				minWidth: "max-content",
				zIndex: A.value,
				"--reka-popper-transform-origin": [V(w).transformOrigin?.x, V(w).transformOrigin?.y].join(" "),
				...V(w).hide?.referenceHidden && {
					visibility: "hidden",
					pointerEvents: "none"
				}
			})
		}, [n.memoDependencies ? we([
			n.asChild,
			n.as,
			E.value,
			D.value,
			V(C),
			...Object.values(e.$attrs),
			...n.memoDependencies
		], () => (F(), s(V(X), O({
			key: 0,
			ref: V(a)
		}, e.$attrs, {
			"as-child": n.asChild,
			as: n.as,
			"data-side": E.value,
			"data-align": D.value,
			style: { animation: V(C) ? void 0 : "none" }
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, [
			"as-child",
			"as",
			"data-side",
			"data-align",
			"style"
		])), t, 0) : (F(), s(V(X), O({
			key: 1,
			ref: V(a)
		}, e.$attrs, {
			"as-child": n.asChild,
			as: n.as,
			"data-side": E.value,
			"data-align": D.value,
			dir: V(u),
			style: { animation: V(C) ? void 0 : "none" }
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, [
			"as-child",
			"as",
			"data-side",
			"data-align",
			"dir",
			"style"
		]))], 12, j8));
	}
}), I8 = {
	top: "bottom",
	right: "left",
	bottom: "top",
	left: "right"
}, L8 = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "PopperArrow",
	props: {
		width: {
			type: Number,
			required: !1
		},
		height: {
			type: Number,
			required: !1
		},
		rounded: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "svg"
		}
	},
	setup(e) {
		let { forwardRef: t } = Y(), n = N8(), r = o(() => I8[n.placedSide.value]);
		return (i, a) => (F(), l("span", {
			ref: (e) => {
				V(n).onArrowChange(e ?? void 0);
			},
			style: M({
				position: "absolute",
				left: V(n).arrowX?.value ? `${V(n).arrowX?.value}px` : void 0,
				top: V(n).arrowY?.value ? `${V(n).arrowY?.value}px` : void 0,
				[r.value]: 0,
				transformOrigin: {
					top: "",
					right: "0 0",
					bottom: "center 0",
					left: "100% 0"
				}[V(n).placedSide.value],
				transform: {
					top: "translateY(100%)",
					right: "translateY(50%) rotate(90deg) translateX(-50%)",
					bottom: "rotate(180deg)",
					left: "translateY(50%) rotate(-90deg) translateX(50%)"
				}[V(n).placedSide.value],
				visibility: V(n).shouldHideArrow.value ? "hidden" : void 0
			})
		}, [p(w6, O(i.$attrs, {
			ref: V(t),
			style: { display: "block" },
			as: e.as,
			"as-child": e.asChild,
			rounded: e.rounded,
			width: e.width,
			height: e.height
		}), {
			default: U(() => [R(i.$slots, "default")]),
			_: 3
		}, 16, [
			"as",
			"as-child",
			"rounded",
			"width",
			"height"
		])], 4));
	}
});
function R8(e) {
	let t = I("inline"), n = I(!1), r = I(), i = o(() => t.value === "popper" && !n.value), a;
	o6({
		suppressHighlightScroll: i,
		onHighlightScrollRequest(e) {
			a = e;
		}
	});
	function s(e, i) {
		(r.value !== e || t.value !== i) && (n.value = !1, a = void 0), r.value = e, t.value = i;
	}
	function c(i) {
		if (r.value !== i || t.value !== "popper" || n.value) return;
		n.value = !0;
		let o = a;
		a = void 0, e.value && o?.();
	}
	function l(e) {
		r.value === e && (r.value = void 0, t.value = "inline", n.value = !1, a = void 0);
	}
	return {
		onContentPositionChange: s,
		onContentPlaced: c,
		onContentUnmount: l
	};
}
var [z8, B8] = /*#__PURE__*/ J("ComboboxRoot"), V8 = /* @__PURE__ */ h({
	__name: "ComboboxRoot",
	props: {
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			required: !1
		},
		resetSearchTermOnBlur: {
			type: Boolean,
			required: !1,
			default: !0
		},
		resetSearchTermOnSelect: {
			type: Boolean,
			required: !1,
			default: !0
		},
		openOnFocus: {
			type: Boolean,
			required: !1,
			default: !1
		},
		openOnClick: {
			type: Boolean,
			required: !1,
			default: !1
		},
		ignoreFilter: {
			type: Boolean,
			required: !1
		},
		resetModelValueOnClear: {
			type: Boolean,
			required: !1,
			default: !1
		},
		unmountOnHide: {
			type: Boolean,
			required: !1,
			default: !0
		},
		modelValue: {
			type: null,
			required: !1
		},
		defaultValue: {
			type: null,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		highlightOnHover: {
			type: Boolean,
			required: !1,
			default: !0
		},
		loop: {
			type: Boolean,
			required: !1
		},
		by: {
			type: [String, Function],
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"update:modelValue",
		"highlight",
		"update:open"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, { primitiveElement: a, currentElement: c } = C4(), { multiple: l, disabled: u, ignoreFilter: d, resetSearchTermOnSelect: f, openOnFocus: m, openOnClick: h, dir: g, resetModelValueOnClear: v, highlightOnHover: y, loop: b, unmountOnHide: x } = fe(r), S = I2(g), w = Kt(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? (l.value ? [] : void 0),
			passive: r.modelValue === void 0,
			deep: !0
		}), T = Kt(r, "open", i, {
			defaultValue: r.defaultOpen,
			passive: r.open === void 0
		});
		async function E(e) {
			T.value = e, L.value = "", e ? (await k(), a.value?.highlightSelected(), A.value = !0, M.value?.focus()) : (A.value = !1, setTimeout(() => {
				!e && r.resetSearchTermOnBlur && D.trigger();
			}, 1));
		}
		let D = it(), A = I(!1), j = I(!1), M = I(), ee = I(), te = o(() => a.value?.highlightedElement ?? void 0), P = R8(T), ne = I(/* @__PURE__ */ new Map()), re = I(/* @__PURE__ */ new Map()), { contains: ie } = R2({ sensitivity: "base" }), L = I(""), ae = o((e) => {
			if (!L.value || r.ignoreFilter || j.value) return {
				count: ne.value.size,
				items: e?.items ?? /* @__PURE__ */ new Map(),
				groups: e?.groups ?? new Set(re.value.keys())
			};
			let t = 0, n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
			for (let [e, r] of ne.value) {
				let i = ie(r, L.value);
				n.set(e, +!!i), i && t++;
			}
			for (let [e, t] of re.value) for (let r of t) if (n.get(r) > 0) {
				i.add(e);
				break;
			}
			return {
				count: t,
				items: n,
				groups: i
			};
		}), oe = _();
		return N(() => {
			oe?.exposed && (oe.exposed.highlightItem = a.value?.highlightItem, oe.exposed.highlightFirstItem = a.value?.highlightFirstItem, oe.exposed.highlightSelected = a.value?.highlightSelected);
		}), t({
			filtered: ae,
			highlightedElement: te,
			highlightItem: a.value?.highlightItem,
			highlightFirstItem: a.value?.highlightFirstItem,
			highlightSelected: a.value?.highlightSelected
		}), B8({
			modelValue: w,
			multiple: l,
			disabled: u,
			open: T,
			onOpenChange: E,
			...P,
			contentId: "",
			isUserInputted: A,
			isVirtual: j,
			inputElement: M,
			highlightedElement: te,
			onInputElementChange: (e) => M.value = e,
			triggerElement: ee,
			onTriggerElementChange: (e) => ee.value = e,
			parentElement: c,
			resetSearchTermOnSelect: f,
			onResetSearchTerm: D.on,
			allItems: ne,
			allGroups: re,
			filterSearch: L,
			filterState: ae,
			ignoreFilter: d,
			openOnFocus: m,
			openOnClick: h,
			resetModelValueOnClear: v,
			unmountOnHide: x
		}), (t, n) => (F(), s(V(b6), null, {
			default: U(() => [p(V(s6), O({
				ref_key: "primitiveElement",
				ref: a
			}, t.$attrs, {
				modelValue: V(w),
				"onUpdate:modelValue": n[0] ||= (e) => C(w) ? w.value = e : null,
				style: { pointerEvents: V(T) ? "auto" : void 0 },
				as: e.as,
				"as-child": e.asChild,
				dir: V(S),
				multiple: V(l),
				name: e.name,
				required: e.required,
				disabled: V(u),
				"highlight-on-hover": V(y),
				loop: V(b),
				by: r.by,
				onHighlight: n[1] ||= (e) => i("highlight", e)
			}), {
				default: U(() => [R(t.$slots, "default", {
					open: V(T),
					modelValue: V(w)
				})]),
				_: 3
			}, 16, [
				"modelValue",
				"style",
				"as",
				"as-child",
				"dir",
				"multiple",
				"name",
				"required",
				"disabled",
				"highlight-on-hover",
				"loop",
				"by"
			])]),
			_: 3
		}));
	}
}), H8 = /* @__PURE__ */ h({
	__name: "ComboboxAnchor",
	props: {
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let { forwardRef: t } = Y();
		return (n, r) => (F(), s(V(x6), {
			"as-child": "",
			reference: e.reference
		}, {
			default: U(() => [p(V(X), O({
				ref: V(t),
				"as-child": e.asChild,
				as: e.as
			}, n.$attrs), {
				default: U(() => [R(n.$slots, "default")]),
				_: 3
			}, 16, ["as-child", "as"])]),
			_: 3
		}, 8, ["reference"]));
	}
}), [U8, W8] = /*#__PURE__*/ J("ComboboxContent"), G8 = /* @__PURE__ */ h({
	__name: "ComboboxContentImpl",
	props: {
		position: {
			type: String,
			required: !1,
			default: "inline"
		},
		bodyLock: {
			type: Boolean,
			required: !1
		},
		hideWhenEmpty: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, { position: i } = fe(n), a = z8(), c = Symbol("ComboboxContent");
		H(i, (e) => a.onContentPositionChange(c, e), { immediate: !0 });
		let l = o(() => a.ignoreFilter.value ? a.allItems.value.size === 0 : a.filterState.value.count === 0), { forwardRef: u, currentElement: d } = Y(), f = f0(n.present && n.bodyLock);
		H([() => n.present, () => n.bodyLock], ([e, t]) => f.value = e && t), B2(), c4(o(() => n.present ? a.parentElement.value : void 0));
		let m = U2(o(() => {
			if (n.position === "popper") {
				let { present: e, ...t } = n;
				return t;
			}
			return {};
		})), h = {
			boxSizing: "border-box",
			"--reka-combobox-content-transform-origin": "var(--reka-popper-transform-origin)",
			"--reka-combobox-content-available-width": "var(--reka-popper-available-width)",
			"--reka-combobox-content-available-height": "var(--reka-popper-available-height)",
			"--reka-combobox-trigger-width": "var(--reka-popper-anchor-width)",
			"--reka-combobox-trigger-height": "var(--reka-popper-anchor-height)"
		};
		W8({ position: i });
		let g = I(!1);
		N(() => {
			a.inputElement.value && (g.value = d.value.contains(a.inputElement.value), n.present && g.value && a.inputElement.value.focus());
		}), H(() => n.present, async (e, t) => {
			if (e || !t) return;
			let n = q1();
			n && d.value.contains(n) && (await k(), a.triggerElement.value?.focus());
		}), P(() => {
			a.onContentUnmount(c);
			let e = q1();
			g.value && (!e || e === document.body) && a.triggerElement.value?.focus();
		});
		function _(e) {
			if (a.parentElement.value?.contains(e)) return !0;
			let t = (e instanceof Element ? e.closest("label") : null)?.control;
			return !!t && !!a.parentElement.value?.contains(t);
		}
		let v = { placed: () => a.onContentPlaced(c) };
		return (t, o) => (F(), s(V(c6), { "as-child": "" }, {
			default: U(() => [p(V(o3), {
				"as-child": "",
				present: n.present,
				onMountAutoFocus: o[5] ||= Te(() => {}, ["prevent"]),
				onUnmountAutoFocus: o[6] ||= Te(() => {}, ["prevent"])
			}, {
				default: U(() => [p(V(G4), {
					"as-child": "",
					present: n.present,
					"disable-outside-pointer-events": e.disableOutsidePointerEvents,
					onDismiss: o[0] ||= (e) => V(a).onOpenChange(!1),
					onFocusOutside: o[1] ||= (e) => {
						_(e.target) && e.preventDefault(), r("focusOutside", e);
					},
					onInteractOutside: o[2] ||= (e) => r("interactOutside", e),
					onEscapeKeyDown: o[3] ||= (e) => r("escapeKeyDown", e),
					onPointerDownOutside: o[4] ||= (e) => {
						_(e.target) && e.preventDefault(), r("pointerDownOutside", e);
					}
				}, {
					default: U(() => [(F(), s(oe(V(i) === "popper" ? V(F8) : V(X)), O({
						...t.$attrs,
						...V(m)
					}, {
						id: V(a).contentId,
						ref: V(u),
						"memo-dependencies": V(i) === "popper" ? [V(a).filterSearch.value, V(a).filterState.value] : void 0,
						"data-state": V(a).open.value ? "open" : "closed",
						"data-empty": l.value ? "" : void 0,
						style: {
							display: n.hideWhenEmpty && l.value ? "none" : "flex",
							flexDirection: "column",
							outline: "none",
							...V(i) === "popper" ? h : {}
						}
					}, ue(V(i) === "popper" ? v : {})), {
						default: U(() => [R(t.$slots, "default")]),
						_: 3
					}, 16, [
						"id",
						"memo-dependencies",
						"data-state",
						"data-empty",
						"style"
					]))]),
					_: 3
				}, 8, ["present", "disable-outside-pointer-events"])]),
				_: 3
			}, 8, ["present"])]),
			_: 3
		}));
	}
}), K8 = /* @__PURE__ */ h({
	__name: "ComboboxContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		position: {
			type: String,
			required: !1
		},
		bodyLock: {
			type: Boolean,
			required: !1
		},
		hideWhenEmpty: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside"
	],
	setup(e, { emit: t }) {
		let n = W2(e, t), { forwardRef: r } = Y(), i = z8();
		return i.contentId ||= u4(void 0, "reka-combobox-content"), (t, a) => (F(), s(V(b4), {
			present: e.forceMount || V(i).open.value,
			"force-mount": e.forceMount || !V(i).unmountOnHide.value
		}, {
			default: U(({ present: e }) => [Se(p(G8, O({
				...V(n),
				...t.$attrs
			}, {
				ref: V(r),
				present: V(i).unmountOnHide.value || e
			}), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, ["present"]), [[_e, V(i).unmountOnHide.value || e]])]),
			_: 3
		}, 8, ["present", "force-mount"]));
	}
}), q8 = /* @__PURE__ */ h({
	__name: "ComboboxEmpty",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = z8(), r = o(() => n.ignoreFilter.value ? n.allItems.value.size === 0 : n.filterState.value.count === 0);
		return (e, n) => r.value ? (F(), s(V(X), j(O({ key: 0 }, t)), {
			default: U(() => [R(e.$slots, "default", {}, () => [n[0] ||= f("No options", -1)])]),
			_: 3
		}, 16)) : c("v-if", !0);
	}
}), [J8, Y8] = /*#__PURE__*/ J("ComboboxGroup"), X8 = /* @__PURE__ */ h({
	__name: "ComboboxGroup",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = u4(void 0, "reka-combobox-group"), r = z8(), i = o(() => r.ignoreFilter.value ? !0 : !r.filterSearch.value || r.filterState.value.groups.has(n)), a = Y8({
			id: n,
			labelId: ""
		});
		return N(() => {
			r.allGroups.value.has(n) || r.allGroups.value.set(n, /* @__PURE__ */ new Set());
		}), P(() => {
			r.allGroups.value.delete(n);
		}), (e, r) => (F(), s(V(f6), O({
			id: V(n),
			"aria-labelledby": V(a).labelId
		}, t, { hidden: !i.value || void 0 }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, [
			"id",
			"aria-labelledby",
			"hidden"
		]));
	}
}), Z8 = /* @__PURE__ */ h({
	__name: "ComboboxInput",
	props: {
		displayValue: {
			type: Function,
			required: !1
		},
		modelValue: {
			type: String,
			required: !1
		},
		autoFocus: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "input"
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = z8(), a = r6(), { primitiveElement: o, currentElement: c } = C4(), l = Kt(n, "modelValue", r, { passive: n.modelValue === void 0 });
		N(() => {
			c.value && i.onInputElementChange(c.value);
		});
		let { isComposing: u, shouldDeferInput: d, handleCompositionStart: f, handleCompositionUpdate: p, handleCompositionEnd: m } = P2((e) => {
			let t = e.target;
			t && g(t.value);
		});
		function h(e) {
			u.value || (e.preventDefault(), i.open.value || i.onOpenChange(!0));
		}
		function g(e) {
			i.open.value ? i.filterSearch.value = e : (i.onOpenChange(!0), k(() => {
				e && (i.filterSearch.value = e, a.highlightFirstItem());
			}));
		}
		function _(e) {
			d.value || g(e.target.value);
		}
		function v() {
			i.openOnFocus.value && !i.open.value && i.onOpenChange(!0);
		}
		function y(e) {
			if (!i.open.value) return;
			let t = e.relatedTarget;
			if (!t) return;
			let n = i.parentElement.value?.contains(t), r = document.getElementById(i.contentId)?.contains(t);
			!n && !r && requestAnimationFrame(() => {
				if (!i.open.value) return;
				let e = document.activeElement;
				!i.parentElement.value?.contains(e) && !document.getElementById(i.contentId)?.contains(e) && i.onOpenChange(!1);
			});
		}
		function b() {
			i.openOnClick.value && !i.open.value && i.onOpenChange(!0);
		}
		function x() {
			let e = i.modelValue.value;
			n.displayValue ? l.value = n.displayValue(e) : !i.multiple.value && e && !Array.isArray(e) ? typeof e == "object" ? l.value = "" : l.value = e.toString() : l.value = "", k(() => {
				l.value = l.value;
			});
		}
		return i.onResetSearchTerm(() => {
			x();
		}), H(i.modelValue, async () => {
			!i.isUserInputted.value && i.resetSearchTermOnSelect.value && x();
		}, {
			immediate: !0,
			deep: !0
		}), H(i.filterState, (e, t) => {
			!i.isVirtual.value && t.count === 0 && a.highlightFirstItem();
		}), (t, n) => (F(), s(V(l6), {
			ref_key: "primitiveElement",
			ref: o,
			modelValue: V(l),
			"onUpdate:modelValue": n[0] ||= (e) => C(l) ? l.value = e : null,
			as: e.as,
			"as-child": e.asChild,
			"auto-focus": e.autoFocus,
			disabled: e.disabled,
			"aria-expanded": V(i).open.value,
			"aria-controls": V(i).contentId,
			"aria-autocomplete": "list",
			role: "combobox",
			autocomplete: "off",
			onClick: b,
			onInput: _,
			onKeydown: Ce(h, ["down", "up"]),
			onFocus: v,
			onBlur: y,
			onCompositionstart: V(f),
			onCompositionupdate: V(p),
			onCompositionend: V(m)
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, [
			"modelValue",
			"as",
			"as-child",
			"auto-focus",
			"disabled",
			"aria-expanded",
			"aria-controls",
			"onCompositionstart",
			"onCompositionupdate",
			"onCompositionend"
		]));
	}
}), Q8 = /* @__PURE__ */ h({
	__name: "ComboboxItem",
	props: {
		textValue: {
			type: String,
			required: !1
		},
		value: {
			type: null,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = u4(void 0, "reka-combobox-item"), a = z8(), l = J8(null), { primitiveElement: u, currentElement: d } = C4();
		if (n.value === "") throw Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
		let p = o(() => {
			if (a.isVirtual.value || a.ignoreFilter.value || !a.filterSearch.value) return !0;
			{
				let e = a.filterState.value.items.get(i);
				return e === void 0 || e > 0;
			}
		});
		return N(() => {
			a.allItems.value.set(i, n.textValue || d.value.textContent || d.value.innerText);
			let e = l?.id;
			e && (a.allGroups.value.has(e) ? a.allGroups.value.get(e)?.add(i) : a.allGroups.value.set(e, /* @__PURE__ */ new Set([i])));
		}), P(() => {
			a.allItems.value.delete(i);
		}), (t, o) => p.value ? we([
			p.value,
			V(a).filterSearch.value,
			V(a).disabled.value,
			e.disabled,
			n.value,
			n.as,
			n.asChild,
			...Object.values(t.$attrs)
		], () => (F(), s(V(g6), O({ key: 0 }, n, {
			id: V(i),
			ref_key: "primitiveElement",
			ref: u,
			disabled: V(a).disabled.value || e.disabled,
			onSelect: o[0] ||= (t) => {
				r("select", t), t.defaultPrevented || (!V(a).multiple.value && !e.disabled && !V(a).disabled.value ? (t.preventDefault(), V(a).onOpenChange(!1), V(a).modelValue.value = n.value) : V(a).multiple.value && V(a).inputElement.value?.focus());
			}
		}), {
			default: U((n) => [R(t.$slots, "default", j(y(n)), () => [f(z(e.value), 1)])]),
			_: 3
		}, 16, ["id", "disabled"])), o, 1) : c("v-if", !0);
	}
}), $8 = /* @__PURE__ */ h({
	__name: "ComboboxItemIndicator",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(_6), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), ex = /* @__PURE__ */ h({
	__name: "ComboboxLabel",
	props: {
		for: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	setup(e) {
		let t = e;
		Y();
		let n = J8({
			id: "",
			labelId: ""
		});
		return n.labelId ||= u4(void 0, "reka-combobox-group-label"), (e, r) => (F(), s(V(X), O(t, { id: V(n).labelId }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), tx = /* @__PURE__ */ h({
	__name: "ComboboxPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(O3), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), nx = /* @__PURE__ */ h({
	__name: "ComboboxTrigger",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, { forwardRef: n, currentElement: r } = Y(), i = z8(), a = o(() => t.disabled || i.disabled.value || !1);
		return N(() => {
			r.value && i.onTriggerElementChange(r.value);
		}), (r, o) => (F(), s(V(X), O(t, {
			ref: V(n),
			type: e.as === "button" ? "button" : void 0,
			tabindex: "-1",
			"aria-label": "Show popup",
			"aria-haspopup": "listbox",
			"aria-expanded": V(i).open.value,
			"aria-controls": V(i).contentId,
			"data-state": V(i).open.value ? "open" : "closed",
			disabled: a.value,
			"data-disabled": a.value ? "" : void 0,
			"aria-disabled": a.value ?? void 0,
			onClick: o[0] ||= (e) => V(i).onOpenChange(!V(i).open.value)
		}), {
			default: U(() => [R(r.$slots, "default")]),
			_: 3
		}, 16, [
			"type",
			"aria-expanded",
			"aria-controls",
			"data-state",
			"disabled",
			"data-disabled",
			"aria-disabled"
		]));
	}
});
function rx(e) {
	let t = t0({ nonce: I() });
	return o(() => e?.value || t.nonce?.value);
}
var [ix, ax] = /*#__PURE__*/ J("AvatarRoot"), ox = /* @__PURE__ */ h({
	__name: "AvatarRoot",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		return Y(), ax({ imageLoadingStatus: I("idle") }), (t, n) => (F(), s(V(X), {
			"as-child": e.asChild,
			as: e.as
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"]));
	}
}), sx = /* @__PURE__ */ h({
	__name: "AvatarFallback",
	props: {
		delayMs: {
			type: Number,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = e, n = ix();
		Y();
		let r = I(t.delayMs === void 0);
		return ve((e) => {
			if (t.delayMs && ct) {
				let n = window.setTimeout(() => {
					r.value = !0;
				}, t.delayMs);
				e(() => {
					window.clearTimeout(n);
				});
			}
		}), (t, i) => r.value && V(n).imageLoadingStatus.value !== "loaded" ? (F(), s(V(X), {
			key: 0,
			"as-child": e.asChild,
			as: e.as
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"])) : c("v-if", !0);
	}
});
function cx(e, t) {
	return e ? t ? (e.src !== t && (e.src = t), e.complete && e.naturalWidth > 0 ? "loaded" : "loading") : "error" : "idle";
}
function lx(e, { referrerPolicy: t, crossOrigin: n } = {}) {
	let r = I(!1), i = I(null), a = o(() => r.value ? (!i.value && ct && (i.value = new window.Image()), i.value) : null), s = I(cx(a.value, e.value)), c = (e) => () => {
		r.value && (s.value = e);
	};
	return N(() => {
		r.value = !0, ve((r) => {
			let i = a.value;
			if (!i) return;
			s.value = cx(i, e.value);
			let o = c("loaded"), l = c("error");
			i.addEventListener("load", o), i.addEventListener("error", l), t?.value && (i.referrerPolicy = t.value), typeof n?.value == "string" && (i.crossOrigin = n.value), r(() => {
				i.removeEventListener("load", o), i.removeEventListener("error", l);
			});
		});
	}), P(() => {
		r.value = !1;
	}), s;
}
var ux = /* @__PURE__ */ h({
	__name: "AvatarImage",
	props: {
		src: {
			type: String,
			required: !0
		},
		referrerPolicy: {
			type: null,
			required: !1
		},
		crossOrigin: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "img"
		}
	},
	emits: ["loadingStatusChange"],
	setup(e, { emit: t }) {
		let n = e, r = t, { src: i, referrerPolicy: a, crossOrigin: o } = fe(n);
		Y();
		let c = ix(), l = lx(i, {
			referrerPolicy: a,
			crossOrigin: o
		});
		return H(l, (e) => {
			r("loadingStatusChange", e), e !== "idle" && (c.imageLoadingStatus.value = e);
		}, { immediate: !0 }), (t, n) => Se((F(), s(V(X), {
			role: "img",
			"as-child": e.asChild,
			as: e.as,
			src: V(i),
			referrerpolicy: V(a),
			crossorigin: V(o)
		}, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 8, [
			"as-child",
			"as",
			"src",
			"referrerpolicy",
			"crossorigin"
		])), [[_e, V(l) === "loaded"]]);
	}
});
function dx(e) {
	function t(t) {
		return Array.isArray(e.date.value) ? e.date.value.some((e) => w0(e, t)) : e.date.value ? w0(e.date.value, t) : !1;
	}
	return {
		isDateSelected: t,
		isInvalid: o(() => {
			if (Array.isArray(e.date.value)) {
				if (!e.date.value.length) return !1;
				for (let t of e.date.value) if (e.isDateDisabled?.(t) || e.isDateUnavailable?.(t)) return !0;
			} else {
				if (!e.date.value) return !1;
				if (e.isDateDisabled?.(e.date.value) || e.isDateUnavailable?.(e.date.value)) return !0;
			}
			return !1;
		}),
		hasSelectedDate: o(() => Array.isArray(e.date.value) ? e.date.value.length > 0 : !!e.date.value),
		isSelectedDateDisabled: o(() => Array.isArray(e.date.value) ? e.date.value.length ? e.date.value.some((t) => e.isDateDisabled?.(t)) : !1 : e.date.value ? !!e.isDateDisabled?.(e.date.value) : !1)
	};
}
function fx(e, t) {
	let n = t(e), r = n.compare(e), i = {};
	return r >= 7 && (i.day = 1), r >= l2(e) && (i.month = 1), n.set({ ...i });
}
function px(e, t) {
	let n = t(e), r = e.compare(n), i = {};
	return r >= 7 && (i.day = 35), r >= l2(e) && (i.month = 13), n.set({ ...i });
}
function mx(e, t) {
	return t(e);
}
function hx(e, t) {
	return t(e);
}
function gx(e) {
	let t = F2(e.locale.value), n = o(() => {
		let t = { calendar: e.placeholder.value.calendar.identifier };
		return e.placeholder.value.calendar.identifier === "gregory" && e.placeholder.value.era === "BC" && (t.era = "short"), t;
	}), r = I(x2({
		dateObj: e.placeholder.value,
		weekStartsOn: e.weekStartsOn.value,
		locale: e.locale.value,
		fixedWeeks: e.fixedWeeks.value,
		numberOfMonths: e.numberOfMonths.value
	})), i = o(() => r.value.map((e) => e.value));
	function a(e) {
		return !i.value.some((t) => D0(e, t));
	}
	let s = (t) => {
		if (!e.maxValue.value || !r.value.length) return !1;
		if (e.disabled.value) return !0;
		let n = r.value.at(-1).value;
		return !t && !e.nextPage.value ? d2(n.add({ months: 1 }).set({ day: 1 }), e.maxValue.value) : d2(fx(n, t || e.nextPage.value), e.maxValue.value);
	}, c = (t) => {
		if (!e.minValue.value || !r.value.length) return !1;
		if (e.disabled.value) return !0;
		let n = r.value[0].value;
		return !t && !e.prevPage.value ? u2(n.subtract({ months: 1 }).set({ day: 35 }), e.minValue.value) : u2(px(n, t || e.prevPage.value), e.minValue.value);
	};
	function l(t) {
		return !!(e.isDateDisabled?.(t) || e.disabled.value || e.maxValue.value && d2(t, e.maxValue.value) || e.minValue.value && u2(t, e.minValue.value));
	}
	let u = (t) => !!e.isDateUnavailable?.(t), d = o(() => r.value.length ? r.value[0].rows[0].map((n) => t.dayOfWeek(a2(n), e.weekdayFormat.value)) : []), f = (t) => {
		let n = r.value[0].value;
		if (!t && !e.nextPage.value) {
			let t = x2({
				dateObj: n.add({ months: e.pagedNavigation.value ? e.numberOfMonths.value : 1 }),
				weekStartsOn: e.weekStartsOn.value,
				locale: e.locale.value,
				fixedWeeks: e.fixedWeeks.value,
				numberOfMonths: e.numberOfMonths.value
			});
			r.value = t, e.placeholder.value = t[0].value.set({ day: 1 });
			return;
		}
		let i = x2({
			dateObj: mx(n, t || e.nextPage.value),
			weekStartsOn: e.weekStartsOn.value,
			locale: e.locale.value,
			fixedWeeks: e.fixedWeeks.value,
			numberOfMonths: e.numberOfMonths.value
		});
		r.value = i;
		let a = {};
		if (!t) {
			let e = i[0].value.compare(n);
			e >= l2(n) && (a.day = 1), e >= 365 && (a.month = 1);
		}
		e.placeholder.value = i[0].value.set({ ...a });
	}, p = (t) => {
		let n = r.value[0].value;
		if (!t && !e.prevPage.value) {
			let t = x2({
				dateObj: n.subtract({ months: e.pagedNavigation.value ? e.numberOfMonths.value : 1 }),
				weekStartsOn: e.weekStartsOn.value,
				locale: e.locale.value,
				fixedWeeks: e.fixedWeeks.value,
				numberOfMonths: e.numberOfMonths.value
			});
			r.value = t, e.placeholder.value = t[0].value.set({ day: 1 });
			return;
		}
		let i = x2({
			dateObj: hx(n, t || e.prevPage.value),
			weekStartsOn: e.weekStartsOn.value,
			locale: e.locale.value,
			fixedWeeks: e.fixedWeeks.value,
			numberOfMonths: e.numberOfMonths.value
		});
		r.value = i;
		let a = {};
		if (!t) {
			let e = n.compare(i[0].value);
			e >= l2(n) && (a.day = 1), e >= 365 && (a.month = 1);
		}
		e.placeholder.value = i[0].value.set({ ...a });
	};
	H(e.placeholder, (t) => {
		i.value.some((e) => D0(e, t)) || (r.value = x2({
			dateObj: t,
			weekStartsOn: e.weekStartsOn.value,
			locale: e.locale.value,
			fixedWeeks: e.fixedWeeks.value,
			numberOfMonths: e.numberOfMonths.value
		}));
	}), H([
		e.locale,
		e.weekStartsOn,
		e.fixedWeeks,
		e.numberOfMonths
	], () => {
		r.value = x2({
			dateObj: e.placeholder.value,
			weekStartsOn: e.weekStartsOn.value,
			locale: e.locale.value,
			fixedWeeks: e.fixedWeeks.value,
			numberOfMonths: e.numberOfMonths.value
		});
	});
	let m = o(() => {
		if (!r.value.length) return "";
		if (e.locale.value !== t.getLocale() && t.setLocale(e.locale.value), r.value.length === 1) {
			let e = r.value[0].value;
			return `${t.fullMonthAndYear(a2(e), n.value)}`;
		}
		let i = a2(r.value[0].value), a = a2(r.value.at(-1).value), o = t.fullMonth(i, n.value), s = t.fullMonth(a, n.value), c = t.fullYear(i, n.value), l = t.fullYear(a, n.value);
		return c === l ? `${o} - ${s} ${l}` : `${o} ${c} - ${s} ${l}`;
	});
	return {
		isDateDisabled: l,
		isDateUnavailable: u,
		isNextButtonDisabled: s,
		isPrevButtonDisabled: c,
		grid: r,
		weekdays: d,
		visibleView: i,
		isOutsideVisibleView: a,
		formatter: t,
		nextPage: f,
		prevPage: p,
		headingValue: m,
		fullCalendarLabel: o(() => `${e.calendarLabel.value ?? "Event Date"}, ${m.value}`),
		isPlaceholderFocusable: o(() => !(l(e.placeholder.value) || u(e.placeholder.value) || a(e.placeholder.value))),
		firstFocusableDate: o(() => {
			for (let t of r.value) {
				if (e.minValue.value && u2(t.value, e.minValue.value)) continue;
				let n = l2(t.value), r = e.minValue.value && T0(e.minValue.value, t.value) ? e.minValue.value.day : 1;
				for (let e = r; e <= n; e++) {
					let n = t.value.set({ day: e });
					if (!(l(n) || u(n))) return n;
				}
			}
		})
	};
}
var _x = { style: {
	border: "0px",
	clip: "rect(0px, 0px, 0px, 0px)",
	"clip-path": "inset(50%)",
	height: "1px",
	margin: "-1px",
	overflow: "hidden",
	padding: "0px",
	position: "absolute",
	"white-space": "nowrap",
	width: "1px"
} }, vx = {
	role: "heading",
	"aria-level": "2"
}, [yx, bx] = /*#__PURE__*/ J("CalendarRoot"), xx = /* @__PURE__ */ h({
	__name: "CalendarRoot",
	props: {
		defaultValue: {
			type: null,
			required: !1,
			default: void 0
		},
		defaultPlaceholder: {
			type: null,
			required: !1
		},
		placeholder: {
			type: null,
			required: !1,
			default: void 0
		},
		pagedNavigation: {
			type: Boolean,
			required: !1,
			default: !1
		},
		preventDeselect: {
			type: Boolean,
			required: !1,
			default: !1
		},
		weekStartsOn: {
			type: Number,
			required: !1
		},
		weekdayFormat: {
			type: String,
			required: !1,
			default: "narrow"
		},
		calendarLabel: {
			type: String,
			required: !1
		},
		fixedWeeks: {
			type: Boolean,
			required: !1,
			default: !1
		},
		maxValue: {
			type: null,
			required: !1
		},
		minValue: {
			type: null,
			required: !1
		},
		locale: {
			type: String,
			required: !1
		},
		numberOfMonths: {
			type: Number,
			required: !1,
			default: 1
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		readonly: {
			type: Boolean,
			required: !1,
			default: !1
		},
		initialFocus: {
			type: Boolean,
			required: !1,
			default: !1
		},
		isDateDisabled: {
			type: Function,
			required: !1,
			default: void 0
		},
		isDateUnavailable: {
			type: Function,
			required: !1,
			default: void 0
		},
		dir: {
			type: String,
			required: !1
		},
		nextPage: {
			type: Function,
			required: !1
		},
		prevPage: {
			type: Function,
			required: !1
		},
		modelValue: {
			type: null,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1,
			default: !1
		},
		disableDaysOutsideCurrentView: {
			type: Boolean,
			required: !1,
			default: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	emits: ["update:modelValue", "update:placeholder"],
	setup(e, { emit: t }) {
		let n = e, r = t, { disabled: i, readonly: a, initialFocus: c, pagedNavigation: l, weekdayFormat: d, fixedWeeks: f, multiple: p, minValue: m, maxValue: h, numberOfMonths: g, preventDeselect: _, isDateDisabled: v, isDateUnavailable: y, calendarLabel: b, defaultValue: x, nextPage: S, prevPage: C, dir: w, locale: T, disableDaysOutsideCurrentView: E } = fe(n), { primitiveElement: D, currentElement: O } = C4(), k = f4(T), A = I2(w), j = o(() => n.weekStartsOn ?? S2(k.value)), M = Kt(n, "modelValue", r, {
			defaultValue: x.value,
			passive: n.modelValue === void 0
		}), ee = g2({
			defaultPlaceholder: n.placeholder,
			defaultValue: M.value,
			locale: n.locale
		}), te = Kt(n, "placeholder", r, {
			defaultValue: n.defaultPlaceholder ?? ee.copy(),
			passive: n.placeholder === void 0
		});
		function P(e) {
			te.value = e.copy();
		}
		let { fullCalendarLabel: ne, headingValue: re, isDateDisabled: ie, isDateUnavailable: I, isNextButtonDisabled: L, isPrevButtonDisabled: ae, weekdays: oe, isOutsideVisibleView: se, nextPage: ce, prevPage: le, formatter: ue, grid: de, isPlaceholderFocusable: B, firstFocusableDate: pe } = gx({
			locale: k,
			placeholder: te,
			weekStartsOn: j,
			fixedWeeks: f,
			numberOfMonths: g,
			minValue: m,
			maxValue: h,
			disabled: i,
			weekdayFormat: d,
			pagedNavigation: l,
			isDateDisabled: v.value,
			isDateUnavailable: y.value,
			calendarLabel: b,
			nextPage: S,
			prevPage: C
		}), { isInvalid: me, isDateSelected: he, hasSelectedDate: ge, isSelectedDateDisabled: _e } = dx({
			date: M,
			isDateDisabled: ie,
			isDateUnavailable: I
		});
		H(M, (e, t) => {
			if (m2(t, e, E0)) return;
			let n = h2(e);
			n && !E0(te.value, n) && P(n);
		});
		function ve(e) {
			if (!p.value) {
				if (!M.value) {
					M.value = e.copy();
					return;
				}
				!_.value && E0(M.value, e) ? (te.value = e.copy(), M.value = void 0) : M.value = e.copy();
			} else if (!M.value) M.value = [e.copy()];
			else if (Array.isArray(M.value)) {
				if (M.value.findIndex((t) => w0(t, e)) === -1) M.value = [...M.value, e];
				else if (!_.value) {
					let t = M.value.filter((t) => !w0(t, e));
					if (!t.length) {
						te.value = e.copy(), M.value = void 0;
						return;
					}
					M.value = t.map((e) => e.copy());
				}
			}
		}
		return N(() => {
			c.value && v2(O.value);
		}), bx({
			isDateUnavailable: I,
			dir: A,
			isDateDisabled: ie,
			locale: k,
			formatter: ue,
			modelValue: M,
			placeholder: te,
			disabled: i,
			initialFocus: c,
			pagedNavigation: l,
			grid: de,
			weekDays: oe,
			weekStartsOn: j,
			weekdayFormat: d,
			fixedWeeks: f,
			multiple: p,
			numberOfMonths: g,
			readonly: a,
			preventDeselect: _,
			fullCalendarLabel: ne,
			headingValue: re,
			isInvalid: me,
			isDateSelected: he,
			isNextButtonDisabled: L,
			isPrevButtonDisabled: ae,
			isOutsideVisibleView: se,
			nextPage: ce,
			prevPage: le,
			parentElement: O,
			onPlaceholderChange: P,
			onDateChange: ve,
			disableDaysOutsideCurrentView: E,
			minValue: m,
			maxValue: h,
			isPlaceholderFocusable: B,
			firstFocusableDate: pe,
			hasSelectedDate: ge,
			isSelectedDateDisabled: _e
		}), (t, n) => (F(), s(V(X), {
			ref_key: "primitiveElement",
			ref: D,
			as: e.as,
			"as-child": e.asChild,
			"aria-label": V(ne),
			"data-readonly": V(a) ? "" : void 0,
			"data-disabled": V(i) ? "" : void 0,
			"data-invalid": V(me) ? "" : void 0,
			dir: V(A)
		}, {
			default: U(() => [R(t.$slots, "default", {
				date: V(te),
				grid: V(de),
				weekDays: V(oe),
				weekStartsOn: j.value,
				locale: V(k),
				fixedWeeks: V(f),
				modelValue: V(M)
			}), u("div", _x, [u("div", vx, z(V(ne)), 1)])]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"aria-label",
			"data-readonly",
			"data-disabled",
			"data-invalid",
			"dir"
		]));
	}
}), Sx = /* @__PURE__ */ h({
	__name: "CalendarCell",
	props: {
		date: {
			type: null,
			required: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "td"
		}
	},
	setup(e) {
		let t = yx();
		return (n, r) => (F(), s(V(X), {
			as: e.as,
			"as-child": e.asChild,
			role: "gridcell",
			"aria-selected": V(t).isDateSelected(e.date) ? !0 : void 0,
			"aria-disabled": V(t).isDateDisabled(e.date) || V(t).isDateUnavailable?.(e.date) || V(t).disableDaysOutsideCurrentView.value,
			"data-disabled": V(t).isDateDisabled(e.date) || V(t).disableDaysOutsideCurrentView.value ? "" : void 0
		}, {
			default: U(() => [R(n.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"aria-selected",
			"aria-disabled",
			"data-disabled"
		]));
	}
}), Cx = /* @__PURE__ */ h({
	__name: "CalendarCellTrigger",
	props: {
		day: {
			type: null,
			required: !0
		},
		month: {
			type: null,
			required: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	setup(e) {
		let t = e, n = d4(), r = yx(), { primitiveElement: i, currentElement: a } = C4(), c = o(() => t.day.day.toLocaleString(r.locale.value)), l = o(() => r.formatter.custom(a2(t.day), {
			weekday: "long",
			month: "long",
			day: "numeric",
			year: "numeric"
		})), u = o(() => r.isDateUnavailable?.(t.day) ?? !1), d = o(() => k0(t.day, z0())), p = o(() => !T0(t.day, t.month)), m = o(() => r.isOutsideVisibleView(t.day)), h = o(() => r.isDateDisabled(t.day) || r.disableDaysOutsideCurrentView.value && p.value), g = o(() => p.value || h.value ? !1 : !r.disabled.value && r.isPlaceholderFocusable.value && w0(t.day, r.placeholder.value) ? !0 : (!r.hasSelectedDate.value || r.isSelectedDateDisabled.value) && !r.isPlaceholderFocusable.value ? r.firstFocusableDate.value && w0(t.day, r.firstFocusableDate.value) : !1), _ = o(() => r.isDateSelected(t.day));
		function v(e) {
			r.readonly.value || r.isDateDisabled(e) || r.isDateUnavailable?.(e) || r.onDateChange(e);
		}
		function y() {
			h.value || v(t.day);
		}
		function b(e) {
			if (h.value || (e.code === n.ENTER || e.code === n.SPACE_CODE) && (e.ctrlKey || e.metaKey || e.altKey)) return;
			e.preventDefault(), e.stopPropagation();
			let i = r.parentElement.value, a = r.dir.value === "rtl" ? -1 : 1;
			switch (e.code) {
				case n.ARROW_RIGHT:
					o(t.day, a);
					break;
				case n.ARROW_LEFT:
					o(t.day, -a);
					break;
				case n.ARROW_UP:
					o(t.day, -7);
					break;
				case n.ARROW_DOWN:
					o(t.day, 7);
					break;
				case n.HOME:
					C2({
						parentElement: i,
						baseDate: t.day,
						boundary: "start",
						locale: r.locale.value,
						weekStartsOn: r.weekStartsOn.value,
						minValue: r.minValue.value,
						maxValue: r.maxValue.value,
						onPlaceholderChange: r.onPlaceholderChange
					});
					break;
				case n.END:
					C2({
						parentElement: i,
						baseDate: t.day,
						boundary: "end",
						locale: r.locale.value,
						weekStartsOn: r.weekStartsOn.value,
						minValue: r.minValue.value,
						maxValue: r.maxValue.value,
						onPlaceholderChange: r.onPlaceholderChange
					});
					break;
				case n.PAGE_UP:
					w2({
						parentElement: i,
						baseDate: t.day,
						isNext: !1,
						isYear: e.shiftKey,
						minValue: r.minValue.value,
						maxValue: r.maxValue.value,
						isOutsideVisibleView: r.isOutsideVisibleView,
						isNextButtonDisabled: r.isNextButtonDisabled,
						isPrevButtonDisabled: r.isPrevButtonDisabled,
						nextPage: r.nextPage,
						prevPage: r.prevPage,
						onPlaceholderChange: r.onPlaceholderChange
					});
					break;
				case n.PAGE_DOWN:
					w2({
						parentElement: i,
						baseDate: t.day,
						isNext: !0,
						isYear: e.shiftKey,
						minValue: r.minValue.value,
						maxValue: r.maxValue.value,
						isOutsideVisibleView: r.isOutsideVisibleView,
						isNextButtonDisabled: r.isNextButtonDisabled,
						isPrevButtonDisabled: r.isPrevButtonDisabled,
						nextPage: r.nextPage,
						prevPage: r.prevPage,
						onPlaceholderChange: r.onPlaceholderChange
					});
					break;
				case n.ENTER:
				case n.SPACE_CODE: v(t.day);
			}
			function o(e, t) {
				let n = e.add({ days: t });
				if (r.minValue.value && n.compare(r.minValue.value) < 0 || r.maxValue.value && n.compare(r.maxValue.value) > 0) return;
				let a = i.querySelector(`[data-value='${n.toString()}']:not([data-outside-view])`);
				if (a) {
					if (a && a.hasAttribute("data-disabled")) return o(n, t);
					r.onPlaceholderChange(n), a?.focus();
				} else {
					if (t > 0) {
						if (r.isNextButtonDisabled()) return;
						r.nextPage();
					} else {
						if (r.isPrevButtonDisabled()) return;
						r.prevPage();
					}
					k(() => {
						o(e, t);
					});
				}
			}
		}
		return (n, r) => (F(), s(V(X), {
			ref_key: "primitiveElement",
			ref: i,
			as: t.as,
			"as-child": t.asChild,
			role: "button",
			"aria-label": l.value,
			"data-reka-calendar-cell-trigger": "",
			"aria-disabled": h.value || u.value ? !0 : void 0,
			"data-selected": _.value ? !0 : void 0,
			"data-value": e.day.toString(),
			"data-disabled": h.value ? "" : void 0,
			"data-unavailable": u.value ? "" : void 0,
			"data-today": d.value ? "" : void 0,
			"data-outside-view": p.value ? "" : void 0,
			"data-outside-visible-view": m.value ? "" : void 0,
			"data-focused": g.value ? "" : void 0,
			tabindex: g.value ? 0 : p.value || h.value ? void 0 : -1,
			onClick: y,
			onKeydown: [Ce(b, [
				"up",
				"down",
				"left",
				"right",
				"space",
				"enter",
				"home",
				"end",
				"page-up",
				"page-down"
			]), r[0] ||= Ce(Te(() => {}, ["prevent"]), ["enter"])]
		}, {
			default: U(() => [R(n.$slots, "default", {
				dayValue: c.value,
				disabled: h.value,
				today: d.value,
				selected: _.value,
				outsideView: p.value,
				outsideVisibleView: m.value,
				unavailable: u.value
			}, () => [f(z(c.value), 1)])]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"aria-label",
			"aria-disabled",
			"data-selected",
			"data-value",
			"data-disabled",
			"data-unavailable",
			"data-today",
			"data-outside-view",
			"data-outside-visible-view",
			"data-focused",
			"tabindex"
		]));
	}
}), wx = /* @__PURE__ */ h({
	__name: "CalendarGrid",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "table"
		}
	},
	setup(e) {
		let t = e, n = yx(), r = o(() => n.disabled.value ? !0 : void 0), i = o(() => n.readonly.value ? !0 : void 0);
		return (e, n) => (F(), s(V(X), O(t, {
			tabindex: "-1",
			role: "application",
			"aria-readonly": i.value,
			"aria-disabled": r.value,
			"data-readonly": i.value && "",
			"data-disabled": r.value && ""
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, [
			"aria-readonly",
			"aria-disabled",
			"data-readonly",
			"data-disabled"
		]));
	}
}), Tx = /* @__PURE__ */ h({
	__name: "CalendarGridBody",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "tbody"
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(X), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Ex = /* @__PURE__ */ h({
	__name: "CalendarGridHead",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "thead"
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(X), O(t, { "aria-hidden": "true" }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Dx = /* @__PURE__ */ h({
	__name: "CalendarGridRow",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "tr"
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(X), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Ox = /* @__PURE__ */ h({
	__name: "CalendarHeadCell",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "th"
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(X), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), kx = /* @__PURE__ */ h({
	__name: "CalendarHeader",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(X), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Ax = /* @__PURE__ */ h({
	__name: "CalendarHeading",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	setup(e) {
		let t = e, n = yx();
		return (e, r) => (F(), s(V(X), O(t, { "data-disabled": V(n).disabled.value ? "" : void 0 }), {
			default: U(() => [R(e.$slots, "default", { headingValue: V(n).headingValue.value }, () => [f(z(V(n).headingValue.value), 1)])]),
			_: 3
		}, 16, ["data-disabled"]));
	}
}), jx = /* @__PURE__ */ h({
	__name: "CalendarNext",
	props: {
		nextPage: {
			type: Function,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = o(() => r.disabled.value || r.isNextButtonDisabled(t.nextPage)), r = yx();
		function i() {
			n.value || r.nextPage(t.nextPage);
		}
		return (e, r) => (F(), s(V(X), {
			as: t.as,
			"as-child": t.asChild,
			"aria-label": "Next page",
			type: t.as === "button" ? "button" : void 0,
			"aria-disabled": n.value || void 0,
			"data-disabled": n.value || void 0,
			disabled: n.value,
			onClick: i
		}, {
			default: U(() => [R(e.$slots, "default", { disabled: n.value }, () => [r[0] ||= f(" Next page ", -1)])]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"type",
			"aria-disabled",
			"data-disabled",
			"disabled"
		]));
	}
}), Mx = /* @__PURE__ */ h({
	__name: "CalendarPrev",
	props: {
		prevPage: {
			type: Function,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = o(() => r.disabled.value || r.isPrevButtonDisabled(t.prevPage)), r = yx();
		function i() {
			n.value || r.prevPage(t.prevPage);
		}
		return (e, r) => (F(), s(V(X), {
			"aria-label": "Previous page",
			as: t.as,
			"as-child": t.asChild,
			type: t.as === "button" ? "button" : void 0,
			"aria-disabled": n.value || void 0,
			"data-disabled": n.value || void 0,
			disabled: n.value,
			onClick: i
		}, {
			default: U(() => [R(e.$slots, "default", { disabled: n.value }, () => [r[0] ||= f(" Prev page ", -1)])]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"type",
			"aria-disabled",
			"data-disabled",
			"disabled"
		]));
	}
}), [Nx, Px] = /*#__PURE__*/ J("RovingFocusGroup"), Fx = /* @__PURE__ */ h({
	__name: "RovingFocusGroup",
	props: {
		orientation: {
			type: String,
			required: !1,
			default: void 0
		},
		dir: {
			type: String,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1,
			default: !1
		},
		currentTabStopId: {
			type: [String, null],
			required: !1
		},
		defaultCurrentTabStopId: {
			type: String,
			required: !1
		},
		preventScrollOnEntryFocus: {
			type: Boolean,
			required: !1,
			default: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["entryFocus", "update:currentTabStopId"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, { loop: a, orientation: o, dir: c } = fe(r), l = I2(c), u = Kt(r, "currentTabStopId", i, {
			defaultValue: r.defaultCurrentTabStopId,
			passive: r.currentTabStopId === void 0
		}), d = I(!1), f = I(!1), m = I(0), { getItems: h, CollectionSlot: g } = W3({ isProvider: !0 });
		function _(e) {
			let t = !f.value;
			if (e.currentTarget && e.target === e.currentTarget && t && !d.value) {
				let t = new CustomEvent(X3, Z3);
				if (e.currentTarget.dispatchEvent(t), i("entryFocus", t), !t.defaultPrevented) {
					let e = h().map((e) => e.ref).filter((e) => e.dataset.disabled !== "");
					t6([
						e.find((e) => e.getAttribute("data-active") === ""),
						e.find((e) => e.getAttribute("data-highlighted") === ""),
						e.find((e) => e.id === u.value),
						...e
					].filter(Boolean), r.preventScrollOnEntryFocus);
				}
			}
			f.value = !1;
		}
		function v() {
			setTimeout(() => {
				f.value = !1;
			}, 1);
		}
		return t({ getItems: h }), Px({
			loop: a,
			dir: l,
			orientation: o,
			currentTabStopId: u,
			onItemFocus: (e) => {
				u.value = e;
			},
			onItemShiftTab: () => {
				d.value = !0;
			},
			onFocusableItemAdd: () => {
				m.value++;
			},
			onFocusableItemRemove: () => {
				m.value--;
			}
		}), (t, n) => (F(), s(V(g), null, {
			default: U(() => [p(V(X), {
				tabindex: d.value || m.value === 0 ? -1 : 0,
				"data-orientation": V(o),
				as: e.as,
				"as-child": e.asChild,
				dir: V(l),
				style: { outline: "none" },
				onMousedown: n[0] ||= (e) => f.value = !0,
				onMouseup: v,
				onFocus: _,
				onBlur: n[1] ||= (e) => d.value = !1
			}, {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 8, [
				"tabindex",
				"data-orientation",
				"as",
				"as-child",
				"dir"
			])]),
			_: 3
		}));
	}
}), Ix = /* @__PURE__ */ h({
	__name: "RovingFocusItem",
	props: {
		tabStopId: {
			type: String,
			required: !1
		},
		focusable: {
			type: Boolean,
			required: !1,
			default: !0
		},
		active: {
			type: Boolean,
			required: !1
		},
		allowShiftKey: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = e, n = Nx(), r = u4(), i = o(() => t.tabStopId || r), a = o(() => n.currentTabStopId.value === i.value), { getItems: c, CollectionItem: l } = W3();
		N(() => {
			t.focusable && n.onFocusableItemAdd();
		}), P(() => {
			t.focusable && n.onFocusableItemRemove();
		}), H(() => t.focusable, (e, t) => {
			e !== t && (e ? n.onFocusableItemAdd() : n.onFocusableItemRemove());
		});
		function u(e) {
			if (e.defaultPrevented) return;
			if (e.key === "Tab" && e.shiftKey) {
				n.onItemShiftTab();
				return;
			}
			if (e.target !== e.currentTarget) return;
			let r = e6(e, n.orientation.value, n.dir.value);
			if (r !== void 0) {
				if (e.metaKey || e.ctrlKey || e.altKey || !t.allowShiftKey && e.shiftKey) return;
				e.preventDefault();
				let i = [...c().map((e) => e.ref).filter((e) => e.dataset.disabled !== "")];
				if (r === "last") i.reverse();
				else if (r === "prev" || r === "next") {
					r === "prev" && i.reverse();
					let t = i.indexOf(e.currentTarget);
					i = n.loop.value ? n6(i, t + 1) : i.slice(t + 1);
				}
				k(() => t6(i));
			}
		}
		let { forwardRef: d, currentElement: f } = Y(), m = ce();
		H(f, (e) => {
			m.value = e;
		}, {
			immediate: !0,
			flush: "post"
		}), Pt(m, "keydown", u);
		function h(e) {
			m.value = e.currentTarget;
		}
		return (t, r) => (F(), s(V(l), null, {
			default: U(() => [p(V(X), {
				ref: V(d),
				tabindex: a.value ? 0 : -1,
				"data-orientation": V(n).orientation.value,
				"data-active": e.active ? "" : void 0,
				"data-disabled": e.focusable ? void 0 : "",
				as: e.as,
				"as-child": e.asChild,
				onMousedown: r[0] ||= (t) => {
					e.focusable ? V(n).onItemFocus(i.value) : t.preventDefault();
				},
				onFocus: r[1] ||= (e) => V(n).onItemFocus(i.value),
				onFocusin: h
			}, {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 8, [
				"tabindex",
				"data-orientation",
				"data-active",
				"data-disabled",
				"as",
				"as-child"
			])]),
			_: 3
		}));
	}
}), [Lx, Rx] = /*#__PURE__*/ J("CheckboxGroupRoot"), [zx, Bx] = /*#__PURE__*/ J("FieldRoot"), Vx = /* @__PURE__ */ h({
	__name: "Label",
	props: {
		for: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "label"
		}
	},
	setup(e) {
		let t = e;
		return Y(), (e, n) => (F(), s(V(X), O(t, { onMousedown: n[0] ||= (e) => {
			!e.defaultPrevented && e.detail > 1 && e.preventDefault();
		} }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
});
function Hx(e) {
	return e === "indeterminate";
}
function Ux(e) {
	return Hx(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
var [Wx, Gx] = /*#__PURE__*/ J("CheckboxRoot"), Kx = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "CheckboxRoot",
	props: {
		defaultValue: {
			type: null,
			required: !1
		},
		modelValue: {
			type: null,
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		value: {
			type: null,
			required: !1,
			default: "on"
		},
		id: {
			type: String,
			required: !1
		},
		trueValue: {
			type: null,
			required: !1,
			default: () => !0
		},
		falseValue: {
			type: null,
			required: !1,
			default: () => !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let r = e, i = t, { forwardRef: a, currentElement: u } = Y(), d = Lx(null), f = zx(null), p = Kt(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? r.falseValue,
			passive: r.modelValue === void 0
		}), m = o(() => {
			let e = d?.max.value;
			if (Y1(e)) return !1;
			let t = d.modelValue.value ?? [];
			return !X1(t, r.value) && t.length >= e;
		}), h = o(() => !!(d?.disabled.value || r.disabled || f?.disabled.value)), g = o(() => h.value || m.value), _ = o(() => !!f && !d), v = o(() => r.id ?? (_.value ? f?.fieldId.value : void 0)), y = o(() => r.name ?? f?.name.value), b = o(() => f ? r.required || f.required.value : r.required), x = o(() => W1(p.value, r.trueValue)), S = o(() => Y1(d?.modelValue.value) ? p.value === "indeterminate" ? "indeterminate" : x.value : X1(d.modelValue.value, r.value));
		function C() {
			if (g.value) return;
			let e = S.value !== !0;
			if (Y1(d?.modelValue.value)) p.value === "indeterminate" ? p.value = r.trueValue : p.value = x.value ? r.falseValue : r.trueValue;
			else {
				let e = [...d.modelValue.value || []];
				if (X1(e, r.value)) {
					let t = e.findIndex((e) => W1(e, r.value));
					e.splice(t, 1);
				} else e.push(r.value);
				d.modelValue.value = e;
			}
			_.value && f?.handleControlInput({ value: e });
		}
		H(S, (e) => {
			_.value && f?.reportControlState({ filled: e === !0 });
		});
		let w = H2(u), T = G2(), E = me(), D = o(() => {
			if (!E["aria-label"]) return v.value && u.value ? document.querySelector(`[for="${v.value}"]`)?.innerText : void 0;
		});
		function k() {
			let e = (e, t) => [e, t].filter(Boolean).join(" ") || void 0;
			return {
				"aria-labelledby": e(E["aria-labelledby"], _.value ? f?.labelId.value : void 0),
				"aria-describedby": e(E["aria-describedby"], f?.describedBy.value),
				"aria-invalid": E["aria-invalid"] ?? (f?.invalid.value || void 0)
			};
		}
		function A() {
			f?.handleControlFocus();
		}
		function j() {
			_.value ? f?.handleControlBlur() : f?.reportControlState({
				focused: !1,
				touched: !0
			});
		}
		let M;
		return N(() => {
			_.value && (M = f?.registerControl({
				id: () => v.value,
				element: () => u.value,
				getValue: () => S.value,
				required: () => r.required,
				isFilled: (e) => e === !0
			}));
		}), ee(() => M?.()), Gx({
			disabled: h,
			state: S
		}), (t, r) => (F(), l(n, null, [(F(), s(oe(V(d)?.rovingFocus.value ? V(Ix) : V(X)), O({
			...V(f)?.dataAttributes.value,
			...t.$attrs,
			...V(T),
			...k()
		}, {
			id: v.value,
			ref: V(a),
			role: "checkbox",
			"as-child": e.asChild,
			as: e.as,
			type: e.as === "button" ? "button" : void 0,
			"aria-checked": V(Hx)(S.value) ? "mixed" : S.value,
			"aria-required": b.value,
			"aria-label": t.$attrs["aria-label"] || D.value,
			"data-state": V(Ux)(S.value),
			"aria-disabled": g.value ? "true" : void 0,
			"data-disabled": h.value ? "" : void 0,
			disabled: h.value,
			focusable: V(d)?.rovingFocus.value ? !h.value : void 0,
			onKeydown: Ce(Te(() => {}, ["prevent"]), ["enter"]),
			onClick: C,
			onFocus: A,
			onBlur: j
		}), {
			default: U(() => [R(t.$slots, "default", {
				modelValue: V(p),
				state: S.value
			})]),
			_: 3
		}, 16, [
			"id",
			"as-child",
			"as",
			"type",
			"aria-checked",
			"aria-required",
			"aria-label",
			"data-state",
			"aria-disabled",
			"data-disabled",
			"disabled",
			"focusable",
			"onKeydown"
		])), V(w) && y.value && !V(d) ? (F(), s(V(q3), O({
			key: 0,
			type: "checkbox",
			checked: !!S.value,
			name: y.value,
			value: e.value,
			disabled: h.value,
			required: b.value
		}, V(T)), null, 16, [
			"checked",
			"name",
			"value",
			"disabled",
			"required"
		])) : c("v-if", !0)], 64));
	}
}), qx = /* @__PURE__ */ h({
	__name: "CheckboxIndicator",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let { forwardRef: t } = Y(), n = Wx();
		return (r, i) => (F(), s(V(b4), { present: e.forceMount || V(Hx)(V(n).state.value) || V(n).state.value === !0 }, {
			default: U(() => [p(V(X), O({
				ref: V(t),
				"data-state": V(Ux)(V(n).state.value),
				"data-disabled": V(n).disabled.value ? "" : void 0,
				style: { pointerEvents: "none" },
				"as-child": e.asChild,
				as: e.as
			}, r.$attrs), {
				default: U(() => [R(r.$slots, "default")]),
				_: 3
			}, 16, [
				"data-state",
				"data-disabled",
				"as-child",
				"as"
			])]),
			_: 3
		}, 8, ["present"]));
	}
}), [Jx, Yx] = /*#__PURE__*/ J(["SliderVertical", "SliderHorizontal"]), [Xx, Zx] = /*#__PURE__*/ J("SliderRoot"), Qx = /* @__PURE__ */ h({
	__name: "MenuAnchor",
	props: {
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(x6), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
});
function $x() {
	let e = I(!1);
	return N(() => {
		Pt("keydown", () => {
			e.value = !0;
		}, {
			capture: !0,
			passive: !0
		}), Pt(["pointerdown", "pointermove"], () => {
			e.value = !1;
		}, {
			capture: !0,
			passive: !0
		});
	}), e;
}
var e5 = St($x), [t5, n5] = /*#__PURE__*/ J(["MenuRoot", "MenuSub"], "MenuContext"), [r5, i5] = /*#__PURE__*/ J("MenuRoot"), a5 = /* @__PURE__ */ h({
	__name: "MenuRoot",
	props: {
		open: {
			type: Boolean,
			required: !1,
			default: !1
		},
		dir: {
			type: String,
			required: !1
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = t, { modal: i, dir: a } = fe(n), o = I2(a), c = Kt(n, "open", r), l = I(), u = e5();
		return n5({
			open: c,
			onOpenChange: (e) => {
				c.value = e;
			},
			content: l,
			onContentChange: (e) => {
				l.value = e;
			}
		}), i5({
			onClose: () => {
				c.value = !1;
			},
			isUsingKeyboardRef: u,
			dir: o,
			modal: i
		}), (e, t) => (F(), s(V(b6), null, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}));
	}
}), [o5, s5] = /*#__PURE__*/ J("MenuContent"), c5 = /* @__PURE__ */ h({
	__name: "MenuContentImpl",
	props: /* @__PURE__ */ E({
		loop: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		},
		disableOutsideScroll: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	}, { ...M8 }),
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus",
		"dismiss"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = t5(), a = r5(), { trapFocus: o, disableOutsidePointerEvents: c, loop: l } = fe(n);
		B2(), f0(c.value);
		let u = I(""), d = I(0), f = I(0), m = I(null), h = I("right"), g = I(0), _ = I(null), v = I(), { forwardRef: y, currentElement: b } = Y(), { handleTypeaheadSearch: x } = h4(), S = I();
		function C(e) {
			let t = $1(e, S.value || q1(), b.value, {
				loop: l.value,
				arrowKeyOptions: "vertical",
				dir: a?.dir.value,
				focus: !1,
				attributeName: "[data-reka-collection-item]:not([data-disabled])"
			});
			t && (S.value = t, t.scrollIntoView({ block: "nearest" }));
		}
		function w() {
			S.value && S.value.click();
		}
		let T = I(), E = I();
		H(S, (e) => {
			if (E.value && (e === void 0 || e !== E.value.trigger.value)) {
				if (e === void 0) return;
				E.value.onOpenChange(!1), E.value = void 0;
			}
		}), H(b, (e) => {
			i.onContentChange(e);
		}), P(() => {
			window.clearTimeout(d.value);
		});
		function D(e) {
			return h.value === m.value?.side && g3(e, m.value?.area);
		}
		async function O(e) {
			r("openAutoFocus", e), e.defaultPrevented || (e.preventDefault(), b.value?.focus({ preventScroll: !0 }));
		}
		function k(e) {
			if (e.defaultPrevented) return;
			let t = e.target, n = t.closest("[data-reka-menu-content]") === e.currentTarget, r = ["input", "textarea"].includes(t.tagName.toLowerCase()), i = e.ctrlKey || e.altKey || e.metaKey, o = e.key.length === 1, s = $1(e, q1(), b.value, {
				loop: l.value,
				arrowKeyOptions: "vertical",
				dir: a?.dir.value,
				focus: !0,
				attributeName: "[data-reka-collection-item]:not([data-disabled])"
			});
			if (s) return s?.focus();
			if (e.code === "Space") return;
			let c = v.value?.getItems() ?? [];
			if (n && (e.key === "Tab" && a.modal.value && e.preventDefault(), !i && o && !r && x(e.key, c)), e.target !== b.value || !d3.includes(e.key)) return;
			e.preventDefault();
			let u = [...c.map((e) => e.ref)];
			u3.includes(e.key) && u.reverse(), m3(u);
		}
		function A(e) {
			e?.currentTarget?.contains?.(e.target) || (window.clearTimeout(d.value), u.value = "");
		}
		function j(e) {
			if (!_3(e)) return;
			let t = e.target, n = g.value !== e.clientX;
			if ((e?.currentTarget)?.contains(t) && n) {
				let t = e.clientX > g.value ? "right" : "left";
				h.value = t, g.value = e.clientX;
			}
		}
		function M(e) {
			_3(e) && T.value && T.value.focus();
		}
		return s5({
			onItemEnter: (e) => !!D(e),
			onItemLeave: (e) => D(e) ? !0 : (["INPUT", "TEXTAREA"].includes(q1()?.tagName || "") || b.value?.focus(), _.value = null, !1),
			onTriggerLeave: (e) => !!D(e),
			searchRef: u,
			highlightedElement: S,
			onKeydownNavigation: C,
			onKeydownEnter: w,
			filterElement: T,
			onFilterElementChange: (e) => {
				T.value = e;
			},
			activeSubmenuContext: E,
			pointerGraceTimerRef: f,
			onPointerGraceIntentChange: (e) => {
				m.value = e;
			}
		}), (t, n) => (F(), s(V(o3), {
			"as-child": "",
			trapped: V(o),
			onMountAutoFocus: O,
			onUnmountAutoFocus: n[7] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: U(() => [p(V(G4), {
				"as-child": "",
				"disable-outside-pointer-events": V(c),
				onEscapeKeyDown: n[2] ||= (e) => r("escapeKeyDown", e),
				onPointerDownOutside: n[3] ||= (e) => r("pointerDownOutside", e),
				onFocusOutside: n[4] ||= (e) => r("focusOutside", e),
				onInteractOutside: n[5] ||= (e) => r("interactOutside", e),
				onDismiss: n[6] ||= (e) => r("dismiss")
			}, {
				default: U(() => [p(V(Fx), {
					ref_key: "rovingFocusGroupRef",
					ref: v,
					"current-tab-stop-id": _.value,
					"onUpdate:currentTabStopId": n[0] ||= (e) => _.value = e,
					"as-child": "",
					orientation: "vertical",
					dir: V(a).dir.value,
					loop: V(l),
					onEntryFocus: n[1] ||= (e) => {
						r("entryFocus", e), V(a).isUsingKeyboardRef.value || e.preventDefault();
					}
				}, {
					default: U(() => [p(V(F8), {
						ref: V(y),
						role: "menu",
						as: e.as,
						"as-child": e.asChild,
						"aria-orientation": "vertical",
						"data-reka-menu-content": "",
						"data-state": V(f3)(V(i).open.value),
						dir: V(a).dir.value,
						side: e.side,
						"side-offset": e.sideOffset,
						align: e.align,
						"align-offset": e.alignOffset,
						"avoid-collisions": e.avoidCollisions,
						"collision-boundary": e.collisionBoundary,
						"collision-padding": e.collisionPadding,
						"arrow-padding": e.arrowPadding,
						"prioritize-position": e.prioritizePosition,
						"position-strategy": e.positionStrategy,
						"update-position-strategy": e.updatePositionStrategy,
						sticky: e.sticky,
						"hide-when-detached": e.hideWhenDetached,
						reference: e.reference,
						onKeydown: k,
						onBlur: A,
						onPointermove: j,
						onPointerenter: M
					}, {
						default: U(() => [R(t.$slots, "default")]),
						_: 3
					}, 8, [
						"as",
						"as-child",
						"data-state",
						"dir",
						"side",
						"side-offset",
						"align",
						"align-offset",
						"avoid-collisions",
						"collision-boundary",
						"collision-padding",
						"arrow-padding",
						"prioritize-position",
						"position-strategy",
						"update-position-strategy",
						"sticky",
						"hide-when-detached",
						"reference"
					])]),
					_: 3
				}, 8, [
					"current-tab-stop-id",
					"dir",
					"loop"
				])]),
				_: 3
			}, 8, ["disable-outside-pointer-events"])]),
			_: 3
		}, 8, ["trapped"]));
	}
}), l5 = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "MenuItemImpl",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = o5(), { forwardRef: r, currentElement: i } = Y(), { CollectionItem: a } = W3(), c = I(!1), l = o(() => c.value || i.value != null && n.highlightedElement.value === i.value);
		async function u(e) {
			if (!e.defaultPrevented && _3(e)) {
				if (t.disabled) n.onItemLeave(e);
				else if (!n.onItemEnter(e)) {
					let t = e.currentTarget;
					n.highlightedElement.value = t, ["INPUT", "TEXTAREA"].includes(q1()?.tagName || "") || t.focus({ preventScroll: !0 });
				}
			}
		}
		async function d(e) {
			await k(), e.defaultPrevented || _3(e) && n.highlightedElement.value === i.value && !n.onItemLeave(e) && n.highlightedElement.value === i.value && (n.highlightedElement.value = void 0);
		}
		return (t, i) => (F(), s(V(a), { value: { textValue: e.textValue } }, {
			default: U(() => [p(V(X), O({
				ref: V(r),
				role: "menuitem",
				tabindex: "-1"
			}, t.$attrs, {
				as: e.as,
				"as-child": e.asChild,
				"aria-disabled": e.disabled || void 0,
				"data-disabled": e.disabled ? "" : void 0,
				"data-highlighted": l.value ? "" : void 0,
				onPointermove: u,
				onPointerleave: d,
				onFocus: i[0] ||= async (t) => {
					let r = t.currentTarget;
					await k(), t.defaultPrevented || e.disabled || (c.value = !0, V(n).highlightedElement.value = r);
				},
				onBlur: i[1] ||= async (e) => {
					await k(), e.defaultPrevented || (c.value = !1);
				}
			}), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, [
				"as",
				"as-child",
				"aria-disabled",
				"data-disabled",
				"data-highlighted"
			])]),
			_: 3
		}, 8, ["value"]));
	}
}), u5 = /* @__PURE__ */ h({
	__name: "MenuItem",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, { forwardRef: i, currentElement: a } = Y(), o = r5(), c = o5(), l = I(!1);
		async function u() {
			let e = a.value;
			if (!n.disabled && e) {
				let e = new CustomEvent(s3, {
					bubbles: !0,
					cancelable: !0
				});
				r("select", e), await k(), e.defaultPrevented ? l.value = !1 : o.onClose();
			}
		}
		return (t, r) => (F(), s(l5, O(n, {
			ref: V(i),
			onClick: u,
			onPointerdown: r[0] ||= () => {
				l.value = !0;
			},
			onPointerup: r[1] ||= async (e) => {
				await k(), e.defaultPrevented || l.value || e.currentTarget?.click();
			},
			onKeydown: r[2] ||= async (t) => {
				let n = V(c).searchRef.value !== "";
				e.disabled || n && t.key === " " || V(c3).includes(t.key) && (t.currentTarget?.click(), t.preventDefault());
			}
		}), {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [d5, f5] = /*#__PURE__*/ J(["MenuCheckboxItem", "MenuRadioItem"], "MenuItemIndicatorContext"), p5 = /* @__PURE__ */ h({
	__name: "MenuRootContentModal",
	props: {
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = W2(n, r), a = t5(), { forwardRef: o, currentElement: c } = Y();
		return c4(c), (e, t) => (F(), s(c5, O(V(i), {
			ref: V(o),
			"trap-focus": V(a).open.value,
			"disable-outside-pointer-events": V(a).open.value,
			"disable-outside-scroll": !0,
			onDismiss: t[0] ||= (e) => V(a).onOpenChange(!1),
			onFocusOutside: t[1] ||= Te((e) => r("focusOutside", e), ["prevent"])
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["trap-focus", "disable-outside-pointer-events"]));
	}
}), m5 = /* @__PURE__ */ h({
	__name: "MenuRootContentNonModal",
	props: {
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = W2(e, t), r = t5();
		return (e, t) => (F(), s(c5, O(V(n), {
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			"disable-outside-scroll": !1,
			onDismiss: t[0] ||= (e) => V(r).onOpenChange(!1)
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), h5 = /* @__PURE__ */ h({
	__name: "MenuContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = W2(e, t), r = t5(), i = r5();
		return (t, a) => (F(), s(V(b4), { present: e.forceMount || V(r).open.value }, {
			default: U(() => [V(i).modal.value ? (F(), s(p5, j(O({ key: 0 }, {
				...t.$attrs,
				...V(n)
			})), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16)) : (F(), s(m5, j(O({ key: 1 }, {
				...t.$attrs,
				...V(n)
			})), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), [g5, _5] = /*#__PURE__*/ J("MenuGroup"), v5 = /* @__PURE__ */ h({
	__name: "MenuGroup",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = u4(void 0, "reka-menu-group");
		return _5({ id: n }), (e, r) => (F(), s(V(X), O({ role: "group" }, t, { "aria-labelledby": V(n) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["aria-labelledby"]));
	}
}), y5 = /* @__PURE__ */ h({
	__name: "MenuPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(O3), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [b5, x5] = /*#__PURE__*/ J("MenuRadioGroup"), [S5, C5] = /*#__PURE__*/ J("MenuSub"), [w5, T5] = /*#__PURE__*/ J("ContextMenuRoot"), [E5, D5] = /*#__PURE__*/ J("PopoverRoot"), O5 = /* @__PURE__ */ h({
	__name: "PopoverRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !1
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = t, { modal: i } = fe(n), a = Kt(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		});
		return D5({
			contentId: "",
			triggerId: "",
			modal: i,
			open: a,
			onOpenChange: (e) => {
				a.value = e;
			},
			onOpenToggle: () => {
				a.value = !a.value;
			},
			triggerElement: I(),
			hasCustomAnchor: I(!1)
		}), (e, t) => (F(), s(V(b6), null, {
			default: U(() => [R(e.$slots, "default", {
				open: V(a),
				close: () => a.value = !1
			})]),
			_: 3
		}));
	}
}), k5 = /* @__PURE__ */ h({
	__name: "PopoverContentImpl",
	props: {
		trapFocus: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = U2(G(n, "trapFocus", "disableOutsidePointerEvents")), { forwardRef: a } = Y(), o = E5();
		return B2(), (t, n) => (F(), s(V(o3), {
			"as-child": "",
			loop: "",
			trapped: e.trapFocus,
			onMountAutoFocus: n[5] ||= (e) => r("openAutoFocus", e),
			onUnmountAutoFocus: n[6] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: U(() => [p(V(G4), {
				"as-child": "",
				"disable-outside-pointer-events": e.disableOutsidePointerEvents,
				onPointerDownOutside: n[0] ||= (e) => r("pointerDownOutside", e),
				onInteractOutside: n[1] ||= (e) => r("interactOutside", e),
				onEscapeKeyDown: n[2] ||= (e) => r("escapeKeyDown", e),
				onFocusOutside: n[3] ||= (e) => r("focusOutside", e),
				onDismiss: n[4] ||= (e) => V(o).onOpenChange(!1)
			}, {
				default: U(() => [p(V(F8), O(V(i), {
					id: V(o).contentId,
					ref: V(a),
					"data-state": V(o).open.value ? "open" : "closed",
					"aria-labelledby": V(o).triggerId,
					style: {
						"--reka-popover-content-transform-origin": "var(--reka-popper-transform-origin)",
						"--reka-popover-content-available-width": "var(--reka-popper-available-width)",
						"--reka-popover-content-available-height": "var(--reka-popper-available-height)",
						"--reka-popover-trigger-width": "var(--reka-popper-anchor-width)",
						"--reka-popover-trigger-height": "var(--reka-popper-anchor-height)"
					},
					role: "dialog"
				}), {
					default: U(() => [R(t.$slots, "default")]),
					_: 3
				}, 16, [
					"id",
					"data-state",
					"aria-labelledby"
				])]),
				_: 3
			}, 8, ["disable-outside-pointer-events"])]),
			_: 3
		}, 8, ["trapped"]));
	}
}), A5 = /* @__PURE__ */ h({
	__name: "PopoverContentModal",
	props: {
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = E5(), a = I(!1);
		f0(!0);
		let o = W2(n, r), { forwardRef: c, currentElement: l } = Y();
		return c4(l), (e, t) => (F(), s(k5, O(V(o), {
			ref: V(c),
			"trap-focus": V(i).open.value,
			"disable-outside-pointer-events": "",
			onCloseAutoFocus: t[0] ||= Te((e) => {
				r("closeAutoFocus", e), a.value || V(i).triggerElement.value?.focus();
			}, ["prevent"]),
			onPointerDownOutside: t[1] ||= (e) => {
				r("pointerDownOutside", e);
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0, i = t.button === 2 || n;
				a.value = i;
			},
			onFocusOutside: t[2] ||= Te(() => {}, ["prevent"])
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["trap-focus"]));
	}
}), j5 = /* @__PURE__ */ h({
	__name: "PopoverContentNonModal",
	props: {
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = E5(), a = I(!1), o = I(!1), c = W2(n, r);
		return (e, t) => (F(), s(k5, O(V(c), {
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			onCloseAutoFocus: t[0] ||= (e) => {
				r("closeAutoFocus", e), e.defaultPrevented || (a.value || V(i).triggerElement.value?.focus(), e.preventDefault()), a.value = !1, o.value = !1;
			},
			onInteractOutside: t[1] ||= async (e) => {
				r("interactOutside", e), e.defaultPrevented || (a.value = !0, e.detail.originalEvent.type === "pointerdown" && (o.value = !0));
				let t = e.target;
				V(i).triggerElement.value?.contains(t) && e.preventDefault(), e.detail.originalEvent.type === "focusin" && o.value && e.preventDefault();
			}
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), M5 = /* @__PURE__ */ h({
	__name: "PopoverContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = E5(), a = W2(n, r), { forwardRef: o } = Y();
		return i.contentId ||= u4(void 0, "reka-popover-content"), (t, n) => (F(), s(V(b4), { present: e.forceMount || V(i).open.value }, {
			default: U(() => [V(i).modal.value ? (F(), s(A5, O({ key: 0 }, V(a), { ref: V(o) }), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16)) : (F(), s(j5, O({ key: 1 }, V(a), { ref: V(o) }), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), N5 = /* @__PURE__ */ h({
	__name: "PopoverPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(O3), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), P5 = /* @__PURE__ */ h({
	__name: "PopoverTrigger",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = E5(), { forwardRef: r, currentElement: i } = Y();
		return n.triggerId ||= u4(void 0, "reka-popover-trigger"), n.contentId ||= u4(void 0, "reka-popover-content"), N(() => {
			n.triggerElement.value = i.value;
		}), (i, a) => (F(), s(oe(V(n).hasCustomAnchor.value ? V(X) : V(x6)), { "as-child": "" }, {
			default: U(() => [p(V(X), {
				id: V(n).triggerId,
				ref: V(r),
				type: e.as === "button" ? "button" : void 0,
				"aria-haspopup": "dialog",
				"aria-expanded": V(n).open.value,
				"aria-controls": V(n).open.value ? V(n).contentId : void 0,
				"data-state": V(n).open.value ? "open" : "closed",
				as: e.as,
				"as-child": t.asChild,
				onClick: V(n).onOpenToggle
			}, {
				default: U(() => [R(i.$slots, "default")]),
				_: 3
			}, 8, [
				"id",
				"type",
				"aria-expanded",
				"aria-controls",
				"data-state",
				"as",
				"as-child",
				"onClick"
			])]),
			_: 3
		}));
	}
}), [F5, I5] = /*#__PURE__*/ J("RangeCalendarRoot"), [L5, R5] = /*#__PURE__*/ J("DropdownMenuRoot"), z5 = /* @__PURE__ */ h({
	__name: "DropdownMenuRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: !1
		},
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		dir: {
			type: String,
			required: !1
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = t;
		Y();
		let i = Kt(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), a = I(), { modal: o, dir: c } = fe(n), l = I2(c);
		return R5({
			open: i,
			onOpenChange: (e) => {
				i.value = e;
			},
			onOpenToggle: () => {
				i.value = !i.value;
			},
			triggerId: "",
			triggerElement: a,
			contentId: "",
			modal: o,
			dir: l
		}), (e, t) => (F(), s(V(a5), {
			open: V(i),
			"onUpdate:open": t[0] ||= (e) => C(i) ? i.value = e : null,
			dir: V(l),
			modal: V(o)
		}, {
			default: U(() => [R(e.$slots, "default", { open: V(i) })]),
			_: 3
		}, 8, [
			"open",
			"dir",
			"modal"
		]));
	}
}), B5 = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "DropdownMenuContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = W2(e, t);
		Y();
		let r = L5(), i = I(!1);
		function a(e) {
			e.defaultPrevented || (i.value || setTimeout(() => {
				r.triggerElement.value?.focus();
			}, 0), i.value = !1, e.preventDefault());
		}
		return r.contentId ||= u4(void 0, "reka-dropdown-menu-content"), (e, t) => (F(), s(V(h5), O({
			id: V(r).contentId,
			"aria-labelledby": V(r)?.triggerId,
			style: {
				"--reka-dropdown-menu-content-transform-origin": "var(--reka-popper-transform-origin)",
				"--reka-dropdown-menu-content-available-width": "var(--reka-popper-available-width)",
				"--reka-dropdown-menu-content-available-height": "var(--reka-popper-available-height)",
				"--reka-dropdown-menu-trigger-width": "var(--reka-popper-anchor-width)",
				"--reka-dropdown-menu-trigger-height": "var(--reka-popper-anchor-height)"
			}
		}, {
			...V(n),
			...V(p3)(e.$attrs)
		}, {
			onCloseAutoFocus: a,
			onInteractOutside: t[0] ||= (e) => {
				if (e.defaultPrevented) return;
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0, a = t.button === 2 || n;
				(!V(r).modal.value || a) && (i.value = !0), V(r).triggerElement.value?.contains(e.target) && e.preventDefault();
			}
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["id", "aria-labelledby"]));
	}
}), V5 = /* @__PURE__ */ h({
	__name: "DropdownMenuGroup",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return Y(), (e, n) => (F(), s(V(v5), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), H5 = /* @__PURE__ */ h({
	__name: "DropdownMenuItem",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = L2(t);
		return Y(), (e, t) => (F(), s(V(u5), j(y({
			...n,
			...V(r)
		})), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), U5 = /* @__PURE__ */ h({
	__name: "DropdownMenuPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(y5), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), W5 = /* @__PURE__ */ h({
	__name: "DropdownMenuTrigger",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = L5(), { forwardRef: r, currentElement: i } = Y();
		return N(() => {
			n.triggerElement = i;
		}), n.triggerId ||= u4(void 0, "reka-dropdown-menu-trigger"), (i, a) => (F(), s(V(Qx), { "as-child": "" }, {
			default: U(() => [p(V(X), {
				id: V(n).triggerId,
				ref: V(r),
				type: e.as === "button" ? "button" : void 0,
				"as-child": t.asChild,
				as: e.as,
				"aria-haspopup": "menu",
				"aria-expanded": V(n).open.value,
				"aria-controls": V(n).open.value ? V(n).contentId : void 0,
				"data-disabled": e.disabled ? "" : void 0,
				disabled: e.disabled,
				"data-state": V(n).open.value ? "open" : "closed",
				onClick: a[0] ||= async (t) => {
					t.defaultPrevented || !e.disabled && t.button === 0 && t.ctrlKey === !1 && (V(n)?.onOpenToggle(), await k(), V(n).open.value && t.preventDefault());
				},
				onKeydown: a[1] ||= Ce((t) => {
					e.disabled || t.defaultPrevented || (["Enter", " "].includes(t.key) && V(n).onOpenToggle(), t.key === "ArrowDown" && V(n).onOpenChange(!0), [
						"Enter",
						" ",
						"ArrowDown"
					].includes(t.key) && t.preventDefault());
				}, [
					"enter",
					"space",
					"arrow-down"
				])
			}, {
				default: U(() => [R(i.$slots, "default")]),
				_: 3
			}, 8, [
				"id",
				"type",
				"as-child",
				"as",
				"aria-expanded",
				"aria-controls",
				"data-disabled",
				"disabled",
				"data-state"
			])]),
			_: 3
		}));
	}
}), [G5, K5] = /*#__PURE__*/ J("HoverCardRoot"), [q5, J5] = /*#__PURE__*/ J("MenubarRoot"), [Y5, X5] = /*#__PURE__*/ J("MenubarMenu"), [Z5, Q5] = /*#__PURE__*/ J(["NavigationMenuRoot", "NavigationMenuSub"], "NavigationMenuContext"), [$5, e7] = /*#__PURE__*/ J("NavigationMenuItem"), t7 = /* @__PURE__ */ new Map(), n7 = !1;
try {
	n7 = new Intl.NumberFormat("de-DE", { signDisplay: "exceptZero" }).resolvedOptions().signDisplay === "exceptZero";
} catch {}
var r7 = !1;
try {
	r7 = new Intl.NumberFormat("de-DE", {
		style: "unit",
		unit: "degree"
	}).resolvedOptions().style === "unit";
} catch {}
var i7 = { degree: { narrow: {
	default: "°",
	"ja-JP": " 度",
	"zh-TW": "度",
	"sl-SI": " °"
} } }, a7 = class {
	constructor(e, t = {}) {
		this.numberFormatter = o7(e, t), this.options = t;
	}
	format(e) {
		let t = "";
		if (t = !n7 && this.options.signDisplay != null ? s7(this.numberFormatter, this.options.signDisplay, e) : this.numberFormatter.format(e), this.options.style === "unit" && !r7) {
			let { unit: e, unitDisplay: n = "short", locale: r } = this.resolvedOptions();
			if (!e) return t;
			let i = i7[e]?.[n];
			t += i[r] || i.default;
		}
		return t;
	}
	formatToParts(e) {
		return this.numberFormatter.formatToParts(e);
	}
	formatRange(e, t) {
		if (typeof this.numberFormatter.formatRange == "function") return this.numberFormatter.formatRange(e, t);
		if (t < e) throw RangeError("End date must be >= start date");
		return `${this.format(e)} \u{2013} ${this.format(t)}`;
	}
	formatRangeToParts(e, t) {
		if (typeof this.numberFormatter.formatRangeToParts == "function") return this.numberFormatter.formatRangeToParts(e, t);
		if (t < e) throw RangeError("End date must be >= start date");
		let n = this.numberFormatter.formatToParts(e), r = this.numberFormatter.formatToParts(t);
		return [
			...n.map((e) => ({
				...e,
				source: "startRange"
			})),
			{
				type: "literal",
				value: " – ",
				source: "shared"
			},
			...r.map((e) => ({
				...e,
				source: "endRange"
			}))
		];
	}
	resolvedOptions() {
		let e = this.numberFormatter.resolvedOptions();
		return !n7 && this.options.signDisplay != null && (e = {
			...e,
			signDisplay: this.options.signDisplay
		}), !r7 && this.options.style === "unit" && (e = {
			...e,
			style: "unit",
			unit: this.options.unit,
			unitDisplay: this.options.unitDisplay
		}), e;
	}
};
function o7(e, t = {}) {
	let { numberingSystem: n } = t;
	if (n && e.includes("-nu-") && (e.includes("-u-") || (e += "-u-"), e += `-nu-${n}`), t.style === "unit" && !r7) {
		let { unit: e, unitDisplay: n = "short" } = t;
		if (!e) throw Error("unit option must be provided with style: \"unit\"");
		if (!i7[e]?.[n]) throw Error(`Unsupported unit ${e} with unitDisplay = ${n}`);
		t = {
			...t,
			style: "decimal"
		};
	}
	let r = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (t7.has(r)) return t7.get(r);
	let i = new Intl.NumberFormat(e, t);
	return t7.set(r, i), i;
}
function s7(e, t, n) {
	if (t === "auto") return e.format(n);
	if (t === "never") return e.format(Math.abs(n));
	{
		let r = !1;
		if (t === "always" ? r = n > 0 || Object.is(n, 0) : t === "exceptZero" && (Object.is(n, -0) || Object.is(n, 0) ? n = Math.abs(n) : r = n > 0), r) {
			let t = e.format(-n), r = e.format(n), i = t.replace(r, "").replace(/\u200e|\u061C/, "");
			return [...i].length !== 1 && console.warn("@react-aria/i18n polyfill for NumberFormat signDisplay: Unsupported case"), t.replace(r, "!!!").replace(i, "+").replace("!!!", r);
		}
		return e.format(n);
	}
}
var c7 = /* @__PURE__ */ RegExp("^.*\\(.*\\).*$"), l7 = [
	"latn",
	"arab",
	"hanidec",
	"deva",
	"beng",
	"fullwide"
], u7 = class {
	constructor(e, t = {}) {
		this.locale = e, this.options = t;
	}
	parse(e) {
		return f7(this.locale, this.options, e).parse(e);
	}
	isValidPartialNumber(e, t, n) {
		return f7(this.locale, this.options, e).isValidPartialNumber(e, t, n);
	}
	getNumberingSystem(e) {
		return f7(this.locale, this.options, e).options.numberingSystem;
	}
}, d7 = /* @__PURE__ */ new Map();
function f7(e, t, n) {
	let r = p7(e, t);
	if (!e.includes("-nu-") && !r.isValidPartialNumber(n)) {
		for (let i of l7) if (i !== r.options.numberingSystem) {
			let r = p7(e + (e.includes("-u-") ? "-nu-" : "-u-nu-") + i, t);
			if (r.isValidPartialNumber(n)) return r;
		}
	}
	return r;
}
function p7(e, t) {
	let n = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : ""), r = d7.get(n);
	return r || (r = new m7(e, t), d7.set(n, r)), r;
}
var m7 = class {
	constructor(e, t = {}) {
		this.locale = e, t.roundingIncrement !== 1 && t.roundingIncrement != null && (t.maximumFractionDigits == null && t.minimumFractionDigits == null ? (t.maximumFractionDigits = 0, t.minimumFractionDigits = 0) : t.maximumFractionDigits == null ? t.maximumFractionDigits = t.minimumFractionDigits : t.minimumFractionDigits ??= t.maximumFractionDigits), this.formatter = new Intl.NumberFormat(e, t), this.options = this.formatter.resolvedOptions(), this.symbols = _7(e, this.formatter, this.options, t), this.options.style === "percent" && ((this.options.minimumFractionDigits ?? 0) > 18 || (this.options.maximumFractionDigits ?? 0) > 18) && console.warn("NumberParser cannot handle percentages with greater than 18 decimal places, please reduce the number in your options.");
	}
	parse(e) {
		let t = this.formatter.resolvedOptions().useGrouping, n = this.sanitize(e);
		if (!t && this.symbols.group && n.includes(this.symbols.group)) return NaN;
		if (this.symbols.group && (n = n.replaceAll(this.symbols.group, "")), this.symbols.decimal && (n = n.replace(this.symbols.decimal, ".")), this.symbols.minusSign && (n = n.replace(this.symbols.minusSign, "-")), n = n.replace(this.symbols.numeral, this.symbols.index), this.options.style === "percent") {
			let e = n.indexOf("-");
			n = n.replace("-", ""), n = n.replace("+", "");
			let t = n.indexOf(".");
			t === -1 && (t = n.length), n = n.replace(".", ""), n = t - 2 == 0 ? `0.${n}` : t - 2 == -1 ? `0.0${n}` : t - 2 == -2 ? "0.00" : `${n.slice(0, t - 2)}.${n.slice(t - 2)}`, e > -1 && (n = `-${n}`);
		}
		let r = n ? +n : NaN;
		if (isNaN(r)) return NaN;
		if (this.options.style === "percent") {
			let e = {
				...this.options,
				style: "decimal",
				minimumFractionDigits: Math.min((this.options.minimumFractionDigits ?? 0) + 2, 20),
				maximumFractionDigits: Math.min((this.options.maximumFractionDigits ?? 0) + 2, 20)
			};
			return new u7(this.locale, e).parse(new a7(this.locale, e).format(r));
		}
		return this.options.currencySign === "accounting" && c7.test(e) && (r = -1 * r), r;
	}
	sanitize(e) {
		let t = this.formatter.resolvedOptions().useGrouping;
		return this.symbols.noNumeralUnits.length > 0 && this.symbols.noNumeralUnits.find((t) => t.unit === e) ? this.symbols.noNumeralUnits.find((t) => t.unit === e).value.toString() : (e = e.replace(this.symbols.literals, ""), this.symbols.minusSign && (e = e.replace("-", this.symbols.minusSign)), this.options.numberingSystem === "arab" && (this.symbols.decimal && (e = v7(e, ",", this.symbols.decimal), e = v7(e, "،", this.symbols.decimal)), this.symbols.group && t && (e = v7(e, ".", this.symbols.group))), this.symbols.group === "’" && e.includes("'") && t && (e = v7(e, "'", this.symbols.group)), this.options.locale === "fr-FR" && this.symbols.group && t && (e = v7(e, " ", this.symbols.group), e = v7(e, /\u00A0/g, this.symbols.group)), e);
	}
	isValidPartialNumber(e, t = -1e400, n = 1e400) {
		let r = this.formatter.resolvedOptions().useGrouping;
		return e = this.sanitize(e), this.symbols.minusSign && e.startsWith(this.symbols.minusSign) && t < 0 ? e = e.slice(this.symbols.minusSign.length) : this.symbols.plusSign && e.startsWith(this.symbols.plusSign) && n > 0 && (e = e.slice(this.symbols.plusSign.length)), this.symbols.decimal && e.indexOf(this.symbols.decimal) > -1 && this.options.maximumFractionDigits === 0 ? !1 : (this.symbols.group && r && (e = v7(e, this.symbols.group, "")), e = e.replace(this.symbols.numeral, ""), this.symbols.decimal && (e = e.replace(this.symbols.decimal, "")), e.length === 0);
	}
}, h7 = /* @__PURE__ */ new Set([
	"decimal",
	"fraction",
	"integer",
	"minusSign",
	"plusSign",
	"group"
]), g7 = [
	0,
	4,
	2,
	1,
	11,
	20,
	3,
	7,
	100,
	21,
	.1,
	1.1
];
function _7(e, t, n, r) {
	let i = new Intl.NumberFormat(e, {
		...n,
		minimumSignificantDigits: 1,
		maximumSignificantDigits: 21,
		roundingIncrement: 1,
		roundingPriority: "auto",
		roundingMode: "halfExpand",
		useGrouping: !0
	}), a = i.formatToParts(-10000.111), o = i.formatToParts(10000.111), s = g7.map((e) => i.formatToParts(e)), c = s.map((e, t) => {
		let n = e.find((e) => e.type === "unit");
		return n && !e.some((e) => e.type === "integer" || e.type === "fraction") ? {
			unit: n.value,
			value: g7[t]
		} : null;
	}).filter((e) => !!e), l = a.find((e) => e.type === "minusSign")?.value ?? "-", u = o.find((e) => e.type === "plusSign")?.value;
	u || r?.signDisplay !== "exceptZero" && r?.signDisplay !== "always" || (u = "+");
	let d = new Intl.NumberFormat(e, {
		...n,
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	}).formatToParts(.001).find((e) => e.type === "decimal")?.value, f = a.find((e) => e.type === "group")?.value, p = a.filter((e) => !h7.has(e.type)).map((e) => y7(e.value)), m = s.flatMap((e) => e.filter((e) => !h7.has(e.type)).map((e) => y7(e.value))), h = [.../* @__PURE__ */ new Set([...p, ...m])].sort((e, t) => t.length - e.length), g = h.length === 0 ? /* @__PURE__ */ RegExp("\\p{White_Space}|\\p{Cf}", "gu") : RegExp(`${h.join("|")}|\\p{White_Space}|\\p{Cf}`, "gu"), _ = [...new Intl.NumberFormat(n.locale, { useGrouping: !1 }).format(9876543210)].reverse(), v = new Map(_.map((e, t) => [e, t])), y = RegExp(`[${_.join("")}]`, "g");
	return {
		minusSign: l,
		plusSign: u,
		decimal: d,
		group: f,
		literals: g,
		numeral: y,
		numerals: _,
		index: (e) => String(v.get(e)),
		noNumeralUnits: c
	};
}
function v7(e, t, n) {
	return e.replaceAll ? e.replaceAll(t, n) : e.split(t).join(n);
}
function y7(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
var [b7, x7] = /*#__PURE__*/ J("NumberFieldRoot"), [S7, C7] = /*#__PURE__*/ J("PaginationRoot"), [w7, T7] = /*#__PURE__*/ J("PinInputRoot"), [E7, D7] = /*#__PURE__*/ J("ProgressRoot"), [O7, k7] = /*#__PURE__*/ J("RadioGroupRoot"), [A7, j7] = /*#__PURE__*/ J("RadioGroupItem"), [M7, N7] = /*#__PURE__*/ J("ScrollAreaRoot"), [P7, F7] = /*#__PURE__*/ J("ScrollAreaScrollbar"), [I7, L7] = /*#__PURE__*/ J("ScrollAreaScrollbarVisible"), R7 = [
	" ",
	"Enter",
	"ArrowUp",
	"ArrowDown"
], z7 = [" ", "Enter"];
function B7(e, t, n) {
	return e === void 0 ? !1 : Array.isArray(e) ? e.some((e) => V7(e, t, n)) : V7(e, t, n);
}
function V7(e, t, n) {
	return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? e?.[n] === t?.[n] : W1(e, t);
}
function H7(e) {
	return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
var U7 = ["value"], [W7, G7] = /*#__PURE__*/ J("SelectRoot"), K7 = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "SelectRoot",
	props: {
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			required: !1
		},
		defaultValue: {
			type: null,
			required: !1
		},
		modelValue: {
			type: null,
			required: !1,
			default: void 0
		},
		nullableValue: {
			type: String,
			required: !1,
			default: ""
		},
		by: {
			type: [String, Function],
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1
		},
		autocomplete: {
			type: String,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: ["update:modelValue", "update:open"],
	setup(e, { emit: t }) {
		let r = e, i = t, { multiple: a, dir: u } = fe(r), d = zx(null), f = o(() => r.name ?? d?.name.value), p = o(() => d ? r.required || d.required.value : r.required), m = o(() => !!(r.disabled || d?.disabled.value)), h = Kt(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? (a.value ? [] : void 0),
			passive: r.modelValue === void 0,
			deep: !0
		}), g = Kt(r, "open", i, {
			defaultValue: r.defaultOpen,
			passive: r.open === void 0
		}), _ = I(), v = I(), y = I({
			x: 0,
			y: 0
		}), b = o(() => a.value && Array.isArray(h.value) ? h.value?.length === 0 : Y1(h.value));
		H(h, () => {
			d?.reportControlState({ filled: !b.value });
		}), W3({ isProvider: !0 });
		let x = I2(u), S = H2(_), C = I(/* @__PURE__ */ new Set()), w = o(() => Array.from(C.value).map((e) => e.value).join(";"));
		function T(e) {
			let t;
			if (a.value) {
				let n = Array.isArray(h.value) ? [...h.value] : [], i = n.findIndex((t) => V7(t, e, r.by));
				i === -1 ? n.push(e) : n.splice(i, 1), t = [...n];
			} else t = e;
			h.value = t, d?.handleControlInput({ value: t });
		}
		function E(e) {
			return Array.from(C.value).find((t) => B7(e, t.value, r.by));
		}
		return G7({
			triggerElement: _,
			onTriggerChange: (e) => {
				_.value = e;
			},
			valueElement: v,
			onValueElementChange: (e) => {
				v.value = e;
			},
			contentId: "",
			modelValue: h,
			onValueChange: T,
			by: r.by,
			open: g,
			multiple: a,
			required: p,
			onOpenChange: (e) => {
				g.value = e;
			},
			dir: x,
			triggerPointerDownPosRef: y,
			disabled: m,
			isEmptyModelValue: b,
			optionsSet: C,
			onOptionAdd: (e) => {
				let t = E(e.value);
				t && C.value.delete(t), C.value.add(e);
			},
			onOptionRemove: (e) => {
				let t = E(e.value);
				t && C.value.delete(t);
			}
		}), (t, r) => (F(), s(V(b6), null, {
			default: U(() => [R(t.$slots, "default", {
				modelValue: V(h),
				open: V(g)
			}), V(S) && f.value ? (F(), s(q7, {
				key: w.value,
				"aria-hidden": "true",
				tabindex: "-1",
				multiple: V(a),
				required: p.value,
				name: f.value,
				autocomplete: e.autocomplete,
				disabled: m.value,
				value: V(h)
			}, {
				default: U(() => [V(Y1)(V(h)) ? (F(), l("option", {
					key: 0,
					value: e.nullableValue
				}, null, 8, U7)) : c("v-if", !0), (F(!0), l(n, null, L(Array.from(C.value), (e) => (F(), l("option", O({ key: e.value ?? "" }, { ref_for: !0 }, e), null, 16))), 128))]),
				_: 1
			}, 8, [
				"multiple",
				"required",
				"name",
				"autocomplete",
				"disabled",
				"value"
			])) : c("v-if", !0)]),
			_: 3
		}));
	}
}), q7 = /* @__PURE__ */ h({
	__name: "BubbleSelect",
	props: {
		autocomplete: {
			type: String,
			required: !1
		},
		autofocus: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		form: {
			type: String,
			required: !1
		},
		multiple: {
			type: Boolean,
			required: !1
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		},
		size: {
			type: Number,
			required: !1
		},
		value: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = I(), r = W7();
		H(() => t.value, (e, t) => {
			let r = window.HTMLSelectElement.prototype, i = Object.getOwnPropertyDescriptor(r, "value").set;
			if (e !== t && i && n.value) {
				let t = new Event("change", { bubbles: !0 });
				i.call(n.value, e), n.value.dispatchEvent(t);
			}
		});
		function i(e) {
			r.onValueChange(e.target.value);
		}
		return (e, r) => (F(), s(V(G3), { "as-child": "" }, {
			default: U(() => [u("select", O({
				ref_key: "selectElement",
				ref: n
			}, t, { onInput: i }), [R(e.$slots, "default")], 16)]),
			_: 3
		}));
	}
}), J7 = /* @__PURE__ */ h({
	__name: "SelectPopperPosition",
	props: {
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1,
			default: "start"
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1,
			default: 10
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = U2(e);
		return (e, n) => (F(), s(V(F8), O(V(t), { style: {
			boxSizing: "border-box",
			"--reka-select-content-transform-origin": "var(--reka-popper-transform-origin)",
			"--reka-select-content-available-width": "var(--reka-popper-available-width)",
			"--reka-select-content-available-height": "var(--reka-popper-available-height)",
			"--reka-select-trigger-width": "var(--reka-popper-anchor-width)",
			"--reka-select-trigger-height": "var(--reka-popper-anchor-height)"
		} }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Y7 = {
	onViewportChange: () => {},
	itemTextRefCallback: () => {},
	itemRefCallback: () => {}
}, [X7, Z7] = /*#__PURE__*/ J("SelectContent"), Q7 = /* @__PURE__ */ h({
	__name: "SelectContentImpl",
	props: {
		position: {
			type: String,
			required: !1,
			default: "item-aligned"
		},
		bodyLock: {
			type: Boolean,
			required: !1,
			default: !0
		},
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1,
			default: "start"
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: [
		"closeAutoFocus",
		"escapeKeyDown",
		"pointerDownOutside"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = W7();
		B2(), f0(n.bodyLock);
		let { CollectionSlot: a, getItems: c } = W3(), l = I();
		c4(l);
		let { search: u, handleTypeaheadSearch: d } = h4(), f = I(), m = I(), h = I(), g = I(!1), _ = I(!1), v = I(!1);
		function y() {
			m.value && l.value && m3([m.value, l.value]);
		}
		H(g, () => {
			y();
		});
		let { onOpenChange: b, triggerPointerDownPosRef: x } = i;
		ve((e) => {
			if (!l.value) return;
			let t = {
				x: 0,
				y: 0
			}, n = (e) => {
				t = {
					x: Math.abs(Math.round(e.pageX) - (x.value?.x ?? 0)),
					y: Math.abs(Math.round(e.pageY) - (x.value?.y ?? 0))
				};
			}, r = (e) => {
				e.pointerType !== "touch" && (t.x <= 10 && t.y <= 10 ? e.preventDefault() : l.value?.contains(e.target) || b(!1), document.removeEventListener("pointermove", n), x.value = null);
			};
			x.value !== null && (document.addEventListener("pointermove", n), document.addEventListener("pointerup", r, {
				capture: !0,
				once: !0
			})), e(() => {
				document.removeEventListener("pointermove", n), document.removeEventListener("pointerup", r, { capture: !0 });
			});
		});
		function S(e) {
			let t = e.ctrlKey || e.altKey || e.metaKey;
			if (e.key === "Tab" && e.preventDefault(), e.code === "Space") {
				if (u.value === "") return;
				e.preventDefault();
			}
			if (!t && e.key.length === 1 && d(e.key, c()), [
				"ArrowUp",
				"ArrowDown",
				"Home",
				"End"
			].includes(e.key)) {
				let t = [...c().map((e) => e.ref)];
				if (["ArrowUp", "End"].includes(e.key) && (t = t.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(e.key)) {
					let r = e.target, i = t.indexOf(r);
					t = n.loop ? g4(t, i + 1) : t.slice(i + 1);
				}
				setTimeout(() => m3(t)), e.preventDefault();
			}
		}
		let C = G(n, "loop"), w = U2(o(() => n.position === "popper" ? C : {}).value);
		return Z7({
			content: l,
			viewport: f,
			onViewportChange: (e) => {
				f.value = e;
			},
			itemRefCallback: (e, t, n) => {
				let r = !_.value && !n, a = B7(i.modelValue.value, t, i.by);
				if (i.multiple.value) {
					if (v.value) return;
					(a || r) && (m.value = e, a && (v.value = !0));
				} else (a || r) && (m.value = e);
				r && (_.value = !0);
			},
			selectedItem: m,
			selectedItemText: h,
			onItemLeave: () => {
				l.value?.focus();
			},
			itemTextRefCallback: (e, t, n) => {
				let r = !_.value && !n;
				(B7(i.modelValue.value, t, i.by) || r) && (h.value = e);
			},
			focusSelectedItem: y,
			position: n.position,
			isPositioned: g,
			searchRef: u
		}), (t, n) => (F(), s(V(a), null, {
			default: U(() => [p(V(o3), {
				"as-child": "",
				onMountAutoFocus: n[6] ||= Te(() => {}, ["prevent"]),
				onUnmountAutoFocus: n[7] ||= (e) => {
					r("closeAutoFocus", e), e.defaultPrevented || (V(i).triggerElement.value?.focus({ preventScroll: !0 }), e.preventDefault());
				}
			}, {
				default: U(() => [p(V(G4), {
					"as-child": "",
					"disable-outside-pointer-events": e.disableOutsidePointerEvents,
					onFocusOutside: n[2] ||= Te(() => {}, ["prevent"]),
					onDismiss: n[3] ||= (e) => V(i).onOpenChange(!1),
					onEscapeKeyDown: n[4] ||= (e) => r("escapeKeyDown", e),
					onPointerDownOutside: n[5] ||= (e) => r("pointerDownOutside", e)
				}, {
					default: U(() => [(F(), s(oe(e.position === "popper" ? J7 : t9), O({
						...t.$attrs,
						...V(w)
					}, {
						id: V(i).contentId,
						ref: (e) => {
							if (!e) return;
							let t = V(Nt)(e);
							t?.hasAttribute("data-reka-popper-content-wrapper") ? l.value = t.firstElementChild : l.value = t;
						},
						role: "listbox",
						"data-state": V(i).open.value ? "open" : "closed",
						dir: V(i).dir.value,
						style: {
							display: "flex",
							flexDirection: "column",
							outline: "none"
						},
						onContextmenu: n[0] ||= Te(() => {}, ["prevent"]),
						onPlaced: n[1] ||= (e) => g.value = !0,
						onKeydown: S
					}), {
						default: U(() => [R(t.$slots, "default")]),
						_: 3
					}, 16, [
						"id",
						"data-state",
						"dir",
						"onKeydown"
					]))]),
					_: 3
				}, 8, ["disable-outside-pointer-events"])]),
				_: 3
			})]),
			_: 3
		}));
	}
}), [$7, e9] = /*#__PURE__*/ J("SelectItemAlignedPosition"), t9 = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "SelectItemAlignedPosition",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["placed"],
	setup(e, { emit: t }) {
		let n = e, r = t, { getItems: i } = W3(), a = W7(), o = X7(), s = I(!1), c = I(!0), u = I(), { forwardRef: d, currentElement: f } = Y(), { viewport: m, selectedItem: h, selectedItemText: g, focusSelectedItem: _ } = o;
		function v() {
			if (a.triggerElement.value && a.valueElement.value && u.value && f.value && m?.value && h?.value && g?.value) {
				let e = a.triggerElement.value.getBoundingClientRect(), t = f.value.getBoundingClientRect(), n = a.valueElement.value.getBoundingClientRect(), o = g.value.getBoundingClientRect();
				if (a.dir.value !== "rtl") {
					let r = o.left - t.left, i = n.left - r, a = e.left - i, s = e.width + a, c = Math.max(s, t.width), l = window.innerWidth - 10, d = K1(i, 10, Math.max(10, l - c));
					u.value.style.minWidth = `${s}px`, u.value.style.left = `${d}px`;
				} else {
					let r = t.right - o.right, i = window.innerWidth - n.right - r, a = window.innerWidth - e.right - i, s = e.width + a, c = Math.max(s, t.width), l = window.innerWidth - 10, d = K1(i, 10, Math.max(10, l - c));
					u.value.style.minWidth = `${s}px`, u.value.style.right = `${d}px`;
				}
				let c = i().map((e) => e.ref), l = window.innerHeight - 20, d = m.value.scrollHeight, p = window.getComputedStyle(f.value), _ = Number.parseInt(p.borderTopWidth, 10), v = Number.parseInt(p.paddingTop, 10), y = Number.parseInt(p.borderBottomWidth, 10), b = Number.parseInt(p.paddingBottom, 10), x = _ + v + d + b + y, S = Math.min(h.value.offsetHeight * 5, x), C = window.getComputedStyle(m.value), w = Number.parseInt(C.paddingTop, 10), T = Number.parseInt(C.paddingBottom, 10), E = e.top + e.height / 2 - 10, D = l - E, O = h.value.offsetHeight / 2, k = h.value.offsetTop + O, A = _ + v + k, j = x - A;
				if (A <= E) {
					let e = h.value === c.at(-1);
					u.value.style.bottom = "0px";
					let t = f.value.clientHeight - m.value.offsetTop - m.value.offsetHeight, n = A + Math.max(D, O + (e ? T : 0) + t + y);
					u.value.style.height = `${n}px`;
				} else {
					let e = h.value === c[0];
					u.value.style.top = "0px";
					let t = Math.max(E, _ + m.value.offsetTop + (e ? w : 0) + O) + j;
					u.value.style.height = `${t}px`, m.value.scrollTop = A - E + m.value.offsetTop;
				}
				u.value.style.margin = "10px 0", u.value.style.minHeight = `${S}px`, u.value.style.maxHeight = `${l}px`, r("placed"), requestAnimationFrame(() => s.value = !0);
			}
		}
		let y = I("");
		N(async () => {
			await k(), v(), f.value && (y.value = window.getComputedStyle(f.value).zIndex);
		});
		function b(e) {
			e && c.value === !0 && (v(), _?.(), c.value = !1);
		}
		return Gt(a.triggerElement, () => {
			v();
		}), e9({
			contentWrapper: u,
			shouldExpandOnScrollRef: s,
			onScrollButtonChange: b
		}), (e, t) => (F(), l("div", {
			ref_key: "contentWrapperElement",
			ref: u,
			style: M({
				display: "flex",
				flexDirection: "column",
				position: "fixed",
				zIndex: y.value
			})
		}, [p(V(X), O({
			ref: V(d),
			style: {
				boxSizing: "border-box",
				maxHeight: "100%"
			}
		}, {
			...e.$attrs,
			...n
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16)], 4));
	}
}), n9 = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "SelectProvider",
	props: { context: {
		type: Object,
		required: !0
	} },
	setup(e) {
		return G7(e.context), Z7(Y7), (e, t) => R(e.$slots, "default");
	}
}), r9 = { key: 1 }, i9 = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "SelectContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		position: {
			type: String,
			required: !1
		},
		bodyLock: {
			type: Boolean,
			required: !1
		},
		loop: {
			type: Boolean,
			required: !1
		},
		memoDependencies: {
			type: Array,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		sideFlip: {
			type: Boolean,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		alignFlip: {
			type: Boolean,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		hideShiftedArrow: {
			type: Boolean,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: !1
		},
		prioritizePosition: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		dir: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"closeAutoFocus",
		"escapeKeyDown",
		"pointerDownOutside"
	],
	setup(e, { emit: t }) {
		let n = e, i = W2(n, t), a = W7(), u = I();
		N(() => {
			u.value = new DocumentFragment();
		});
		let d = I(), f = o(() => n.forceMount || a.open.value), m = I(f.value), h;
		function g() {
			h &&= (clearTimeout(h), void 0);
		}
		return H(f, (e, t, n) => {
			g(), h = setTimeout(() => {
				m.value = f.value, h = void 0;
			}), n(g);
		}), P(g), (e, t) => f.value || m.value || d.value?.present ? (F(), s(V(b4), {
			key: 0,
			ref_key: "presenceRef",
			ref: d,
			present: f.value
		}, {
			default: U(() => [p(Q7, j(y({
				...V(i),
				...e.$attrs
			})), {
				default: U(() => [R(e.$slots, "default")]),
				_: 3
			}, 16)]),
			_: 3
		}, 8, ["present"])) : u.value ? (F(), l("div", r9, [(F(), s(r, { to: u.value }, [p(n9, { context: V(a) }, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, ["context"])], 8, ["to"]))])) : c("v-if", !0);
	}
}), [a9, o9] = /*#__PURE__*/ J("SelectGroup"), s9 = /* @__PURE__ */ h({
	__name: "SelectGroup",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = u4(void 0, "reka-select-group");
		return o9({ id: n }), (e, r) => (F(), s(V(X), O({ role: "group" }, t, { "aria-labelledby": V(n) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["aria-labelledby"]));
	}
}), c9 = /* @__PURE__ */ h({
	__name: "SelectIcon",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		return (t, n) => (F(), s(V(X), {
			"aria-hidden": "true",
			as: e.as,
			"as-child": e.asChild
		}, {
			default: U(() => [R(t.$slots, "default", {}, () => [n[0] ||= f("▼", -1)])]),
			_: 3
		}, 8, ["as", "as-child"]));
	}
}), [l9, u9] = /*#__PURE__*/ J("SelectItem"), d9 = /* @__PURE__ */ h({
	__name: "SelectItem",
	props: {
		value: {
			type: null,
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		textValue: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, { disabled: i } = fe(n), a = W7(), c = X7(), { forwardRef: l, currentElement: u } = Y(), { CollectionItem: d } = W3(), f = o(() => B7(a.modelValue?.value, n.value, a.by)), m = I(!1), h = I(n.textValue ?? ""), g = u4(void 0, "reka-select-item-text");
		async function _(e) {
			e.defaultPrevented || J1("select.select", v, {
				originalEvent: e,
				value: n.value
			});
		}
		async function v(e) {
			await k(), r("select", e), e.defaultPrevented || i.value || (a.onValueChange(n.value), a.multiple.value || a.onOpenChange(!1));
		}
		async function y(e) {
			await k(), e.defaultPrevented || (i.value ? c.onItemLeave?.() : e.currentTarget?.focus({ preventScroll: !0 }));
		}
		async function b(e) {
			await k(), e.defaultPrevented || e.currentTarget === q1() && c.onItemLeave?.();
		}
		async function x(e) {
			await k(), e.defaultPrevented || (c.searchRef?.value === "" || e.key !== " ") && (z7.includes(e.key) && _(e), e.key === " " && e.preventDefault());
		}
		if (n.value === "") throw Error("A <SelectItem /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");
		return N(() => {
			u.value && c.itemRefCallback(u.value, n.value, n.disabled);
		}), u9({
			value: n.value,
			disabled: i,
			textId: g,
			isSelected: f,
			onItemTextChange: (e) => {
				h.value = ((h.value || e?.textContent) ?? "").trim();
			}
		}), (t, n) => (F(), s(V(d), { value: { textValue: h.value } }, {
			default: U(() => [p(V(X), {
				ref: V(l),
				role: "option",
				"aria-labelledby": V(g),
				"data-highlighted": m.value ? "" : void 0,
				"aria-selected": f.value,
				"data-state": f.value ? "checked" : "unchecked",
				"aria-disabled": V(i) || void 0,
				"data-disabled": V(i) ? "" : void 0,
				tabindex: V(i) ? void 0 : -1,
				as: e.as,
				"as-child": e.asChild,
				onFocus: n[0] ||= (e) => m.value = !0,
				onBlur: n[1] ||= (e) => m.value = !1,
				onPointerup: _,
				onPointerdown: n[2] ||= (e) => {
					e.currentTarget.focus({ preventScroll: !0 });
				},
				onTouchend: n[3] ||= Te(() => {}, ["prevent", "stop"]),
				onPointermove: y,
				onPointerleave: b,
				onKeydown: x
			}, {
				default: U(() => [R(t.$slots, "default", { selected: f.value })]),
				_: 3
			}, 8, [
				"aria-labelledby",
				"data-highlighted",
				"aria-selected",
				"data-state",
				"aria-disabled",
				"data-disabled",
				"tabindex",
				"as",
				"as-child"
			])]),
			_: 3
		}, 8, ["value"]));
	}
}), f9 = /* @__PURE__ */ h({
	__name: "SelectItemIndicator",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let { forwardRef: t } = Y(), n = l9();
		return (r, i) => (F(), s(V(b4), { present: e.forceMount || V(n).isSelected.value }, {
			default: U(() => [p(V(X), {
				ref: V(t),
				"aria-hidden": "true",
				"data-state": V(n).isSelected.value ? "checked" : "unchecked",
				as: e.as,
				"as-child": e.asChild
			}, {
				default: U(() => [R(r.$slots, "default")]),
				_: 3
			}, 8, [
				"data-state",
				"as",
				"as-child"
			])]),
			_: 3
		}, 8, ["present"]));
	}
}), p9 = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "SelectItemText",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = e, n = W7(), r = X7(), i = l9(), { forwardRef: a, currentElement: c } = Y(), l = o(() => ({
			value: i.value,
			disabled: i.disabled.value,
			textContent: c.value?.textContent ?? i.value?.toString() ?? ""
		}));
		return N(() => {
			c.value && (i.onItemTextChange(c.value), r.itemTextRefCallback(c.value, i.value, i.disabled.value), n.onOptionAdd(l.value));
		}), P(() => {
			n.onOptionRemove(l.value);
		}), (e, n) => (F(), s(V(X), O({
			id: V(i).textId,
			ref: V(a)
		}, {
			...t,
			...e.$attrs
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), m9 = /* @__PURE__ */ h({
	__name: "SelectLabel",
	props: {
		for: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "div"
		}
	},
	setup(e) {
		let t = e, n = a9({ id: "" });
		return (e, r) => (F(), s(V(X), O(t, { id: V(n).id }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), h9 = /* @__PURE__ */ h({
	__name: "SelectPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(O3), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), g9 = /* @__PURE__ */ h({
	__name: "SelectScrollButtonImpl",
	emits: ["autoScroll"],
	setup(e, { emit: t }) {
		let n = t, { getItems: r } = W3(), i = X7(), a = I(null);
		function o() {
			a.value !== null && (window.clearInterval(a.value), a.value = null);
		}
		ve(() => {
			r().map((e) => e.ref).find((e) => e === q1())?.scrollIntoView({ block: "nearest" });
		});
		function c() {
			a.value === null && (a.value = window.setInterval(() => {
				n("autoScroll");
			}, 50));
		}
		function l() {
			i.onItemLeave?.(), a.value === null && (a.value = window.setInterval(() => {
				n("autoScroll");
			}, 50));
		}
		return ee(() => o()), (e, t) => (F(), s(V(X), O({
			"aria-hidden": "true",
			style: { flexShrink: 0 }
		}, e.$parent?.$props, {
			onPointerdown: c,
			onPointermove: l,
			onPointerleave: t[0] ||= () => {
				o();
			}
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), _9 = /* @__PURE__ */ h({
	__name: "SelectScrollDownButton",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = X7(), n = t.position === "item-aligned" ? $7() : void 0, { forwardRef: r, currentElement: i } = Y(), a = I(!1);
		return ve((e) => {
			if (t.viewport?.value && t.isPositioned?.value) {
				let n = t.viewport.value;
				function r() {
					let e = n.scrollHeight - n.clientHeight;
					a.value = Math.ceil(n.scrollTop) < e;
				}
				r(), n.addEventListener("scroll", r), e(() => n.removeEventListener("scroll", r));
			}
		}), H(i, () => {
			i.value && n?.onScrollButtonChange(i.value);
		}), (e, n) => a.value ? (F(), s(g9, {
			key: 0,
			ref: V(r),
			onAutoScroll: n[0] ||= () => {
				let { viewport: e, selectedItem: n } = V(t);
				e?.value && n?.value && (e.value.scrollTop = e.value.scrollTop + n.value.offsetHeight);
			}
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 512)) : c("v-if", !0);
	}
}), v9 = /* @__PURE__ */ h({
	__name: "SelectScrollUpButton",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = X7(), n = t.position === "item-aligned" ? $7() : void 0, { forwardRef: r, currentElement: i } = Y(), a = I(!1);
		return ve((e) => {
			if (t.viewport?.value && t.isPositioned?.value) {
				let n = t.viewport.value;
				function r() {
					a.value = n.scrollTop > 0;
				}
				r(), n.addEventListener("scroll", r), e(() => n.removeEventListener("scroll", r));
			}
		}), H(i, () => {
			i.value && n?.onScrollButtonChange(i.value);
		}), (e, n) => a.value ? (F(), s(g9, {
			key: 0,
			ref: V(r),
			onAutoScroll: n[0] ||= () => {
				let { viewport: e, selectedItem: n } = V(t);
				e?.value && n?.value && (e.value.scrollTop = e.value.scrollTop - n.value.offsetHeight);
			}
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 512)) : c("v-if", !0);
	}
}), y9 = /* @__PURE__ */ h({
	__name: "SelectTrigger",
	props: {
		disabled: {
			type: Boolean,
			required: !1
		},
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = W7(), { forwardRef: r, currentElement: i } = Y(), a = o(() => n.disabled?.value || t.disabled);
		n.contentId ||= u4(void 0, "reka-select-content"), N(() => {
			n.onTriggerChange(i.value);
		});
		let c = zx(null), l = me();
		function u() {
			return l.id ?? c?.fieldId.value;
		}
		function d() {
			let e = (e, t) => [e, t].filter(Boolean).join(" ") || void 0;
			return {
				...c?.dataAttributes.value,
				id: u(),
				"aria-labelledby": e(l["aria-labelledby"], c?.labelId.value),
				"aria-describedby": e(l["aria-describedby"], c?.describedBy.value),
				"aria-invalid": l["aria-invalid"] ?? (c?.invalid.value || void 0)
			};
		}
		function f() {
			c?.handleControlFocus();
		}
		function m() {
			c?.handleControlBlur();
		}
		let h;
		N(() => {
			h = c?.registerControl({
				id: u,
				element: () => i.value,
				getValue: () => n.modelValue.value,
				required: () => !!n.required?.value
			});
		}), ee(() => h?.());
		let { getItems: g } = W3(), { search: _, handleTypeaheadSearch: v, resetTypeahead: y } = h4();
		function b() {
			a.value || (n.onOpenChange(!0), y());
		}
		function x(e) {
			b(), n.triggerPointerDownPosRef.value = {
				x: Math.round(e.pageX),
				y: Math.round(e.pageY)
			};
		}
		function S(e) {
			return e.button === 0 && e.ctrlKey === !1;
		}
		let C = !1;
		function w(e) {
			if (e.defaultPrevented) return;
			if (e.pointerType === "touch") return e.preventDefault();
			let t = e.target;
			t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), S(e) && (x(e), C = !0);
		}
		function T(e) {
			e.defaultPrevented || S(e) && e.preventDefault();
		}
		function E(e) {
			e.defaultPrevented || C || e.currentTarget?.focus(), C = !1;
		}
		function D(e) {
			e.defaultPrevented || (e.preventDefault(), e.pointerType === "touch" && x(e));
		}
		function k(e) {
			if (e.defaultPrevented) return;
			let t = _.value !== "";
			!(e.ctrlKey || e.altKey || e.metaKey) && e.key.length === 1 && v(e.key, g()), t && e.key === " " || R7.includes(e.key) && (b(), e.preventDefault());
		}
		return (t, i) => (F(), s(V(x6), {
			"as-child": "",
			reference: e.reference
		}, {
			default: U(() => [p(V(X), O(d(), {
				ref: V(r),
				role: "combobox",
				type: e.as === "button" ? "button" : void 0,
				"aria-controls": V(n).open.value ? V(n).contentId : void 0,
				"aria-expanded": V(n).open.value || !1,
				"aria-required": V(n).required?.value,
				"aria-autocomplete": "none",
				disabled: a.value,
				dir: V(n)?.dir.value,
				"data-state": V(n)?.open.value ? "open" : "closed",
				"data-disabled": a.value ? "" : void 0,
				"data-placeholder": V(H7)(V(n).modelValue?.value) ? "" : void 0,
				"as-child": e.asChild,
				as: e.as,
				onClick: E,
				onPointerdown: w,
				onMousedown: T,
				onFocus: f,
				onBlur: m,
				onPointerup: D,
				onKeydown: k
			}), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, [
				"type",
				"aria-controls",
				"aria-expanded",
				"aria-required",
				"disabled",
				"dir",
				"data-state",
				"data-disabled",
				"data-placeholder",
				"as-child",
				"as"
			])]),
			_: 3
		}, 8, ["reference"]));
	}
}), b9 = /* @__PURE__ */ h({
	__name: "SelectValue",
	props: {
		placeholder: {
			type: String,
			required: !1,
			default: ""
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = e, { forwardRef: n, currentElement: r } = Y(), i = W7();
		N(() => {
			i.valueElement = r;
		});
		let a = o(() => {
			let e = [], t = Array.from(i.optionsSet.value), n = (e) => t.find((t) => B7(e, t.value, i.by));
			return e = Array.isArray(i.modelValue.value) ? i.modelValue.value.map((e) => n(e)?.textContent ?? "") : [n(i.modelValue.value)?.textContent ?? ""], e.filter(Boolean);
		}), c = o(() => a.value.length ? a.value.join(", ") : t.placeholder);
		return (r, o) => (F(), s(V(X), {
			ref: V(n),
			as: e.as,
			"as-child": e.asChild,
			style: { pointerEvents: "none" },
			"data-placeholder": a.value.length ? void 0 : t.placeholder
		}, {
			default: U(() => [R(r.$slots, "default", {
				selectedLabel: a.value,
				modelValue: V(i).modelValue.value
			}, () => [f(z(c.value), 1)])]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"data-placeholder"
		]));
	}
}), x9 = /* @__PURE__ */ h({
	__name: "SelectViewport",
	props: {
		nonce: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, { nonce: r } = fe(t), i = rx(r), a = X7(), o = a.position === "item-aligned" ? $7() : void 0, { forwardRef: s, currentElement: c } = Y();
		N(() => {
			a?.onViewportChange(c.value);
		});
		let u = I(0);
		function d(e) {
			let t = e.currentTarget, { shouldExpandOnScrollRef: n, contentWrapper: r } = o ?? {};
			if (n?.value && r?.value) {
				let e = Math.abs(u.value - t.scrollTop);
				if (e > 0) {
					let n = window.innerHeight - 20, i = Number.parseFloat(r.value.style.minHeight), a = Number.parseFloat(r.value.style.height), o = Math.max(i, a);
					if (o < n) {
						let i = o + e, a = Math.min(n, i), s = i - a;
						r.value.style.height = `${a}px`, r.value.style.bottom === "0px" && (t.scrollTop = s > 0 ? s : 0, r.value.style.justifyContent = "flex-end");
					}
				}
			}
			u.value = t.scrollTop;
		}
		return (e, r) => (F(), l(n, null, [p(V(X), O({
			ref: V(s),
			"data-reka-select-viewport": "",
			role: "presentation"
		}, {
			...e.$attrs,
			...t
		}, {
			style: {
				position: "relative",
				flex: 1,
				overflow: "hidden auto"
			},
			onScroll: d
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16), p(V(X), {
			as: "style",
			nonce: V(i)
		}, {
			default: U(() => [...r[0] ||= [f(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-select-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-select-viewport]::-webkit-scrollbar { display: none; } ", -1)]]),
			_: 1
		}, 8, ["nonce"])], 64));
	}
}), S9 = /* @__PURE__ */ h({
	__name: "BaseSeparator",
	props: {
		orientation: {
			type: String,
			required: !1,
			default: "horizontal"
		},
		decorative: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = ["horizontal", "vertical"];
		function r(e) {
			return n.includes(e);
		}
		let i = o(() => r(t.orientation) ? t.orientation : "horizontal"), a = o(() => i.value === "vertical" ? t.orientation : void 0), c = o(() => t.decorative ? { role: "none" } : {
			"aria-orientation": a.value,
			role: "separator"
		});
		return (t, n) => (F(), s(V(X), O({
			as: e.as,
			"as-child": e.asChild,
			"data-orientation": i.value
		}, c.value), {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 16, [
			"as",
			"as-child",
			"data-orientation"
		]));
	}
}), C9 = /* @__PURE__ */ h({
	__name: "Separator",
	props: {
		orientation: {
			type: String,
			required: !1,
			default: "horizontal"
		},
		decorative: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(S9, j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
});
function w9() {
	if (typeof matchMedia == "function") return matchMedia("(pointer:coarse)").matches ? "coarse" : "fine";
}
w9();
function T9(e) {
	try {
		if (typeof localStorage < "u") e.getItem = (e) => localStorage.getItem(e), e.setItem = (e, t) => {
			localStorage.setItem(e, t);
		};
		else throw TypeError("localStorage not supported in this environment");
	} catch (t) {
		console.error(t), e.getItem = () => null, e.setItem = () => {};
	}
}
var E9 = {
	getItem: (e) => (T9(E9), E9.getItem(e)),
	setItem: (e, t) => {
		T9(E9), E9.setItem(e, t);
	}
}, [D9, O9] = /*#__PURE__*/ J("PanelGroup"), [k9, A9] = /*#__PURE__*/ J("StepperRoot"), [j9, M9] = /*#__PURE__*/ J("StepperItem"), [N9, P9] = /*#__PURE__*/ J("SwitchRoot"), F9 = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "SwitchRoot",
	props: {
		defaultValue: {
			type: null,
			required: !1
		},
		modelValue: {
			type: null,
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		id: {
			type: String,
			required: !1
		},
		value: {
			type: String,
			required: !1,
			default: "on"
		},
		trueValue: {
			type: null,
			required: !1,
			default: () => !0
		},
		falseValue: {
			type: null,
			required: !1,
			default: () => !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		},
		name: {
			type: String,
			required: !1
		},
		required: {
			type: Boolean,
			required: !1
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let r = e, i = t, { disabled: a } = fe(r), u = Kt(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? r.falseValue,
			passive: r.modelValue === void 0
		}), d = o(() => u.value === r.trueValue);
		function f() {
			a.value || (u.value = d.value ? r.falseValue : r.trueValue);
		}
		let { forwardRef: m, currentElement: h } = Y(), g = H2(h), _ = G2(), v = o(() => r.id && h.value ? document.querySelector(`[for="${r.id}"]`)?.innerText : void 0);
		return P9({
			checked: d,
			toggleCheck: f,
			disabled: a
		}), (t, r) => (F(), l(n, null, [p(V(X), O({
			id: e.id,
			ref: V(m),
			role: "switch",
			type: e.as === "button" ? "button" : void 0,
			value: e.value,
			"aria-label": t.$attrs["aria-label"] || v.value,
			"aria-checked": d.value,
			"aria-required": e.required,
			"data-state": d.value ? "checked" : "unchecked",
			"data-disabled": V(a) ? "" : void 0,
			"as-child": e.asChild,
			as: e.as,
			disabled: V(a)
		}, {
			...V(_),
			...t.$attrs
		}, {
			onClick: f,
			onKeydown: Ce(Te(f, ["prevent"]), ["enter"])
		}), {
			default: U(() => [R(t.$slots, "default", {
				modelValue: V(u),
				checked: d.value
			})]),
			_: 3
		}, 16, [
			"id",
			"type",
			"value",
			"aria-label",
			"aria-checked",
			"aria-required",
			"data-state",
			"data-disabled",
			"as-child",
			"as",
			"disabled",
			"onKeydown"
		]), V(g) && e.name ? (F(), s(V(q3), O({
			key: 0,
			type: "checkbox",
			name: e.name,
			disabled: V(a),
			required: e.required,
			value: e.value,
			checked: d.value
		}, V(_)), null, 16, [
			"name",
			"disabled",
			"required",
			"value",
			"checked"
		])) : c("v-if", !0)], 64));
	}
}), I9 = /* @__PURE__ */ h({
	__name: "SwitchThumb",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "span"
		}
	},
	setup(e) {
		let t = N9();
		return Y(), (n, r) => (F(), s(V(X), {
			"data-state": V(t).checked.value ? "checked" : "unchecked",
			"data-disabled": V(t).disabled.value ? "" : void 0,
			"as-child": e.asChild,
			as: e.as
		}, {
			default: U(() => [R(n.$slots, "default")]),
			_: 3
		}, 8, [
			"data-state",
			"data-disabled",
			"as-child",
			"as"
		]));
	}
}), [L9, R9] = /*#__PURE__*/ J("TabsRoot"), z9 = /* @__PURE__ */ h({
	__name: "TabsRoot",
	props: {
		defaultValue: {
			type: null,
			required: !1
		},
		orientation: {
			type: String,
			required: !1,
			default: "horizontal"
		},
		dir: {
			type: String,
			required: !1
		},
		activationMode: {
			type: String,
			required: !1,
			default: "automatic"
		},
		modelValue: {
			type: null,
			required: !1
		},
		unmountOnHide: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, { orientation: i, unmountOnHide: a, dir: o } = fe(n), c = I2(o);
		Y();
		let l = Kt(n, "modelValue", r, {
			defaultValue: n.defaultValue,
			passive: n.modelValue === void 0
		}), u = I(), d = ce(/* @__PURE__ */ new Set());
		return R9({
			modelValue: l,
			changeModelValue: (e) => {
				l.value = e;
			},
			orientation: i,
			dir: c,
			unmountOnHide: a,
			activationMode: n.activationMode,
			baseId: u4(void 0, "reka-tabs"),
			tabsList: u,
			contentIds: d,
			registerContent: (e) => {
				d.value = /* @__PURE__ */ new Set([...d.value, e]);
			},
			unregisterContent: (e) => {
				let t = new Set(d.value);
				t.delete(e), d.value = t;
			}
		}), (t, n) => (F(), s(V(X), {
			dir: V(c),
			"data-orientation": V(i),
			"as-child": e.asChild,
			as: e.as
		}, {
			default: U(() => [R(t.$slots, "default", { modelValue: V(l) })]),
			_: 3
		}, 8, [
			"dir",
			"data-orientation",
			"as-child",
			"as"
		]));
	}
});
function B9(e, t) {
	return `${e}-trigger-${t}`;
}
function V9(e, t) {
	return `${e}-content-${t}`;
}
var H9 = /* @__PURE__ */ h({
	__name: "TabsContent",
	props: {
		value: {
			type: [String, Number],
			required: !0
		},
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, { forwardRef: n } = Y(), r = L9(), i = o(() => B9(r.baseId, t.value)), a = o(() => V9(r.baseId, t.value)), l = o(() => t.value === r.modelValue.value), u = I(l.value);
		return N(() => {
			r.registerContent(t.value), requestAnimationFrame(() => {
				u.value = !1;
			});
		}), ee(() => {
			r.unregisterContent(t.value);
		}), (t, o) => (F(), s(V(b4), {
			present: e.forceMount || l.value,
			"force-mount": ""
		}, {
			default: U(({ present: o }) => [p(V(X), {
				id: a.value,
				ref: V(n),
				"as-child": e.asChild,
				as: e.as,
				role: "tabpanel",
				"data-state": l.value ? "active" : "inactive",
				"data-orientation": V(r).orientation.value,
				"aria-labelledby": i.value,
				hidden: !o,
				tabindex: "0",
				style: M({ animationDuration: u.value ? "0s" : void 0 })
			}, {
				default: U(() => [!V(r).unmountOnHide.value || o ? R(t.$slots, "default", {}, void 0, void 0, 0) : c("v-if", !0)]),
				_: 2
			}, 1032, [
				"id",
				"as-child",
				"as",
				"data-state",
				"data-orientation",
				"aria-labelledby",
				"hidden",
				"style"
			])]),
			_: 3
		}, 8, ["present"]));
	}
}), U9 = /* @__PURE__ */ h({
	__name: "TabsList",
	props: {
		loop: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let { loop: t } = fe(e), { forwardRef: n, currentElement: r } = Y(), i = L9();
		return i.tabsList = r, (r, a) => (F(), s(V(Fx), {
			"as-child": "",
			orientation: V(i).orientation.value,
			dir: V(i).dir.value,
			loop: V(t)
		}, {
			default: U(() => [p(V(X), {
				ref: V(n),
				role: "tablist",
				"as-child": e.asChild,
				as: e.as,
				"aria-orientation": V(i).orientation.value
			}, {
				default: U(() => [R(r.$slots, "default")]),
				_: 3
			}, 8, [
				"as-child",
				"as",
				"aria-orientation"
			])]),
			_: 3
		}, 8, [
			"orientation",
			"dir",
			"loop"
		]));
	}
}), W9 = /* @__PURE__ */ h({
	__name: "TabsTrigger",
	props: {
		value: {
			type: [String, Number],
			required: !0
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, { forwardRef: n } = Y(), r = L9(), i = o(() => B9(r.baseId, t.value)), a = o(() => r.contentIds.value.has(t.value) ? V9(r.baseId, t.value) : void 0), c = o(() => t.value === r.modelValue.value);
		return (t, o) => (F(), s(V(Ix), {
			"as-child": "",
			focusable: !e.disabled,
			active: c.value
		}, {
			default: U(() => [p(V(X), {
				id: i.value,
				ref: V(n),
				role: "tab",
				type: e.as === "button" ? "button" : void 0,
				as: e.as,
				"as-child": e.asChild,
				"aria-selected": c.value ? "true" : "false",
				"aria-controls": a.value,
				"data-state": c.value ? "active" : "inactive",
				disabled: e.disabled,
				"data-disabled": e.disabled ? "" : void 0,
				"data-orientation": V(r).orientation.value,
				onMousedown: o[0] ||= Te((t) => {
					t.defaultPrevented || (!e.disabled && t.ctrlKey === !1 ? V(r).changeModelValue(e.value) : t.preventDefault());
				}, ["left"]),
				onKeydown: o[1] ||= Ce((t) => {
					t.defaultPrevented || V(r).changeModelValue(e.value);
				}, ["enter", "space"]),
				onFocus: o[2] ||= () => {
					let t = V(r).activationMode !== "manual";
					!c.value && !e.disabled && t && V(r).changeModelValue(e.value);
				}
			}, {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 8, [
				"id",
				"type",
				"as",
				"as-child",
				"aria-selected",
				"aria-controls",
				"data-state",
				"disabled",
				"data-disabled",
				"data-orientation"
			])]),
			_: 3
		}, 8, ["focusable", "active"]));
	}
}), [G9, K9] = /*#__PURE__*/ J("TagsInputRoot"), [q9, J9] = /*#__PURE__*/ J("TagsInputItem"), [Y9, X9] = /*#__PURE__*/ J("ToggleGroupRoot"), Z9 = /* @__PURE__ */ h({
	__name: "TooltipArrow",
	props: {
		width: {
			type: Number,
			required: !1,
			default: 10
		},
		height: {
			type: Number,
			required: !1,
			default: 5
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "svg"
		}
	},
	setup(e) {
		let t = e;
		return Y(), (e, n) => (F(), s(V(L8), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [Q9, $9] = /*#__PURE__*/ J("TooltipProvider"), eS = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "TooltipProvider",
	props: {
		delayDuration: {
			type: Number,
			required: !1,
			default: 700
		},
		skipDelayDuration: {
			type: Number,
			required: !1,
			default: 300
		},
		disableHoverableContent: {
			type: Boolean,
			required: !1,
			default: !1
		},
		disableClosingTrigger: {
			type: Boolean,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		ignoreNonKeyboardFocus: {
			type: Boolean,
			required: !1,
			default: !1
		},
		content: {
			type: Object,
			required: !1
		}
	},
	setup(e) {
		let { delayDuration: t, skipDelayDuration: n, disableHoverableContent: r, disableClosingTrigger: i, ignoreNonKeyboardFocus: a, disabled: o, content: s } = fe(e);
		Y();
		let c = I(!0), l = I(!1), { start: u, stop: d } = kt(() => {
			c.value = !0;
		}, n, { immediate: !1 });
		return $9({
			isOpenDelayed: c,
			delayDuration: t,
			onOpen() {
				d(), c.value = !1;
			},
			onClose() {
				u();
			},
			isPointerInTransitRef: l,
			disableHoverableContent: r,
			disableClosingTrigger: i,
			disabled: o,
			ignoreNonKeyboardFocus: a,
			content: s
		}), (e, t) => R(e.$slots, "default");
	}
}), tS = "tooltip.open", [nS, rS] = /*#__PURE__*/ J("TooltipRoot"), iS = /* @__PURE__ */ h({
	__name: "TooltipRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		delayDuration: {
			type: Number,
			required: !1,
			default: void 0
		},
		disableHoverableContent: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		disableClosingTrigger: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		ignoreNonKeyboardFocus: {
			type: Boolean,
			required: !1,
			default: void 0
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = t;
		Y();
		let i = Q9(), a = o(() => n.disableHoverableContent ?? i.disableHoverableContent.value), c = o(() => n.disableClosingTrigger ?? i.disableClosingTrigger.value), l = o(() => n.disabled ?? i.disabled.value), u = o(() => n.delayDuration ?? i.delayDuration.value), d = o(() => n.ignoreNonKeyboardFocus ?? i.ignoreNonKeyboardFocus.value), f = Kt(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		});
		H(f, (e) => {
			i.onClose && (e ? (i.onOpen(), document.dispatchEvent(new CustomEvent(tS))) : i.onClose());
		});
		let p = I(!1), m = I(), h = o(() => f.value ? p.value ? "delayed-open" : "instant-open" : "closed"), { start: g, stop: _ } = kt(() => {
			p.value = !0, f.value = !0;
		}, u, { immediate: !1 });
		function v() {
			_(), p.value = !1, f.value = !0;
		}
		function y() {
			_(), f.value = !1;
		}
		function b() {
			g();
		}
		return rS({
			contentId: "",
			open: f,
			stateAttribute: h,
			trigger: m,
			onTriggerChange(e) {
				m.value = e;
			},
			onTriggerEnter() {
				i.isOpenDelayed.value ? b() : v();
			},
			onTriggerLeave() {
				a.value ? y() : _();
			},
			onOpen: v,
			onClose: y,
			disableHoverableContent: a,
			disableClosingTrigger: c,
			disabled: l,
			ignoreNonKeyboardFocus: d
		}), (e, t) => (F(), s(V(b6), null, {
			default: U(() => [R(e.$slots, "default", { open: V(f) })]),
			_: 3
		}));
	}
}), aS = /* @__PURE__ */ h({
	__name: "TooltipContentImpl",
	props: {
		ariaLabel: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		as: {
			type: null,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		}
	},
	emits: ["escapeKeyDown", "pointerDownOutside"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = nS(), a = Q9(), { forwardRef: c, currentElement: l } = Y(), u = o(() => n.ariaLabel || l.value?.textContent), d = o(() => {
			let { ariaLabel: e, ...t } = n;
			return l0(t, a.content.value ?? {}, {
				side: "top",
				sideOffset: 0,
				align: "center",
				avoidCollisions: !0,
				collisionBoundary: [],
				collisionPadding: 0,
				arrowPadding: 0,
				sticky: "partial",
				hideWhenDetached: !1
			});
		});
		return N(() => {
			Pt(window, "scroll", (e) => {
				e.target?.contains(i.trigger.value) && i.onClose();
			}, { capture: !0 }), Pt(document, tS, i.onClose);
		}), (e, t) => (F(), s(V(G4), {
			"as-child": "",
			"disable-outside-pointer-events": !1,
			onEscapeKeyDown: t[0] ||= (e) => r("escapeKeyDown", e),
			onPointerDownOutside: t[1] ||= (e) => {
				V(i).disableClosingTrigger.value && V(i).trigger.value?.contains(e.target) && e.preventDefault(), r("pointerDownOutside", e);
			},
			onFocusOutside: t[2] ||= Te(() => {}, ["prevent"]),
			onDismiss: t[3] ||= (e) => V(i).onClose()
		}, {
			default: U(() => [p(V(F8), O({
				ref: V(c),
				"data-state": V(i).stateAttribute.value
			}, {
				...e.$attrs,
				...d.value
			}, { style: {
				"--reka-tooltip-content-transform-origin": "var(--reka-popper-transform-origin)",
				"--reka-tooltip-content-available-width": "var(--reka-popper-available-width)",
				"--reka-tooltip-content-available-height": "var(--reka-popper-available-height)",
				"--reka-tooltip-trigger-width": "var(--reka-popper-anchor-width)",
				"--reka-tooltip-trigger-height": "var(--reka-popper-anchor-height)"
			} }), {
				default: U(() => [R(e.$slots, "default"), p(V(G3), {
					id: V(i).contentId,
					role: "tooltip"
				}, {
					default: U(() => [f(z(u.value), 1)]),
					_: 1
				}, 8, ["id"])]),
				_: 3
			}, 16, ["data-state"])]),
			_: 3
		}));
	}
}), oS = /* @__PURE__ */ h({
	__name: "TooltipContentHoverable",
	props: {
		ariaLabel: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		}
	},
	setup(e) {
		let t = U2(e), { forwardRef: n, currentElement: r } = Y(), { trigger: i, onClose: a } = nS(), o = Q9(), { isPointerInTransit: c, onPointerExit: l } = K2(i, r);
		return o.isPointerInTransitRef = c, l(() => {
			a();
		}), Pt(r, "pointermove", (e) => {
			let t = r.value;
			t && e.pointerType !== "touch" && t.ownerDocument.elementsFromPoint?.(e.clientX, e.clientY).some((e) => {
				if (t.contains(e)) return !1;
				let n = e.closest("[data-grace-area-trigger]");
				return !!n && n !== i.value;
			}) && a();
		}), (e, r) => (F(), s(aS, O({ ref: V(n) }, V(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), sS = /* @__PURE__ */ h({
	__name: "TooltipContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		ariaLabel: {
			type: String,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		side: {
			type: null,
			required: !1
		},
		sideOffset: {
			type: Number,
			required: !1
		},
		align: {
			type: null,
			required: !1
		},
		alignOffset: {
			type: Number,
			required: !1
		},
		avoidCollisions: {
			type: Boolean,
			required: !1
		},
		collisionBoundary: {
			type: null,
			required: !1
		},
		collisionPadding: {
			type: [Number, Object],
			required: !1
		},
		arrowPadding: {
			type: Number,
			required: !1
		},
		sticky: {
			type: String,
			required: !1
		},
		hideWhenDetached: {
			type: Boolean,
			required: !1
		},
		positionStrategy: {
			type: String,
			required: !1
		},
		updatePositionStrategy: {
			type: String,
			required: !1
		}
	},
	emits: ["escapeKeyDown", "pointerDownOutside"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = nS(), a = W2(n, r), { forwardRef: o } = Y();
		return (t, n) => (F(), s(V(b4), { present: e.forceMount || V(i).open.value }, {
			default: U(() => [(F(), s(oe(V(i).disableHoverableContent.value ? aS : oS), O({ ref: V(o) }, V(a)), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), cS = /* @__PURE__ */ h({
	__name: "TooltipPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(O3), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), lS = /* @__PURE__ */ h({
	__name: "TooltipTrigger",
	props: {
		reference: {
			type: null,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e, n = nS(), r = Q9();
		n.contentId ||= u4(void 0, "reka-tooltip-content");
		let { forwardRef: i, currentElement: a } = Y(), c = I(!1), l = I(!1), u = o(() => n.disabled.value ? {} : {
			click: v,
			focus: g,
			pointermove: m,
			pointerleave: h,
			pointerdown: f,
			blur: _
		});
		H(a, (e) => {
			n.onTriggerChange(e);
		}, { immediate: !0 });
		function d() {
			setTimeout(() => {
				c.value = !1;
			}, 1);
		}
		function f() {
			n.open && !n.disableClosingTrigger.value && n.onClose(), c.value = !0, document.addEventListener("pointerup", d, { once: !0 });
		}
		function m(e) {
			e.pointerType !== "touch" && !l.value && !r.isPointerInTransitRef.value && (n.onTriggerEnter(), l.value = !0);
		}
		function h() {
			n.onTriggerLeave(), l.value = !1;
		}
		function g(e) {
			c.value || (!n.ignoreNonKeyboardFocus.value || e.target.matches?.(":focus-visible")) && n.onOpen();
		}
		function _() {
			n.onClose();
		}
		function v() {
			n.disableClosingTrigger.value || n.onClose();
		}
		return (r, o) => (F(), s(V(x6), {
			"as-child": "",
			reference: e.reference ?? V(a)
		}, {
			default: U(() => [p(V(X), O({
				ref: V(i),
				"aria-describedby": V(n).open.value ? V(n).contentId : void 0,
				"data-state": V(n).stateAttribute.value,
				as: e.as,
				"as-child": t.asChild,
				"data-grace-area-trigger": ""
			}, ue(u.value)), {
				default: U(() => [R(r.$slots, "default")]),
				_: 3
			}, 16, [
				"aria-describedby",
				"data-state",
				"as",
				"as-child"
			])]),
			_: 3
		}, 8, ["reference"]));
	}
});
function uS(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = uS(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function dS() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = uS(e)) && (r && (r += " "), r += t);
	return r;
}
var fS = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, pS = (e, t) => ({
	classGroupId: e,
	validator: t
}), mS = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), hS = "-", gS = [], _S = "arbitrary..", vS = (e) => {
	let t = xS(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return bS(e);
			let n = e.split(hS);
			return yS(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? fS(i, t) : t : i || gS;
			}
			return n[e] || gS;
		}
	};
}, yS = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = yS(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(hS) : e.slice(t).join(hS), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, bS = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? _S + r : void 0;
})(), xS = (e) => {
	let { theme: t, classGroups: n } = e;
	return SS(n, t);
}, SS = (e, t) => {
	let n = mS();
	for (let r in e) CS(e[r], n, r, t);
	return n;
}, CS = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) wS(e[a], t, n, r);
}, wS = (e, t, n, r) => {
	typeof e == "string" ? TS(e, t, n) : typeof e == "function" ? ES(e, t, n, r) : DS(e, t, n, r);
}, TS = (e, t, n) => {
	let r = e === "" ? t : OS(t, e);
	r.classGroupId = n;
}, ES = (e, t, n, r) => {
	kS(e) ? CS(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(pS(n, e)));
}, DS = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		CS(o, OS(t, a), n, r);
	}
}, OS = (e, t) => {
	let n = e, r = t.split(hS), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = mS(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, kS = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, AS = (e) => {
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
}, jS = "!", MS = ":", NS = [], PS = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), FS = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === MS) {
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
		s.endsWith(jS) ? (c = s.slice(0, -1), l = !0) : s.startsWith(jS) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return PS(t, l, c, u);
	};
	if (t) {
		let e = t + MS, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : PS(NS, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, IS = (e) => {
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
}, LS = (e) => ({
	cache: AS(e.cacheSize),
	parseClassName: FS(e),
	sortModifiers: IS(e),
	postfixLookupClassGroupIds: RS(e),
	...vS(e)
}), RS = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, zS = /\s+/, BS = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(zS), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + jS : _, y = v + g;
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
}, VS = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = HS(n)) && (i && (i += " "), i += r);
	return i;
}, HS = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = HS(e[r])) && (n && (n += " "), n += t);
	return n;
}, US = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = LS(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = BS(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(VS(...e));
}, WS = [], GS = (e) => {
	let t = (t) => t[e] || WS;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, KS = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, qS = /^\((?:(\w[\w-]*):)?(.+)\)$/i, JS = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, YS = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, XS = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, ZS = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/, QS = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, $S = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, eC = (e) => JS.test(e), tC = (e) => !!e && !Number.isNaN(Number(e)), nC = (e) => !!e && Number.isInteger(Number(e)), rC = (e) => e.endsWith("%") && tC(e.slice(0, -1)), iC = (e) => YS.test(e), aC = () => !0, oC = (e) => XS.test(e) && !ZS.test(e), sC = () => !1, cC = (e) => QS.test(e), lC = (e) => $S.test(e), uC = (e) => !Z(e) && !Q(e), dC = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), fC = (e) => DC(e, jC, sC), Z = (e) => KS.test(e), pC = (e) => DC(e, MC, oC), mC = (e) => DC(e, NC, tC), hC = (e) => DC(e, FC, aC), gC = (e) => DC(e, PC, sC), _C = (e) => DC(e, kC, sC), vC = (e) => DC(e, AC, lC), yC = (e) => DC(e, IC, cC), Q = (e) => qS.test(e), bC = (e) => OC(e, MC), xC = (e) => OC(e, PC), SC = (e) => OC(e, kC), CC = (e) => OC(e, jC), wC = (e) => OC(e, AC), TC = (e) => OC(e, IC, !0), EC = (e) => OC(e, FC, !0), DC = (e, t, n) => {
	let r = KS.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, OC = (e, t, n = !1) => {
	let r = qS.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, kC = (e) => e === "position" || e === "percentage", AC = (e) => e === "image" || e === "url", jC = (e) => e === "length" || e === "size" || e === "bg-size", MC = (e) => e === "length", NC = (e) => e === "number", PC = (e) => e === "family-name", FC = (e) => e === "number" || e === "weight", IC = (e) => e === "shadow", LC = /*#__PURE__*/ US(() => {
	let e = GS("color"), t = GS("font"), n = GS("text"), r = GS("font-weight"), i = GS("tracking"), a = GS("leading"), o = GS("breakpoint"), s = GS("container"), c = GS("spacing"), l = GS("radius"), u = GS("shadow"), d = GS("inset-shadow"), f = GS("text-shadow"), p = GS("drop-shadow"), m = GS("blur"), h = GS("perspective"), g = GS("aspect"), _ = GS("ease"), v = GS("animate"), y = () => [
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
		Q,
		Z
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
		Q,
		Z,
		c
	], T = () => [
		eC,
		"full",
		"auto",
		...w()
	], E = () => [
		nC,
		"none",
		"subgrid",
		Q,
		Z
	], D = () => [
		"auto",
		{ span: [
			"full",
			nC,
			Q,
			Z
		] },
		nC,
		Q,
		Z
	], O = () => [
		nC,
		"auto",
		Q,
		Z
	], k = () => [
		"auto",
		"min",
		"max",
		"fr",
		Q,
		Z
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
	], M = () => ["auto", ...w()], ee = () => [
		eC,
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
	], N = () => [
		s,
		eC,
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
		eC,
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
		Q,
		Z
	], ne = () => [
		...b(),
		SC,
		_C,
		{ position: [Q, Z] }
	], F = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], re = () => [
		"auto",
		"cover",
		"contain",
		CC,
		fC,
		{ size: [Q, Z] }
	], ie = () => [
		rC,
		bC,
		pC
	], I = () => [
		"",
		"none",
		"full",
		l,
		Q,
		Z
	], L = () => [
		"",
		tC,
		bC,
		pC
	], R = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], ae = () => [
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
	], oe = () => [
		tC,
		rC,
		SC,
		_C
	], se = () => [
		"",
		"none",
		m,
		Q,
		Z
	], ce = () => [
		"none",
		tC,
		Q,
		Z
	], z = () => [
		"none",
		tC,
		Q,
		Z
	], le = () => [
		tC,
		Q,
		Z
	], ue = () => [
		eC,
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
			blur: [iC],
			breakpoint: [iC],
			color: [aC],
			container: [iC],
			"drop-shadow": [iC],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [uC],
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
			"inset-shadow": [iC],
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
			radius: [iC],
			shadow: [iC],
			spacing: ["px", tC],
			text: [iC],
			"text-shadow": [iC],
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
				eC,
				Z,
				Q,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				Q,
				Z
			] }],
			"container-named": [dC],
			columns: [{ columns: [
				tC,
				"auto",
				Z,
				Q,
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
				nC,
				"auto",
				Q,
				Z
			] }],
			basis: [{ basis: [
				eC,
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
				tC,
				eC,
				"auto",
				"initial",
				"none",
				Z
			] }],
			grow: [{ grow: [
				"",
				tC,
				Q,
				Z
			] }],
			shrink: [{ shrink: [
				"",
				tC,
				Q,
				Z
			] }],
			order: [{ order: [
				nC,
				"first",
				"last",
				"none",
				Q,
				Z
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
			size: [{ size: ee() }],
			"inline-size": [{ inline: ["auto", ...N()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...N()] }],
			"max-inline-size": [{ "max-inline": ["none", ...N()] }],
			"block-size": [{ block: ["auto", ...te()] }],
			"min-block-size": [{ "min-block": ["auto", ...te()] }],
			"max-block-size": [{ "max-block": ["none", ...te()] }],
			w: [{ w: [
				s,
				"screen",
				...ee()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...ee()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...ee()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...ee()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...ee()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...ee()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				bC,
				pC
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				EC,
				hC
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
				rC,
				Z
			] }],
			"font-family": [{ font: [
				xC,
				gC,
				t
			] }],
			"font-features": [{ "font-features": [Z] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				Q,
				Z
			] }],
			"line-clamp": [{ "line-clamp": [
				tC,
				"none",
				Q,
				mC
			] }],
			leading: [{ leading: [
				"none",
				a,
				...w()
			] }],
			"list-image": [{ "list-image": [
				"none",
				Q,
				Z
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				Q,
				Z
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
			"text-decoration-style": [{ decoration: [...R(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				tC,
				"from-font",
				"auto",
				Q,
				pC
			] }],
			"text-decoration-color": [{ decoration: P() }],
			"underline-offset": [{ "underline-offset": [
				tC,
				"auto",
				Q,
				Z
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
				nC,
				Q,
				Z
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
				Q,
				Z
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
				Q,
				Z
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
			"bg-repeat": [{ bg: F() }],
			"bg-size": [{ bg: re() }],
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
						nC,
						Q,
						Z
					],
					radial: [
						"",
						Q,
						Z
					],
					conic: [
						"",
						nC,
						Q,
						Z
					]
				},
				wC,
				vC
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
				...R(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...R(),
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
				...R(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				tC,
				Q,
				Z
			] }],
			"outline-w": [{ outline: [
				"",
				tC,
				bC,
				pC
			] }],
			"outline-color": [{ outline: P() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				TC,
				yC
			] }],
			"shadow-color": [{ shadow: P() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				TC,
				yC
			] }],
			"inset-shadow-color": [{ "inset-shadow": P() }],
			"ring-w": [{ ring: L() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: P() }],
			"ring-offset-w": [{ "ring-offset": [tC, pC] }],
			"ring-offset-color": [{ "ring-offset": P() }],
			"inset-ring-w": [{ "inset-ring": L() }],
			"inset-ring-color": [{ "inset-ring": P() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				TC,
				yC
			] }],
			"text-shadow-color": [{ "text-shadow": P() }],
			opacity: [{ opacity: [
				tC,
				Q,
				Z
			] }],
			"mix-blend": [{ "mix-blend": [
				...ae(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": ae() }],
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
			"mask-image-linear-pos": [{ "mask-linear": [tC] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": oe() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": oe() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": P() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": P() }],
			"mask-image-t-from-pos": [{ "mask-t-from": oe() }],
			"mask-image-t-to-pos": [{ "mask-t-to": oe() }],
			"mask-image-t-from-color": [{ "mask-t-from": P() }],
			"mask-image-t-to-color": [{ "mask-t-to": P() }],
			"mask-image-r-from-pos": [{ "mask-r-from": oe() }],
			"mask-image-r-to-pos": [{ "mask-r-to": oe() }],
			"mask-image-r-from-color": [{ "mask-r-from": P() }],
			"mask-image-r-to-color": [{ "mask-r-to": P() }],
			"mask-image-b-from-pos": [{ "mask-b-from": oe() }],
			"mask-image-b-to-pos": [{ "mask-b-to": oe() }],
			"mask-image-b-from-color": [{ "mask-b-from": P() }],
			"mask-image-b-to-color": [{ "mask-b-to": P() }],
			"mask-image-l-from-pos": [{ "mask-l-from": oe() }],
			"mask-image-l-to-pos": [{ "mask-l-to": oe() }],
			"mask-image-l-from-color": [{ "mask-l-from": P() }],
			"mask-image-l-to-color": [{ "mask-l-to": P() }],
			"mask-image-x-from-pos": [{ "mask-x-from": oe() }],
			"mask-image-x-to-pos": [{ "mask-x-to": oe() }],
			"mask-image-x-from-color": [{ "mask-x-from": P() }],
			"mask-image-x-to-color": [{ "mask-x-to": P() }],
			"mask-image-y-from-pos": [{ "mask-y-from": oe() }],
			"mask-image-y-to-pos": [{ "mask-y-to": oe() }],
			"mask-image-y-from-color": [{ "mask-y-from": P() }],
			"mask-image-y-to-color": [{ "mask-y-to": P() }],
			"mask-image-radial": [{ "mask-radial": [Q, Z] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": oe() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": oe() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": P() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": P() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [tC] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": oe() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": oe() }],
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
			"mask-repeat": [{ mask: F() }],
			"mask-size": [{ mask: re() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				Q,
				Z
			] }],
			filter: [{ filter: [
				"",
				"none",
				Q,
				Z
			] }],
			blur: [{ blur: se() }],
			brightness: [{ brightness: [
				tC,
				Q,
				Z
			] }],
			contrast: [{ contrast: [
				tC,
				Q,
				Z
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				TC,
				yC
			] }],
			"drop-shadow-color": [{ "drop-shadow": P() }],
			grayscale: [{ grayscale: [
				"",
				tC,
				Q,
				Z
			] }],
			"hue-rotate": [{ "hue-rotate": [
				tC,
				Q,
				Z
			] }],
			invert: [{ invert: [
				"",
				tC,
				Q,
				Z
			] }],
			saturate: [{ saturate: [
				tC,
				Q,
				Z
			] }],
			sepia: [{ sepia: [
				"",
				tC,
				Q,
				Z
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				Q,
				Z
			] }],
			"backdrop-blur": [{ "backdrop-blur": se() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				tC,
				Q,
				Z
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				tC,
				Q,
				Z
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				tC,
				Q,
				Z
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				tC,
				Q,
				Z
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				tC,
				Q,
				Z
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				tC,
				Q,
				Z
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				tC,
				Q,
				Z
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				tC,
				Q,
				Z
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
				Q,
				Z
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				tC,
				"initial",
				Q,
				Z
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				Q,
				Z
			] }],
			delay: [{ delay: [
				tC,
				Q,
				Z
			] }],
			animate: [{ animate: [
				"none",
				v,
				Q,
				Z
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				Q,
				Z
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: ce() }],
			"rotate-x": [{ "rotate-x": ce() }],
			"rotate-y": [{ "rotate-y": ce() }],
			"rotate-z": [{ "rotate-z": ce() }],
			scale: [{ scale: z() }],
			"scale-x": [{ "scale-x": z() }],
			"scale-y": [{ "scale-y": z() }],
			"scale-z": [{ "scale-z": z() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: le() }],
			"skew-x": [{ "skew-x": le() }],
			"skew-y": [{ "skew-y": le() }],
			transform: [{ transform: [
				Q,
				Z,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: ue() }],
			"translate-x": [{ "translate-x": ue() }],
			"translate-y": [{ "translate-y": ue() }],
			"translate-z": [{ "translate-z": ue() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				nC,
				Q,
				Z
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
				Q,
				Z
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
				Q,
				Z
			] }],
			fill: [{ fill: ["none", ...P()] }],
			"stroke-w": [{ stroke: [
				tC,
				bC,
				pC,
				mC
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
function $(...e) {
	return LC(dS(e));
}
var RC = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, zC = (e) => e === "", BC = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), VC = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), HC = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()), UC = (e) => {
	let t = HC(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, WC = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, GC = ({ name: e, iconNode: t, absoluteStrokeWidth: n, "absolute-stroke-width": r, strokeWidth: i, "stroke-width": a, size: o = WC.width, color: s = WC.stroke, ...c }, { slots: l }) => b("svg", {
	...WC,
	...c,
	width: o,
	height: o,
	stroke: s,
	"stroke-width": zC(n) || zC(r) || n === !0 || r === !0 ? Number(i || a || WC["stroke-width"]) * 24 / Number(o) : i || a || WC["stroke-width"],
	class: BC("lucide", c.class, ...e ? [`lucide-${VC(UC(e))}-icon`, `lucide-${VC(e)}`] : ["lucide-icon"]),
	...!l.default && !RC(c) && { "aria-hidden": "true" }
}, [...t.map((e) => b(...e)), ...l.default ? [l.default()] : []]), KC = (e, t) => (n, { slots: r, attrs: i }) => b(GC, {
	...i,
	...n,
	iconNode: t,
	name: e
}, r), qC = KC("arrow-up", [["path", {
	d: "m5 12 7-7 7 7",
	key: "hav0vg"
}], ["path", {
	d: "M12 19V5",
	key: "x0mq9r"
}]]), JC = KC("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]), YC = KC("chevron-down", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]), XC = KC("chevron-left", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]), ZC = KC("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]), QC = KC("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]), $C = KC("chevrons-left", [["path", {
	d: "m11 17-5-5 5-5",
	key: "13zhaf"
}], ["path", {
	d: "m18 17-5-5 5-5",
	key: "h8a8et"
}]]), ew = KC("chevrons-up-down", [["path", {
	d: "m7 15 5 5 5-5",
	key: "1hf1tw"
}], ["path", {
	d: "m7 9 5-5 5 5",
	key: "sgt6xg"
}]]), tw = KC("chevrons-right", [["path", {
	d: "m6 17 5-5-5-5",
	key: "xnjwq"
}], ["path", {
	d: "m13 17 5-5-5-5",
	key: "17xmmf"
}]]), nw = KC("panel-left", [["rect", {
	width: "18",
	height: "18",
	x: "3",
	y: "3",
	rx: "2",
	key: "afitv7"
}], ["path", {
	d: "M9 3v18",
	key: "fh3hqa"
}]]), rw = KC("search", [["path", {
	d: "m21 21-4.34-4.34",
	key: "14j7rj"
}], ["circle", {
	cx: "11",
	cy: "11",
	r: "8",
	key: "4ej97u"
}]]), iw = KC("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]), aw = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, ow = dS, sw = (e, t) => (n) => {
	if (t?.variants == null) return ow(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = aw(t) || aw(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return ow(e, a, t?.compoundVariants?.reduce((e, t) => {
		let { class: n, className: r, ...a } = t;
		return Object.entries(a).every((e) => {
			let [t, n] = e;
			return Array.isArray(n) ? n.includes({
				...i,
				...o
			}[t]) : {
				...i,
				...o
			}[t] === n;
		}) ? [
			...e,
			n,
			r
		] : e;
	}, []), n?.class, n?.className);
}, cw = /* @__PURE__ */ h({
	__name: "AlertDialog",
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		unmountOnHide: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = W2(e, t);
		return (e, t) => (F(), s(V(B3), O({ "data-slot": "alert-dialog" }, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), lw = /* @__PURE__ */ h({
	__name: "Button",
	props: {
		variant: {},
		size: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		asChild: { type: Boolean },
		as: { default: "button" }
	},
	setup(e) {
		let t = e;
		return (n, r) => (F(), s(V(X), {
			"data-slot": "button",
			as: e.as,
			"as-child": e.asChild,
			class: A(V($)(V(uw)({
				variant: e.variant,
				size: e.size
			}), t.class))
		}, {
			default: U(() => [R(n.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"class"
		]));
	}
}), uw = sw("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
			destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
			outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
			secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2 has-[>svg]:px-3",
			sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
			lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
			icon: "size-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
}), dw = /* @__PURE__ */ h({
	__name: "AlertDialogAction",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (F(), s(V(M3), O(V(n), { class: V($)(V(uw)(), t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), fw = /* @__PURE__ */ h({
	__name: "AlertDialogCancel",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (F(), s(V(I3), O(V(n), { class: V($)(V(uw)({ variant: "outline" }), "mt-2 sm:mt-0", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), pw = /* @__PURE__ */ h({
	__name: "AlertDialogContent",
	props: {
		forceMount: { type: Boolean },
		disableOutsidePointerEvents: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = W2(G(n, "class"), r);
		return (e, t) => (F(), s(V(z3), null, {
			default: U(() => [p(V(R3), {
				"data-slot": "alert-dialog-overlay",
				class: "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80"
			}), p(V(F3), O({ "data-slot": "alert-dialog-content" }, V(i), { class: V($)("bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg", n.class) }), {
				default: U(() => [R(e.$slots, "default")]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}));
	}
}), mw = /* @__PURE__ */ h({
	__name: "AlertDialogDescription",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (F(), s(V(L3), O({ "data-slot": "alert-dialog-description" }, V(n), { class: V($)("text-muted-foreground text-sm", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), hw = /* @__PURE__ */ h({
	__name: "AlertDialogFooter",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("div", {
			"data-slot": "alert-dialog-footer",
			class: A(V($)("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), gw = /* @__PURE__ */ h({
	__name: "AlertDialogHeader",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("div", {
			"data-slot": "alert-dialog-header",
			class: A(V($)("flex flex-col gap-2 text-center sm:text-left", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), _w = /* @__PURE__ */ h({
	__name: "AlertDialogTitle",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (F(), s(V(V3), O({ "data-slot": "alert-dialog-title" }, V(n), { class: V($)("text-lg font-semibold", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), vw = /* @__PURE__ */ h({
	__name: "AlertDialogTrigger",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(H3), O({ "data-slot": "alert-dialog-trigger" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), yw = /* @__PURE__ */ h({
	__name: "Avatar",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(ox), {
			"data-slot": "avatar",
			class: A(V($)("relative flex size-8 shrink-0 overflow-hidden rounded-full", t.class))
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), bw = /* @__PURE__ */ h({
	__name: "AvatarFallback",
	props: {
		delayMs: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (F(), s(V(sx), O({ "data-slot": "avatar-fallback" }, V(n), { class: V($)("bg-muted flex size-full items-center justify-center rounded-full", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), xw = /* @__PURE__ */ h({
	__name: "AvatarImage",
	props: {
		src: {},
		referrerPolicy: {},
		crossOrigin: {},
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(ux), O({ "data-slot": "avatar-image" }, t, { class: "aspect-square size-full" }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Sw = /* @__PURE__ */ h({
	__name: "Badge",
	props: {
		asChild: { type: Boolean },
		as: {},
		variant: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (r, i) => (F(), s(V(X), O({
			"data-slot": "badge",
			class: V($)(V(Cw)({ variant: e.variant }), t.class)
		}, V(n)), {
			default: U(() => [R(r.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), Cw = sw("inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden", {
	variants: { variant: {
		default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
		secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
		destructive: "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
		outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground"
	} },
	defaultVariants: { variant: "default" }
}), ww = /* @__PURE__ */ h({
	__name: "Breadcrumb",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("nav", {
			"aria-label": "breadcrumb",
			"data-slot": "breadcrumb",
			class: A(t.class)
		}, [R(e.$slots, "default")], 2));
	}
}), Tw = /* @__PURE__ */ h({
	__name: "BreadcrumbItem",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("li", {
			"data-slot": "breadcrumb-item",
			class: A(V($)("inline-flex items-center gap-1.5", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), Ew = /* @__PURE__ */ h({
	__name: "BreadcrumbList",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("ol", {
			"data-slot": "breadcrumb-list",
			class: A(V($)("text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm break-words sm:gap-2.5", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), Dw = /* @__PURE__ */ h({
	__name: "BreadcrumbPage",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("span", {
			"data-slot": "breadcrumb-page",
			role: "link",
			"aria-disabled": "true",
			"aria-current": "page",
			class: A(V($)("text-foreground font-normal", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), Ow = { class: "flex items-center gap-2 justify-between" }, kw = { class: "flex flex-col gap-y-4 mt-4 sm:flex-row sm:gap-x-4 sm:gap-y-0" }, Aw = /* @__PURE__ */ h({
	__name: "Calendar",
	props: {
		defaultValue: {},
		defaultPlaceholder: {},
		placeholder: {},
		pagedNavigation: { type: Boolean },
		preventDeselect: { type: Boolean },
		weekStartsOn: {},
		weekdayFormat: {},
		calendarLabel: {},
		fixedWeeks: { type: Boolean },
		maxValue: {},
		minValue: {},
		locale: {},
		numberOfMonths: {},
		disabled: { type: Boolean },
		readonly: { type: Boolean },
		initialFocus: { type: Boolean },
		isDateDisabled: { type: Function },
		isDateUnavailable: { type: Function },
		dir: {},
		nextPage: { type: Function },
		prevPage: { type: Function },
		modelValue: {},
		multiple: { type: Boolean },
		disableDaysOutsideCurrentView: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue", "update:placeholder"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = W2(G(r, "class"), i);
		function o(e, t) {
			return t === -1 ? e.subtract({ years: 1 }) : e.add({ years: 1 });
		}
		return (e, t) => (F(), s(V(xx), O({
			"data-slot": "calendar",
			class: V($)("px-2 py-3", r.class)
		}, V(a)), {
			default: U(({ grid: e, weekDays: t }) => [p(V(Rw), null, {
				default: U(() => [u("div", Ow, [
					p(V(Vw), { "prev-page": (e) => o(e, -1) }, {
						default: U(() => [p(V($C))]),
						_: 1
					}, 8, ["prev-page"]),
					p(V(Vw)),
					p(V(zw)),
					p(V(Bw)),
					p(V(Bw), { "next-page": (e) => o(e, 1) }, {
						default: U(() => [p(V(tw))]),
						_: 1
					}, 8, ["next-page"])
				])]),
				_: 1
			}), u("div", kw, [(F(!0), l(n, null, L(e, (e) => (F(), s(V(Nw), { key: e.value.toString() }, {
				default: U(() => [p(V(Fw), null, {
					default: U(() => [p(V(Iw), null, {
						default: U(() => [(F(!0), l(n, null, L(t, (e) => (F(), s(V(Lw), { key: e }, {
							default: U(() => [f(z(e), 1)]),
							_: 2
						}, 1024))), 128))]),
						_: 2
					}, 1024)]),
					_: 2
				}, 1024), p(V(Pw), null, {
					default: U(() => [(F(!0), l(n, null, L(e.rows, (t, r) => (F(), s(V(Iw), {
						key: `weekDate-${r}`,
						class: "mt-2 w-full"
					}, {
						default: U(() => [(F(!0), l(n, null, L(t, (t) => (F(), s(V(jw), {
							key: t.toString(),
							date: t
						}, {
							default: U(() => [p(V(Mw), {
								day: t,
								month: e.value
							}, null, 8, ["day", "month"])]),
							_: 2
						}, 1032, ["date"]))), 128))]),
						_: 2
					}, 1024))), 128))]),
					_: 2
				}, 1024)]),
				_: 2
			}, 1024))), 128))])]),
			_: 1
		}, 16, ["class"]));
	}
}), jw = /* @__PURE__ */ h({
	__name: "CalendarCell",
	props: {
		date: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V(Sx), O({
			"data-slot": "calendar-cell",
			class: V($)("relative p-0 text-center text-sm focus-within:relative focus-within:z-20 [&:has([data-selected])]:rounded-md [&:has([data-selected])]:bg-accent", t.class)
		}, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), Mw = /* @__PURE__ */ h({
	__name: "CalendarCellTrigger",
	props: {
		day: {},
		month: {},
		asChild: { type: Boolean },
		as: { default: "button" },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V(Cx), O({
			"data-slot": "calendar-cell-trigger",
			class: V($)(V(uw)({ variant: "ghost" }), "size-8 p-0 font-normal aria-selected:opacity-100 cursor-default", "[&[data-today]:not([data-selected])]:bg-accent [&[data-today]:not([data-selected])]:text-accent-foreground", "data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[selected]:opacity-100 data-[selected]:hover:bg-primary data-[selected]:hover:text-primary-foreground data-[selected]:focus:bg-primary data-[selected]:focus:text-primary-foreground", "data-[disabled]:text-muted-foreground data-[disabled]:opacity-50", "data-[unavailable]:text-destructive-foreground data-[unavailable]:line-through", "data-[outside-view]:text-muted-foreground", t.class)
		}, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), Nw = /* @__PURE__ */ h({
	__name: "CalendarGrid",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V(wx), O({
			"data-slot": "calendar-grid",
			class: V($)("w-full border-collapse space-x-1", t.class)
		}, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), Pw = /* @__PURE__ */ h({
	__name: "CalendarGridBody",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(Tx), O({ "data-slot": "calendar-grid-body" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Fw = /* @__PURE__ */ h({
	__name: "CalendarGridHead",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(Ex), O({ "data-slot": "calendar-grid-head" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Iw = /* @__PURE__ */ h({
	__name: "CalendarGridRow",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V(Dx), O({
			"data-slot": "calendar-grid-row",
			class: V($)("h-8", t.class)
		}, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), Lw = /* @__PURE__ */ h({
	__name: "CalendarHeadCell",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V(Ox), O({
			"data-slot": "calendar-head-cell",
			class: V($)("text-muted-foreground rounded-md w-8 font-normal text-[0.8rem]", t.class)
		}, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), Rw = /* @__PURE__ */ h({
	__name: "CalendarHeader",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V(kx), O({
			"data-slot": "calendar-header",
			class: V($)("flex justify-center pt-1 relative items-center w-full", t.class)
		}, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), zw = /* @__PURE__ */ h({
	__name: "CalendarHeading",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V(Ax), O({
			"data-slot": "calendar-heading",
			class: V($)("text-sm font-medium", t.class)
		}, V(n)), {
			default: U(({ headingValue: t }) => [R(e.$slots, "default", { headingValue: t }, () => [f(z(t), 1)])]),
			_: 3
		}, 16, ["class"]));
	}
}), Bw = /* @__PURE__ */ h({
	__name: "CalendarNextButton",
	props: {
		nextPage: { type: Function },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V(jx), O({
			"data-slot": "calendar-next-button",
			class: V($)(V(uw)({ variant: "outline" }), "size-7 bg-transparent p-0 opacity-50 hover:opacity-100", t.class)
		}, V(n)), {
			default: U(() => [R(e.$slots, "default", {}, () => [p(V(ZC), { class: "size-4" })])]),
			_: 3
		}, 16, ["class"]));
	}
}), Vw = /* @__PURE__ */ h({
	__name: "CalendarPrevButton",
	props: {
		prevPage: { type: Function },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V(Mx), O({
			"data-slot": "calendar-prev-button",
			class: V($)(V(uw)({ variant: "outline" }), "size-7 bg-transparent p-0 opacity-50 hover:opacity-100", t.class)
		}, V(n)), {
			default: U(() => [R(e.$slots, "default", {}, () => [p(V(XC), { class: "size-4" })])]),
			_: 3
		}, 16, ["class"]));
	}
}), Hw = /* @__PURE__ */ h({
	__name: "Card",
	props: {
		tag: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(oe(t.tag || "div"), {
			"data-slot": "card",
			class: A(V($)("bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm", t.class))
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), Uw = /* @__PURE__ */ h({
	__name: "CardContent",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("div", {
			"data-slot": "card-content",
			class: A(V($)("px-6", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), Ww = /* @__PURE__ */ h({
	__name: "CardDescription",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("p", {
			"data-slot": "card-description",
			class: A(V($)("text-muted-foreground text-sm", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), Gw = /* @__PURE__ */ h({
	__name: "CardFooter",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("div", {
			"data-slot": "card-footer",
			class: A(V($)("flex items-center px-6 [.border-t]:pt-6", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), Kw = /* @__PURE__ */ h({
	__name: "CardHeader",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("div", {
			"data-slot": "card-header",
			class: A(V($)("@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), qw = /* @__PURE__ */ h({
	__name: "CardTitle",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("h3", {
			"data-slot": "card-title",
			class: A(V($)("leading-none font-semibold", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), Jw = /* @__PURE__ */ h({
	__name: "Checkbox",
	props: {
		defaultValue: {},
		modelValue: {},
		disabled: { type: Boolean },
		value: {},
		id: {},
		trueValue: {},
		falseValue: {},
		asChild: { type: Boolean },
		as: {},
		name: {},
		required: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = W2(G(n, "class"), r);
		return (e, t) => (F(), s(V(Kx), O({ "data-slot": "checkbox" }, V(i), { class: V($)("peer border-input data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50", n.class) }), {
			default: U(() => [p(V(qx), {
				"data-slot": "checkbox-indicator",
				class: "flex items-center justify-center text-current transition-none"
			}, {
				default: U(() => [R(e.$slots, "default", {}, () => [p(V(JC), { class: "size-3.5" })])]),
				_: 3
			})]),
			_: 3
		}, 16, ["class"]));
	}
}), Yw = /* @__PURE__ */ h({
	__name: "Collapsible",
	props: {
		defaultOpen: { type: Boolean },
		open: { type: Boolean },
		disabled: { type: Boolean },
		unmountOnHide: { type: Boolean },
		asChild: { type: Boolean },
		as: {}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = W2(e, t);
		return (e, t) => (F(), s(V(E4), O({ "data-slot": "collapsible" }, V(n)), {
			default: U(({ open: t }) => [R(e.$slots, "default", { open: t })]),
			_: 3
		}, 16));
	}
}), Xw = /* @__PURE__ */ h({
	__name: "CollapsibleContent",
	props: {
		forceMount: { type: Boolean },
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(D4), O({ "data-slot": "collapsible-content" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Zw = /* @__PURE__ */ h({
	__name: "CollapsibleTrigger",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(O4), O({ "data-slot": "collapsible-trigger" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Qw = /* @__PURE__ */ h({
	__name: "Combobox",
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		resetSearchTermOnBlur: { type: Boolean },
		resetSearchTermOnSelect: { type: Boolean },
		openOnFocus: { type: Boolean },
		openOnClick: { type: Boolean },
		ignoreFilter: { type: Boolean },
		resetModelValueOnClear: { type: Boolean },
		unmountOnHide: { type: Boolean },
		modelValue: {},
		defaultValue: {},
		multiple: { type: Boolean },
		dir: {},
		disabled: { type: Boolean },
		highlightOnHover: { type: Boolean },
		loop: { type: Boolean },
		by: { type: [String, Function] },
		asChild: { type: Boolean },
		as: {},
		name: {},
		required: { type: Boolean }
	},
	emits: [
		"update:modelValue",
		"highlight",
		"update:open"
	],
	setup(e, { emit: t }) {
		let n = W2(e, t);
		return (e, t) => (F(), s(V(V8), O({ "data-slot": "combobox" }, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), $w = /* @__PURE__ */ h({
	__name: "ComboboxAnchor",
	props: {
		reference: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V(H8), O({ "data-slot": "combobox-anchor" }, V(n), { class: V($)("w-[200px]", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), eT = /* @__PURE__ */ h({
	__name: "ComboboxEmpty",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (F(), s(V(q8), O({ "data-slot": "combobox-empty" }, V(n), { class: V($)("py-6 text-center text-sm", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), tT = /* @__PURE__ */ h({
	__name: "ComboboxGroup",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		heading: {}
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (r, i) => (F(), s(V(X8), O({ "data-slot": "combobox-group" }, V(n), { class: V($)("overflow-hidden p-1 text-foreground", t.class) }), {
			default: U(() => [e.heading ? (F(), s(V(ex), {
				key: 0,
				class: "px-2 py-1.5 text-xs font-medium text-muted-foreground"
			}, {
				default: U(() => [f(z(e.heading), 1)]),
				_: 1
			})) : c("", !0), R(r.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), nT = {
	"data-slot": "command-input-wrapper",
	class: "flex h-9 items-center gap-2 border-b px-3"
}, rT = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "ComboboxInput",
	props: {
		displayValue: { type: Function },
		modelValue: {},
		autoFocus: { type: Boolean },
		disabled: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = W2(G(n, "class"), r);
		return (e, t) => (F(), l("div", nT, [p(V(rw), { class: "size-4 shrink-0 opacity-50" }), p(V(Z8), O({
			"data-slot": "command-input",
			class: V($)("placeholder:text-muted-foreground flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50", n.class)
		}, {
			...V(i),
			...e.$attrs
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"])]));
	}
}), iT = /* @__PURE__ */ h({
	__name: "ComboboxItem",
	props: {
		textValue: {},
		value: {},
		disabled: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = W2(G(n, "class"), r);
		return (e, t) => (F(), s(V(Q8), O({ "data-slot": "combobox-item" }, V(i), { class: V($)("data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", n.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), aT = /* @__PURE__ */ h({
	__name: "ComboboxItemIndicator",
	props: {
		forceMount: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V($8), O({ "data-slot": "combobox-item-indicator" }, V(n), { class: V($)("ml-auto", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), oT = /* @__PURE__ */ h({
	__name: "ComboboxList",
	props: {
		forceMount: { type: Boolean },
		position: { default: "popper" },
		bodyLock: { type: Boolean },
		hideWhenEmpty: { type: Boolean },
		memoDependencies: {},
		side: {},
		sideOffset: { default: 4 },
		sideFlip: { type: Boolean },
		align: { default: "center" },
		alignOffset: {},
		alignFlip: { type: Boolean },
		avoidCollisions: { type: Boolean },
		collisionBoundary: {},
		collisionPadding: {},
		arrowPadding: {},
		hideShiftedArrow: { type: Boolean },
		sticky: {},
		hideWhenDetached: { type: Boolean },
		positionStrategy: {},
		updatePositionStrategy: {},
		disableUpdateOnLayoutShift: { type: Boolean },
		prioritizePosition: { type: Boolean },
		reference: {},
		dir: {},
		asChild: { type: Boolean },
		as: {},
		disableOutsidePointerEvents: { type: Boolean },
		portable: {
			type: Boolean,
			default: !0
		},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = W2(G(n, "class"), r);
		return (t, r) => e.portable ? (F(), s(V(tx), { key: 0 }, {
			default: U(() => [p(V(K8), O({ "data-slot": "combobox-list" }, V(i), { class: V($)("z-50 w-[200px] rounded-md border bg-popover text-popover-foreground origin-(--reka-combobox-content-transform-origin) overflow-hidden shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", n.class) }), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		})) : (F(), s(V(K8), O({
			key: 1,
			"data-slot": "combobox-list"
		}, V(i), { class: V($)("z-50 w-[200px] rounded-md border bg-popover text-popover-foreground origin-(--reka-combobox-content-transform-origin) overflow-hidden shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", n.class) }), {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), sT = /* @__PURE__ */ h({
	__name: "Dialog",
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		modal: { type: Boolean },
		unmountOnHide: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = W2(e, t);
		return (e, t) => (F(), s(V(I4), O({ "data-slot": "dialog" }, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), cT = /* @__PURE__ */ h({
	__name: "DialogOverlay",
	props: {
		forceMount: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (F(), s(V(D3), O({ "data-slot": "dialog-overlay" }, V(n), { class: V($)("data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), lT = /* @__PURE__ */ h({
	__name: "DialogContent",
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		hideClose: { type: Boolean },
		forceMount: { type: Boolean },
		disableOutsidePointerEvents: { type: Boolean },
		asChild: { type: Boolean },
		as: {}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = S("portal:to", void 0), r = e, i = t, a = W2(G(r, "class"), i);
		return (e, t) => (F(), s(V(k3), { to: V(n) }, {
			default: U(() => [p(cT), p(V(w3), O({ "data-slot": "dialog-content" }, V(a), { class: V($)("bg-background fixed top-[50%] left-[50%] z-50 grid w-full translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95", "max-w-[calc(100%-2rem)]", r.class) }), {
				default: U(() => [R(e.$slots, "default"), r.hideClose ? c("", !0) : (F(), s(V(L4), {
					key: 0,
					class: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
				}, {
					default: U(() => [p(V(iw)), t[0] ||= u("span", { class: "sr-only" }, "Close", -1)]),
					_: 1
				}))]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}, 8, ["to"]));
	}
}), uT = /* @__PURE__ */ h({
	__name: "DialogDescription",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V(T3), O({ "data-slot": "dialog-description" }, V(n), { class: V($)("text-muted-foreground text-sm", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), dT = /* @__PURE__ */ h({
	__name: "DialogFooter",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("div", {
			"data-slot": "dialog-footer",
			class: A(V($)("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), fT = /* @__PURE__ */ h({
	__name: "DialogHeader",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("div", {
			"data-slot": "dialog-header",
			class: A(V($)("flex flex-col gap-2 text-center sm:text-left", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), pT = /* @__PURE__ */ h({
	__name: "DialogTitle",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V(A3), O({ "data-slot": "dialog-title" }, V(n), { class: V($)("text-lg leading-none font-semibold", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), mT = /* @__PURE__ */ h({
	__name: "DialogTrigger",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(j3), O({ "data-slot": "dialog-trigger" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [hT, gT] = J("Command"), [_T, vT] = J("CommandGroup"), yT = /* @__PURE__ */ h({
	__name: "DropdownMenu",
	props: {
		defaultOpen: { type: Boolean },
		open: { type: Boolean },
		dir: {},
		modal: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = W2(e, t);
		return (e, t) => (F(), s(V(z5), O({ "data-slot": "dropdown-menu" }, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), bT = /* @__PURE__ */ h({
	__name: "DropdownMenuContent",
	props: {
		forceMount: { type: Boolean },
		loop: { type: Boolean },
		memoDependencies: {},
		side: {},
		sideOffset: { default: 4 },
		sideFlip: { type: Boolean },
		align: {},
		alignOffset: {},
		alignFlip: { type: Boolean },
		avoidCollisions: { type: Boolean },
		collisionBoundary: {},
		collisionPadding: {},
		arrowPadding: {},
		hideShiftedArrow: { type: Boolean },
		sticky: {},
		hideWhenDetached: { type: Boolean },
		positionStrategy: {},
		updatePositionStrategy: {},
		disableUpdateOnLayoutShift: { type: Boolean },
		prioritizePosition: { type: Boolean },
		reference: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = S("portal:to", void 0), a = W2(G(n, "class"), r);
		return (e, t) => (F(), s(V(U5), { to: V(i) }, {
			default: U(() => [p(V(B5), O({ "data-slot": "dropdown-menu-content" }, V(a), { class: V($)("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--reka-dropdown-menu-content-available-height) min-w-[8rem] origin-(--reka-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md", n.class) }), {
				default: U(() => [R(e.$slots, "default")]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}, 8, ["to"]));
	}
}), xT = /* @__PURE__ */ h({
	__name: "DropdownMenuGroup",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(V5), O({ "data-slot": "dropdown-menu-group" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), ST = /* @__PURE__ */ h({
	__name: "DropdownMenuItem",
	props: {
		disabled: { type: Boolean },
		textValue: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		inset: { type: Boolean },
		variant: { default: "default" }
	},
	setup(e) {
		let t = e, n = U2(G(t, "inset", "variant", "class"));
		return (r, i) => (F(), s(V(H5), O({
			"data-slot": "dropdown-menu-item",
			"data-inset": e.inset ? "" : void 0,
			"data-variant": e.variant
		}, V(n), { class: V($)("focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive-foreground data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/40 data-[variant=destructive]:focus:text-destructive-foreground data-[variant=destructive]:*:[svg]:!text-destructive-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", t.class) }), {
			default: U(() => [R(r.$slots, "default")]),
			_: 3
		}, 16, [
			"data-inset",
			"data-variant",
			"class"
		]));
	}
}), CT = /* @__PURE__ */ h({
	__name: "DropdownMenuTrigger",
	props: {
		disabled: { type: Boolean },
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = U2(e);
		return (e, n) => (F(), s(V(W5), O({ "data-slot": "dropdown-menu-trigger" }, V(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), wT = Symbol.for("zenith:form-item");
function TT() {
	let e = S(ke), t = S(wT);
	if (!e) throw Error("useFormField should be used within <FormField>");
	let { name: n } = e, r = t, i = {
		valid: Le(n),
		isDirty: Fe(n),
		isTouched: Ie(n),
		error: Ne(n)
	};
	return {
		id: r,
		name: n,
		formItemId: `${r}-form-item`,
		formDescriptionId: `${r}-form-item-description`,
		formMessageId: `${r}-form-item-message`,
		...i
	};
}
var ET = /* @__PURE__ */ h({
	__name: "FormControl",
	setup(e) {
		let { error: t, formItemId: n, formDescriptionId: r, formMessageId: i } = TT();
		return (e, a) => (F(), s(V(x4), {
			id: V(n),
			"data-slot": "form-control",
			"aria-describedby": V(t) ? `${V(r)} ${V(i)}` : `${V(r)}`,
			"aria-invalid": !!V(t)
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, [
			"id",
			"aria-describedby",
			"aria-invalid"
		]));
	}
}), DT = ["id"], OT = /* @__PURE__ */ h({
	__name: "FormDescription",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e, { formDescriptionId: n } = TT();
		return (e, r) => (F(), l("p", {
			id: V(n),
			"data-slot": "form-description",
			class: A(V($)("text-muted-foreground text-sm", t.class))
		}, [R(e.$slots, "default")], 10, DT));
	}
}), kT = /* @__PURE__ */ h({
	__name: "FormItem",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e, n = u4();
		return re(wT, n), (e, n) => (F(), l("div", {
			"data-slot": "form-item",
			class: A(V($)("grid gap-2", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), AT = /* @__PURE__ */ h({
	__name: "Label",
	props: {
		for: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (F(), s(V(Vx), O({ "data-slot": "label" }, V(n), { class: V($)("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), jT = /* @__PURE__ */ h({
	__name: "FormLabel",
	props: {
		for: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, { error: n, formItemId: r } = TT();
		return (e, i) => (F(), s(V(AT), {
			"data-slot": "form-label",
			"data-error": !!V(n),
			class: A(V($)("data-[error=true]:text-destructive", t.class)),
			for: V(r)
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, [
			"data-error",
			"class",
			"for"
		]));
	}
}), MT = /* @__PURE__ */ h({
	__name: "FormMessage",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e, { name: n, formMessageId: r } = TT();
		return (e, i) => (F(), s(V(De), {
			id: V(r),
			"data-slot": "form-message",
			as: "p",
			name: B(V(n)),
			class: A(V($)("text-destructive text-sm", t.class))
		}, null, 8, [
			"id",
			"name",
			"class"
		]));
	}
}), NT = Oe, PT = /* @__PURE__ */ h({
	__name: "Input",
	props: {
		defaultValue: {},
		modelValue: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = Kt(n, "modelValue", t, {
			passive: !0,
			defaultValue: n.defaultValue
		});
		return (e, t) => Se((F(), l("input", {
			"onUpdate:modelValue": t[0] ||= (e) => C(r) ? r.value = e : null,
			"data-slot": "input",
			class: A(V($)("file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]", "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", n.class))
		}, null, 2)), [[ge, V(r)]]);
	}
}), FT = /* @__PURE__ */ h({
	__name: "Popover",
	props: {
		defaultOpen: { type: Boolean },
		open: { type: Boolean },
		modal: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = W2(e, t);
		return (e, t) => (F(), s(V(O5), O({ "data-slot": "popover" }, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), IT = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "PopoverContent",
	props: {
		forceMount: { type: Boolean },
		memoDependencies: {},
		side: {},
		sideOffset: { default: 4 },
		sideFlip: { type: Boolean },
		align: { default: "center" },
		alignOffset: {},
		alignFlip: { type: Boolean },
		avoidCollisions: { type: Boolean },
		collisionBoundary: {},
		collisionPadding: {},
		arrowPadding: {},
		hideShiftedArrow: { type: Boolean },
		sticky: {},
		hideWhenDetached: { type: Boolean },
		positionStrategy: {},
		updatePositionStrategy: {},
		disableUpdateOnLayoutShift: { type: Boolean },
		prioritizePosition: { type: Boolean },
		reference: {},
		dir: {},
		asChild: { type: Boolean },
		as: {},
		disableOutsidePointerEvents: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = W2(G(n, "class"), r);
		return (e, t) => (F(), s(V(N5), null, {
			default: U(() => [p(V(M5), O({ "data-slot": "popover-content" }, {
				...V(i),
				...e.$attrs
			}, { class: V($)("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 rounded-md border p-4 shadow-md origin-(--reka-popover-content-transform-origin) outline-hidden", n.class) }), {
				default: U(() => [R(e.$slots, "default")]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}));
	}
}), LT = /* @__PURE__ */ h({
	__name: "PopoverTrigger",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(P5), O({ "data-slot": "popover-trigger" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), RT = /* @__PURE__ */ h({
	__name: "Select",
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		defaultValue: {},
		modelValue: {},
		nullableValue: {},
		by: { type: [String, Function] },
		dir: {},
		multiple: { type: Boolean },
		autocomplete: {},
		disabled: { type: Boolean },
		name: {},
		required: { type: Boolean }
	},
	emits: ["update:modelValue", "update:open"],
	setup(e, { emit: t }) {
		let n = W2(e, t);
		return (e, t) => (F(), s(V(K7), O({ "data-slot": "select" }, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), zT = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "SelectContent",
	props: {
		forceMount: { type: Boolean },
		position: { default: "popper" },
		bodyLock: { type: Boolean },
		loop: { type: Boolean },
		memoDependencies: {},
		side: {},
		sideOffset: {},
		sideFlip: { type: Boolean },
		align: {},
		alignOffset: {},
		alignFlip: { type: Boolean },
		avoidCollisions: { type: Boolean },
		collisionBoundary: {},
		collisionPadding: {},
		arrowPadding: {},
		hideShiftedArrow: { type: Boolean },
		sticky: {},
		hideWhenDetached: { type: Boolean },
		positionStrategy: {},
		updatePositionStrategy: {},
		disableUpdateOnLayoutShift: { type: Boolean },
		prioritizePosition: { type: Boolean },
		reference: {},
		dir: {},
		asChild: { type: Boolean },
		as: {},
		disableOutsidePointerEvents: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: [
		"closeAutoFocus",
		"escapeKeyDown",
		"pointerDownOutside"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = W2(G(n, "class"), r);
		return (t, r) => (F(), s(V(h9), null, {
			default: U(() => [p(V(i9), O({ "data-slot": "select-content" }, {
				...V(i),
				...t.$attrs
			}, { class: V($)("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--reka-select-content-available-height) min-w-[8rem] overflow-x-hidden overflow-y-auto rounded-md border shadow-md", e.position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", n.class) }), {
				default: U(() => [
					R(t.$slots, "top"),
					p(V(GT)),
					p(V(x9), { class: A(V($)("p-1", e.position === "popper" && "h-[var(--reka-select-trigger-height)] w-full min-w-[var(--reka-select-trigger-width)] scroll-my-1")) }, {
						default: U(() => [R(t.$slots, "default")]),
						_: 3
					}, 8, ["class"]),
					p(V(WT)),
					R(t.$slots, "bottom")
				]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}));
	}
}), BT = /* @__PURE__ */ h({
	__name: "SelectGroup",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(s9), O({ "data-slot": "select-group" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), VT = { class: "absolute right-2 flex size-3.5 items-center justify-center" }, HT = /* @__PURE__ */ h({
	__name: "SelectItem",
	props: {
		value: {},
		disabled: { type: Boolean },
		textValue: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V(d9), O({ "data-slot": "select-item" }, V(n), { class: V($)("focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", t.class) }), {
			default: U(() => [u("span", VT, [p(V(f9), null, {
				default: U(() => [p(V(JC), { class: "size-4" })]),
				_: 1
			})]), p(V(p9), null, {
				default: U(() => [R(e.$slots, "default")]),
				_: 3
			})]),
			_: 3
		}, 16, ["class"]));
	}
}), UT = /* @__PURE__ */ h({
	__name: "SelectLabel",
	props: {
		for: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(m9), {
			"data-slot": "select-label",
			class: A(V($)("px-2 py-1.5 text-sm font-medium", t.class))
		}, {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), WT = /* @__PURE__ */ h({
	__name: "SelectScrollDownButton",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V(_9), O({ "data-slot": "select-scroll-down-button" }, V(n), { class: V($)("flex cursor-default items-center justify-center py-1", t.class) }), {
			default: U(() => [R(e.$slots, "default", {}, () => [p(V(YC), { class: "size-4" })])]),
			_: 3
		}, 16, ["class"]));
	}
}), GT = /* @__PURE__ */ h({
	__name: "SelectScrollUpButton",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V(v9), O({ "data-slot": "select-scroll-up-button" }, V(n), { class: V($)("flex cursor-default items-center justify-center py-1", t.class) }), {
			default: U(() => [R(e.$slots, "default", {}, () => [p(V(QC), { class: "size-4" })])]),
			_: 3
		}, 16, ["class"]));
	}
}), KT = /* @__PURE__ */ h({
	__name: "SelectTrigger",
	props: {
		disabled: { type: Boolean },
		reference: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		size: { default: "default" }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class", "size"));
		return (r, i) => (F(), s(V(y9), O({
			"data-slot": "select-trigger",
			"data-size": e.size
		}, V(n), { class: V($)("border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-10 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", t.class) }), {
			default: U(() => [R(r.$slots, "default"), p(V(c9), { "as-child": "" }, {
				default: U(() => [p(V(YC), { class: "size-4 opacity-50" })]),
				_: 1
			})]),
			_: 3
		}, 16, ["data-size", "class"]));
	}
}), qT = /* @__PURE__ */ h({
	__name: "SelectValue",
	props: {
		placeholder: {},
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(b9), O({ "data-slot": "select-value" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), JT = /* @__PURE__ */ h({
	__name: "Separator",
	props: {
		orientation: { default: "horizontal" },
		decorative: {
			type: Boolean,
			default: !0
		},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (F(), s(V(C9), O({ "data-slot": "separator-root" }, V(n), { class: V($)("bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px", t.class) }), null, 16, ["class"]));
	}
}), YT = /* @__PURE__ */ h({
	__name: "Sheet",
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		modal: { type: Boolean },
		unmountOnHide: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = W2(e, t);
		return (e, t) => (F(), s(V(I4), O({ "data-slot": "sheet" }, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), XT = /* @__PURE__ */ h({
	__name: "SheetOverlay",
	props: {
		forceMount: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (F(), s(V(D3), O({
			"data-slot": "sheet-overlay",
			class: V($)("data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80", t.class)
		}, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), ZT = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "SheetContent",
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		side: { default: "right" },
		forceMount: { type: Boolean },
		disableOutsidePointerEvents: { type: Boolean },
		asChild: { type: Boolean },
		as: {}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = W2(G(n, "class", "side"), r);
		return (t, r) => (F(), s(V(k3), null, {
			default: U(() => [p(XT), p(V(w3), O({
				"data-slot": "sheet-content",
				class: V($)("bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500", e.side === "right" && "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm", e.side === "left" && "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm", e.side === "top" && "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b", e.side === "bottom" && "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t", n.class)
			}, {
				...V(i),
				...t.$attrs
			}), {
				default: U(() => [R(t.$slots, "default"), p(V(L4), { class: "ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none" }, {
					default: U(() => [p(V(iw), { class: "size-4" }), r[0] ||= u("span", { class: "sr-only" }, "Close", -1)]),
					_: 1
				})]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}));
	}
}), QT = /* @__PURE__ */ h({
	__name: "SheetDescription",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (F(), s(V(T3), O({
			"data-slot": "sheet-description",
			class: V($)("text-muted-foreground text-sm", t.class)
		}, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), $T = /* @__PURE__ */ h({
	__name: "SheetHeader",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("div", {
			"data-slot": "sheet-header",
			class: A(V($)("flex flex-col gap-1.5 p-4", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), eE = /* @__PURE__ */ h({
	__name: "SheetTitle",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (F(), s(V(A3), O({
			"data-slot": "sheet-title",
			class: V($)("text-foreground font-semibold", t.class)
		}, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), tE = "16rem", nE = "18rem", rE = "3rem", [iE, aE] = J("Sidebar"), oE = { class: "flex h-full w-full flex-col" }, sE = [
	"data-state",
	"data-collapsible",
	"data-variant",
	"data-side"
], cE = {
	"data-sidebar": "sidebar",
	class: "bg-sidebar group-data-[variant=floating]:border-sidebar-border flex h-full w-full flex-col group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:shadow-sm"
}, lE = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "Sidebar",
	props: {
		side: { default: "left" },
		variant: { default: "sidebar" },
		collapsible: { default: "offcanvas" },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, { isMobile: n, state: r, openMobile: i, setOpenMobile: a } = iE();
		return (o, c) => e.collapsible === "none" ? (F(), l("div", O({
			key: 0,
			"data-slot": "sidebar",
			class: V($)("bg-sidebar text-sidebar-foreground flex h-full w-(--sidebar-width) flex-col", t.class)
		}, o.$attrs), [R(o.$slots, "default")], 16)) : V(n) ? (F(), s(V(YT), O({
			key: 1,
			open: V(i)
		}, o.$attrs, { "onUpdate:open": V(a) }), {
			default: U(() => [p(V(ZT), {
				"data-sidebar": "sidebar",
				"data-slot": "sidebar",
				"data-mobile": "true",
				side: e.side,
				class: "bg-sidebar text-sidebar-foreground w-(--sidebar-width) p-0 [&>button]:hidden",
				style: M({ "--sidebar-width": V(nE) })
			}, {
				default: U(() => [p($T, { class: "sr-only" }, {
					default: U(() => [p(eE, null, {
						default: U(() => [...c[0] ||= [f("Sidebar", -1)]]),
						_: 1
					}), p(QT, null, {
						default: U(() => [...c[1] ||= [f("Displays the mobile sidebar.", -1)]]),
						_: 1
					})]),
					_: 1
				}), u("div", oE, [R(o.$slots, "default")])]),
				_: 3
			}, 8, ["side", "style"])]),
			_: 3
		}, 16, ["open", "onUpdate:open"])) : (F(), l("div", {
			key: 2,
			class: "group peer text-sidebar-foreground hidden md:block",
			"data-slot": "sidebar",
			"data-state": V(r),
			"data-collapsible": V(r) === "collapsed" ? e.collapsible : "",
			"data-variant": e.variant,
			"data-side": e.side
		}, [u("div", { class: A(V($)("relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear", "group-data-[collapsible=offcanvas]:w-0", "group-data-[side=right]:rotate-180", e.variant === "floating" || e.variant === "inset" ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)")) }, null, 2), u("div", O({ class: V($)("fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex", e.side === "left" ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]" : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]", e.variant === "floating" || e.variant === "inset" ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l", t.class) }, o.$attrs), [u("div", cE, [R(o.$slots, "default")])], 16)], 8, sE));
	}
}), uE = /* @__PURE__ */ h({
	__name: "SidebarContent",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("div", {
			"data-slot": "sidebar-content",
			"data-sidebar": "content",
			class: A(V($)("flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), dE = /* @__PURE__ */ h({
	__name: "SidebarGroup",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("div", {
			"data-slot": "sidebar-group",
			"data-sidebar": "group",
			class: A(V($)("relative flex w-full min-w-0 flex-col p-2", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), fE = /* @__PURE__ */ h({
	__name: "SidebarGroupLabel",
	props: {
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e;
		return (n, r) => (F(), s(V(X), {
			"data-slot": "sidebar-group-label",
			"data-sidebar": "group-label",
			as: e.as,
			"as-child": e.asChild,
			class: A(V($)("text-sidebar-foreground/70 ring-sidebar-ring flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium outline-hidden transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0", t.class))
		}, {
			default: U(() => [R(n.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"class"
		]));
	}
}), pE = /* @__PURE__ */ h({
	__name: "SidebarHeader",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("div", {
			"data-slot": "sidebar-header",
			"data-sidebar": "header",
			class: A(V($)("flex flex-col gap-2 p-2", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), mE = /* @__PURE__ */ h({
	__name: "SidebarInset",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("main", {
			"data-slot": "sidebar-inset",
			class: A(V($)("bg-background relative flex w-full flex-1 flex-col", "md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), hE = /* @__PURE__ */ h({
	__name: "SidebarMenu",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("ul", {
			"data-slot": "sidebar-menu",
			"data-sidebar": "menu",
			class: A(V($)("flex w-full min-w-0 flex-col gap-1", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), gE = /* @__PURE__ */ h({
	__name: "SidebarMenuButton",
	props: {
		variant: { default: "default" },
		size: { default: "default" },
		isActive: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		asChild: { type: Boolean },
		as: { default: "button" }
	},
	setup(e) {
		let t = e;
		return (n, r) => (F(), s(V(X), O({
			"data-slot": "sidebar-menu-button",
			"data-sidebar": "menu-button",
			"data-size": e.size,
			"data-active": e.isActive,
			class: V($)(V(xE)({
				variant: e.variant,
				size: e.size
			}), t.class),
			as: e.as,
			"as-child": e.asChild
		}, n.$attrs), {
			default: U(() => [R(n.$slots, "default")]),
			_: 3
		}, 16, [
			"data-size",
			"data-active",
			"class",
			"as",
			"as-child"
		]));
	}
}), _E = /* @__PURE__ */ h({
	__name: "SidebarMenuItem",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("li", {
			"data-slot": "sidebar-menu-item",
			"data-sidebar": "menu-item",
			class: A(V($)("group/menu-item relative", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), vE = /* @__PURE__ */ h({
	__name: "Skeleton",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("div", {
			"data-slot": "skeleton",
			class: A(V($)("animate-pulse rounded-md bg-primary/10", t.class))
		}, null, 2));
	}
}), yE = /* @__PURE__ */ h({
	__name: "SidebarProvider",
	props: /*@__PURE__*/ D({
		defaultOpen: {
			type: Boolean,
			default: !0
		},
		open: {
			type: Boolean,
			default: void 0
		},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	}, {
		open: {
			type: Boolean,
			default: !0
		},
		openModifiers: {}
	}),
	emits: ["update:open"],
	setup(e) {
		let t = e, n = qt().smaller("md"), r = I(!1), i = he(e, "open");
		function a(e) {
			i.value = e;
		}
		function c(e) {
			r.value = e;
		}
		function l() {
			return n.value ? c(!r.value) : a(!i.value);
		}
		return aE({
			state: o(() => i.value ? "expanded" : "collapsed"),
			open: i,
			setOpen: a,
			isMobile: n,
			openMobile: r,
			setOpenMobile: c,
			toggleSidebar: l
		}), (e, n) => (F(), s(V(eS), { "delay-duration": 0 }, {
			default: U(() => [u("div", O({
				"data-slot": "sidebar-wrapper",
				style: {
					"--sidebar-width": V(tE),
					"--sidebar-width-icon": V(rE)
				},
				class: V($)("group/sidebar-wrapper has-data-[variant=inset]:bg-sidebar flex min-h-svh w-full", t.class)
			}, e.$attrs), [R(e.$slots, "default")], 16)]),
			_: 3
		}));
	}
}), bE = /* @__PURE__ */ h({
	__name: "SidebarTrigger",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e, { toggleSidebar: n } = iE();
		return (e, r) => (F(), s(V(lw), {
			"data-sidebar": "trigger",
			"data-slot": "sidebar-trigger",
			variant: "ghost",
			size: "icon",
			class: A(V($)("h-7 w-7", t.class)),
			onClick: V(n)
		}, {
			default: U(() => [p(V(nw)), r[0] ||= u("span", { class: "sr-only" }, "Toggle Sidebar", -1)]),
			_: 1
		}, 8, ["class", "onClick"]));
	}
}), xE = sw("peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-hidden ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-data-[sidebar=menu-action]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0", {
	variants: {
		variant: {
			default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
			outline: "bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]"
		},
		size: {
			default: "h-8 text-sm",
			sm: "h-7 text-xs",
			lg: "h-12 text-sm group-data-[collapsible=icon]:p-0!"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
}), SE = 1, CE = new class {
	subscribers;
	toasts;
	dismissedToasts;
	constructor() {
		this.subscribers = [], this.toasts = [], this.dismissedToasts = /* @__PURE__ */ new Set();
	}
	subscribe = (e) => (this.subscribers.push(e), () => {
		let t = this.subscribers.indexOf(e);
		this.subscribers.splice(t, 1);
	});
	publish = (e) => {
		this.subscribers.forEach((t) => t(e));
	};
	addToast = (e) => {
		this.publish(e), this.toasts = [...this.toasts, e];
	};
	create = (e) => {
		let { message: t, ...n } = e, r = typeof e.id == "number" || e.id && e.id?.length > 0 ? e.id : SE++, i = this.toasts.find((e) => e.id === r), a = e.dismissible === void 0 || e.dismissible;
		return this.dismissedToasts.has(r) && this.dismissedToasts.delete(r), i ? this.toasts = this.toasts.map((n) => n.id === r ? (this.publish({
			...n,
			...e,
			id: r,
			title: t
		}), {
			...n,
			...e,
			id: r,
			dismissible: a,
			title: t
		}) : n) : this.addToast({
			title: t,
			...n,
			dismissible: a,
			id: r
		}), r;
	};
	dismiss = (e) => (e ? (this.dismissedToasts.add(e), requestAnimationFrame(() => this.subscribers.forEach((t) => t({
		id: e,
		dismiss: !0
	})))) : this.toasts.forEach((e) => {
		this.subscribers.forEach((t) => t({
			id: e.id,
			dismiss: !0
		}));
	}), e);
	message = (e, t) => this.create({
		...t,
		message: e,
		type: "default"
	});
	error = (e, t) => this.create({
		...t,
		type: "error",
		message: e
	});
	success = (e, t) => this.create({
		...t,
		type: "success",
		message: e
	});
	info = (e, t) => this.create({
		...t,
		type: "info",
		message: e
	});
	warning = (e, t) => this.create({
		...t,
		type: "warning",
		message: e
	});
	loading = (e, t) => this.create({
		...t,
		type: "loading",
		message: e
	});
	promise = (e, t) => {
		if (!t) return;
		let n;
		t.loading !== void 0 && (n = this.create({
			...t,
			promise: e,
			type: "loading",
			message: t.loading,
			description: typeof t.description == "function" ? void 0 : t.description
		}));
		let r = Promise.resolve(e instanceof Function ? e() : e), i = n !== void 0, a, o = r.then(async (e) => {
			if (a = ["resolve", e], w(e)) i = !1, this.create({
				id: n,
				type: "default",
				message: e
			});
			else if (TE(e) && !e.ok) {
				i = !1;
				let r = typeof t.error == "function" ? await t.error(`HTTP error! status: ${e.status}`) : t.error, a = typeof t.description == "function" ? await t.description(`HTTP error! status: ${e.status}`) : t.description, o = typeof r == "object" && !w(r) ? r : {
					message: r || "",
					id: n || ""
				};
				this.create({
					id: n,
					type: "error",
					description: a,
					...o
				});
			} else if (e instanceof Error) {
				i = !1;
				let r = typeof t.error == "function" ? await t.error(e) : t.error, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !w(r) ? r : {
					message: r || "",
					id: n || ""
				};
				this.create({
					id: n,
					type: "error",
					description: a,
					...o
				});
			} else if (t.success !== void 0) {
				i = !1;
				let r = typeof t.success == "function" ? await t.success(e) : t.success, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !w(r) ? r : {
					message: r || "",
					id: n || ""
				};
				this.create({
					id: n,
					type: "success",
					description: a,
					...o
				});
			}
		}).catch(async (e) => {
			if (a = ["reject", e], t.error !== void 0) {
				i = !1;
				let r = typeof t.error == "function" ? await t.error(e) : t.error, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !w(r) ? r : {
					message: r || "",
					id: n || ""
				};
				this.create({
					id: n,
					type: "error",
					description: a,
					...o
				});
			}
		}).finally(() => {
			i && (this.dismiss(n), n = void 0), t.finally?.();
		}), s = () => new Promise((e, t) => o.then(() => a[0] === "reject" ? t(a[1]) : e(a[1])).catch(t));
		return typeof n != "string" && typeof n != "number" ? { unwrap: s } : Object.assign(n, { unwrap: s });
	};
	custom = (e, t) => {
		let n = t?.id || SE++, r = this.toasts.find((e) => e.id === n), i = t?.dismissible === void 0 || t.dismissible;
		return this.dismissedToasts.has(n) && this.dismissedToasts.delete(n), r ? this.toasts = this.toasts.map((r) => r.id === n ? (this.publish({
			...r,
			component: e,
			dismissible: i,
			id: n,
			...t
		}), {
			...r,
			component: e,
			dismissible: i,
			id: n,
			...t
		}) : r) : this.addToast({
			component: e,
			dismissible: i,
			id: n,
			...t
		}), n;
	};
	getActiveToasts = () => this.toasts.filter((e) => !this.dismissedToasts.has(e.id));
}();
function wE(e, t) {
	let n = t?.id || SE++;
	return CE.create({
		message: e,
		id: n,
		type: "default",
		...t
	}), n;
}
var TE = (e) => e && typeof e == "object" && "ok" in e && typeof e.ok == "boolean" && "status" in e && typeof e.status == "number";
Object.assign(wE, {
	success: CE.success,
	info: CE.info,
	warning: CE.warning,
	error: CE.error,
	custom: CE.custom,
	message: CE.message,
	promise: CE.promise,
	dismiss: CE.dismiss,
	loading: CE.loading
}, {
	getHistory: () => CE.toasts,
	getToasts: () => CE.getActiveToasts()
});
var EE = /* @__PURE__ */ h({
	__name: "Switch",
	props: {
		defaultValue: {},
		modelValue: {},
		disabled: { type: Boolean },
		id: {},
		value: {},
		trueValue: {},
		falseValue: {},
		asChild: { type: Boolean },
		as: {},
		name: {},
		required: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = W2(G(n, "class"), r);
		return (e, t) => (F(), s(V(F9), O({ "data-slot": "switch" }, V(i), { class: V($)("peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50", n.class) }), {
			default: U(() => [p(V(I9), {
				"data-slot": "switch-thumb",
				class: A(V($)("bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"))
			}, {
				default: U(() => [R(e.$slots, "thumb")]),
				_: 3
			}, 8, ["class"])]),
			_: 3
		}, 16, ["class"]));
	}
}), DE = /* @__PURE__ */ h({
	__name: "Table",
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		wrapperClass: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("div", {
			"data-slot": "table-container",
			class: A(V($)("relative w-full overflow-auto", t.wrapperClass))
		}, [u("table", {
			"data-slot": "table",
			class: A(V($)("w-full caption-bottom text-sm", t.class))
		}, [R(e.$slots, "default")], 2)], 2));
	}
}), OE = /* @__PURE__ */ h({
	__name: "TableBody",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("tbody", {
			"data-slot": "table-body",
			class: A(V($)("[&_tr:last-child]:border-0", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), kE = /* @__PURE__ */ h({
	__name: "TableCell",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("td", {
			"data-slot": "table-cell",
			class: A(V($)("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), AE = /* @__PURE__ */ h({
	__name: "TableRow",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("tr", {
			"data-slot": "table-row",
			class: A(V($)("hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), jE = /* @__PURE__ */ h({
	__name: "TableHead",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("th", {
			"data-slot": "table-head",
			class: A(V($)("text-muted-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap ", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), ME = /* @__PURE__ */ h({
	__name: "TableHeader",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e;
		return (e, n) => (F(), l("thead", {
			"data-slot": "table-header",
			class: A(V($)("[&_tr]:border-b", t.class))
		}, [R(e.$slots, "default")], 2));
	}
}), NE = /* @__PURE__ */ h({
	__name: "Tabs",
	props: {
		defaultValue: {},
		orientation: {},
		dir: {},
		activationMode: {},
		modelValue: {},
		unmountOnHide: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = W2(G(n, "class"), r);
		return (e, t) => (F(), s(V(z9), O({ "data-slot": "tabs" }, V(i), { class: V($)("flex flex-col gap-2", n.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), PE = /* @__PURE__ */ h({
	__name: "TabsContent",
	props: {
		value: {},
		forceMount: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (F(), s(V(H9), O({
			"data-slot": "tabs-content",
			class: V($)("flex-1 outline-none", t.class)
		}, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), FE = /* @__PURE__ */ h({
	__name: "TabsList",
	props: {
		loop: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = G(t, "class");
		return (e, r) => (F(), s(V(U9), O({ "data-slot": "tabs-list" }, V(n), { class: V($)("bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), IE = /* @__PURE__ */ h({
	__name: "TabsTrigger",
	props: {
		value: {},
		disabled: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V(W9), O({ "data-slot": "tabs-trigger" }, V(n), { class: V($)("data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", t.class) }), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), LE = /* @__PURE__ */ h({
	__name: "Textarea",
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		defaultValue: {},
		modelValue: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = Kt(n, "modelValue", t, {
			passive: !0,
			defaultValue: n.defaultValue
		});
		return (e, t) => Se((F(), l("textarea", {
			"onUpdate:modelValue": t[0] ||= (e) => C(r) ? r.value = e : null,
			"data-slot": "textarea",
			class: A(V($)("border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", n.class))
		}, null, 2)), [[ge, V(r)]]);
	}
}), RE = /* @__PURE__ */ h({
	__name: "Tooltip",
	props: {
		defaultOpen: { type: Boolean },
		open: { type: Boolean },
		delayDuration: {},
		disableHoverableContent: { type: Boolean },
		disableClosingTrigger: { type: Boolean },
		disabled: { type: Boolean },
		ignoreNonKeyboardFocus: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = W2(e, t);
		return (e, t) => (F(), s(V(iS), O({ "data-slot": "tooltip" }, V(n)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), zE = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "TooltipContent",
	props: {
		forceMount: { type: Boolean },
		ariaLabel: {},
		asChild: { type: Boolean },
		as: {},
		side: {},
		sideOffset: { default: 4 },
		align: {},
		alignOffset: {},
		avoidCollisions: { type: Boolean },
		collisionBoundary: {},
		collisionPadding: {},
		arrowPadding: {},
		sticky: {},
		hideWhenDetached: { type: Boolean },
		positionStrategy: {},
		updatePositionStrategy: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["escapeKeyDown", "pointerDownOutside"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = W2(G(n, "class"), r);
		return (e, t) => (F(), s(V(cS), null, {
			default: U(() => [p(V(sS), O({ "data-slot": "tooltip-content" }, {
				...V(i),
				...e.$attrs
			}, { class: V($)("bg-primary text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit rounded-md px-3 py-1.5 text-xs text-balance", n.class) }), {
				default: U(() => [R(e.$slots, "default"), p(V(Z9), { class: "bg-primary fill-primary z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]" })]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}));
	}
}), BE = /* @__PURE__ */ h({
	__name: "TooltipProvider",
	props: {
		delayDuration: { default: 0 },
		skipDelayDuration: {},
		disableHoverableContent: { type: Boolean },
		disableClosingTrigger: { type: Boolean },
		disabled: { type: Boolean },
		ignoreNonKeyboardFocus: { type: Boolean },
		content: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(eS), j(y(t)), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), VE = /* @__PURE__ */ h({
	__name: "TooltipTrigger",
	props: {
		reference: {},
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (F(), s(V(lS), O({ "data-slot": "tooltip-trigger" }, t), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), HE = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "ClientOnly",
	setup(e) {
		let t = I(!1);
		return N(() => {
			t.value = !0;
		}), (e, n) => t.value ? R(e.$slots, "default", {}, void 0, void 0, 0) : R(e.$slots, "fallback", {}, void 0, void 0, 1);
	}
}), UE = /^[a-z0-9]+(-[a-z0-9]+)*$/, WE = (e, t, n, r = "") => {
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
		return t && !GE(a) ? null : a;
	}
	let a = i[0], o = a.split("-");
	if (o.length > 1) {
		let e = {
			provider: r,
			prefix: o.shift(),
			name: o.join("-")
		};
		return t && !GE(e) ? null : e;
	}
	if (n && r === "") {
		let e = {
			provider: r,
			prefix: "",
			name: a
		};
		return t && !GE(e, n) ? null : e;
	}
	return null;
}, GE = (e, t) => e ? !!((t && e.prefix === "" || e.prefix) && e.name) : !1;
function KE(e, t) {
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
var qE = Object.freeze({
	left: 0,
	top: 0,
	width: 16,
	height: 16
}), JE = Object.freeze({
	rotate: 0,
	vFlip: !1,
	hFlip: !1
}), YE = Object.freeze({
	...qE,
	...JE
}), XE = Object.freeze({
	...YE,
	body: "",
	hidden: !1
});
function ZE(e, t) {
	let n = {};
	!e.hFlip != !t.hFlip && (n.hFlip = !0), !e.vFlip != !t.vFlip && (n.vFlip = !0);
	let r = ((e.rotate || 0) + (t.rotate || 0)) % 4;
	return r && (n.rotate = r), n;
}
function QE(e, t) {
	let n = ZE(e, t);
	for (let r in XE) r in JE ? r in e && !(r in n) && (n[r] = JE[r]) : r in t ? n[r] = t[r] : r in e && (n[r] = e[r]);
	return n;
}
function $E(e, t, n) {
	let r = e.icons, i = e.aliases || Object.create(null), a = {};
	function o(e) {
		a = QE(r[e] || i[e], a);
	}
	return o(t), n.forEach(o), QE(e, a);
}
function eD(e, t) {
	let n = [];
	if (typeof e != "object" || typeof e.icons != "object") return n;
	e.not_found instanceof Array && e.not_found.forEach((e) => {
		t(e, null), n.push(e);
	});
	let r = KE(e);
	for (let i in r) {
		let a = r[i];
		a && (t(i, $E(e, i, a)), n.push(i));
	}
	return n;
}
var tD = {
	provider: "",
	aliases: {},
	not_found: {},
	...qE
};
function nD(e, t) {
	for (let n in t) if (n in e && typeof e[n] != typeof t[n]) return !1;
	return !0;
}
function rD(e) {
	if (typeof e != "object" || !e) return null;
	let t = e;
	if (typeof t.prefix != "string" || !e.icons || typeof e.icons != "object" || !nD(e, tD)) return null;
	let n = t.icons;
	for (let e in n) {
		let t = n[e];
		if (!e || typeof t.body != "string" || !nD(t, XE)) return null;
	}
	let r = t.aliases || Object.create(null);
	for (let e in r) {
		let t = r[e], i = t.parent;
		if (!e || typeof i != "string" || !n[i] && !r[i] || !nD(t, XE)) return null;
	}
	return t;
}
var iD = Object.create(null);
function aD(e, t) {
	return {
		provider: e,
		prefix: t,
		icons: Object.create(null),
		missing: /* @__PURE__ */ new Set()
	};
}
function oD(e, t) {
	let n = iD[e] || (iD[e] = Object.create(null));
	return n[t] || (n[t] = aD(e, t));
}
function sD(e, t) {
	return rD(t) ? eD(t, (t, n) => {
		n ? e.icons[t] = n : e.missing.add(t);
	}) : [];
}
function cD(e, t, n) {
	try {
		if (typeof n.body == "string") return e.icons[t] = { ...n }, !0;
	} catch {}
	return !1;
}
var lD = !1;
function uD(e) {
	return typeof e == "boolean" && (lD = e), lD;
}
function dD(e) {
	let t = typeof e == "string" ? WE(e, !0, lD) : e;
	if (t) {
		let e = oD(t.provider, t.prefix), n = t.name;
		return e.icons[n] || (e.missing.has(n) ? null : void 0);
	}
}
function fD(e, t) {
	let n = WE(e, !0, lD);
	if (!n) return !1;
	let r = oD(n.provider, n.prefix);
	return t ? cD(r, n.name, t) : (r.missing.add(n.name), !0);
}
function pD(e, t) {
	if (typeof e != "object") return !1;
	if (typeof t != "string" && (t = e.provider || ""), lD && !t && !e.prefix) {
		let t = !1;
		return rD(e) && (e.prefix = "", eD(e, (e, n) => {
			fD(e, n) && (t = !0);
		})), t;
	}
	let n = e.prefix;
	return GE({
		prefix: n,
		name: "a"
	}) ? !!sD(oD(t, n), e) : !1;
}
function mD(e) {
	return !!dD(e);
}
var hD = Object.freeze({
	width: null,
	height: null
}), gD = Object.freeze({
	...hD,
	...JE
}), _D = /(-?[0-9.]*[0-9]+[0-9.]*)/g, vD = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function yD(e, t, n) {
	if (t === 1) return e;
	if (n ||= 100, typeof e == "number") return Math.ceil(e * t * n) / n;
	if (typeof e != "string") return e;
	let r = e.split(_D);
	if (r === null || !r.length) return e;
	let i = [], a = r.shift(), o = vD.test(a);
	for (;;) {
		if (o) {
			let e = parseFloat(a);
			isNaN(e) ? i.push(a) : i.push(Math.ceil(e * t * n) / n);
		} else i.push(a);
		if (a = r.shift(), a === void 0) return i.join("");
		o = !o;
	}
}
function bD(e, t = "defs") {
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
function xD(e, t) {
	return e ? "<defs>" + e + "</defs>" + t : t;
}
function SD(e, t, n) {
	let r = bD(e);
	return xD(r.defs, t + r.content + n);
}
var CD = (e) => e === "unset" || e === "undefined" || e === "none";
function wD(e, t) {
	let n = {
		...YE,
		...e
	}, r = {
		...gD,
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
		o % 2 == 1 && (i.left !== i.top && (s = i.left, i.left = i.top, i.top = s), i.width !== i.height && (s = i.width, i.width = i.height, i.height = s)), t.length && (a = SD(a, "<g transform=\"" + t.join(" ") + "\">", "</g>"));
	});
	let o = r.width, s = r.height, c = i.width, l = i.height, u, d;
	o === null ? (d = s === null ? "1em" : s === "auto" ? l : s, u = yD(d, c / l)) : (u = o === "auto" ? c : o, d = s === null ? yD(u, l / c) : s === "auto" ? l : s);
	let f = {}, p = (e, t) => {
		CD(t) || (f[e] = t.toString());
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
var TD = /\sid="(\S+)"/g, ED = /* @__PURE__ */ new Map();
function DD(e) {
	e = e.replace(/[0-9]+$/, "") || "a";
	let t = ED.get(e) || 0;
	return ED.set(e, t + 1), t ? `${e}${t}` : e;
}
function OD(e) {
	let t = [], n;
	for (; n = TD.exec(e);) t.push(n[1]);
	if (!t.length) return e;
	let r = "suffix" + (Math.random() * 16777216 | Date.now()).toString(16);
	return t.forEach((t) => {
		let n = DD(t), i = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		e = e.replace(RegExp("([#;\"])(" + i + ")([\")]|\\.[a-z])", "g"), "$1" + n + r + "$3");
	}), e = e.replace(new RegExp(r, "g"), ""), e;
}
var kD = Object.create(null);
function AD(e, t) {
	kD[e] = t;
}
function jD(e) {
	return kD[e] || kD[""];
}
function MD(e) {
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
var ND = Object.create(null);
ND[""] = MD({ resources: ["https://api.iconify.design", "https://api2.iconify.design"] });
function PD(e, t) {
	let n = MD(t);
	return n !== null && (ND[e] = n, !0);
}
function FD(e) {
	return ND[e];
}
var ID = (() => {
	let e;
	try {
		if (e = fetch, typeof e == "function") return e;
	} catch {}
})();
function LD(e, t) {
	let n = FD(e);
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
function RD(e) {
	return e === 404;
}
var zD = (e, t, n) => {
	let r = [], i = LD(e, t), a = "icons", o = {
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
function BD(e) {
	if (typeof e == "string") {
		let t = FD(e);
		if (t) return t.path;
	}
	return "/";
}
var VD = {
	prepare: zD,
	send: (e, t, n) => {
		if (!ID) {
			n("abort", 424);
			return;
		}
		let r = BD(t.provider);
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
		ID(e + r).then((e) => {
			let t = e.status;
			if (t !== 200) setTimeout(() => {
				n(RD(t) ? "abort" : "next", t);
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
function HD(e, t) {
	e.forEach((e) => {
		let n = e.loaderCallbacks;
		n && (e.loaderCallbacks = n.filter((e) => e.id !== t));
	});
}
function UD(e) {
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
			}), a.pending.length !== o && (n || HD([e], t.id), t.callback(a.loaded.slice(0), a.missing.slice(0), a.pending.slice(0), t.abort));
		});
	}));
}
var WD = 0;
function GD(e, t, n) {
	let r = WD++, i = HD.bind(null, n, r);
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
function KD(e) {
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
		let i = e.provider, a = e.prefix, o = e.name, s = n[i] || (n[i] = Object.create(null)), c = s[a] || (s[a] = oD(i, a)), l;
		l = o in c.icons ? t.loaded : a === "" || c.missing.has(o) ? t.missing : t.pending;
		let u = {
			provider: i,
			prefix: a,
			name: o
		};
		l.push(u);
	}), t;
}
function qD(e, t = !0, n = !1) {
	let r = [];
	return e.forEach((e) => {
		let i = typeof e == "string" ? WE(e, t, n) : e;
		i && r.push(i);
	}), r;
}
var JD = {
	resources: [],
	index: 0,
	timeout: 2e3,
	rotate: 750,
	random: !1,
	dataAfterTimeout: !1
};
function YD(e, t, n, r) {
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
function XD(e) {
	let t = {
		...JD,
		...e
	}, n = [];
	function r() {
		n = n.filter((e) => e().status === "pending");
	}
	function i(e, i, a) {
		let o = YD(t, e, i, (e, t) => {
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
function ZD() {}
var QD = Object.create(null);
function $D(e) {
	if (!QD[e]) {
		let t = FD(e);
		if (!t) return;
		QD[e] = {
			config: t,
			redundancy: XD(t)
		};
	}
	return QD[e];
}
function eO(e, t, n) {
	let r, i;
	if (typeof e == "string") {
		let t = jD(e);
		if (!t) return n(void 0, 424), ZD;
		i = t.send;
		let a = $D(e);
		a && (r = a.redundancy);
	} else {
		let t = MD(e);
		if (t) {
			r = XD(t);
			let n = jD(e.resources ? e.resources[0] : "");
			n && (i = n.send);
		}
	}
	return !r || !i ? (n(void 0, 424), ZD) : r.query(t, i, n)().abort;
}
function tO() {}
function nO(e) {
	e.iconsLoaderFlag || (e.iconsLoaderFlag = !0, setTimeout(() => {
		e.iconsLoaderFlag = !1, UD(e);
	}));
}
function rO(e) {
	let t = [], n = [];
	return e.forEach((e) => {
		(e.match(UE) ? t : n).push(e);
	}), {
		valid: t,
		invalid: n
	};
}
function iO(e, t, n) {
	function r() {
		let n = e.pendingIcons;
		t.forEach((t) => {
			n && n.delete(t), e.icons[t] || e.missing.add(t);
		});
	}
	if (n && typeof n == "object") try {
		if (!sD(e, n).length) {
			r();
			return;
		}
	} catch (e) {
		console.error(e);
	}
	r(), nO(e);
}
function aO(e, t) {
	e instanceof Promise ? e.then((e) => {
		t(e);
	}).catch(() => {
		t(null);
	}) : t(e);
}
function oO(e, t) {
	e.iconsToLoad = e.iconsToLoad ? e.iconsToLoad.concat(t).sort() : t, e.iconsQueueFlag || (e.iconsQueueFlag = !0, setTimeout(() => {
		e.iconsQueueFlag = !1;
		let { provider: t, prefix: n } = e, r = e.iconsToLoad;
		if (delete e.iconsToLoad, !r || !r.length) return;
		let i = e.loadIcon;
		if (e.loadIcons && (r.length > 1 || !i)) {
			aO(e.loadIcons(r, n, t), (t) => {
				iO(e, r, t);
			});
			return;
		}
		if (i) {
			r.forEach((r) => {
				aO(i(r, n, t), (t) => {
					iO(e, [r], t ? {
						prefix: n,
						icons: { [r]: t }
					} : null);
				});
			});
			return;
		}
		let { valid: a, invalid: o } = rO(r);
		if (o.length && iO(e, o, null), !a.length) return;
		let s = n.match(UE) ? jD(t) : null;
		s ? s.prepare(t, n, a).forEach((n) => {
			eO(t, n, (t) => {
				iO(e, n.icons, t);
			});
		}) : iO(e, a, null);
	}));
}
var sO = (e, t) => {
	let n = KD(qD(e, !0, uD()));
	if (!n.pending.length) {
		let e = !0;
		return t && setTimeout(() => {
			e && t(n.loaded, n.missing, n.pending, tO);
		}), () => {
			e = !1;
		};
	}
	let r = Object.create(null), i = [], a, o;
	return n.pending.forEach((e) => {
		let { provider: t, prefix: n } = e;
		if (n === o && t === a) return;
		a = t, o = n, i.push(oD(t, n));
		let s = r[t] || (r[t] = Object.create(null));
		s[n] || (s[n] = []);
	}), n.pending.forEach((e) => {
		let { provider: t, prefix: n, name: i } = e, a = oD(t, n), o = a.pendingIcons ||= /* @__PURE__ */ new Set();
		o.has(i) || (o.add(i), r[t][n].push(i));
	}), i.forEach((e) => {
		let t = r[e.provider][e.prefix];
		t.length && oO(e, t);
	}), t ? GD(t, n, i) : tO;
};
function cO(e, t) {
	let n = { ...e };
	for (let e in t) {
		let r = t[e], i = typeof r;
		e in hD ? (r === null || r && (i === "string" || i === "number")) && (n[e] = r) : i === typeof n[e] && (n[e] = e === "rotate" ? r % 4 : r);
	}
	return n;
}
var lO = /[\s,]+/;
function uO(e, t) {
	t.split(lO).forEach((t) => {
		switch (t.trim()) {
			case "horizontal":
				e.hFlip = !0;
				break;
			case "vertical": e.vFlip = !0;
		}
	});
}
function dO(e, t = 0) {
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
function fO(e, t) {
	let n = e.indexOf("xlink:") === -1 ? "" : " xmlns:xlink=\"http://www.w3.org/1999/xlink\"";
	for (let e in t) n += " " + e + "=\"" + t[e] + "\"";
	return "<svg xmlns=\"http://www.w3.org/2000/svg\"" + n + ">" + e + "</svg>";
}
function pO(e) {
	return e.replace(/"/g, "'").replace(/%/g, "%25").replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/\s+/g, " ").replace(/:/g, "%3A").replace(/\//g, "%2F");
}
function mO(e) {
	return "data:image/svg+xml," + pO(e);
}
function hO(e) {
	return "url(\"" + mO(e) + "\")";
}
var gO = {
	...gD,
	inline: !1
}, _O = {
	xmlns: "http://www.w3.org/2000/svg",
	"xmlns:xlink": "http://www.w3.org/1999/xlink",
	"aria-hidden": !0,
	role: "img"
}, vO = { display: "inline-block" }, yO = { backgroundColor: "currentColor" }, bO = { backgroundColor: "transparent" }, xO = {
	Image: "var(--svg)",
	Repeat: "no-repeat",
	Size: "100% 100%"
}, SO = {
	webkitMask: yO,
	mask: yO,
	background: bO
};
for (let e in SO) {
	let t = SO[e];
	for (let n in xO) t[e + n] = xO[n];
}
var CO = {};
["horizontal", "vertical"].forEach((e) => {
	let t = e.slice(0, 1) + "Flip";
	CO[e + "-flip"] = t, CO[e.slice(0, 1) + "-flip"] = t, CO[e + "Flip"] = t;
});
function wO(e) {
	return e + (e.match(/^[-0-9.]+$/) ? "px" : "");
}
var TO = (e, t) => {
	let n = cO(gO, t), r = { ..._O }, i = t.mode || "svg", a = {}, o = t.style, s = typeof o == "object" && !(o instanceof Array) ? o : {};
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
				a.color = i;
				break;
			case "rotate":
				typeof i == "string" ? n[e] = dO(i) : typeof i == "number" && (n[e] = i);
				break;
			case "ariaHidden":
			case "aria-hidden":
				i !== !0 && i !== "true" && delete r["aria-hidden"];
				break;
			default: {
				let t = CO[e];
				t ? (i === !0 || i === "true" || i === 1) && (n[t] = !0) : gO[e] === void 0 && (r[e] = i);
			}
		}
	}
	typeof t.flip == "string" && uO(n, t.flip);
	let c = wD(e, n), l = c.attributes;
	if (n.inline && (a.verticalAlign = "-0.125em"), i === "svg") return r.style = {
		...a,
		...s
	}, Object.assign(r, l), r.innerHTML = OD(c.body), b("svg", r);
	let { body: u, width: d, height: f } = e, p = i === "mask" || i !== "bg" && u.indexOf("currentColor") !== -1, m = fO(u, {
		...l,
		width: d + "",
		height: f + ""
	});
	return r.style = {
		...a,
		"--svg": hO(m),
		width: wO(l.width),
		height: wO(l.height),
		...vO,
		...p ? yO : bO,
		...s
	}, b("span", r);
};
if (uD(!0), AD("", VD), typeof document < "u" && typeof window < "u") {
	let e = window;
	if (e.IconifyPreload !== void 0) {
		let t = e.IconifyPreload, n = "Invalid IconifyPreload syntax.";
		typeof t == "object" && t && (t instanceof Array ? t : [t]).forEach((e) => {
			try {
				(typeof e != "object" || !e || e instanceof Array || typeof e.icons != "object" || typeof e.prefix != "string" || !pD(e)) && console.error(n);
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
				PD(e, r) || console.error(n);
			} catch {
				console.error(n);
			}
		}
	}
}
var EO = {
	...YE,
	body: ""
}, DO = h((e, { emit: t }) => {
	let n = I(null);
	function r() {
		n.value &&= (n.value.abort?.(), null);
	}
	let i = I(!!e.ssr), a = I(""), o = ce(null);
	function s() {
		let i = e.icon;
		if (typeof i == "object" && i && typeof i.body == "string") return a.value = "", { data: i };
		let o;
		if (typeof i != "string" || (o = WE(i, !1, !0)) === null) return null;
		let s = dD(o);
		if (!s) {
			let e = n.value;
			return e && e.name === i || (s === null ? n.value = { name: i } : n.value = {
				name: i,
				abort: sO([o], c)
			}), null;
		}
		r(), a.value !== i && (a.value = i, k(() => {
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
	function c() {
		let e = s();
		e ? e.data !== o.value?.data && (o.value = e) : o.value = null;
	}
	return i.value ? c() : N(() => {
		i.value = !0, c();
	}), H(() => e.icon, c), P(r), () => {
		let t = o.value;
		if (!t) return TO(EO, e);
		let n = e;
		return t.classes && (n = {
			...e,
			class: t.classes.join(" ")
		}), TO({
			...YE,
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
}), OO = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "ZIcon",
	props: {
		name: {
			type: [Object, String],
			default: null
		},
		icon: {
			type: [Object, String],
			default: null
		},
		height: {
			type: String,
			default: null
		},
		width: {
			type: String,
			default: null
		},
		size: {
			type: String,
			default: null
		},
		class: {
			type: [
				String,
				Object,
				Array
			],
			default: null
		}
	},
	async setup(e) {
		let t, n, r = e, i = o(() => {
			let e = r.icon || r.name;
			return e ? typeof e == "string" && e.includes(":") ? e : typeof e == "string" && !e.includes(":") ? `lucide:${Ys(e)}` : e : "lucide:circle";
		});
		async function a() {
			if (!mD(i.value)) return new Promise((e) => {
				sO([i.value], () => e());
			});
		}
		return [t, n] = xe(() => a()), await t, n(), H(i, a), (t, n) => (F(), s(V(DO), {
			icon: i.value,
			ssr: "",
			height: e.height || e.size,
			width: e.width || e.size,
			class: A(r.class)
		}, null, 8, [
			"icon",
			"height",
			"width",
			"class"
		]));
	}
}), kO = OO, AO = {
	key: 1,
	class: "text-sm"
}, jO = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "ZBtn",
	props: /*@__PURE__*/ D({
		label: {
			type: String,
			default: null
		},
		type: {
			type: String,
			default: "button"
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		href: {
			type: String,
			default: null
		},
		to: {
			type: String,
			default: null
		},
		handler: {
			type: Function,
			default: null
		}
	}, {
		loading: {
			type: Boolean,
			type: Boolean,
			default: !1
		},
		loadingModifiers: {}
	}),
	emits: /*@__PURE__*/ D(["click"], ["update:loading"]),
	setup(e, { emit: t }) {
		let n = ae("RouterLink"), r = e, i = he(e, "loading"), a = t;
		async function c() {
			i.value = !0;
			let [e] = await $try(() => r.handler());
			e && console.error(e), i.value = !1;
		}
		function u(e) {
			if (!r.href) {
				if (r.handler) return c();
				a("click", e);
			}
		}
		let d = o(() => r.to ? n : r.href ? "a" : "button");
		return (t, n) => (F(), s(lw, O(t.$attrs, {
			disabled: e.disabled || i.value,
			as: d.value,
			href: e.to ? e.to : e.href,
			to: e.to,
			type: e.type,
			onClick: u
		}), {
			default: U(() => [i.value ? (F(), s(kO, {
				key: 0,
				name: "Loader2",
				class: "animate-spin"
			})) : e.label ? (F(), l("span", AO, z(e.label), 1)) : R(t.$slots, "default", {}, void 0, void 0, 2)]),
			_: 3
		}, 16, [
			"disabled",
			"as",
			"href",
			"to",
			"type"
		]));
	}
}), MO = ["data-size"], NO = { class: "flex relative" }, PO = {
	key: 1,
	class: "text-sm text-muted-foreground"
}, FO = /* @__PURE__ */ h({
	__name: "TextField",
	props: /*@__PURE__*/ D({
		id: {
			type: String,
			default: ""
		},
		variant: {
			type: String,
			default: "default"
		},
		type: {
			type: String,
			default: "text"
		},
		size: {
			type: String,
			default: "default"
		},
		label: {
			type: String,
			default: null
		},
		hint: {
			type: String,
			default: ""
		},
		placeholder: {
			type: String,
			default: null
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		readonly: {
			type: Boolean,
			default: !1
		},
		clearable: {
			type: Boolean,
			default: !1
		},
		autocomplete: {
			type: String,
			default: "off"
		},
		autofocus: {
			type: Boolean,
			default: !1
		},
		lazy: {
			type: Boolean,
			default: !1
		},
		labelClass: {
			type: String,
			default: "min-w-[132px]"
		},
		inputClass: {
			type: String,
			default: ""
		}
	}, {
		modelValue: { default: "" },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let [t, n] = he(e, "modelValue");
		return (r, i) => (F(), l("div", {
			"data-size": e.size,
			class: "group/field"
		}, [
			e.label && e.variant !== "horizontal" ? (F(), s(AT, {
				key: 0,
				class: A(["mb-4", e.labelClass])
			}, {
				default: U(() => [f(z(e.label), 1)]),
				_: 1
			}, 8, ["class"])) : c("", !0),
			u("div", NO, [
				e.label && e.variant === "horizontal" ? (F(), s(AT, {
					key: 0,
					class: A(["h-10 flex items-center border px-2 rounded-l bg-secondary text-xs", e.labelClass])
				}, {
					default: U(() => [f(z(e.label), 1)]),
					_: 1
				}, 8, ["class"])) : c("", !0),
				R(r.$slots, "prepend"),
				p(V(PT), {
					id: e.id,
					"model-value": V(t),
					type: e.type,
					placeholder: e.placeholder,
					disabled: e.disabled,
					autocomplete: e.autocomplete,
					readonly: e.readonly,
					autofocus: e.autofocus,
					class: A(V($)(e.label && e.variant === "horizontal" ? "rounded-l-none flex-1" : "", e.inputClass, "group-data-[size=default]/field:h-10", "group-data-[size=sm]/field:h-9 group-data-[size=sm]/field:text-sm", "read-only:bg-muted read-only:text-muted-foreground")),
					"onUpdate:modelValue": i[0] ||= (e) => !V(n).lazy && (t.value = e),
					onChange: i[1] ||= (e) => V(n).lazy && (t.value = e.target.value)
				}, null, 8, [
					"id",
					"model-value",
					"type",
					"placeholder",
					"disabled",
					"autocomplete",
					"readonly",
					"autofocus",
					"class"
				]),
				e.clearable && V(t) ? (F(), l("button", {
					key: 1,
					class: "absolute right-2 top-1/2 -translate-y-1/2",
					onClick: i[2] ||= (e) => t.value = ""
				}, [p(OO, { name: "x" })])) : c("", !0),
				R(r.$slots, "append")
			]),
			e.hint ? (F(), l("p", PO, z(e.hint), 1)) : c("", !0)
		], 8, MO));
	}
}), IO = { class: "space-y-4" }, LO = { class: "relative w-full h-48 rounded-md overflow-hidden cursor-crosshair" }, RO = { class: "space-y-2" }, zO = { class: "relative h-3 rounded-md overflow-hidden cursor-pointer" }, BO = /* @__PURE__ */ h({
	__name: "ColorWheel",
	props: {
		modelValue: {
			type: String,
			default: "#ff0000"
		},
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let { hsl: t } = un(he(e, "modelValue"));
		function n(e, t, n) {
			return Math.ceil(Math.min(n, Math.max(t, e)));
		}
		let r = o(() => t.value?.h || 0), i = o(() => t.value?.s || 100), a = o(() => t.value?.l || 50), s = o(() => {
			let e = i.value / 100, t = a.value / 100, n = t + e * Math.min(t, 1 - t);
			return n === 0 ? 0 : 2 * (1 - t / n) * 100;
		}), c = o(() => {
			let e = i.value / 100, t = a.value / 100;
			return (t + e * Math.min(t, 1 - t)) * 100;
		});
		function d(e) {
			let r = e.currentTarget.getBoundingClientRect(), i = (e.clientX - r.left) / r.width, a = (e.clientY - r.top) / r.height, o = i, s = 1 - a, c = s * (1 - o / 2), l = c === 0 || c === 1 ? 0 : (s - c) / Math.min(c, 1 - c);
			t.value = {
				h: t.value?.h || 0,
				s: n(l * 100, 0, 100),
				l: n(c * 100, 0, 100)
			};
		}
		function f(e) {
			let r = e.currentTarget.getBoundingClientRect(), i = (e.clientX - r.left) / r.width * 360;
			t.value = {
				h: n(i, 0, 360),
				s: t.value?.s || 100,
				l: t.value?.l || 50
			};
		}
		return (e, t) => (F(), l("div", IO, [u("div", LO, [u("div", {
			class: "absolute inset-0",
			style: M({ background: `linear-gradient(to right, #fff, hsl(${r.value}, 100%, 50%))` })
		}, null, 4), u("div", {
			class: "absolute inset-0",
			style: { background: "linear-gradient(to bottom, transparent, #000)" },
			onClick: d
		}, [u("div", {
			class: "absolute w-4 h-4 border-2 border-white rounded-full shadow-lg -translate-x-1/2 -translate-y-1/2 pointer-events-none",
			style: M({
				left: `${s.value}%`,
				top: `${100 - c.value}%`
			})
		}, null, 4)])]), u("div", RO, [t[0] ||= u("label", { class: "text-sm font-medium mb-2 block" }, "Hue", -1), u("div", zO, [u("div", {
			class: "absolute inset-0",
			style: { background: "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)" },
			onClick: f
		}, [u("div", {
			class: "absolute w-1 h-full bg-white shadow-lg -translate-x-1/2 pointer-events-none",
			style: M({ left: `${r.value / 360 * 100}%` })
		}, null, 4)])])])]));
	}
}), VO = { class: "space-y-4" }, HO = { class: "space-y-2" }, UO = { class: "flex items-center justify-between" }, WO = ["onClick"], GO = {
	key: 0,
	class: "flex items-center gap-2 mt-2"
}, KO = { class: "text-xs" }, qO = { class: "space-y-2" }, JO = { class: "grid grid-cols-10 gap-2" }, YO = ["onClick"], XO = [
	"#ef4444",
	"#f97316",
	"#f59e0b",
	"#eab308",
	"#84cc16",
	"#22c55e",
	"#10b981",
	"#14b8a6",
	"#06b6d4",
	"#0ea5e9",
	"#3b82f6",
	"#6366f1",
	"#8b5cf6",
	"#a855f7",
	"#d946ef",
	"#ec4899",
	"#f43f5e",
	"#64748b",
	"#000000",
	"#ffffff"
], ZO = /* @__PURE__ */ h({
	__name: "ColorPicker",
	props: /*@__PURE__*/ D({
		class: {
			type: String,
			default: null
		},
		label: {
			type: String,
			default: null
		},
		variant: {
			type: String,
			default: null
		},
		placeholder: {
			type: String,
			default: null
		},
		readonly: {
			type: Boolean,
			default: !0
		},
		presets: {
			type: Array,
			default: () => XO
		}
	}, {
		modelValue: { type: String },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, r = I(!1), i = he(e, "modelValue"), a = an(i), { hex: d, rgb: f, rgba: m, hsl: h, oklch: g } = un(i), _ = o({
			get() {
				return a.value === "hex" ? d.value : a.value === "rgba" && m.value ? `rgba(${m.value.r}, ${m.value.g}, ${m.value.b}, ${m.value.a})` : a.value === "rgb" && f.value ? `rgb(${f.value.r}, ${f.value.g}, ${f.value.b})` : a.value === "hsl" && h.value ? `hsl(${h.value.h}, ${h.value.s}%, ${h.value.l}%)` : a.value === "oklch" && g.value ? `oklch(${g.value.l} ${g.value.c} ${g.value.h})` : "";
			},
			set(e) {
				e && (i.value = e);
			}
		});
		H(a, (e) => {
			e === "hex" ? _.value = d.value : e === "rgb" && f.value ? _.value = `rgb(${f.value.r}, ${f.value.g}, ${f.value.b})` : e === "rgba" && m.value ? _.value = `rgba(${m.value.r}, ${m.value.g}, ${m.value.b}, ${m.value.a})` : e === "hsl" && h.value ? _.value = `hsl(${h.value.h}, ${h.value.s}%, ${h.value.l}%)` : e === "oklch" && g.value && (_.value = `oklch(${g.value.l} ${g.value.c} ${g.value.h})`);
		});
		function v(e) {
			if (!m.value) return;
			let t = Math.max(0, Math.min(1, Number(e)));
			i.value = `rgba(${m.value.r}, ${m.value.g}, ${m.value.b}, ${t})`;
		}
		return (o, d) => (F(), s(V(FT), {
			open: r.value,
			"onUpdate:open": d[4] ||= (e) => r.value = e
		}, {
			default: U(() => [p(V(LT), { "as-child": "" }, {
				default: U(() => [R(o.$slots, "activator", {
					color: i.value,
					open: r.value
				}, () => [p(FO, {
					modelValue: i.value,
					"onUpdate:modelValue": d[0] ||= (e) => i.value = e,
					label: e.label,
					variant: e.variant,
					placeholder: e.placeholder,
					readonly: e.readonly,
					class: A([t.class, "cursor-pointer"]),
					"input-class": "text-left rounded-l-none"
				}, {
					prepend: U(() => [u("div", {
						class: "size-10 border rounded-l shrink-0",
						style: M({ backgroundColor: i.value })
					}, null, 4)]),
					_: 1
				}, 8, [
					"modelValue",
					"label",
					"variant",
					"placeholder",
					"readonly",
					"class"
				])])]),
				_: 3
			}), p(V(IT), {
				class: "w-72 p-4",
				align: "start"
			}, {
				default: U(() => [u("div", VO, [
					p(BO, {
						modelValue: i.value,
						"onUpdate:modelValue": d[1] ||= (e) => i.value = e
					}, null, 8, ["modelValue"]),
					u("div", HO, [
						u("div", UO, [(F(), l(n, null, L([
							"hex",
							"rgb",
							"rgba",
							"hsl",
							"oklch"
						], (e) => u("button", {
							key: e,
							type: "button",
							class: A(["text-xs px-2 py-1 rounded font-medium uppercase", V(a) === e ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/80"]),
							onClick: (t) => a.value = e
						}, z(e), 11, WO)), 64))]),
						p(V(PT), {
							"model-value": _.value,
							class: A([{ uppercase: V(a) === "hex" }, "font-mono"]),
							placeholder: V(a) === "hex" ? "#000000" : V(a) === "rgb" ? "rgb(0, 0, 0)" : V(a) === "rgba" ? "rgba(0, 0, 0, 1)" : V(a) === "hsl" ? "hsl(0, 0%, 0%)" : "oklch(0 0 0)",
							onChange: d[2] ||= (e) => {
								_.value = e.target.value;
							}
						}, null, 8, [
							"model-value",
							"class",
							"placeholder"
						]),
						V(a) === "rgba" && V(m) && V(m) ? (F(), l("div", GO, [u("label", KO, z(o.$t("Opacity")), 1), p(V(PT), {
							type: "number",
							min: "0",
							max: "1",
							step: "0.01",
							"model-value": V(m).a,
							class: "w-16 font-mono",
							onChange: d[3] ||= (e) => v(e.target.value)
						}, null, 8, ["model-value"])])) : c("", !0)
					]),
					u("div", qO, [d[5] ||= u("label", { class: "text-sm font-medium mb-2 block" }, "Presets", -1), u("div", JO, [(F(!0), l(n, null, L(e.presets, (e) => (F(), l("button", {
						key: e,
						type: "button",
						class: "w-6 h-6 rounded border border-border hover:scale-110 transition-transform",
						style: M({ backgroundColor: e }),
						onClick: () => {
							i.value = e;
						}
					}, null, 12, YO))), 128))])])
				])]),
				_: 1
			})]),
			_: 3
		}, 8, ["open"]));
	}
}), QO = jO, $O = { class: "flex" }, ek = {
	key: 0,
	class: "flex items-center gap-2"
}, tk = { class: "text-sm" }, nk = {
	key: 1,
	class: "flex flex-col"
}, rk = { class: "border-b p-2" }, ik = {
	key: 1,
	class: "flex flex-col"
}, ak = {
	key: 0,
	class: "text-xs text-muted-foreground white-space-normal break-words mt-0.5"
}, ok = { class: "flex space-x-2 p-2 border-t justify-end" }, sk = /* @__PURE__ */ h({
	__name: "ZSelect",
	props: /*@__PURE__*/ D({
		id: {
			type: String,
			default: ""
		},
		variant: {
			type: String,
			default: "default"
		},
		label: {
			type: String,
			default: ""
		},
		placeholder: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		readonly: {
			type: Boolean,
			default: !1
		},
		labelKey: {
			type: String,
			default: "label"
		},
		descriptionKey: {
			type: String,
			default: null
		},
		valueKey: {
			type: String,
			default: "value"
		},
		fetch: {
			type: String,
			default: ""
		},
		fetchOptions: {
			type: Object,
			default: () => ({})
		},
		fetchKey: {
			type: String,
			default: "items"
		},
		labelClass: {
			type: String,
			default: ""
		},
		clearable: {
			type: Boolean,
			default: !1
		},
		multiple: {
			type: Boolean,
			default: !1
		},
		badge: {
			type: Boolean,
			default: !1
		},
		colorKey: {
			type: String,
			default: "color"
		},
		showSearchInput: {
			type: Boolean,
			default: !1
		}
	}, {
		modelValue: {
			required: !0,
			default: null
		},
		modelModifiers: {},
		options: {
			type: Array,
			default: () => []
		},
		optionsModifiers: {}
	}),
	emits: ["update:modelValue", "update:options"],
	setup(e) {
		let t = e, r = he(e, "modelValue"), i = I(""), a = o(() => h.value.map((e) => ({
			label: _(e),
			value: v(e),
			description: y(e),
			color: b(e)
		}))), m = o(() => {
			let e = i.value.trim().toLowerCase();
			return e ? a.value.filter((t) => {
				let n = String(t.label || "").toLowerCase(), r = String(t.description || "").toLowerCase();
				return n.includes(e) || r.includes(e);
			}) : a.value;
		}), h = he(e, "options"), g = o(() => t.multiple ? a.value.filter((e) => r.value?.includes(e.value)) : a.value.find((e) => e.value === r.value) || null);
		function _(e) {
			return Vr(e, t.labelKey) || e;
		}
		function v(e) {
			return Vr(e, t.valueKey) || e;
		}
		function y(e) {
			return t.descriptionKey ? Vr(e, t.descriptionKey) : null;
		}
		function b(e) {
			return t.colorKey ? Vr(e, t.colorKey) : null;
		}
		function x(e) {
			return t.fetchKey ? Vr(e, t.fetchKey) : e;
		}
		async function S() {
			if (!t.fetch) return;
			let [e, n] = await Qo.try(t.fetch, t.fetchOptions);
			e ? v1.error("Select fetch error:", e) : h.value = x(n);
		}
		function C() {
			r.value = m.value.map((e) => e.value);
		}
		function w() {
			r.value = [];
		}
		return N(() => {
			!h.value.length && t.fetch && S();
		}), H(() => t.showSearchInput, (e) => {
			e || (i.value = "");
		}), (t, a) => (F(), l("div", null, [e.label && e.variant !== "horizontal" ? (F(), s(AT, {
			key: 0,
			class: A(["text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 block mb-4", e.labelClass])
		}, {
			default: U(() => [f(z(e.label), 1)]),
			_: 1
		}, 8, ["class"])) : c("", !0), u("div", $O, [e.variant === "horizontal" ? (F(), s(AT, {
			key: 0,
			class: A(["h-10 flex items-center border px-2 rounded-l bg-secondary text-xs", e.labelClass])
		}, {
			default: U(() => [f(z(e.label), 1)]),
			_: 1
		}, 8, ["class"])) : c("", !0), p(V(RT), {
			id: e.id,
			modelValue: r.value,
			"onUpdate:modelValue": a[5] ||= (e) => r.value = e,
			disabled: e.disabled,
			multiple: e.multiple
		}, {
			default: U(() => [p(V(KT), { class: A(V($)(e.variant === "horizontal" ? "rounded-l-none flex-1" : "w-full", t.$attrs.class)) }, {
				default: U(() => [e.multiple && r.value?.length > 2 ? (F(), l("div", ek, [u("span", tk, z(r.value.length) + " selected", 1)])) : g.value && !Array.isArray(g.value) ? (F(), l("div", nk, [u("span", null, z(g.value.label), 1)])) : (F(), s(V(qT), {
					key: 2,
					placeholder: e.placeholder
				}, null, 8, ["placeholder"]))]),
				_: 1
			}, 8, ["class"]), p(V(zT), { class: "max-h-92" }, d({
				default: U(() => [p(V(BT), null, {
					default: U(() => [
						m.value.length ? c("", !0) : (F(), s(V(UT), { key: 0 }, {
							default: U(() => [f(z(t.$t("No items")), 1)]),
							_: 1
						})),
						e.clearable && !e.multiple ? (F(), s(V(HT), {
							key: 1,
							value: null,
							onClick: a[4] ||= (t) => r.value = e.multiple ? [] : null
						}, {
							default: U(() => [f(z(t.$t("None")), 1)]),
							_: 1
						})) : c("", !0),
						(F(!0), l(n, null, L(m.value, (t) => (F(), s(V(HT), {
							key: t.value,
							value: t.value
						}, {
							default: U(() => [e.badge ? (F(), l("div", {
								key: 0,
								class: "px-2 py-1 rounded-md text-xs font-medium",
								style: M({
									backgroundColor: t.color || "#3b82f6",
									color: "white"
								})
							}, z(t.label), 5)) : c("", !0), e.badge ? c("", !0) : (F(), l("div", ik, [u("span", null, z(t.label), 1), e.descriptionKey ? (F(), l("span", ak, z(t.description), 1)) : c("", !0)]))]),
							_: 2
						}, 1032, ["value"]))), 128))
					]),
					_: 1
				})]),
				_: 2
			}, [e.showSearchInput ? {
				name: "top",
				fn: U(() => [u("div", rk, [p(V(PT), {
					modelValue: i.value,
					"onUpdate:modelValue": a[0] ||= (e) => i.value = e,
					placeholder: t.$t("Search"),
					class: "h-9",
					onKeydown: [a[1] ||= Ce(Te(() => {}, ["stop"]), ["enter"]), a[2] ||= Te(() => {}, ["stop"])],
					onClick: a[3] ||= Te(() => {}, ["stop"])
				}, null, 8, ["modelValue", "placeholder"])])]),
				key: "0"
			} : void 0, e.multiple ? {
				name: "bottom",
				fn: U(() => [u("div", ok, [p(QO, {
					variant: "outline",
					size: "sm",
					disabled: h.value.length === r.value?.length,
					onClick: C
				}, {
					default: U(() => [f(z(t.$t("All")), 1)]),
					_: 1
				}, 8, ["disabled"]), e.clearable ? (F(), s(QO, {
					key: 0,
					variant: "outline",
					size: "sm",
					disabled: r.value?.length === 0,
					onClick: w
				}, {
					default: U(() => [f(z(t.$t("Clear")), 1)]),
					_: 1
				}, 8, ["disabled"])) : c("", !0)])]),
				key: "1"
			} : void 0]), 1024)]),
			_: 1
		}, 8, [
			"id",
			"modelValue",
			"disabled",
			"multiple"
		])])]));
	}
}), ck = {
	key: 0,
	class: "p-3 border-t"
}, lk = { class: "flex items-center gap-2" }, uk = { class: "flex-1" }, dk = { class: "text-sm font-medium" }, fk = { class: "flex-1" }, pk = { class: "text-sm font-medium" }, mk = /* @__PURE__ */ h({
	__name: "DatePicker",
	props: /*@__PURE__*/ D({
		placeholder: {
			type: String,
			default: void 0
		},
		disabled: {
			type: Boolean,
			default: void 0
		},
		class: {
			type: String,
			default: void 0
		},
		mode: {
			type: String,
			default: "date"
		},
		clearable: {
			type: Boolean,
			required: !1
		}
	}, {
		modelValue: {
			type: [Date, String],
			default: null
		},
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, n = he(e, "modelValue"), r = I(!1), i = I("00"), a = I("00"), d = o(() => n.value ? t.mode === "datetime" ? Uh(n.value, "yyyy-MM-dd HH:mm") : Uh(n.value, "yyyy-MM-dd") : t.placeholder || $t("Select date"));
		function m() {
			if (!n.value) return;
			let e = new Date(n.value);
			e.setHours(parseInt(i.value) || 0), e.setMinutes(parseInt(a.value) || 0), e.setSeconds(0), e.setMilliseconds(0), n.value = e;
		}
		function h(e) {
			e.stopPropagation(), n.value = null, i.value = "00", a.value = "00";
		}
		let g = o({
			get() {
				return n.value ? iv(new Date(n.value), z0()) : void 0;
			},
			set(e) {
				if (!e) {
					n.value = null, r.value = !1;
					return;
				}
				let o = new Date(e.year, e.month - 1, e.day);
				t.mode === "datetime" && (o.setHours(parseInt(i.value) || 0), o.setMinutes(parseInt(a.value) || 0), o.setSeconds(0), o.setMilliseconds(0), i.value = o.getHours().toString().padStart(2, "0"), a.value = o.getMinutes().toString().padStart(2, "0")), n.value = o, t.mode === "date" && (r.value = !1);
			}
		});
		return (o, _) => (F(), s(V(FT), {
			open: r.value,
			"onUpdate:open": _[4] ||= (e) => r.value = e
		}, {
			default: U(() => [p(V(LT), { "as-child": "" }, {
				default: U(() => [p(V(lw), {
					variant: "outline",
					class: A(V($)("w-full justify-start text-left font-normal !h-10", !n.value && "text-muted-foreground", t.class)),
					disabled: e.disabled
				}, {
					default: U(() => [
						p(kO, {
							name: "calendar",
							class: "mr-2 h-4 w-4"
						}),
						f(" " + z(d.value) + " ", 1),
						e.clearable && n.value ? (F(), s(kO, {
							key: 0,
							name: "x",
							class: "ml-auto h-4 w-4 opacity-50 hover:opacity-100",
							onClick: h
						})) : c("", !0)
					]),
					_: 1
				}, 8, ["class", "disabled"])]),
				_: 1
			}), p(V(IT), { class: "min-w-[320px] w-auto p-0" }, {
				default: U(() => [p(V(Aw), {
					modelValue: g.value,
					"onUpdate:modelValue": _[0] ||= (e) => g.value = e
				}, null, 8, ["modelValue"]), e.mode === "datetime" ? (F(), l("div", ck, [u("div", lk, [u("div", uk, [u("label", dk, z(o.$t("Hours")), 1), p(V(PT), {
					modelValue: i.value,
					"onUpdate:modelValue": _[1] ||= (e) => i.value = e,
					type: "number",
					min: "0",
					max: "23",
					class: "mt-1",
					onInput: m
				}, null, 8, ["modelValue"])]), u("div", fk, [u("label", pk, z(o.$t("Minutes")), 1), p(V(PT), {
					modelValue: a.value,
					"onUpdate:modelValue": _[2] ||= (e) => a.value = e,
					type: "number",
					min: "0",
					max: "59",
					class: "mt-1",
					onInput: m
				}, null, 8, ["modelValue"])])]), p(V(lw), {
					variant: "default",
					size: "sm",
					class: "w-full mt-3",
					onClick: _[3] ||= (e) => r.value = !1
				}, {
					default: U(() => [f(z(o.$t("Done")), 1)]),
					_: 1
				})])) : c("", !0)]),
				_: 1
			})]),
			_: 1
		}, 8, ["open"]));
	}
}), hk = /* @__PURE__ */ h({
	__name: "FormTextarea",
	props: {
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: ""
		},
		rows: {
			type: Number,
			default: 3
		}
	},
	setup(e) {
		return (t, n) => (F(), s(V(NT), { name: e.name }, {
			default: U(({ componentField: n }) => [p(V(kT), null, {
				default: U(() => [
					p(V(jT), null, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					p(V(ET), null, {
						default: U(() => [p(LE, O({
							class: "min-h-20",
							rows: e.rows
						}, {
							...t.$attrs,
							...n
						}), null, 16, ["rows"])]),
						_: 2
					}, 1024),
					e.hint ? (F(), s(V(OT), { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(V(MT))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), gk = /* @__PURE__ */ h({
	__name: "FormSelect",
	props: /*@__PURE__*/ D({
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		readonly: {
			type: Boolean,
			default: !1
		}
	}, {
		options: {
			type: Array,
			default: () => []
		},
		optionsModifiers: {}
	}),
	emits: ["update:options"],
	setup(e) {
		let t = he(e, "options");
		return (n, r) => (F(), s(V(NT), {
			name: e.name,
			disabled: e.disabled,
			readonly: e.readonly
		}, {
			default: U(({ componentField: i }) => [p(kT, null, {
				default: U(() => [
					p(jT, null, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					p(sk, O({
						options: t.value,
						"onUpdate:options": r[0] ||= (e) => t.value = e,
						"model-value": i.modelValue
					}, n.$attrs, {
						onBlur: i.onBlur,
						"onUpdate:modelValue": i["onUpdate:modelValue"]
					}), null, 16, [
						"options",
						"model-value",
						"onBlur",
						"onUpdate:modelValue"
					]),
					e.hint ? (F(), s(OT, { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(MT)
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, [
			"name",
			"disabled",
			"readonly"
		]));
	}
}), _k = /* @__PURE__ */ h({
	__name: "ComboboxTrigger",
	props: {
		disabled: { type: Boolean },
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(e) {
		let t = e, n = U2(G(t, "class"));
		return (e, r) => (F(), s(V(nx), O({ "data-slot": "combobox-trigger" }, V(n), {
			class: V($)("", t.class),
			tabindex: "0"
		}), {
			default: U(() => [R(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), vk = {
	key: 0,
	class: "flex items-center gap-2 text-left"
}, yk = {
	key: 0,
	class: "flex-shrink-0"
}, bk = { class: "flex flex-col items-start flex-1" }, xk = {
	key: 0,
	class: "text-sm text-muted-foreground white-space-normal break-words truncate max-w-sm"
}, Sk = { key: 1 }, Ck = { class: "ml-2 flex items-center space-x-2" }, wk = { class: "relative w-full items-center" }, Tk = {
	key: 0,
	class: "flex-shrink-0 mr-2"
}, Ek = { class: "flex flex-col items-start flex-1" }, Dk = {
	key: 0,
	class: "text-sm text-muted-foreground"
}, Ok = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "FormAutocomplete",
	props: /*@__PURE__*/ D({
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			default: null
		},
		labelKey: {
			type: [String, Function],
			default: "label"
		},
		descriptionKey: {
			type: [String, Function],
			default: null
		},
		avatarKey: {
			type: [String, Function],
			default: null
		},
		valueKey: {
			type: [String, Function],
			default: "value"
		},
		hint: {
			type: String,
			default: null
		},
		placeholder: {
			type: String,
			default: null
		},
		clearable: {
			type: Boolean,
			default: !1
		},
		class: {
			type: String,
			default: null
		},
		initialOption: {
			type: Object,
			default: null
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		fetch: {
			type: String,
			default: null
		},
		fetchQuery: {
			type: Object,
			default: () => ({})
		},
		fetchOption: {
			type: [String, Function],
			default: null
		},
		serialize: {
			type: Function,
			default: (e) => e
		},
		listAttrs: {
			type: Object,
			default: () => ({ portable: !1 })
		}
	}, {
		options: {
			type: Array,
			default: () => []
		},
		optionsModifiers: {},
		loading: {
			type: Boolean,
			default: !1
		},
		loadingModifiers: {},
		search: {
			type: String,
			default: ""
		},
		searchModifiers: {}
	}),
	emits: [
		"update:options",
		"update:loading",
		"update:search"
	],
	setup(e) {
		let t = e, { setValue: r, value: i } = Me(t.name), a = he(e, "options"), d = he(e, "loading"), m = he(e, "search"), h = o(() => a.value.map((e) => t.serialize(e)).map((e) => ({
			label: v(e),
			description: y(e),
			avatar: b(e),
			value: _(e),
			initials: x(e)
		}))), g = o(() => {
			if (!i.value) return null;
			let e = a.value.map((e) => t.serialize(e)).find((e) => _(e) === i.value);
			if (!e) return null;
			let n = t.serialize(e);
			return {
				label: v(n),
				description: y(n),
				avatar: b(n),
				value: _(n),
				initials: x(n)
			};
		});
		function _(e) {
			return t.valueKey ? typeof t.valueKey == "function" ? t.valueKey(e) : Vr(e, t.valueKey, e) : e;
		}
		function v(e) {
			return t.labelKey ? typeof t.labelKey == "function" ? t.labelKey(e) : Vr(e, t.labelKey, e) : null;
		}
		function y(e) {
			return t.descriptionKey ? typeof t.descriptionKey == "function" ? t.descriptionKey(e) : Vr(e, t.descriptionKey, null) : null;
		}
		function b(e) {
			return t.avatarKey ? typeof t.avatarKey == "function" ? t.avatarKey(e) : Vr(e, t.avatarKey, null) : null;
		}
		function x(e) {
			let t = v(e);
			return t ? String(t).charAt(0).toUpperCase() : "A";
		}
		function S(e) {
			if (!e) {
				r(null);
				return;
			}
			let n = a.value.map((e) => t.serialize(e)).find((t) => _(t) === e.value);
			r(n ? _(n) : null);
		}
		async function C() {
			if (!t.fetchOption || !i.value) return;
			d.value = !0;
			let [e, n] = await Jo(() => typeof t.fetchOption == "string" ? Qo.get(t.fetchOption.replace(":value", i.value), { method: "GET" }) : t.fetchOption(i.value));
			if (e) {
				console.error("Failed to load selected option:", e), d.value = !1;
				return;
			}
			let a = t.serialize(n);
			r(_(a)), d.value = !1;
		}
		async function w() {
			d.value = !0, await C();
			let e = {
				...t.fetchQuery,
				search: m.value
			}, [n, r] = await Qo.try(t.fetch, {
				method: "GET",
				query: e
			});
			if (n) {
				console.error("Failed to load options:", n), a.value = [], d.value = !1;
				return;
			}
			let i = r?.items || r;
			a.value = i.map((e) => t.serialize(e)), setTimeout(() => {
				d.value = !1;
			}, 500);
		}
		if (t.fetch && At(m, w, {
			immediate: !0,
			debounce: 1e3
		}), t.initialOption && r(_(t.serialize(t.initialOption))), !t.fetch && !t.initialOption && i.value) {
			let e = h.value.find((e) => e.value === i.value);
			e && S(e);
		}
		return (r, i) => (F(), s(V(NT), { name: t.name }, {
			default: U(() => [p(V(kT), { class: "flex flex-col" }, {
				default: U(() => [
					e.label ? (F(), s(V(jT), { key: 0 }, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					})) : c("", !0),
					p(V(Qw), {
						"ignore-filter": !!e.fetch,
						disabled: e.disabled,
						by: e.valueKey
					}, {
						default: U(() => [p(V($w), { "as-child": "" }, {
							default: U(() => [p(_k, { "as-child": "" }, {
								default: U(() => [p(V(lw), {
									variant: "outline",
									class: "justify-between w-full h-auto min-h-10 bg-trasnparent",
									disabled: e.disabled
								}, {
									default: U(() => [g.value ? (F(), l("div", vk, [e.avatarKey ? (F(), l("div", yk, [R(r.$slots, "avatar", { option: g.value }, () => [p(V(yw), { class: "size-6" }, {
										default: U(() => [g.value.avatar ? (F(), s(xw, {
											key: 0,
											src: g.value.avatar,
											alt: g.value.label
										}, null, 8, ["src", "alt"])) : c("", !0), p(bw, null, {
											default: U(() => [f(z(g.value.initials), 1)]),
											_: 1
										})]),
										_: 1
									})])])) : c("", !0), u("div", bk, [R(r.$slots, "label", { option: g.value }, () => [f(z(g.value.label), 1)]), e.descriptionKey ? (F(), l("div", xk, [R(r.$slots, "description", { option: g.value }, () => [f(z(g.value.description || "-"), 1)])])) : c("", !0)])])) : (F(), l("div", Sk, z(e.placeholder), 1)), u("div", Ck, [d.value ? (F(), s(kO, {
										key: 0,
										name: "Loader2",
										class: "animate-spin"
									})) : c("", !0), p(V(ew), { class: "size-4 shrink-0 opacity-50" })])]),
									_: 3
								}, 8, ["disabled"])]),
								_: 3
							})]),
							_: 3
						}), p(V(oT), O({
							align: "start",
							class: "w-md"
						}, e.listAttrs), {
							default: U(() => [
								u("div", wk, [p(V(rT), {
									modelValue: m.value,
									"onUpdate:modelValue": i[0] ||= (e) => m.value = e,
									disabled: e.disabled
								}, null, 8, ["modelValue", "disabled"])]),
								p(V(eT), { class: "px-6" }, {
									default: U(() => [f(z(r.$t("No results")), 1)]),
									_: 1
								}),
								p(V(tT), { class: "max-h-60 overflow-y-auto" }, {
									default: U(() => [e.clearable ? (F(), l(n, { key: 0 }, [p(V(iT), {
										value: null,
										onClick: i[1] ||= (e) => S(null)
									}, {
										default: U(() => [f(z(r.$t("Clear")), 1)]),
										_: 1
									}), p(JT)], 64)) : c("", !0), (F(!0), l(n, null, L(h.value, (t) => (F(), s(V(iT), {
										key: t.value,
										value: t.value,
										onClick: (e) => S(t)
									}, {
										default: U(() => [
											e.avatarKey ? (F(), l("div", Tk, [R(r.$slots, "avatar", { option: t }, () => [p(V(yw), { class: "size-6" }, {
												default: U(() => [t.avatar ? (F(), s(xw, {
													key: 0,
													src: t.avatar,
													alt: t.label
												}, null, 8, ["src", "alt"])) : c("", !0), p(bw, null, {
													default: U(() => [f(z(t.initials), 1)]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1024)])])) : c("", !0),
											u("div", Ek, [R(r.$slots, "label", { option: t }, () => [f(z(t.label), 1)]), e.descriptionKey ? (F(), l("div", Dk, [R(r.$slots, "description", { option: t }, () => [f(z(t.description || "-"), 1)])])) : c("", !0)]),
											p(V(aT), null, {
												default: U(() => [p(V(JC), { class: A(V($)("ml-auto h-4 w-4")) }, null, 8, ["class"])]),
												_: 1
											})
										]),
										_: 2
									}, 1032, ["value", "onClick"]))), 128))]),
									_: 3
								})
							]),
							_: 3
						}, 16)]),
						_: 3
					}, 8, [
						"ignore-filter",
						"disabled",
						"by"
					]),
					e.hint ? (F(), s(V(OT), { key: 1 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(V(MT))
				]),
				_: 3
			})]),
			_: 3
		}, 8, ["name"]));
	}
}), kk = { class: "space-y-2" }, Ak = /* @__PURE__ */ h({
	__name: "FormSwitch",
	props: {
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		return (t, n) => (F(), s(V(NT), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: U(({ value: t, handleChange: n }) => [p(V(kT), { class: "rounded-lg border p-4 flex items-center justify-between gap-x-4" }, {
				default: U(() => [u("div", kk, [
					p(V(jT), null, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					e.hint ? (F(), s(V(OT), { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(V(MT))
				]), p(V(ET), null, {
					default: U(() => [p(EE, {
						disabled: e.disabled,
						"model-value": t,
						"onUpdate:modelValue": n
					}, null, 8, [
						"disabled",
						"model-value",
						"onUpdate:modelValue"
					])]),
					_: 2
				}, 1024)]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), jk = ["src", "alt"], Mk = ["src", "alt"], Nk = /* @__PURE__ */ h({
	__name: "Image",
	props: {
		src: {
			type: String,
			required: !0
		},
		alt: {
			type: String,
			default: null
		}
	},
	setup(e) {
		return (t, n) => (F(), s(V(sT), null, {
			default: U(() => [p(V(mT), { "as-child": "" }, {
				default: U(() => [u("img", O({
					src: e.src,
					alt: e.alt
				}, t.$attrs), null, 16, jk)]),
				_: 1
			}), p(V(lT), {
				class: "max-w-auto! sm:max-w-auto! w-auto! p-0 h-auto bg-transparent border-0 shadow-none focus:outline-none",
				"hide-close": ""
			}, {
				default: U(() => [
					p(pT, { class: "hidden" }, {
						default: U(() => [f(z(e.alt || t.$t("Image preview")), 1)]),
						_: 1
					}),
					p(uT, { class: "hidden" }, {
						default: U(() => [f(z(e.alt || t.$t("Image preview")), 1)]),
						_: 1
					}),
					u("img", {
						src: e.src,
						alt: e.alt,
						class: "block h-[100dvw] max-h-[80dvh] rounded-lg object-contain"
					}, null, 8, Mk)
				]),
				_: 1
			})]),
			_: 1
		}));
	}
}), Pk = /* @__PURE__ */ h({
	__name: "FileUploader",
	props: /*@__PURE__*/ D({
		label: {
			type: String,
			default: ""
		},
		hint: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		public: {
			type: Boolean,
			default: !1
		},
		purpose: {
			type: String,
			required: !0
		},
		folder: {
			type: String,
			default: null
		},
		maxSize: {
			type: Number,
			default: 0xa00000
		},
		mimetypes: {
			type: String,
			default: "*/*"
		},
		multiple: {
			type: Boolean,
			default: !1
		}
	}, {
		fileId: { type: Number },
		fileIdModifiers: {},
		fileUrl: { type: String },
		fileUrlModifiers: {},
		loading: {
			type: Boolean,
			type: Boolean,
			default: !1
		},
		loadingModifiers: {}
	}),
	emits: [
		"update:fileId",
		"update:fileUrl",
		"update:loading"
	],
	setup(e, { expose: t }) {
		let n = e, r = he(e, "fileId"), i = he(e, "fileUrl"), a = he(e, "loading");
		async function o(e) {
			return await Qo.post("/api/file-upload-sessions", {
				method: "POST",
				data: {
					public: n.public,
					folder: n.folder,
					client_name: e.name,
					purpose: n.purpose,
					mime_types: n.mimetypes,
					max_size: n.maxSize
				}
			});
		}
		async function s(e, t) {
			return await Qo.put(t, { body: e });
		}
		async function c(e) {
			return await Qo.post(e);
		}
		async function l(e) {
			let t = await o(e);
			await s(e, t.upload_url);
			let n = await c(t.create_file_url);
			return r.value = n.id, i.value = n.url, n;
		}
		async function u() {
			return Xo.error("File upload was moved to storage and files plugins"), !1;
		}
		return t({
			handle: u,
			executeFromFile: l
		}), (t, n) => R(t.$slots, "default", {
			handle: u,
			loading: a.value
		}, () => [p(QO, {
			type: "button",
			variant: "outline",
			loading: a.value,
			disabled: e.disabled,
			onClick: u
		}, {
			default: U(() => [p(kO, {
				name: "Upload",
				class: "size-4 mr-2"
			}), f(" " + z(t.$t("Upload")), 1)]),
			_: 1
		}, 8, ["loading", "disabled"])]);
	}
}), Fk = { class: "flex flex-col items-baseline space-y-4" }, Ik = {
	key: 0,
	class: "relative inline-block border rounded-lg overflow-hidden"
}, Lk = { class: "flex flex-wrap flex-col gap-2 sm:flex-row! sm:gap-2 w-full" }, Rk = /* @__PURE__ */ h({
	__name: "FormImageUploader",
	props: /*@__PURE__*/ D({
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !1
		},
		hint: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		purpose: {
			type: String,
			required: !0
		},
		folder: {
			type: String,
			default: null
		},
		public: {
			type: Boolean,
			default: !1
		},
		maxSize: {
			type: Number,
			default: 0xa00000
		}
	}, {
		loading: {
			type: Boolean,
			type: Boolean,
			default: !1
		},
		loadingModifiers: {},
		fileUrl: { type: String },
		fileUrlModifiers: {}
	}),
	emits: ["update:loading", "update:fileUrl"],
	setup(e) {
		let t = he(e, "loading"), n = he(e, "fileUrl"), r = I(null);
		function i() {
			n.value = null;
		}
		async function a() {
			if (!r.value) return;
			let e = await navigator.clipboard.read();
			for (let n of e) {
				let e = n.types.find((e) => e.startsWith("image/"));
				if (!e) continue;
				let i = await n.getType(e), a = new File([i], `clipboard-image-${Date.now()}.png`, { type: e });
				t.value = !0;
				let [o] = await Jo(() => r.value.executeFromFile(a));
				if (o) {
					t.value = !1;
					return;
				}
				setTimeout(() => {
					t.value = !1;
				}, 500);
				break;
			}
		}
		return (o, d) => (F(), s(V(NT), { name: e.name }, {
			default: U(({ value: m, setValue: h }) => [p(V(kT), null, {
				default: U(() => [
					p(V(jT), { class: "mb-2" }, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					p(V(ET), null, {
						default: U(() => [u("div", Fk, [R(o.$slots, "preview", {
							value: m,
							url: n.value,
							setValue: h
						}, () => [n.value ? (F(), l("div", Ik, [p(Nk, {
							src: n.value,
							alt: o.$t("Uploaded image"),
							class: "max-w-xs max-h-48 object-cover w-full"
						}, null, 8, ["src", "alt"])])) : c("", !0)]), p(Pk, {
							ref_key: "fileUploaderRef",
							ref: r,
							"file-url": n.value,
							"onUpdate:fileUrl": d[0] ||= (e) => n.value = e,
							loading: t.value,
							"onUpdate:loading": d[1] ||= (e) => t.value = e,
							"file-id": m,
							purpose: e.purpose,
							folder: e.folder,
							"max-size": e.maxSize,
							disabled: e.disabled,
							public: e.public,
							mimetypes: "image/*",
							"onUpdate:fileId": h
						}, {
							default: U(({ handle: n, loading: r }) => [R(o.$slots, "default", {
								handle: n,
								loading: r,
								value: m,
								setValue: h
							}, () => [u("div", Lk, [
								m ? (F(), s(QO, {
									key: 0,
									type: "button",
									variant: "outline",
									disabled: e.disabled,
									tooltip: o.$t("Remove image"),
									onClick: () => {
										i(), h(null);
									}
								}, {
									default: U(() => [p(kO, {
										name: "trash",
										class: "size-4"
									})]),
									_: 1
								}, 8, [
									"disabled",
									"tooltip",
									"onClick"
								])) : c("", !0),
								p(QO, {
									type: "button",
									variant: "outline",
									loading: r,
									disabled: e.disabled,
									tooltip: o.$t("Upload image"),
									onClick: n
								}, {
									default: U(() => [p(kO, {
										name: "Upload",
										class: "size-4"
									})]),
									_: 1
								}, 8, [
									"loading",
									"disabled",
									"tooltip",
									"onClick"
								]),
								p(QO, {
									type: "button",
									variant: "outline",
									loading: t.value,
									disabled: e.disabled,
									tooltip: o.$t("Paste from clipboard"),
									onClick: a
								}, {
									default: U(() => [p(kO, {
										name: "Clipboard",
										class: "size-4"
									})]),
									_: 1
								}, 8, [
									"loading",
									"disabled",
									"tooltip"
								])
							])])]),
							_: 2
						}, 1032, [
							"file-url",
							"loading",
							"file-id",
							"purpose",
							"folder",
							"max-size",
							"disabled",
							"public",
							"onUpdate:fileId"
						])])]),
						_: 2
					}, 1024),
					e.hint ? (F(), s(V(OT), { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(V(MT))
				]),
				_: 2
			}, 1024)]),
			_: 3
		}, 8, ["name"]));
	}
}), zk = /* @__PURE__ */ h({
	__name: "FormColorPicker",
	props: {
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: ""
		},
		placeholder: {
			type: String,
			default: null
		},
		readonly: {
			type: Boolean,
			default: !0
		},
		presets: {
			type: Array,
			default: () => XO
		}
	},
	setup(e) {
		return (t, n) => (F(), s(V(NT), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: U(({ componentField: t }) => [p(ZO, {
				"model-value": t.modelValue,
				placeholder: e.placeholder,
				readonly: e.readonly,
				presets: e.presets,
				"onUpdate:modelValue": t["onUpdate:modelValue"]
			}, {
				activator: U(({ color: t }) => [p(V(kT), null, {
					default: U(() => [
						p(V(jT), null, {
							default: U(() => [f(z(e.label), 1)]),
							_: 1
						}),
						p(V(ET), null, {
							default: U(() => [p(FO, {
								"model-value": t,
								placeholder: e.placeholder,
								readonly: e.readonly,
								class: "cursor-pointer",
								"input-class": "text-left rounded-l-none"
							}, {
								prepend: U(() => [u("div", {
									class: "size-10 border rounded-l shrink-0",
									style: M({ backgroundColor: t })
								}, null, 4)]),
								_: 2
							}, 1032, [
								"model-value",
								"placeholder",
								"readonly"
							])]),
							_: 2
						}, 1024),
						e.hint ? (F(), s(V(OT), { key: 0 }, {
							default: U(() => [f(z(e.hint), 1)]),
							_: 1
						})) : c("", !0),
						p(V(MT))
					]),
					_: 2
				}, 1024)]),
				_: 1
			}, 8, [
				"model-value",
				"placeholder",
				"readonly",
				"presets",
				"onUpdate:modelValue"
			])]),
			_: 1
		}, 8, ["name"]));
	}
}), Bk = { class: "space-y-2" }, Vk = { class: "flex gap-2" }, Hk = { class: "space-y-1" }, Uk = { class: "text-sm truncate" }, Wk = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "StringListInput",
	props: /*@__PURE__*/ D({
		name: {
			type: String,
			required: !0
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		placeholder: {
			type: String,
			default: null
		}
	}, {
		modelValue: {
			type: Array,
			default: () => []
		},
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = he(e, "modelValue"), r = I("");
		function i() {
			let e = r.value.trim();
			e && (t.value = [...t.value, e], r.value = "");
		}
		function a(e) {
			t.value = t.value.filter((t, n) => n !== e);
		}
		return (o, s) => (F(), l("div", Bk, [u("div", Vk, [p(V(PT), {
			modelValue: r.value,
			"onUpdate:modelValue": s[0] ||= (e) => r.value = e,
			placeholder: e.placeholder,
			class: "flex-1 h-10",
			disabled: e.disabled,
			onKeydown: Ce(Te(i, ["prevent"]), ["enter"])
		}, null, 8, [
			"modelValue",
			"placeholder",
			"disabled",
			"onKeydown"
		]), p(V(lw), {
			disabled: e.disabled,
			type: "button",
			class: "h-10",
			onClick: i
		}, {
			default: U(() => [p(kO, {
				name: "plus",
				class: "w-4 h-4"
			})]),
			_: 1
		}, 8, ["disabled"])]), u("div", Hk, [(F(!0), l(n, null, L(t.value, (t, n) => (F(), l("div", {
			key: n,
			class: "flex items-center justify-between rounded border p-2 bg-muted"
		}, [u("div", Uk, z(t), 1), p(V(lw), {
			variant: "ghost",
			size: "icon",
			disabled: e.disabled,
			onClick: (e) => a(n)
		}, {
			default: U(() => [p(V(iw), { class: "w-4 h-4" })]),
			_: 1
		}, 8, ["disabled", "onClick"])]))), 128))])]));
	}
}), Gk = /* @__PURE__ */ h({
	__name: "FormStringListInput",
	props: {
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		placeholder: {
			type: String,
			default: null
		}
	},
	setup(e) {
		return (t, n) => (F(), s(V(NT), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: U(({ value: t, setValue: n }) => [p(V(kT), null, {
				default: U(() => [
					p(V(jT), null, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					p(V(ET), null, {
						default: U(() => [p(Wk, {
							disabled: e.disabled,
							name: e.name,
							placeholder: e.placeholder,
							"model-value": t,
							"onUpdate:modelValue": n
						}, null, 8, [
							"disabled",
							"name",
							"placeholder",
							"model-value",
							"onUpdate:modelValue"
						])]),
						_: 2
					}, 1024),
					e.hint ? (F(), s(V(OT), { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(V(MT))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), Kk = {
	key: 0,
	class: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-2 block"
}, qk = {
	key: 1,
	class: "text-sm text-muted-foreground mt-2"
}, Jk = /* @__PURE__ */ h({
	__name: "JsonInput",
	props: /*@__PURE__*/ D({
		mode: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			default: null
		},
		hint: {
			type: String,
			default: null
		},
		rows: {
			type: Number,
			default: null
		},
		textareaClass: {
			type: String,
			default: null
		}
	}, {
		modelValue: {},
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ D(["blur"], ["update:modelValue"]),
	setup(e, { emit: t }) {
		let n = he(e, "modelValue"), r = e, i = t, a = o({
			get() {
				return r.mode === "object" && typeof n.value == "object" ? JSON.stringify(n.value, null, 2) : n.value || "";
			},
			set(e) {
				if (r.mode === "object") try {
					let t = JSON.parse(e);
					n.value = t;
				} catch {
					n.value = e;
				}
				else n.value = e;
			}
		});
		function s() {
			r.mode === "object" && typeof n.value == "object" ? a.value = JSON.stringify(n.value, null, 2) : a.value = JSON.stringify(JSON.parse(a.value), null, 2);
		}
		function u() {
			s(), i("blur");
		}
		return N(s), (t, n) => (F(), l("div", null, [
			e.label ? (F(), l("label", Kk, z(e.label), 1)) : c("", !0),
			p(LE, {
				modelValue: a.value,
				"onUpdate:modelValue": n[0] ||= (e) => a.value = e,
				class: A(["min-h-20 font-mono", e.textareaClass]),
				rows: e.rows || (e.mode === "object" ? 6 : 3),
				onBlur: u
			}, null, 8, [
				"modelValue",
				"rows",
				"class"
			]),
			e.hint ? (F(), l("p", qk, z(e.hint), 1)) : c("", !0)
		]));
	}
}), Yk = /* @__PURE__ */ h({
	__name: "FormJsonInput",
	props: {
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: null
		},
		mode: {
			type: String,
			required: !0
		}
	},
	setup(e) {
		return (t, n) => (F(), s(V(NT), { name: e.name }, {
			default: U(({ value: n, setValue: r }) => [p(V(kT), null, {
				default: U(() => [
					p(V(jT), null, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					p(V(ET), null, {
						default: U(() => [p(Jk, O({
							mode: e.mode,
							"model-value": n
						}, t.$attrs, { "onUpdate:modelValue": r }), null, 16, [
							"mode",
							"model-value",
							"onUpdate:modelValue"
						])]),
						_: 2
					}, 1024),
					e.hint ? (F(), s(V(OT), { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(V(MT))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), Xk = /* @__PURE__ */ h({
	__name: "FormDatePicker",
	props: {
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: null
		},
		disabled: {
			type: Boolean,
			default: null
		},
		readonly: {
			type: Boolean,
			default: null
		}
	},
	setup(e) {
		return (t, n) => (F(), s(V(NT), {
			name: e.name,
			disabled: e.disabled,
			readonly: e.readonly
		}, {
			default: U(({ componentField: n }) => [p(V(kT), null, {
				default: U(() => [
					p(V(jT), null, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					p(V(ET), null, {
						default: U(() => [p(mk, O(t.$attrs, {
							"model-value": n.modelValue,
							disabled: e.disabled,
							onBlur: n.onBlur,
							"onUpdate:modelValue": n["onUpdate:modelValue"]
						}), null, 16, [
							"model-value",
							"disabled",
							"onBlur",
							"onUpdate:modelValue"
						])]),
						_: 2
					}, 1024),
					e.hint ? (F(), s(V(OT), { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(V(MT))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, [
			"name",
			"disabled",
			"readonly"
		]));
	}
}), Zk = { class: "flex gap-2" }, Qk = /* @__PURE__ */ h({
	__name: "FormTextField",
	props: {
		name: {
			type: String,
			required: !0
		},
		type: {
			type: String,
			default: "text"
		},
		step: {
			type: [String, Number],
			default: null
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: ""
		},
		placeholder: {
			type: String,
			default: null
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		readonly: {
			type: Boolean,
			default: !1
		},
		autocomplete: {
			type: String,
			default: "off"
		},
		autofocus: {
			type: Boolean,
			default: !1
		},
		presets: {
			type: Array,
			default: () => []
		}
	},
	setup(e) {
		return (t, r) => (F(), s(V(NT), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: U(({ componentField: r }) => [p(V(kT), null, {
				default: U(() => [
					p(V(jT), null, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					p(V(ET), null, {
						default: U(() => [u("div", Zk, [
							p(V(PT), O({
								type: e.type,
								placeholder: e.placeholder,
								disabled: e.disabled,
								autocomplete: e.autocomplete,
								readonly: e.readonly,
								autofocus: e.autofocus,
								step: e.step,
								class: "h-10 flex-1 read-only:bg-muted read-only:text-muted-foreground"
							}, r), null, 16, [
								"type",
								"placeholder",
								"disabled",
								"autocomplete",
								"readonly",
								"autofocus",
								"step"
							]),
							e.presets.length > 0 ? (F(), s(V(yT), { key: 0 }, {
								default: U(() => [p(V(CT), { "as-child": "" }, {
									default: U(() => [p(V(lw), {
										variant: "outline",
										size: "sm",
										type: "button",
										class: "h-10"
									}, {
										default: U(() => [p(kO, {
											name: "chevron-down",
											class: "w-4 h-4"
										})]),
										_: 1
									})]),
									_: 1
								}), p(V(bT), { align: "end" }, {
									default: U(() => [(F(!0), l(n, null, L(e.presets, (e) => (F(), s(V(ST), {
										key: e.value,
										onClick: (t) => r.onChange(e.value)
									}, {
										default: U(() => [f(z(e.label), 1)]),
										_: 2
									}, 1032, ["onClick"]))), 128))]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1024)) : c("", !0),
							R(t.$slots, "append")
						])]),
						_: 2
					}, 1024),
					e.hint ? (F(), s(V(OT), { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(V(MT))
				]),
				_: 2
			}, 1024)]),
			_: 3
		}, 8, ["name"]));
	}
}), $k = { class: "flex flex-col gap-3" }, eA = { class: "flex items-center gap-2" }, tA = {
	key: 0,
	class: "text-sm text-muted-foreground"
}, nA = /* @__PURE__ */ h({
	__name: "FormFileUploader",
	props: /*@__PURE__*/ D({
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			default: ""
		},
		hint: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		purpose: {
			type: String,
			required: !0
		},
		folder: {
			type: String,
			default: null
		},
		public: {
			type: Boolean,
			default: !1
		},
		maxSize: {
			type: Number,
			default: 0xa00000
		},
		mimetypes: {
			type: String,
			default: "*/*"
		}
	}, {
		loading: {
			type: Boolean,
			type: Boolean,
			default: !1
		},
		loadingModifiers: {}
	}),
	emits: ["update:loading"],
	setup(e) {
		let t = he(e, "loading"), n = I(null);
		function r(e) {
			Array.isArray(e) ? n.value = e[0] || null : n.value = e;
		}
		function i(e) {
			n.value = null, e(null);
		}
		return (a, o) => (F(), s(V(NT), { name: e.name }, {
			default: U(({ value: d, setValue: m }) => [p(V(kT), null, {
				default: U(() => [
					p(V(jT), null, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					p(V(ET), null, {
						default: U(() => [u("div", $k, [p(Pk, {
							loading: t.value,
							"onUpdate:loading": o[0] ||= (e) => t.value = e,
							"file-id": d,
							purpose: e.purpose,
							folder: e.folder,
							"max-size": e.maxSize,
							disabled: e.disabled,
							public: e.public,
							mimetypes: e.mimetypes,
							"onUpdate:fileId": m,
							onUploaded: r
						}, {
							default: U(({ handle: t, loading: n }) => [u("div", eA, [p(QO, {
								type: "button",
								variant: "outline",
								loading: n,
								disabled: e.disabled,
								onClick: t
							}, {
								default: U(() => [p(kO, {
									name: "Upload",
									class: "size-4 mr-2"
								}), f(" " + z(d ? a.$t("Replace") : a.$t("Upload")), 1)]),
								_: 2
							}, 1032, [
								"loading",
								"disabled",
								"onClick"
							]), d ? (F(), s(QO, {
								key: 0,
								type: "button",
								variant: "destructive",
								disabled: e.disabled,
								onClick: (e) => i(m)
							}, {
								default: U(() => [p(kO, {
									name: "X",
									class: "size-4 mr-2"
								}), f(" " + z(a.$t("Clear")), 1)]),
								_: 1
							}, 8, ["disabled", "onClick"])) : c("", !0)])]),
							_: 2
						}, 1032, [
							"loading",
							"file-id",
							"purpose",
							"folder",
							"max-size",
							"disabled",
							"public",
							"mimetypes",
							"onUpdate:fileId"
						]), d ? (F(), l("p", tA, z(a.$t("Selected file :0", [n.value?.client_name || d])), 1)) : c("", !0)])]),
						_: 2
					}, 1024),
					e.hint ? (F(), s(V(OT), { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(V(MT))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), rA = ["name"], iA = /* @__PURE__ */ h({
	__name: "FormHiddenField",
	props: { name: {
		type: String,
		required: !0
	} },
	setup(e) {
		return (t, n) => (F(), l("input", {
			class: "hidden",
			name: e.name
		}, null, 8, rA));
	}
}), aA = {
	key: 1,
	class: "text-destructive"
}, oA = /* @__PURE__ */ h({
	__name: "FormAutoFieldRender",
	props: {
		name: {
			type: String,
			required: !0
		},
		field: {
			type: Object,
			default: () => ({})
		}
	},
	setup(e) {
		let t = e, n = ce(null), r = ce({}), i = {
			"text-field": Qk,
			textarea: hk,
			select: gk,
			autocomplete: Ok,
			switch: Ak,
			"file-upload": nA,
			"image-upload": Rk,
			"color-picker": zk,
			"string-list-input": Gk,
			"json-input": Yk,
			"date-picker": Xk,
			hidden: iA
		};
		async function a() {
			let { component: e, ...a } = t.field, o = null;
			typeof e == "string" && i[e] && (o = i[e]), typeof e == "function" && (o = e()), o ? (r.value = {
				name: t.name,
				...a
			}, n.value = o) : console.error(`Component ${e} not found`);
		}
		return N(a), (e, i) => n.value ? (F(), s(oe(n.value), j(O({ key: 0 }, r.value)), null, 16)) : (F(), l("div", aA, z(e.$t("Error rendering field")) + ": " + z(t.field.component), 1));
	}
}), sA = /* @__PURE__ */ h({
	__name: "FormAutoFieldList",
	props: { fields: {
		type: Object,
		default: () => ({})
	} },
	setup(e) {
		return (t, r) => (F(!0), l(n, null, L(e.fields, (e, t) => (F(), s(oA, {
			key: t,
			name: t,
			field: e
		}, null, 8, ["name", "field"]))), 128));
	}
}), cA = {
	key: 0,
	class: "mb-2 text-sm text-red-600"
}, lA = /* @__PURE__ */ h({
	__name: "DialogForm",
	props: /*@__PURE__*/ D({
		title: {
			type: String,
			default: () => $t("Form")
		},
		description: {
			type: String,
			default: () => $t("Fill in the details below to create a new item")
		},
		submitText: {
			type: String,
			default: () => $t("Save")
		},
		schema: {
			type: Object,
			default: () => p1.create((e) => e.record(e.string(), e.any()))
		},
		values: {
			type: Object,
			default: () => ({})
		},
		fetch: {
			type: [String, Function],
			default: null
		},
		fetchMethod: {
			type: String,
			default: "POST"
		},
		method: {
			type: String,
			default: null
		},
		handle: {
			type: Function,
			default: null
		},
		fields: {
			type: Object,
			default: () => ({})
		},
		toastOnSuccess: {
			type: String,
			default: null
		}
	}, {
		open: {
			type: Boolean,
			default: !1
		},
		openModifiers: {}
	}),
	emits: /*@__PURE__*/ D(["submit"], ["update:open"]),
	setup(e, { expose: t, emit: r }) {
		let i = e, a = r, d = I(!1), m = he(e, "open"), { handleSubmit: h, errors: g, values: _, resetForm: v, setFieldValue: y } = Pe({
			validationSchema: E1(i.schema),
			initialValues: i.values
		}), b = o(() => {
			let e = {};
			for (let [t, n] of Object.entries(i.fields)) e[t] = typeof n == "function" ? n(_) : n;
			return e;
		}), x = o(() => {
			let e = {};
			for (let [t, n] of Object.entries(g.value)) i.fields[t] || (e[t] = n);
			return e;
		});
		function S(e) {
			return typeof i.fetch == "function" ? i.fetch(e) : Qo.fetch(i.fetch, {
				method: i.method || i.fetchMethod,
				data: e
			});
		}
		let C = h(async (e) => {
			if (!i.fetch && !i.handle) {
				m.value = !1;
				return;
			}
			d.value = !0;
			let [t, n] = await Jo(() => i.handle ? i.handle(e) : S(e));
			t ? (d.value = !1, console.error(t)) : (i.toastOnSuccess && Xo.success(i.toastOnSuccess), await new Promise((e) => setTimeout(e, 1e3)), m.value = !1, d.value = !1, v(), a("submit", n));
		});
		return H(m, () => {
			m.value && v({ values: i.values });
		}), t({ setFieldValue: y }), (t, r) => (F(), s(HE, null, {
			fallback: U(() => [R(t.$slots, "default")]),
			default: U(() => [p(V(sT), {
				open: m.value,
				"onUpdate:open": r[1] ||= (e) => m.value = e
			}, {
				default: U(() => [t.$slots.default ? (F(), s(V(mT), { key: 0 }, {
					default: U(() => [R(t.$slots, "default")]),
					_: 3
				})) : c("", !0), p(V(lT), null, {
					default: U(() => [p(V(fT), null, {
						default: U(() => [p(V(pT), null, {
							default: U(() => [f(z(e.title), 1)]),
							_: 1
						}), p(V(uT), null, {
							default: U(() => [f(z(e.description), 1)]),
							_: 1
						})]),
						_: 1
					}), u("form", {
						class: "space-y-4 py-2",
						onSubmit: r[0] ||= Te((...e) => V(C) && V(C)(...e), ["prevent"])
					}, [
						p(sA, { fields: b.value }, null, 8, ["fields"]),
						Object.keys(x.value).length ? (F(), l("div", cA, [(F(!0), l(n, null, L(x.value, (e, t) => (F(), l("div", { key: t }, z(e), 1))), 128))])) : c("", !0),
						p(V(dT), null, {
							default: U(() => [p(QO, {
								type: "submit",
								class: "w-full",
								loading: d.value
							}, {
								default: U(() => [f(z(e.submitText), 1)]),
								_: 1
							}, 8, ["loading"])]),
							_: 1
						})
					], 32)]),
					_: 1
				})]),
				_: 3
			}, 8, ["open"])]),
			_: 3
		}));
	}
}), uA = Qo;
function dA(e) {
	return new Promise((t) => {
		let n = document.createElement("input");
		n.type = "file", n.accept = e.accept || "*/*", n.multiple = e.multiple || !1, n.onchange = (n) => {
			let r = n.target, i = Array.from(r.files);
			t(e.multiple ? Array.from(i) : i[0]);
		}, n.oncancel = () => {
			t(e.multiple ? [] : null);
		}, n.click();
	});
}
function fA(e) {
	return new Promise((t, n) => {
		let r = new FileReader();
		r.onload = (e) => {
			e.target?.result instanceof ArrayBuffer ? t(new Uint8Array(e.target.result)) : n(/* @__PURE__ */ Error("Failed to read file as ArrayBuffer"));
		}, r.onerror = () => {
			n(r.error);
		}, r.readAsArrayBuffer(e);
	});
}
async function pA(e) {
	let t = new FormData();
	return t.append("file", e.file), e.directory && t.append("directory", e.directory), uA.post(`/api/drives/${e.driveId}/upload`, {
		body: t,
		query: { directory: e.directory }
	});
}
var mA = {
	pick: dA,
	upload: pA,
	toUint8Array: fA
}, hA = { class: "space-y-3" }, gA = { class: "space-y-3" }, _A = { class: "border rounded-lg p-4 bg-muted/50" }, vA = { class: "flex items-center justify-center p-8 text-muted-foreground" }, yA = {
	key: 0,
	class: "text-center text-sm text-muted-foreground"
}, bA = { class: "flex gap-2" }, xA = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "FormFilePicker",
	props: {
		name: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: ""
		},
		accept: {
			type: String,
			default: "*/*"
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		class: {
			type: String,
			default: ""
		}
	},
	setup(e) {
		let t = e, n = o(() => $(t.class)), { setValue: r, value: i } = Me(t.name);
		async function a() {
			let e = await mA.pick({
				multiple: !1,
				accept: t.accept
			});
			e && r(e);
		}
		function d() {
			r(void 0), Xo.success($t("File removed successfully."));
		}
		return (t, r) => (F(), s(V(NT), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: U(() => [p(V(kT), { class: A(n.value) }, {
				default: U(() => [
					p(V(jT), null, {
						default: U(() => [f(z(e.label), 1)]),
						_: 1
					}),
					p(V(ET), null, {
						default: U(() => [u("div", hA, [u("div", gA, [R(t.$slots, "preview", { value: V(i) }, () => [u("div", _A, [u("div", vA, [p(kO, {
							name: "File",
							class: "size-12"
						})]), V(i) ? (F(), l("div", yA, z(V(i).name), 1)) : c("", !0)])]), u("div", bA, [
							V(i) ? c("", !0) : (F(), s(QO, {
								key: 0,
								type: "button",
								variant: "outline",
								size: "sm",
								class: "w-full",
								disabled: e.disabled,
								onClick: a
							}, {
								default: U(() => [p(kO, {
									name: "Upload",
									class: "size-4 mr-2"
								}), f(" " + z(t.$t("Upload")), 1)]),
								_: 1
							}, 8, ["disabled"])),
							V(i) ? (F(), s(QO, {
								key: 1,
								type: "button",
								variant: "outline",
								size: "sm",
								disabled: e.disabled,
								onClick: a
							}, {
								default: U(() => [p(kO, {
									name: "Upload",
									class: "size-4 mr-2"
								}), f(" " + z(t.$t("Replace")), 1)]),
								_: 1
							}, 8, ["disabled"])) : c("", !0),
							V(i) ? (F(), s(QO, {
								key: 2,
								type: "button",
								variant: "outline",
								size: "sm",
								disabled: e.disabled,
								onClick: d
							}, {
								default: U(() => [p(kO, {
									name: "Trash2",
									class: "size-4 mr-2"
								}), f(" " + z(t.$t("Remove")), 1)]),
								_: 1
							}, 8, ["disabled"])) : c("", !0)
						])])])]),
						_: 3
					}),
					e.hint ? (F(), s(V(OT), { key: 0 }, {
						default: U(() => [f(z(e.hint), 1)]),
						_: 1
					})) : c("", !0),
					p(V(MT))
				]),
				_: 3
			}, 8, ["class"])]),
			_: 3
		}, 8, ["name"]));
	}
}), SA = /* @__PURE__ */ h({
	__name: "PageSubtitle",
	props: { tag: {
		type: String,
		default: "h2"
	} },
	setup(e) {
		return (t, n) => (F(), s(oe(e.tag), { class: "text-muted-foreground text-base" }, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}));
	}
}), CA = /* @__PURE__ */ h({
	__name: "PageTitle",
	props: { tag: {
		type: String,
		default: "h1"
	} },
	setup(e) {
		return (t, n) => (F(), s(oe(e.tag), { class: "text-2xl font-bold" }, {
			default: U(() => [R(t.$slots, "default")]),
			_: 3
		}));
	}
}), wA = /* @__PURE__ */ h({
	__name: "ZAlert",
	props: /*@__PURE__*/ D({
		title: {
			type: String,
			default: () => $t("Are you sure?")
		},
		description: {
			type: String,
			default: () => $t("This action cannot be undone.")
		},
		handler: {
			type: Function,
			default: null
		}
	}, {
		open: {
			type: Boolean,
			type: Boolean,
			default: !1
		},
		openModifiers: {},
		loading: {
			type: Boolean,
			type: Boolean,
			default: !1
		},
		loadingModifiers: {}
	}),
	emits: /*@__PURE__*/ D(["confirm"], ["update:open", "update:loading"]),
	setup(e, { emit: t }) {
		let n = e, r = t, i = he(e, "open"), a = he(e, "loading");
		async function o() {
			a.value = !0;
			let [e] = await $try(() => n.handler());
			e && console.error(e), a.value = !1;
		}
		async function c() {
			n.handler && await o(), n.handler || r("confirm"), i.value = !1;
		}
		return (t, n) => (F(), s(HE, null, {
			fallback: U(() => [R(t.$slots, "default")]),
			default: U(() => [p(V(cw), {
				open: i.value,
				"onUpdate:open": n[0] ||= (e) => i.value = e
			}, {
				default: U(() => [p(V(vw), null, {
					default: U(() => [R(t.$slots, "default")]),
					_: 3
				}), p(V(pw), null, {
					default: U(() => [p(V(gw), null, {
						default: U(() => [p(V(_w), null, {
							default: U(() => [f(z(e.title), 1)]),
							_: 1
						}), p(V(mw), null, {
							default: U(() => [f(z(e.description), 1)]),
							_: 1
						})]),
						_: 1
					}), p(V(hw), null, {
						default: U(() => [p(V(fw), null, {
							default: U(() => [f(z(t.$t("Cancel")), 1)]),
							_: 1
						}), p(QO, {
							loading: a.value,
							onClick: c
						}, {
							default: U(() => [f(z(t.$t("Confirm")), 1)]),
							_: 1
						}, 8, ["loading"])]),
						_: 1
					})]),
					_: 1
				})]),
				_: 3
			}, 8, ["open"])]),
			_: 3
		}));
	}
}), TA = /* @__PURE__ */ h({
	inheritAttrs: !1,
	__name: "ZAlertButton",
	props: /*@__PURE__*/ D({
		title: {
			type: String,
			default: () => $t("Are you sure?")
		},
		description: {
			type: String,
			default: () => $t("This action cannot be undone.")
		},
		fetch: {
			type: [String, Function],
			required: !1,
			default: void 0
		},
		fetchMethod: {
			type: String,
			default: "DELETE"
		},
		toastOnSuccess: {
			type: String,
			default: () => $t("Deleted successfully.")
		}
	}, {
		loading: {
			type: Boolean,
			default: !1
		},
		loadingModifiers: {}
	}),
	emits: /*@__PURE__*/ D(["confirm", "fetched"], ["update:loading"]),
	setup(e, { emit: t }) {
		let n = e, r = he(e, "loading"), i = t;
		async function a() {
			if (!n.fetch) return;
			r.value = !0;
			let [e, t] = [null, null];
			if (typeof n.fetch == "string" && ([e, t] = await Qo.try(n.fetch, { method: n.fetchMethod })), typeof n.fetch == "function") {
				let r = n.fetch;
				[e, t] = await Jo(() => r());
			}
			e ? r.value = !1 : setTimeout(() => {
				r.value = !1, n.toastOnSuccess && Xo.success(n.toastOnSuccess), i("fetched", t);
			}, 500);
		}
		function o() {
			if (n.fetch) return a();
			i("confirm");
		}
		return (t, n) => (F(), s(HE, null, {
			fallback: U(() => [p(QO, O(t.$attrs, { loading: r.value }), {
				default: U(() => [R(t.$slots, "default")]),
				_: 3
			}, 16, ["loading"])]),
			default: U(() => [p(V(cw), null, {
				default: U(() => [p(V(vw), { "as-child": "" }, {
					default: U(() => [p(QO, O(t.$attrs, { loading: r.value }), {
						default: U(() => [R(t.$slots, "default")]),
						_: 3
					}, 16, ["loading"])]),
					_: 3
				}), p(V(pw), null, {
					default: U(() => [p(V(gw), null, {
						default: U(() => [p(V(_w), null, {
							default: U(() => [f(z(e.title), 1)]),
							_: 1
						}), p(V(mw), null, {
							default: U(() => [f(z(e.description), 1)]),
							_: 1
						})]),
						_: 1
					}), p(V(hw), null, {
						default: U(() => [p(V(fw), { disabled: r.value }, {
							default: U(() => [f(z(t.$t("Cancel")), 1)]),
							_: 1
						}, 8, ["disabled"]), p(V(dw), {
							disabled: r.value,
							onClick: o
						}, {
							default: U(() => [f(z(t.$t("Confirm")), 1)]),
							_: 1
						}, 8, ["disabled"])]),
						_: 1
					})]),
					_: 1
				})]),
				_: 3
			})]),
			_: 3
		}));
	}
}), EA = class {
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
}, DA = class {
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
			if (!a) throw new g1(r);
			let [o, s] = await Jo(() => a(e, ...i));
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
}, OA = class {
	static __container_key = "ServiceRegistry";
	guards;
	components;
	constructor() {
		this.guards = new DA(), this.components = new EA();
	}
}, kA = et.proxy(OA), AA = /* @__PURE__ */ h({
	__name: "ZComponent",
	props: {
		id: {
			type: String,
			default: null
		},
		area: {
			type: String,
			default: null
		},
		single: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = e, r = ce([]);
		function i(e) {
			let t = [];
			for (let n of kA.components.findManyByArea(e)) t.push(n);
			return t;
		}
		function a(e) {
			let t = kA.components.find(e);
			return t ? [t] : (v1.warn("z-component", `No component found for id: ${e}`), []);
		}
		function o() {
			let e = [];
			t.area && e.push(...i(t.area)), t.id && e.push(...a(t.id)), t.single && e.length > 1 ? r.value = [e[0]] : r.value = e;
		}
		return H(() => t, o, {
			immediate: !0,
			deep: !0
		}), (e, t) => (F(), l(n, null, [(F(!0), l(n, null, L(r.value, (e) => (F(), s(oe(e.component), O({ key: e.id }, { ref_for: !0 }, e.props), null, 16))), 128)), r.value.length === 0 ? R(e.$slots, "fallback", {}, void 0, void 0, 0) : c("", !0)], 64));
	}
}), jA = { class: "flex items-center" }, MA = { class: "flex-1" }, NA = /* @__PURE__ */ h({
	__name: "ZDataTable",
	props: /*@__PURE__*/ D({
		itemKey: {
			type: String,
			default: null
		},
		class: {
			type: String,
			default: ""
		},
		enableSelection: {
			type: Boolean,
			default: !1
		},
		disableSort: {
			type: Boolean,
			default: !1
		}
	}, {
		selected: {
			type: Array,
			default: () => []
		},
		selectedModifiers: {},
		loading: {
			type: Boolean,
			default: !1
		},
		loadingModifiers: {},
		rows: {
			type: Array,
			default: () => []
		},
		rowsModifiers: {},
		columns: {
			type: Array,
			default: () => []
		},
		columnsModifiers: {},
		orderBy: {
			type: [String, Array],
			default: null
		},
		orderByModifiers: {},
		orderDirection: {
			type: [String, Array],
			default: null
		},
		orderDirectionModifiers: {}
	}),
	emits: [
		"update:selected",
		"update:loading",
		"update:rows",
		"update:columns",
		"update:orderBy",
		"update:orderDirection"
	],
	setup(e) {
		let t = e, r = he(e, "selected"), i = he(e, "loading"), a = he(e, "rows"), d = he(e, "columns"), m = he(e, "orderBy"), h = he(e, "orderDirection"), g = o(() => d.value.map((e, t) => ({
			id: e.id || String(t),
			...e
		}))), _ = o(() => a.value.map((e) => {
			let t = { _raw: e };
			for (let n of g.value) t[n.id] = v(e, n);
			return t;
		}));
		function v(e, t) {
			return typeof t.field == "function" ? t.field(e) : Vr(e, t.field);
		}
		function y(e) {
			if (!t.itemKey) return;
			let n = Vr(e, t.itemKey);
			if (n) return r.value.includes(n);
		}
		function b(e) {
			if (!t.itemKey) return;
			let n = Vr(e, t.itemKey);
			if (!n) return;
			if (!r.value.includes(n)) {
				r.value.push(n);
				return;
			}
			let i = r.value.indexOf(n);
			r.value.splice(i, 1);
		}
		function x() {
			return Array.isArray(m.value) ? m.value : m.value ? [m.value] : [];
		}
		function S() {
			return Array.isArray(h.value) ? h.value : h.value ? [h.value] : [];
		}
		function C(e) {
			if (t.disableSort || e.sortable === !1) return;
			let n = x(), r = S(), i = n.indexOf(e.id);
			i !== -1 && r[i] === "desc" ? (n.splice(i, 1), r.splice(i, 1)) : i === -1 ? (n.push(e.id), r.push("asc")) : r[i] = "desc", m.value = n, h.value = r;
		}
		function w(e) {
			return x().includes(e.id);
		}
		function T(e) {
			let t = x(), n = S(), r = t.indexOf(e.id);
			return r !== -1 && n[r] === "desc";
		}
		return (r, a) => (F(), s(V(DE), { "wrapper-class": V($)("border rounded-lg", t.class, i.value ? "opacity-50 pointer-events-none" : "") }, {
			default: U(() => [p(V(ME), null, {
				default: U(() => [p(V(AE), null, {
					default: U(() => [e.enableSelection ? (F(), s(V(jE), {
						key: 0,
						class: "w-[50px]"
					})) : c("", !0), (F(!0), l(n, null, L(g.value, (t, n) => (F(), s(V(jE), {
						key: n,
						class: A(["group", V($)(!e.disableSort && t.sortable !== !1 ? "cursor-pointer select-none" : "", t.class)]),
						onClick: (e) => C(t)
					}, {
						default: U(() => [u("div", jA, [u("div", MA, [R(r.$slots, `column-${t.id}`, { column: t }, () => [f(z(t.label), 1)])]), !e.disableSort && t.sortable !== !1 ? (F(), s(V(qC), {
							key: 0,
							size: 12,
							class: A([w(t) ? "" : "opacity-0 group-hover:opacity-100", T(t) ? "rotate-180" : ""])
						}, null, 8, ["class"])) : c("", !0)])]),
						_: 2
					}, 1032, ["class", "onClick"]))), 128))]),
					_: 3
				})]),
				_: 3
			}), p(V(OE), null, {
				default: U(() => [_.value.length === 0 ? (F(), s(V(AE), { key: 0 }, {
					default: U(() => [p(V(kE), {
						colspan: g.value.length + +!!e.enableSelection,
						class: "text-center py-4"
					}, {
						default: U(() => [f(z(r.$t("No data")), 1)]),
						_: 1
					}, 8, ["colspan"])]),
					_: 1
				})) : c("", !0), (F(!0), l(n, null, L(_.value, (t, i) => (F(), s(V(AE), { key: i }, {
					default: U(() => [e.enableSelection ? (F(), s(V(kE), {
						key: 0,
						class: "w-[50px]"
					}, {
						default: U(() => [p(Jw, {
							"model-value": y(t),
							"onUpdate:modelValue": (e) => b(t)
						}, null, 8, ["model-value", "onUpdate:modelValue"])]),
						_: 2
					}, 1024)) : c("", !0), (F(!0), l(n, null, L(g.value, (e, n) => (F(), s(V(kE), {
						key: n,
						class: A(e.class)
					}, {
						default: U(() => [R(r.$slots, `row-${e.id}`, {
							row: t._raw,
							column: e
						}, () => [f(z(t[e.id]), 1)])]),
						_: 2
					}, 1032, ["class"]))), 128))]),
					_: 2
				}, 1024))), 128))]),
				_: 3
			})]),
			_: 3
		}, 8, ["wrapper-class"]));
	}
}), PA = { class: "flex items-center space-x-2" }, FA = { class: "sr-only" }, IA = { class: "sr-only" }, LA = { class: "sr-only" }, RA = { class: "sr-only" }, zA = { class: "sr-only" }, BA = { class: "sr-only" }, VA = /* @__PURE__ */ h({
	__name: "ZPagination",
	props: {
		page: {
			type: Number,
			required: !0
		},
		pageModifiers: {},
		totalPages: {
			type: Number,
			required: !0
		},
		totalPagesModifiers: {}
	},
	emits: ["update:page", "update:totalPages"],
	setup(e) {
		let t = he(e, "page"), r = he(e, "totalPages"), i = o(() => {
			let e = t.value, n = r.value, i = [];
			if (n <= 3) {
				for (let e = 1; e <= n; e++) i.push(e);
				return i;
			}
			let a = Math.max(1, e - 1), o = Math.min(n, a + 2);
			o - a < 2 && (a = Math.max(1, o - 2));
			for (let e = a; e <= o; e++) i.push(e);
			return i;
		});
		function a(e, t) {
			let n = [];
			for (let r = e; r <= t; r++) n.push(r);
			return n;
		}
		return (e, o) => (F(), l("div", { class: A(V($)("flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-2 order-1 sm:order-2")) }, [u("div", PA, [
			p(V(lw), {
				variant: "outline",
				class: "w-8 h-8 p-0",
				disabled: t.value === 1,
				onClick: o[0] ||= (e) => t.value = 1
			}, {
				default: U(() => [u("span", FA, z(e.$t("Go to first page")), 1), p(kO, {
					name: "ChevronsLeft",
					class: "w-4 h-4"
				})]),
				_: 1
			}, 8, ["disabled"]),
			p(V(lw), {
				variant: "outline",
				class: "w-8 h-8 p-0",
				disabled: t.value === 1,
				onClick: o[1] ||= (e) => --t.value
			}, {
				default: U(() => [u("span", IA, z(e.$t("Go to previous page")), 1), p(kO, {
					name: "ChevronLeft",
					class: "w-3 h-3 sm:w-4 sm:h-4"
				})]),
				_: 1
			}, 8, ["disabled"]),
			!i.value.includes(1) && r.value > 0 ? (F(), s(yT, { key: 0 }, {
				default: U(() => [p(V(CT), { "as-child": "" }, {
					default: U(() => [p(V(lw), {
						variant: "outline",
						class: "w-8 h-8 p-0"
					}, {
						default: U(() => [u("span", LA, z(e.$t("More pages")), 1), p(kO, {
							name: "MoreHorizontal",
							class: "w-3 h-3 sm:w-4 sm:h-4"
						})]),
						_: 1
					})]),
					_: 1
				}), p(V(bT), { class: "max-h-60 overflow-y-auto" }, {
					default: U(() => [(F(!0), l(n, null, L(a(1, Math.min(...i.value) - 1), (e) => (F(), s(V(ST), {
						key: e,
						class: "cursor-pointer",
						onClick: (n) => t.value = e
					}, {
						default: U(() => [f(z(e), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				})]),
				_: 1
			})) : c("", !0),
			(F(!0), l(n, null, L(i.value, (e) => (F(), s(V(lw), {
				key: e,
				variant: t.value === e ? "default" : "outline",
				class: "w-8 h-8 p-0 hidden sm:flex",
				onClick: (n) => t.value = e
			}, {
				default: U(() => [f(z(e), 1)]),
				_: 2
			}, 1032, ["variant", "onClick"]))), 128)),
			!i.value.includes(r.value) && r.value > 0 ? (F(), s(yT, { key: 1 }, {
				default: U(() => [p(V(CT), { "as-child": "" }, {
					default: U(() => [p(V(lw), {
						variant: "outline",
						class: "w-8 h-8 p-0"
					}, {
						default: U(() => [u("span", RA, z(e.$t("More pages")), 1), p(kO, {
							name: "MoreHorizontal",
							class: "w-3 h-3 sm:w-4 sm:h-4"
						})]),
						_: 1
					})]),
					_: 1
				}), p(V(bT), { class: "max-h-60 overflow-y-auto" }, {
					default: U(() => [(F(!0), l(n, null, L(a(Math.max(...i.value) + 1, r.value), (e) => (F(), s(V(ST), {
						key: e,
						class: "cursor-pointer",
						onClick: (n) => t.value = e
					}, {
						default: U(() => [f(z(e), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				})]),
				_: 1
			})) : c("", !0),
			p(V(lw), {
				variant: "outline",
				class: "w-8 h-8 p-0",
				disabled: t.value === r.value,
				onClick: o[2] ||= (e) => t.value += 1
			}, {
				default: U(() => [u("span", zA, z(e.$t("Go to next page")), 1), p(kO, {
					name: "ChevronRight",
					class: "w-3 h-3 sm:w-4 sm:h-4"
				})]),
				_: 1
			}, 8, ["disabled"]),
			p(V(lw), {
				variant: "outline",
				class: "w-8 h-8 p-0",
				disabled: t.value === r.value,
				onClick: o[3] ||= (e) => t.value = r.value
			}, {
				default: U(() => [u("span", BA, z(e.$t("Go to last page")), 1), p(kO, {
					name: "ChevronsRight",
					class: "w-4 h-4"
				})]),
				_: 1
			}, 8, ["disabled"])
		])], 2));
	}
});
export { Uw as $, lE as A, hE as B, Ww as C, OO as D, lA as E, dE as F, Dw as G, mE as H, xA as I, FE as J, zE as K, fE as L, CA as M, QO as N, Ew as O, VE as P, gE as Q, PT as R, TA as S, V1 as T, FO as U, Xw as V, hk as W, BE as X, Tw as Y, ww as Z, bE as _, Kw as a, ST as b, NE as c, IE as d, wA as et, PE as f, qw as g, yT as h, VA as i, vE as j, RE as k, bT as l, Zw as m, Yw as n, SA as nt, AA as o, xT as p, uE as q, NA as r, Qk as rt, Gw as s, Sw as t, _E as tt, CT as u, EE as v, yE as w, Hw as x, jO as y, pE as z };

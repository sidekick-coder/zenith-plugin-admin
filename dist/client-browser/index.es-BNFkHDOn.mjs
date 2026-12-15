import { n as e } from "./shared-CP0BvStV.mjs";
import * as t from "vue";
import { Comment as n, Fragment as r, Teleport as i, camelize as a, cloneVNode as o, computed as s, createBlock as c, createCommentVNode as l, createElementBlock as u, createElementVNode as d, createSlots as f, createTextVNode as p, createVNode as m, customRef as h, defineComponent as g, effectScope as _, getCurrentInstance as v, getCurrentScope as y, guardReactiveProps as b, h as x, hasInjectionContext as S, inject as C, isRef as w, isVNode as T, markRaw as E, mergeDefaults as ee, mergeModels as D, mergeProps as O, nextTick as k, normalizeClass as A, normalizeProps as j, normalizeStyle as te, onBeforeUnmount as ne, onMounted as M, onScopeDispose as N, onUnmounted as re, onUpdated as ie, openBlock as P, provide as ae, reactive as F, ref as I, renderList as oe, renderSlot as L, resolveComponent as se, resolveDynamicComponent as ce, shallowReadonly as le, shallowRef as ue, toDisplayString as R, toHandlerKey as de, toHandlers as fe, toRef as pe, toRefs as me, toValue as z, triggerRef as he, unref as B, useAttrs as ge, useModel as _e, vModelText as ve, vShow as ye, watch as V, watchEffect as be, watchPostEffect as xe, watchSyncEffect as Se, withAsyncContext as Ce, withCtx as H, withDirectives as we, withKeys as Te, withMemo as Ee, withModifiers as De } from "vue";
import { ErrorMessage as Oe, Field as ke, FieldContextKey as Ae, cleanupNonNestedPath as je, isNotNestedPath as Me, useField as Ne, useFieldError as Pe, useForm as Fe, useIsFieldDirty as Ie, useIsFieldTouched as Le, useIsFieldValid as Re } from "vee-validate";
import { createMemoryHistory as ze, createRouter as Be, createWebHistory as Ve, useRoute as He, useRouter as Ue } from "vue-router";
// node_modules/@sidekick-coder/zenith-kit/dist/components/index.es.js
var We = Object.create, Ge = Object.defineProperty, Ke = Object.getOwnPropertyDescriptor, qe = Object.getOwnPropertyNames, Je = Object.getPrototypeOf, Ye = Object.prototype.hasOwnProperty, U = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), Xe = (e, t) => {
	let n = {};
	for (var r in e) Ge(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || Ge(n, Symbol.toStringTag, { value: "Module" }), n;
}, Ze = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = qe(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !Ye.call(e, s) && s !== n && Ge(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = Ke(t, s)) || r.enumerable
	});
	return e;
}, Qe = (e, t, n) => (n = e == null ? {} : We(Je(e)), Ze(t || !e || !e.__esModule || !Ye.call(e, "default") ? Ge(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), $e = class e extends Error {
	status = 500;
	constructor(e, t = 500) {
		super(e), this.name = "BaseException", this.status = t;
	}
	static fromError(t) {
		return new e(t.message, 500);
	}
}, et = class {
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
		if (!this.entries.has(t)) throw new $e(`Entry with key "${String(t)}" not found in container.`);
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
}, tt = globalThis.clientContainer || new et();
globalThis.clientContainer = tt;
var nt = class extends e {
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
}, rt = tt.proxy(nt);
function it(e, t) {
	return y() ? (N(e, t), !0) : !1;
}
function at() {
	let e = /* @__PURE__ */ new Set(), t = (t) => {
		e.delete(t);
	};
	return {
		on: (n) => {
			e.add(n);
			let r = () => t(n);
			return it(r), { off: r };
		},
		off: t,
		trigger: (...t) => Promise.all(Array.from(e).map((e) => e(...t))),
		clear: () => {
			e.clear();
		}
	};
}
function ot(e) {
	let t = !1, n, r = _(!0);
	return ((...i) => (t ||= (n = r.run(() => e(...i)), !0), n));
}
var st = /* @__PURE__ */ new WeakMap(), ct = (...e) => {
	let t = e[0], n = v()?.proxy ?? y();
	if (n == null && !S()) throw Error("injectLocal must be called in setup");
	return n && st.has(n) && t in st.get(n) ? st.get(n)[t] : C(...e);
}, lt = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var ut = (e) => e !== void 0, dt = Object.prototype.toString, ft = (e) => dt.call(e) === "[object Object]", pt = () => {}, mt = /* @__PURE__ */ ht();
function ht() {
	var e, t;
	return lt && !!((e = window) != null && (e = e.navigator) != null && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) == null || (t = t.navigator) == null ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test(window?.navigator.userAgent));
}
function gt(e, t) {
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
var _t = (e) => e();
function vt(e, t = {}) {
	let n, r, i = pt, a = (e) => {
		clearTimeout(e), i(), i = pt;
	}, o;
	return (s) => {
		let c = z(e), l = z(t.maxWait);
		return n && a(n), c <= 0 || l !== void 0 && l <= 0 ? (r &&= (a(r), void 0), Promise.resolve(s())) : new Promise((e, u) => {
			i = t.rejectOnCancel ? u : e, o = s, l && !r && (r = setTimeout(() => {
				n && a(n), r = void 0, e(o());
			}, l)), n = setTimeout(() => {
				r && a(r), r = void 0, e(s());
			}, c);
		});
	};
}
function yt(e, t) {
	if (typeof e == "number") return e + t;
	let n = e.match(/^-?\d+\.?\d*/)?.[0] || "", r = e.slice(n.length), i = Number.parseFloat(n) + t;
	return Number.isNaN(i) ? e : i + r;
}
function bt(e) {
	return e.endsWith("rem") ? Number.parseFloat(e) * 16 : Number.parseFloat(e);
}
function xt(e) {
	return Array.isArray(e) ? e : [e];
}
function St(e) {
	return e || v();
}
function Ct(e) {
	if (!lt) return e;
	let t = 0, n, r, i = () => {
		--t, r && t <= 0 && (r.stop(), n = void 0, r = void 0);
	};
	return ((...a) => (t += 1, r || (r = _(!0), n = r.run(() => e(...a))), it(i), n));
}
function wt(e) {
	return w(e) ? F(new Proxy({}, {
		get(t, n, r) {
			return B(Reflect.get(e.value, n, r));
		},
		set(t, n, r) {
			return w(e.value[n]) && !w(r) ? e.value[n].value = r : e.value[n] = r, !0;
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
	})) : F(e);
}
function Tt(e) {
	return wt(s(e));
}
function W(e, ...t) {
	let n = t.flat(), r = n[0];
	return Tt(() => Object.fromEntries(typeof r == "function" ? Object.entries(me(e)).filter(([e, t]) => !r(z(t), e)) : Object.entries(me(e)).filter((e) => !n.includes(e[0]))));
}
function Et(e, t = 1e4) {
	return h((n, r) => {
		let i = z(e), a, o = () => setTimeout(() => {
			i = z(e), r();
		}, z(t));
		return it(() => {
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
function Dt(e, t, n = {}) {
	let { eventFilter: r = _t, ...i } = n;
	return V(e, gt(r, t), i);
}
function Ot(e, t) {
	St(t) && ne(e, t);
}
function kt(e, t = !0, n) {
	St(n) ? M(e, n) : t ? e() : k(e);
}
function At(e, t, n = {}) {
	let { immediate: r = !0, immediateCallback: i = !1 } = n, a = ue(!1), o;
	function s() {
		o &&= (clearTimeout(o), void 0);
	}
	function c() {
		a.value = !1, s();
	}
	function l(...n) {
		i && e(), s(), a.value = !0, o = setTimeout(() => {
			a.value = !1, o = void 0, e(...n);
		}, z(t));
	}
	return r && (a.value = !0, lt && l()), it(c), {
		isPending: le(a),
		start: l,
		stop: c
	};
}
function jt(e, t, n = {}) {
	let { debounce: r = 0, maxWait: i = void 0, ...a } = n;
	return Dt(e, t, {
		...a,
		eventFilter: vt(r, { maxWait: i })
	});
}
function Mt(e, t, n) {
	return V(e, t, {
		...n,
		immediate: !0
	});
}
var Nt = lt ? window : void 0;
lt && window.document, lt && window.navigator, lt && window.location;
function Pt(e) {
	let t = z(e);
	return t?.$el ?? t;
}
function Ft(...e) {
	let t = (e, t, n, r) => (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r)), n = s(() => {
		let t = xt(z(e[0])).filter((e) => e != null);
		return t.every((e) => typeof e != "string") ? t : void 0;
	});
	return Mt(() => [
		n.value?.map((e) => Pt(e)) ?? [Nt].filter((e) => e != null),
		xt(z(n.value ? e[1] : e[0])),
		xt(B(n.value ? e[2] : e[1])),
		z(n.value ? e[3] : e[2])
	], ([e, n, r, i], a, o) => {
		if (!e?.length || !n?.length || !r?.length) return;
		let s = ft(i) ? { ...i } : i, c = e.flatMap((e) => n.flatMap((n) => r.map((r) => t(e, n, r, s))));
		o(() => {
			c.forEach((e) => e());
		});
	}, { flush: "post" });
}
function It() {
	let e = ue(!1), t = v();
	return t && M(() => {
		e.value = !0;
	}, t), e;
}
/* @__NO_SIDE_EFFECTS__ */
function Lt(e) {
	let t = It();
	return s(() => (t.value, !!e()));
}
function Rt(e) {
	return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function zt(...e) {
	let t, n, r = {};
	e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
	let { target: i = Nt, eventName: a = "keydown", passive: o = !1, dedupe: s = !1 } = r, c = Rt(t);
	return Ft(i, a, (e) => {
		e.repeat && z(s) || c(e) && n(e);
	}, o);
}
var Bt = Symbol("vueuse-ssr-width");
/* @__NO_SIDE_EFFECTS__ */
function Vt() {
	let e = S() ? ct(Bt, null) : null;
	return typeof e == "number" ? e : void 0;
}
function Ht(e, t = {}) {
	let { window: n = Nt, ssrWidth: r = /* @__PURE__ */ Vt() } = t, i = /* @__PURE__ */ Lt(() => n && "matchMedia" in n && typeof n.matchMedia == "function"), a = ue(typeof r == "number"), o = ue(), c = ue(!1);
	return be(() => {
		a.value ? (a.value = !i.value, c.value = z(e).split(",").some((e) => {
			let t = e.includes("not all"), n = e.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/), i = e.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/), a = !!(n || i);
			return n && a && (a = r >= bt(n[1])), i && a && (a = r <= bt(i[1])), t ? !a : a;
		})) : i.value && (o.value = n.matchMedia(z(e)), c.value = o.value.matches);
	}), Ft(o, "change", (e) => {
		c.value = e.matches;
	}, { passive: !0 }), s(() => c.value);
}
var Ut = {
	sm: 640,
	md: 768,
	lg: 1024,
	xl: 1280,
	"2xl": 1536
};
function Wt(e, t = {}) {
	function n(t, n) {
		let r = z(e[z(t)]);
		return n != null && (r = yt(r, n)), typeof r == "number" && (r = `${r}px`), r;
	}
	let { window: r = Nt, strategy: i = "min-width", ssrWidth: a = /* @__PURE__ */ Vt() } = t, o = typeof a == "number", c = o ? ue(!1) : { value: !0 };
	o && kt(() => c.value = !!r);
	function l(e, t) {
		return !c.value && o ? e === "min" ? a >= bt(t) : a <= bt(t) : r ? r.matchMedia(`(${e}-width: ${t})`).matches : !1;
	}
	let u = (e) => Ht(() => `(min-width: ${n(e)})`, t), d = (e) => Ht(() => `(max-width: ${n(e)})`, t), f = Object.keys(e).reduce((e, t) => (Object.defineProperty(e, t, {
		get: () => i === "min-width" ? u(t) : d(t),
		enumerable: !0,
		configurable: !0
	}), e), {});
	function p() {
		let t = Object.keys(e).map((e) => [
			e,
			f[e],
			bt(n(e))
		]).sort((e, t) => e[2] - t[2]);
		return s(() => t.filter(([, e]) => e.value).map(([e]) => e));
	}
	return Object.assign(f, {
		greaterOrEqual: u,
		smallerOrEqual: d,
		greater(e) {
			return Ht(() => `(min-width: ${n(e, .1)})`, t);
		},
		smaller(e) {
			return Ht(() => `(max-width: ${n(e, -.1)})`, t);
		},
		between(e, r) {
			return Ht(() => `(min-width: ${n(e)}) and (max-width: ${n(r, -.1)})`, t);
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
			return s(() => e.value.length === 0 ? "" : e.value.at(i === "min-width" ? -1 : 0));
		}
	});
}
function Gt(e) {
	return JSON.parse(JSON.stringify(e));
}
function Kt(e, t, n = {}) {
	let { window: r = Nt, ...i } = n, a, o = /* @__PURE__ */ Lt(() => r && "ResizeObserver" in r), c = () => {
		a &&= (a.disconnect(), void 0);
	}, l = V(s(() => {
		let t = z(e);
		return Array.isArray(t) ? t.map((e) => Pt(e)) : [Pt(t)];
	}), (e) => {
		if (c(), o.value && r) {
			a = new ResizeObserver(t);
			for (let t of e) t && a.observe(t, i);
		}
	}, {
		immediate: !0,
		flush: "post"
	}), u = () => {
		c(), l();
	};
	return it(u), {
		isSupported: o,
		stop: u
	};
}
function qt(e, t, n, r = {}) {
	var i, a;
	let { clone: o = !1, passive: c = !1, eventName: l, deep: u = !1, defaultValue: d, shouldEmit: f } = r, p = v(), m = n || p?.emit || (p == null || (i = p.$emit) == null ? void 0 : i.bind(p)) || (p == null || (a = p.proxy) == null || (a = a.$emit) == null ? void 0 : a.bind(p?.proxy)), h = l;
	t ||= "modelValue", h ||= `update:${t.toString()}`;
	let g = (e) => o ? typeof o == "function" ? o(e) : Gt(e) : e, _ = () => ut(e[t]) ? g(e[t]) : d, y = (e) => {
		f ? f(e) && m(h, e) : m(h, e);
	};
	if (c) {
		let n = I(_()), r = !1;
		return V(() => e[t], (e) => {
			r || (r = !0, n.value = g(e), k(() => r = !1));
		}), V(n, (n) => {
			!r && (n !== e[t] || u) && y(n);
		}, { deep: u }), n;
	}
	return s({
		get() {
			return _();
		},
		set(e) {
			y(e);
		}
	});
}
function Jt() {
	return Wt(Ut);
}
function Yt(e) {
	let t = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)/.exec(e);
	if (!t) throw Error("Invalid RGB color format: " + e);
	return {
		r: parseInt(t[1]),
		g: parseInt(t[2]),
		b: parseInt(t[3])
	};
}
function Xt(e) {
	let t = /rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/.exec(e);
	return t ? {
		r: parseInt(t[1]),
		g: parseInt(t[2]),
		b: parseInt(t[3]),
		a: parseFloat(t[4])
	} : {
		...Yt(e),
		a: 1
	};
}
function Zt(e) {
	let t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
	if (!t) throw Error("Invalid HEX color format: " + e);
	return {
		r: parseInt(t[1], 16),
		g: parseInt(t[2], 16),
		b: parseInt(t[3], 16)
	};
}
function Qt(e) {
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
function en(e, t, n) {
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
function tn(e, t, n) {
	let r = (e) => {
		let t = e.toString(16);
		return t.length === 1 ? "0" + t : t;
	};
	return `#${r(e)}${r(t)}${r(n)}`;
}
function nn(e) {
	let t = /oklch\(([\d.]+)\s+([\d.]+)\s+([\d.]+)\)/.exec(e);
	if (!t) throw Error("Invalid OKLCH color format: " + e);
	return {
		l: parseFloat(t[1]),
		c: parseFloat(t[2]),
		h: parseFloat(t[3])
	};
}
function rn(e) {
	let { l: t, c: n, h: r } = nn(e), i = r * Math.PI / 180, a = n * Math.cos(i), o = n * Math.sin(i), s = t + .3963377774 * a + .2158037573 * o, c = t - .1055613458 * a - .0638541728 * o, l = t - .0894841775 * a - 1.291485548 * o, u = s * s * s, d = c * c * c, f = l * l * l, p = 4.0767416621 * u - 3.3077115913 * d + .2309699292 * f, m = -1.2684380046 * u + 2.6097574011 * d - .3413193965 * f, h = -.0041960863 * u - .7034186147 * d + 1.707614701 * f, g = (e) => e >= .0031308 ? 1.055 * e ** (1 / 2.4) - .055 : 12.92 * e;
	return p = g(p), m = g(m), h = g(h), {
		r: Math.round(Math.max(0, Math.min(1, p)) * 255),
		g: Math.round(Math.max(0, Math.min(1, m)) * 255),
		b: Math.round(Math.max(0, Math.min(1, h)) * 255)
	};
}
function an(e, t, n) {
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
function on(e) {
	let t = w(e) ? e : I(z(e));
	return s({
		get() {
			return t.value ? t.value.startsWith("#") ? "hex" : /^rgba/.test(t.value) ? "rgba" : /^rgb/.test(t.value) ? "rgb" : /^oklch/.test(t.value) ? "oklch" : /^hsla/.test(t.value) ? "hsla" : /^hsl/.test(t.value) ? "hsl" : "unknown" : null;
		},
		set(e) {
			if (!t.value || !e) return;
			let n = sn(t).value;
			if (n) {
				if (e === "hex") t.value = tn(n.r, n.g, n.b);
				else if (e === "rgb") t.value = `rgb(${n.r}, ${n.g}, ${n.b})`;
				else if (e === "rgba") t.value = `rgba(${n.r}, ${n.g}, ${n.b}, 1)`;
				else if (e === "hsl") {
					let e = en(n.r, n.g, n.b);
					t.value = `hsl(${e.h}, ${e.s}%, ${e.l}%)`;
				} else if (e === "hsla") {
					let e = en(n.r, n.g, n.b);
					t.value = `hsla(${e.h}, ${e.s}%, ${e.l}%)`;
				} else if (e === "oklch") {
					let e = an(n.r, n.g, n.b);
					t.value = `oklch(${e.l} ${e.c} ${e.h})`;
				}
			}
		}
	});
}
function sn(e) {
	let t = w(e) ? e : I(z(e)), n = on(t);
	return s({
		get() {
			if (!t.value) return null;
			if (n.value === "rgba") {
				let e = Xt(t.value);
				return {
					r: e.r,
					g: e.g,
					b: e.b
				};
			}
			return n.value === "rgb" ? Yt(t.value) : n.value === "hex" && t.value.length === 7 ? Zt(t.value) : n.value === "hsl" ? Qt(t.value) : n.value === "oklch" ? rn(t.value) : null;
		},
		set() {
			if (t.value) {
				if (n.value === "rgb") {
					let e = Yt(t.value);
					t.value = `rgb(${e.r}, ${e.g}, ${e.b})`;
				}
				if (n.value === "rgba") {
					let e = Xt(t.value);
					t.value = `rgba(${e.r}, ${e.g}, ${e.b}, ${e.a})`;
				}
			}
		}
	});
}
function cn(e) {
	let t = w(e) ? e : I(z(e)), n = on(t), r = sn(t);
	return s({
		get() {
			return r.value ? n.value === "rgba" ? Xt(t.value) : {
				...r.value,
				a: 1
			} : null;
		},
		set(e) {
			e && t.value && (n.value === "rgba" ? t.value = `rgba(${e.r}, ${e.g}, ${e.b}, ${e.a})` : n.value === "rgb" && (t.value = `rgb(${e.r}, ${e.g}, ${e.b})`));
		}
	});
}
function ln(e) {
	let t = w(e) ? e : I(z(e)), n = on(t), r = sn(t);
	return s({
		get() {
			return r.value ? en(r.value.r, r.value.g, r.value.b) : null;
		},
		set(e) {
			if (e && t.value) {
				if (n.value === "hsl") t.value = `hsl(${e.h}, ${e.s}%, ${e.l}%)`;
				else if (n.value === "hsla") t.value = `hsla(${e.h}, ${e.s}%, ${e.l}%)`;
				else if (n.value === "hex") {
					let n = Qt(`hsl(${e.h}, ${e.s}%, ${e.l}%)`);
					t.value = tn(n.r, n.g, n.b);
				} else if (n.value === "rgba") {
					let n = Qt(`hsl(${e.h}, ${e.s}%, ${e.l}%)`);
					t.value = `rgba(${n.r}, ${n.g}, ${n.b}, 1)`;
				} else if (n.value === "rgb") {
					let n = Qt(`hsl(${e.h}, ${e.s}%, ${e.l}%)`);
					t.value = `rgb(${n.r}, ${n.g}, ${n.b})`;
				} else if (n.value === "oklch") {
					let n = Qt(`hsl(${e.h}, ${e.s}%, ${e.l}%)`), r = an(n.r, n.g, n.b);
					t.value = `oklch(${r.l} ${r.c} ${r.h})`;
				}
			}
		}
	});
}
function un(e) {
	let t = w(e) ? e : I(z(e)), n = on(t), r = sn(t);
	return s({
		get() {
			return r.value ? tn(r.value.r, r.value.g, r.value.b) : null;
		},
		set(e) {
			e && n.value === "hex" && (t.value = e.startsWith("#") ? e : `#${e}`);
		}
	});
}
function dn(e) {
	let t = w(e) ? e : I(z(e)), n = on(t), r = un(t), i = sn(t), a = cn(t);
	return {
		type: n,
		color: t,
		hex: r,
		rgb: i,
		hsl: ln(t),
		oklch: s({
			get() {
				return i.value ? an(i.value.r, i.value.g, i.value.b) : null;
			},
			set(e) {
				if (!e) return;
				if (n.value === "oklch") {
					t.value = `oklch(${e.l} ${e.c} ${e.h})`;
					return;
				}
				let r = rn(`oklch(${e.l} ${e.c} ${e.h})`);
				n.value === "hex" ? t.value = tn(r.r, r.g, r.b) : n.value === "rgb" && (t.value = `rgb(${r.r}, ${r.g}, ${r.b})`);
			}
		}),
		rgba: a
	};
}
var fn = typeof global == "object" && global && global.Object === Object && global, pn = typeof self == "object" && self && self.Object === Object && self, mn = fn || pn || Function("return this")(), hn = mn.Symbol, gn = Object.prototype, _n = gn.hasOwnProperty, vn = gn.toString, yn = hn ? hn.toStringTag : void 0;
function bn(e) {
	var t = _n.call(e, yn), n = e[yn];
	try {
		e[yn] = void 0;
		var r = !0;
	} catch {}
	var i = vn.call(e);
	return r && (t ? e[yn] = n : delete e[yn]), i;
}
var xn = Object.prototype.toString;
function Sn(e) {
	return xn.call(e);
}
var Cn = "[object Null]", wn = "[object Undefined]", Tn = hn ? hn.toStringTag : void 0;
function En(e) {
	return e == null ? e === void 0 ? wn : Cn : Tn && Tn in Object(e) ? bn(e) : Sn(e);
}
function Dn(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
var On = "[object AsyncFunction]", kn = "[object Function]", An = "[object GeneratorFunction]", jn = "[object Proxy]";
function Mn(e) {
	if (!Dn(e)) return !1;
	var t = En(e);
	return t == kn || t == An || t == On || t == jn;
}
var Nn = mn["__core-js_shared__"], Pn = function() {
	var e = /[^.]+$/.exec(Nn && Nn.keys && Nn.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function Fn(e) {
	return !!Pn && Pn in e;
}
var In = Function.prototype.toString;
function Ln(e) {
	if (e != null) {
		try {
			return In.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
var Rn = /[\\^$.*+?()[\]{}|]/g, zn = /^\[object .+?Constructor\]$/, Bn = Function.prototype, Vn = Object.prototype, Hn = Bn.toString, Un = Vn.hasOwnProperty, Wn = RegExp("^" + Hn.call(Un).replace(Rn, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function Gn(e) {
	return !Dn(e) || Fn(e) ? !1 : (Mn(e) ? Wn : zn).test(Ln(e));
}
function Kn(e, t) {
	return e?.[t];
}
function qn(e, t) {
	var n = Kn(e, t);
	return Gn(n) ? n : void 0;
}
var Jn = function() {
	try {
		var e = qn(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}();
function Yn(e, t, n) {
	t == "__proto__" && Jn ? Jn(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
function Xn(e, t) {
	return e === t || e !== e && t !== t;
}
var Zn = Object.prototype.hasOwnProperty;
function Qn(e, t, n) {
	var r = e[t];
	(!(Zn.call(e, t) && Xn(r, n)) || n === void 0 && !(t in e)) && Yn(e, t, n);
}
var $n = Array.isArray;
function er(e) {
	return typeof e == "object" && !!e;
}
var tr = "[object Symbol]";
function nr(e) {
	return typeof e == "symbol" || er(e) && En(e) == tr;
}
var rr = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, ir = /^\w*$/;
function ar(e, t) {
	if ($n(e)) return !1;
	var n = typeof e;
	return n == "number" || n == "symbol" || n == "boolean" || e == null || nr(e) ? !0 : ir.test(e) || !rr.test(e) || t != null && e in Object(t);
}
var or = qn(Object, "create"), sr = "__lodash_hash_undefined__", cr = Object.prototype.hasOwnProperty, lr = Object.prototype.hasOwnProperty, ur = "__lodash_hash_undefined__";
function dr(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
dr.prototype.clear = function() {
	this.__data__ = or ? or(null) : {}, this.size = 0;
}, dr.prototype.delete = function(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}, dr.prototype.get = function(e) {
	var t = this.__data__;
	if (or) {
		var n = t[e];
		return n === sr ? void 0 : n;
	}
	return cr.call(t, e) ? t[e] : void 0;
}, dr.prototype.has = function(e) {
	var t = this.__data__;
	return or ? t[e] !== void 0 : lr.call(t, e);
}, dr.prototype.set = function(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = or && t === void 0 ? ur : t, this;
};
function fr(e, t) {
	for (var n = e.length; n--;) if (Xn(e[n][0], t)) return n;
	return -1;
}
var pr = Array.prototype.splice;
function mr(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
mr.prototype.clear = function() {
	this.__data__ = [], this.size = 0;
}, mr.prototype.delete = function(e) {
	var t = this.__data__, n = fr(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : pr.call(t, n, 1), --this.size, !0);
}, mr.prototype.get = function(e) {
	var t = this.__data__, n = fr(t, e);
	return n < 0 ? void 0 : t[n][1];
}, mr.prototype.has = function(e) {
	return fr(this.__data__, e) > -1;
}, mr.prototype.set = function(e, t) {
	var n = this.__data__, r = fr(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
};
var hr = qn(mn, "Map");
function gr(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
function _r(e, t) {
	var n = e.__data__;
	return gr(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
function vr(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
vr.prototype.clear = function() {
	this.size = 0, this.__data__ = {
		hash: new dr(),
		map: new (hr || mr)(),
		string: new dr()
	};
}, vr.prototype.delete = function(e) {
	var t = _r(this, e).delete(e);
	return this.size -= +!!t, t;
}, vr.prototype.get = function(e) {
	return _r(this, e).get(e);
}, vr.prototype.has = function(e) {
	return _r(this, e).has(e);
}, vr.prototype.set = function(e, t) {
	var n = _r(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
};
var yr = "Expected a function";
function br(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(yr);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (br.Cache || vr)(), n;
}
br.Cache = vr;
var xr = 500;
function Sr(e) {
	var t = br(e, function(e) {
		return n.size === xr && n.clear(), e;
	}), n = t.cache;
	return t;
}
var Cr = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, wr = /\\(\\)?/g, Tr = Sr(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(Cr, function(e, n, r, i) {
		t.push(r ? i.replace(wr, "$1") : n || e);
	}), t;
});
function Er(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
var Dr = 1 / 0, Or = hn ? hn.prototype : void 0, kr = Or ? Or.toString : void 0;
function Ar(e) {
	if (typeof e == "string") return e;
	if ($n(e)) return Er(e, Ar) + "";
	if (nr(e)) return kr ? kr.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -Dr ? "-0" : t;
}
function jr(e) {
	return e == null ? "" : Ar(e);
}
function Mr(e, t) {
	return $n(e) ? e : ar(e, t) ? [e] : Tr(jr(e));
}
var Nr = 0x1fffffffffffff, Pr = /^(?:0|[1-9]\d*)$/;
function Fr(e, t) {
	var n = typeof e;
	return t ??= Nr, !!t && (n == "number" || n != "symbol" && Pr.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
var Ir = 1 / 0;
function Lr(e) {
	if (typeof e == "string" || nr(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -Ir ? "-0" : t;
}
function Rr(e, t, n, r) {
	if (!Dn(e)) return e;
	t = Mr(t, e);
	for (var i = -1, a = t.length, o = a - 1, s = e; s != null && ++i < a;) {
		var c = Lr(t[i]), l = n;
		if (c === "__proto__" || c === "constructor" || c === "prototype") return e;
		if (i != o) {
			var u = s[c];
			l = r ? r(u, c, s) : void 0, l === void 0 && (l = Dn(u) ? u : Fr(t[i + 1]) ? [] : {});
		}
		Qn(s, c, l), s = s[c];
	}
	return e;
}
function zr(e, t, n) {
	return e == null ? e : Rr(e, t, n);
}
function Br(e, t = "", n = {}) {
	for (let [r, i] of Object.entries(e)) {
		let e = /^\d+$/.test(r) ? `${t}[${r}]` : t ? `${t}.${r}` : r;
		i && typeof i == "object" ? Br(i, e, n) : n[e] = i;
	}
	return n;
}
function Vr(e, t) {
	t = Mr(t, e);
	for (var n = 0, r = t.length; e != null && n < r;) e = e[Lr(t[n++])];
	return n && n == r ? e : void 0;
}
function Hr(e, t, n) {
	var r = e == null ? void 0 : Vr(e, t);
	return r === void 0 ? n : r;
}
var Ur = Object.prototype.hasOwnProperty;
function Wr(e, t) {
	return e != null && Ur.call(e, t);
}
var Gr = "[object Arguments]";
function Kr(e) {
	return er(e) && En(e) == Gr;
}
var qr = Object.prototype, Jr = qr.hasOwnProperty, Yr = qr.propertyIsEnumerable, Xr = Kr(function() {
	return arguments;
}()) ? Kr : function(e) {
	return er(e) && Jr.call(e, "callee") && !Yr.call(e, "callee");
}, Zr = 0x1fffffffffffff;
function Qr(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Zr;
}
function $r(e, t, n) {
	t = Mr(t, e);
	for (var r = -1, i = t.length, a = !1; ++r < i;) {
		var o = Lr(t[r]);
		if (!(a = e != null && n(e, o))) break;
		e = e[o];
	}
	return a || ++r != i ? a : (i = e == null ? 0 : e.length, !!i && Qr(i) && Fr(o, i) && ($n(e) || Xr(e)));
}
function ei(e, t) {
	return e != null && $r(e, t, Wr);
}
function ti(e) {
	var t = e == null ? 0 : e.length;
	return t ? e[t - 1] : void 0;
}
function ni(e, t, n) {
	var r = -1, i = e.length;
	t < 0 && (t = -t > i ? 0 : i + t), n = n > i ? i : n, n < 0 && (n += i), i = t > n ? 0 : n - t >>> 0, t >>>= 0;
	for (var a = Array(i); ++r < i;) a[r] = e[r + t];
	return a;
}
function ri(e, t) {
	return t.length < 2 ? e : Vr(e, ni(t, 0, -1));
}
var ii = Object.prototype.hasOwnProperty;
function ai(e, t) {
	t = Mr(t, e);
	var n = -1, r = t.length;
	if (!r) return !0;
	for (; ++n < r;) {
		var i = Lr(t[n]);
		if (i === "__proto__" && !ii.call(e, "__proto__") || (i === "constructor" || i === "prototype") && n < r - 1) return !1;
	}
	var a = ri(e, t);
	return a == null || delete a[Lr(ti(t))];
}
function oi(e, t) {
	return e == null || ai(e, t);
}
function si(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
	return e;
}
function ci(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? Yn(n, s, c) : Qn(n, s, c);
	}
	return n;
}
function li(e) {
	return e;
}
function ui(e, t, n) {
	switch (n.length) {
		case 0: return e.call(t);
		case 1: return e.call(t, n[0]);
		case 2: return e.call(t, n[0], n[1]);
		case 3: return e.call(t, n[0], n[1], n[2]);
	}
	return e.apply(t, n);
}
var di = Math.max;
function fi(e, t, n) {
	return t = di(t === void 0 ? e.length - 1 : t, 0), function() {
		for (var r = arguments, i = -1, a = di(r.length - t, 0), o = Array(a); ++i < a;) o[i] = r[t + i];
		i = -1;
		for (var s = Array(t + 1); ++i < t;) s[i] = r[i];
		return s[t] = n(o), ui(e, this, s);
	};
}
function pi(e) {
	return function() {
		return e;
	};
}
var mi = Jn ? function(e, t) {
	return Jn(e, "toString", {
		configurable: !0,
		enumerable: !1,
		value: pi(t),
		writable: !0
	});
} : li, hi = 800, gi = 16, _i = Date.now;
function vi(e) {
	var t = 0, n = 0;
	return function() {
		var r = _i(), i = gi - (r - n);
		if (n = r, i > 0) {
			if (++t >= hi) return arguments[0];
		} else t = 0;
		return e.apply(void 0, arguments);
	};
}
var yi = vi(mi);
function bi(e, t) {
	return yi(fi(e, t, li), e + "");
}
function xi(e) {
	return e != null && Qr(e.length) && !Mn(e);
}
function Si(e, t, n) {
	if (!Dn(n)) return !1;
	var r = typeof t;
	return (r == "number" ? xi(n) && Fr(t, n.length) : r == "string" && t in n) ? Xn(n[t], e) : !1;
}
function Ci(e) {
	return bi(function(t, n) {
		var r = -1, i = n.length, a = i > 1 ? n[i - 1] : void 0, o = i > 2 ? n[2] : void 0;
		for (a = e.length > 3 && typeof a == "function" ? (i--, a) : void 0, o && Si(n[0], n[1], o) && (a = i < 3 ? void 0 : a, i = 1), t = Object(t); ++r < i;) {
			var s = n[r];
			s && e(t, s, r, a);
		}
		return t;
	});
}
function wi(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
function Ti() {
	return !1;
}
var Ei = typeof exports == "object" && exports && !exports.nodeType && exports, Di = Ei && typeof module == "object" && module && !module.nodeType && module, Oi = Di && Di.exports === Ei ? mn.Buffer : void 0, ki = (Oi ? Oi.isBuffer : void 0) || Ti, Ai = "[object Arguments]", ji = "[object Array]", Mi = "[object Boolean]", Ni = "[object Date]", Pi = "[object Error]", Fi = "[object Function]", Ii = "[object Map]", Li = "[object Number]", Ri = "[object Object]", zi = "[object RegExp]", Bi = "[object Set]", Vi = "[object String]", Hi = "[object WeakMap]", Ui = "[object ArrayBuffer]", Wi = "[object DataView]", Gi = "[object Float32Array]", Ki = "[object Float64Array]", qi = "[object Int8Array]", Ji = "[object Int16Array]", Yi = "[object Int32Array]", Xi = "[object Uint8Array]", Zi = "[object Uint8ClampedArray]", Qi = "[object Uint16Array]", $i = "[object Uint32Array]", ea = {};
ea[Gi] = ea[Ki] = ea[qi] = ea[Ji] = ea[Yi] = ea[Xi] = ea[Zi] = ea[Qi] = ea[$i] = !0, ea[Ai] = ea[ji] = ea[Ui] = ea[Mi] = ea[Wi] = ea[Ni] = ea[Pi] = ea[Fi] = ea[Ii] = ea[Li] = ea[Ri] = ea[zi] = ea[Bi] = ea[Vi] = ea[Hi] = !1;
function ta(e) {
	return er(e) && Qr(e.length) && !!ea[En(e)];
}
function na(e) {
	return function(t) {
		return e(t);
	};
}
var ra = typeof exports == "object" && exports && !exports.nodeType && exports, ia = ra && typeof module == "object" && module && !module.nodeType && module, aa = ia && ia.exports === ra && fn.process, oa = function() {
	try {
		return ia && ia.require && ia.require("util").types || aa && aa.binding && aa.binding("util");
	} catch {}
}(), sa = oa && oa.isTypedArray, ca = sa ? na(sa) : ta, la = Object.prototype.hasOwnProperty;
function ua(e, t) {
	var n = $n(e), r = !n && Xr(e), i = !n && !r && ki(e), a = !n && !r && !i && ca(e), o = n || r || i || a, s = o ? wi(e.length, String) : [], c = s.length;
	for (var l in e) (t || la.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || Fr(l, c))) && s.push(l);
	return s;
}
var da = Object.prototype;
function fa(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || da);
}
function pa(e, t) {
	return function(n) {
		return e(t(n));
	};
}
var ma = pa(Object.keys, Object), ha = Object.prototype.hasOwnProperty;
function ga(e) {
	if (!fa(e)) return ma(e);
	var t = [];
	for (var n in Object(e)) ha.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
function _a(e) {
	return xi(e) ? ua(e) : ga(e);
}
var va = Ci(function(e, t, n, r) {
	ci(t, _a(t), e, r);
}), ya = pa(Object.getPrototypeOf, Object), ba = "[object Object]", xa = Function.prototype, Sa = Object.prototype, Ca = xa.toString, wa = Sa.hasOwnProperty, Ta = Ca.call(Object);
function Ea(e) {
	if (!er(e) || En(e) != ba) return !1;
	var t = ya(e);
	if (t === null) return !0;
	var n = wa.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && Ca.call(n) == Ta;
}
var Da = "[object DOMException]", Oa = "[object Error]";
function ka(e) {
	if (!er(e)) return !1;
	var t = En(e);
	return t == Oa || t == Da || typeof e.message == "string" && typeof e.name == "string" && !Ea(e);
}
var Aa = bi(function(e, t) {
	try {
		return ui(e, void 0, t);
	} catch (e) {
		return ka(e) ? e : Error(e);
	}
});
function ja(e, t) {
	return Er(t, function(t) {
		return e[t];
	});
}
var Ma = Object.prototype, Na = Ma.hasOwnProperty;
function Pa(e, t, n, r) {
	return e === void 0 || Xn(e, Ma[n]) && !Na.call(r, n) ? t : e;
}
var Fa = {
	"\\": "\\",
	"'": "'",
	"\n": "n",
	"\r": "r",
	"\u2028": "u2028",
	"\u2029": "u2029"
};
function Ia(e) {
	return "\\" + Fa[e];
}
var La = /<%=([\s\S]+?)%>/g;
function Ra(e) {
	return function(t) {
		return e?.[t];
	};
}
var za = Ra({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}), Ba = /[&<>"']/g, Va = RegExp(Ba.source);
function Ha(e) {
	return e = jr(e), e && Va.test(e) ? e.replace(Ba, za) : e;
}
var Ua = {
	escape: /<%-([\s\S]+?)%>/g,
	evaluate: /<%([\s\S]+?)%>/g,
	interpolate: La,
	variable: "",
	imports: { _: { escape: Ha } }
}, Wa = "Invalid `variable` option passed into `_.template`", Ga = "Invalid `imports` option passed into `_.template`", Ka = /\b__p \+= '';/g, qa = /\b(__p \+=) '' \+/g, Ja = /(__e\(.*?\)|\b__t\)) \+\n'';/g, Ya = /[()=,{}\[\]\/\s]/, Xa = /\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g, Za = /($^)/, Qa = /['\n\r\u2028\u2029\\]/g, $a = Object.prototype.hasOwnProperty;
function eo(e, t, n) {
	var r = Ua.imports._.templateSettings || Ua;
	n && Si(e, t, n) && (t = void 0), e = jr(e), t = va({}, t, r, Pa);
	var i = va({}, t.imports, r.imports, Pa), a = _a(i), o = ja(i, a);
	si(a, function(e) {
		if (Ya.test(e)) throw Error(Ga);
	});
	var s, c, l = 0, u = t.interpolate || Za, d = "__p += '", f = RegExp((t.escape || Za).source + "|" + u.source + "|" + (u === La ? Xa : Za).source + "|" + (t.evaluate || Za).source + "|$", "g"), p = $a.call(t, "sourceURL") ? "//# sourceURL=" + (t.sourceURL + "").replace(/\s/g, " ") + "\n" : "";
	e.replace(f, function(t, n, r, i, a, o) {
		return r ||= i, d += e.slice(l, o).replace(Qa, Ia), n && (s = !0, d += "' +\n__e(" + n + ") +\n'"), a && (c = !0, d += "';\n" + a + ";\n__p += '"), r && (d += "' +\n((__t = (" + r + ")) == null ? '' : __t) +\n'"), l = o + t.length, t;
	}), d += "';\n";
	var m = $a.call(t, "variable") && t.variable;
	if (!m) d = "with (obj) {\n" + d + "\n}\n";
	else if (Ya.test(m)) throw Error(Wa);
	d = (c ? d.replace(Ka, "") : d).replace(qa, "$1").replace(Ja, "$1;"), d = "function(" + (m || "obj") + ") {\n" + (m ? "" : "obj || (obj = {});\n") + "var __t, __p = ''" + (s ? ", __e = _.escape" : "") + (c ? ", __j = Array.prototype.join;\nfunction print() { __p += __j.call(arguments, '') }\n" : ";\n") + d + "return __p\n}";
	var h = Aa(function() {
		return Function(a, p + "return " + d).apply(void 0, o);
	});
	if (h.source = d, ka(h)) throw h;
	return h;
}
var to = class {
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
		return typeof r != "object" || Array.isArray(r) ? !1 : ei(r, e.substring(t.length + 1));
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
		return typeof a != "object" || Array.isArray(a) ? t : Hr(a, e.substring(r.length + 1), t);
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
		(typeof i != "object" || Array.isArray(i)) && (i = {}), zr(i, e.substring(r.length + 1), t), this.entries.set(r, {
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
		n && (typeof n != "object" || Array.isArray(n) || (oi(n, e.substring(t.length + 1)), this.entries.set(t, {
			key: t,
			source: "runtime",
			value: n
		})));
	}
	clear() {
		this.entries.clear();
	}
	dump() {
		return Br(this.toRecord());
	}
	evaluate(e, t) {
		try {
			return eo(e, { interpolate: /\${{([\s\S]+?)}}/g })(t);
		} catch (t) {
			throw new $e(`Failed to evaluate template: ${e}. ${t}`);
		}
	}
	evaluateConfig(e) {
		let t = this.toRecord();
		for (let [n, r] of Object.entries(Br(t))) if (typeof r == "string") {
			let t = this.evaluate(r, e);
			this.set(n, t, "evaluated");
		}
	}
};
tt.proxy(to);
var no = /* @__PURE__ */ U(((e, t) => {
	t.exports = TypeError;
})), ro = /* @__PURE__ */ U(((e, t) => {
	t.exports = {};
})), io = /* @__PURE__ */ U(((e, t) => {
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
	var ne = ro(), M = ne.custom, N = R(M) ? M : null, re = {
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
		if (pe(s, "quoteStyle") && !pe(re, s.quoteStyle)) throw TypeError("option \"quoteStyle\" must be \"single\" or \"double\"");
		if (pe(s, "maxStringLength") && (typeof s.maxStringLength == "number" ? s.maxStringLength < 0 && s.maxStringLength !== 1e400 : s.maxStringLength !== null)) throw TypeError("option \"maxStringLength\", if provided, must be a positive integer, Infinity, or `null`");
		var u = !pe(s, "customInspect") || s.customInspect;
		if (typeof u != "boolean" && u !== "symbol") throw TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
		if (pe(s, "indent") && s.indent !== null && s.indent !== "	" && !(parseInt(s.indent, 10) === s.indent && s.indent > 0)) throw TypeError("option \"indent\" must be \"\\t\", an integer > 0, or `null`");
		if (pe(s, "numericSeparator") && typeof s.numericSeparator != "boolean") throw TypeError("option \"numericSeparator\", if provided, must be `true` or `false`");
		var d = s.numericSeparator;
		if (t === void 0) return "undefined";
		if (t === null) return "null";
		if (typeof t == "boolean") return t ? "true" : "false";
		if (typeof t == "string") return be(t, s);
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
		if (r === void 0 && (r = 0), r >= h && h > 0 && typeof t == "object") return I(t) ? "[Array]" : "[Object]";
		var g = Te(s, r);
		if (o === void 0) o = [];
		else if (he(o, t) >= 0) return "[Circular]";
		function y(t, n, i) {
			if (n && (o = w.call(o), o.push(n)), i) {
				var a = { depth: s.depth };
				return pe(s, "quoteStyle") && (a.quoteStyle = s.quoteStyle), e(t, a, r + 1, o);
			}
			return e(t, s, r + 1, o);
		}
		if (typeof t == "function" && !L(t)) {
			var x = z(t), T = De(t, y);
			return "[Function" + (x ? ": " + x : " (anonymous)") + "]" + (T.length > 0 ? " { " + C.call(T, ", ") + " }" : "");
		}
		if (R(t)) {
			var ee = O ? v.call(String(t), /^(Symbol\(.*\))_[^)]*$/, "$1") : D.call(t);
			return typeof t == "object" && !O ? Se(ee) : ee;
		}
		if (V(t)) {
			for (var M = "<" + b.call(String(t.nodeName)), ie = t.attributes || [], F = 0; F < ie.length; F++) M += " " + ie[F].name + "=" + P(ae(ie[F].value), "double", s);
			return M += ">", t.childNodes && t.childNodes.length && (M += "..."), M += "</" + b.call(String(t.nodeName)) + ">", M;
		}
		if (I(t)) {
			if (t.length === 0) return "[]";
			var fe = De(t, y);
			return g && !we(fe) ? "[" + Ee(fe, g) + "]" : "[ " + C.call(fe, ", ") + " ]";
		}
		if (se(t)) {
			var xe = De(t, y);
			return !("cause" in Error.prototype) && "cause" in t && !A.call(t, "cause") ? "{ [" + String(t) + "] " + C.call(S.call("[cause]: " + y(t.cause), xe), ", ") + " }" : xe.length === 0 ? "[" + String(t) + "]" : "{ [" + String(t) + "] " + C.call(xe, ", ") + " }";
		}
		if (typeof t == "object" && u) {
			if (N && typeof t[N] == "function" && ne) return ne(t, { depth: h - r });
			if (u !== "symbol" && typeof t.inspect == "function") return t.inspect();
		}
		if (B(t)) {
			var Oe = [];
			return a && a.call(t, function(e, n) {
				Oe.push(y(n, t, !0) + " => " + y(e, t));
			}), H("Map", i.call(t), Oe, g);
		}
		if (ve(t)) {
			var ke = [];
			return l && l.call(t, function(e) {
				ke.push(y(e, t));
			}), H("Set", c.call(t), ke, g);
		}
		if (ge(t)) return Ce("WeakMap");
		if (ye(t)) return Ce("WeakSet");
		if (_e(t)) return Ce("WeakRef");
		if (le(t)) return Se(y(Number(t)));
		if (de(t)) return Se(y(E.call(t)));
		if (ue(t)) return Se(p.call(t));
		if (ce(t)) return Se(y(String(t)));
		if (typeof window < "u" && t === window) return "{ [object Window] }";
		if (typeof globalThis < "u" && t === globalThis || typeof global < "u" && t === global) return "{ [object globalThis] }";
		if (!oe(t) && !L(t)) {
			var Ae = De(t, y), je = j ? j(t) === Object.prototype : t instanceof Object || t.constructor === Object, Me = t instanceof Object ? "" : "null prototype", Ne = !je && k && Object(t) === t && k in t ? _.call(me(t), 8, -1) : Me ? "Object" : "", Pe = (je || typeof t.constructor != "function" ? "" : t.constructor.name ? t.constructor.name + " " : "") + (Ne || Me ? "[" + C.call(S.call([], Ne || [], Me || []), ": ") + "] " : "");
			return Ae.length === 0 ? Pe + "{}" : g ? Pe + "{" + Ee(Ae, g) + "}" : Pe + "{ " + C.call(Ae, ", ") + " }";
		}
		return String(t);
	};
	function P(e, t, n) {
		var r = re[n.quoteStyle || t];
		return r + e + r;
	}
	function ae(e) {
		return v.call(String(e), /"/g, "&quot;");
	}
	function F(e) {
		return !k || !(typeof e == "object" && (k in e || e[k] !== void 0));
	}
	function I(e) {
		return me(e) === "[object Array]" && F(e);
	}
	function oe(e) {
		return me(e) === "[object Date]" && F(e);
	}
	function L(e) {
		return me(e) === "[object RegExp]" && F(e);
	}
	function se(e) {
		return me(e) === "[object Error]" && F(e);
	}
	function ce(e) {
		return me(e) === "[object String]" && F(e);
	}
	function le(e) {
		return me(e) === "[object Number]" && F(e);
	}
	function ue(e) {
		return me(e) === "[object Boolean]" && F(e);
	}
	function R(e) {
		if (O) return e && typeof e == "object" && e instanceof Symbol;
		if (typeof e == "symbol") return !0;
		if (!e || typeof e != "object" || !D) return !1;
		try {
			return D.call(e), !0;
		} catch {}
		return !1;
	}
	function de(e) {
		if (!e || typeof e != "object" || !E) return !1;
		try {
			return E.call(e), !0;
		} catch {}
		return !1;
	}
	var fe = Object.prototype.hasOwnProperty || function(e) {
		return e in this;
	};
	function pe(e, t) {
		return fe.call(e, t);
	}
	function me(e) {
		return m.call(e);
	}
	function z(e) {
		if (e.name) return e.name;
		var t = g.call(h.call(e), /^function\s*([\w$]+)/);
		return t ? t[1] : null;
	}
	function he(e, t) {
		if (e.indexOf) return e.indexOf(t);
		for (var n = 0, r = e.length; n < r; n++) if (e[n] === t) return n;
		return -1;
	}
	function B(e) {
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
	function ge(e) {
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
	function _e(e) {
		if (!f || !e || typeof e != "object") return !1;
		try {
			return f.call(e), !0;
		} catch {}
		return !1;
	}
	function ve(e) {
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
	function ye(e) {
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
	function V(e) {
		return !e || typeof e != "object" ? !1 : typeof HTMLElement < "u" && e instanceof HTMLElement || typeof e.nodeName == "string" && typeof e.getAttribute == "function";
	}
	function be(e, t) {
		if (e.length > t.maxStringLength) {
			var n = e.length - t.maxStringLength, r = "... " + n + " more character" + (n > 1 ? "s" : "");
			return be(_.call(e, 0, t.maxStringLength), t) + r;
		}
		var i = ie[t.quoteStyle || "single"];
		return i.lastIndex = 0, P(v.call(v.call(e, i, "\\$1"), /[\x00-\x1f]/g, xe), "single", t);
	}
	function xe(e) {
		var t = e.charCodeAt(0), n = {
			8: "b",
			9: "t",
			10: "n",
			12: "f",
			13: "r"
		}[t];
		return n ? "\\" + n : "\\x" + (t < 16 ? "0" : "") + y.call(t.toString(16));
	}
	function Se(e) {
		return "Object(" + e + ")";
	}
	function Ce(e) {
		return e + " { ? }";
	}
	function H(e, t, n, r) {
		var i = r ? Ee(n, r) : C.call(n, ", ");
		return e + " (" + t + ") {" + i + "}";
	}
	function we(e) {
		for (var t = 0; t < e.length; t++) if (he(e[t], "\n") >= 0) return !1;
		return !0;
	}
	function Te(e, t) {
		var n;
		if (e.indent === "	") n = "	";
		else if (typeof e.indent == "number" && e.indent > 0) n = C.call(Array(e.indent + 1), " ");
		else return null;
		return {
			base: n,
			prev: C.call(Array(t + 1), n)
		};
	}
	function Ee(e, t) {
		if (e.length === 0) return "";
		var n = "\n" + t.prev + t.base;
		return n + C.call(e, "," + n) + "\n" + t.prev;
	}
	function De(e, t) {
		var n = I(e), r = [];
		if (n) {
			r.length = e.length;
			for (var i = 0; i < e.length; i++) r[i] = pe(e, i) ? t(e[i], e) : "";
		}
		var a = typeof ee == "function" ? ee(e) : [], o;
		if (O) {
			o = {};
			for (var s = 0; s < a.length; s++) o["$" + a[s]] = a[s];
		}
		for (var c in e) pe(e, c) && (n && String(Number(c)) === c && c < e.length || O && o["$" + c] instanceof Symbol || (x.call(/[^\w$]/, c) ? r.push(t(c, e) + ": " + t(e[c], e)) : r.push(c + ": " + t(e[c], e))));
		if (typeof ee == "function") for (var l = 0; l < a.length; l++) A.call(e, a[l]) && r.push("[" + t(a[l]) + "]: " + t(e[a[l]], e));
		return r;
	}
})), ao = /* @__PURE__ */ U(((e, t) => {
	var n = io(), r = no(), i = function(e, t, n) {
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
})), oo = /* @__PURE__ */ U(((e, t) => {
	t.exports = Object;
})), so = /* @__PURE__ */ U(((e, t) => {
	t.exports = Error;
})), co = /* @__PURE__ */ U(((e, t) => {
	t.exports = EvalError;
})), lo = /* @__PURE__ */ U(((e, t) => {
	t.exports = RangeError;
})), uo = /* @__PURE__ */ U(((e, t) => {
	t.exports = ReferenceError;
})), fo = /* @__PURE__ */ U(((e, t) => {
	t.exports = SyntaxError;
})), po = /* @__PURE__ */ U(((e, t) => {
	t.exports = URIError;
})), mo = /* @__PURE__ */ U(((e, t) => {
	t.exports = Math.abs;
})), ho = /* @__PURE__ */ U(((e, t) => {
	t.exports = Math.floor;
})), go = /* @__PURE__ */ U(((e, t) => {
	t.exports = Math.max;
})), _o = /* @__PURE__ */ U(((e, t) => {
	t.exports = Math.min;
})), vo = /* @__PURE__ */ U(((e, t) => {
	t.exports = Math.pow;
})), yo = /* @__PURE__ */ U(((e, t) => {
	t.exports = Math.round;
})), bo = /* @__PURE__ */ U(((e, t) => {
	t.exports = Number.isNaN || function(e) {
		return e !== e;
	};
})), xo = /* @__PURE__ */ U(((e, t) => {
	var n = bo();
	t.exports = function(e) {
		return n(e) || e === 0 ? e : e < 0 ? -1 : 1;
	};
})), So = /* @__PURE__ */ U(((e, t) => {
	t.exports = Object.getOwnPropertyDescriptor;
})), Co = /* @__PURE__ */ U(((e, t) => {
	var n = So();
	if (n) try {
		n([], "length");
	} catch {
		n = null;
	}
	t.exports = n;
})), wo = /* @__PURE__ */ U(((e, t) => {
	var n = Object.defineProperty || !1;
	if (n) try {
		n({}, "a", { value: 1 });
	} catch {
		n = !1;
	}
	t.exports = n;
})), To = /* @__PURE__ */ U(((e, t) => {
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
})), Eo = /* @__PURE__ */ U(((e, t) => {
	var n = typeof Symbol < "u" && Symbol, r = To();
	t.exports = function() {
		return typeof n != "function" || typeof Symbol != "function" || typeof n("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : r();
	};
})), Do = /* @__PURE__ */ U(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect.getPrototypeOf || null;
})), Oo = /* @__PURE__ */ U(((e, t) => {
	t.exports = oo().getPrototypeOf || null;
})), ko = /* @__PURE__ */ U(((e, t) => {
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
})), Ao = /* @__PURE__ */ U(((e, t) => {
	var n = ko();
	t.exports = Function.prototype.bind || n;
})), jo = /* @__PURE__ */ U(((e, t) => {
	t.exports = Function.prototype.call;
})), Mo = /* @__PURE__ */ U(((e, t) => {
	t.exports = Function.prototype.apply;
})), No = /* @__PURE__ */ U(((e, t) => {
	t.exports = typeof Reflect < "u" && Reflect && Reflect.apply;
})), Po = /* @__PURE__ */ U(((e, t) => {
	var n = Ao(), r = Mo(), i = jo();
	t.exports = No() || n.call(i, r);
})), Fo = /* @__PURE__ */ U(((e, t) => {
	var n = Ao(), r = no(), i = jo(), a = Po();
	t.exports = function(e) {
		if (e.length < 1 || typeof e[0] != "function") throw new r("a function is required");
		return a(n, i, e);
	};
})), Io = /* @__PURE__ */ U(((e, t) => {
	var n = Fo(), r = Co(), i;
	try {
		i = [].__proto__ === Array.prototype;
	} catch (e) {
		if (!e || typeof e != "object" || !("code" in e) || e.code !== "ERR_PROTO_ACCESS") throw e;
	}
	var a = !!i && r && r(Object.prototype, "__proto__"), o = Object, s = o.getPrototypeOf;
	t.exports = a && typeof a.get == "function" ? n([a.get]) : typeof s == "function" && function(e) {
		return s(e == null ? e : o(e));
	};
})), Lo = /* @__PURE__ */ U(((e, t) => {
	var n = Do(), r = Oo(), i = Io();
	t.exports = n ? function(e) {
		return n(e);
	} : r ? function(e) {
		if (!e || typeof e != "object" && typeof e != "function") throw TypeError("getProto: not an object");
		return r(e);
	} : i ? function(e) {
		return i(e);
	} : null;
})), Ro = /* @__PURE__ */ U(((e, t) => {
	var n = Function.prototype.call, r = Object.prototype.hasOwnProperty;
	t.exports = Ao().call(n, r);
})), zo = /* @__PURE__ */ U(((e, t) => {
	var n, r = oo(), i = so(), a = co(), o = lo(), s = uo(), c = fo(), l = no(), u = po(), d = mo(), f = ho(), p = go(), m = _o(), h = vo(), g = yo(), _ = xo(), v = Function, y = function(e) {
		try {
			return v("\"use strict\"; return (" + e + ").constructor;")();
		} catch {}
	}, b = Co(), x = wo(), S = function() {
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
	}() : S, w = Eo()(), T = Lo(), E = Oo(), ee = Do(), D = Mo(), O = jo(), k = {}, A = typeof Uint8Array > "u" || !T ? n : T(Uint8Array), j = {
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
	}, M = Ao(), N = Ro(), re = M.call(O, Array.prototype.concat), ie = M.call(D, Array.prototype.splice), P = M.call(O, String.prototype.replace), ae = M.call(O, String.prototype.slice), F = M.call(O, RegExp.prototype.exec), I = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, oe = /\\(\\)?/g, L = function(e) {
		var t = ae(e, 0, 1), n = ae(e, -1);
		if (t === "%" && n !== "%") throw new c("invalid intrinsic syntax, expected closing `%`");
		if (n === "%" && t !== "%") throw new c("invalid intrinsic syntax, expected opening `%`");
		var r = [];
		return P(e, I, function(e, t, n, i) {
			r[r.length] = n ? P(i, oe, "$1") : t || e;
		}), r;
	}, se = function(e, t) {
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
		var n = L(e), r = n.length > 0 ? n[0] : "", i = se("%" + r + "%", t), a = i.name, o = i.value, s = !1, u = i.alias;
		u && (r = u[0], ie(n, re([0, 1], u)));
		for (var d = 1, f = !0; d < n.length; d += 1) {
			var p = n[d], m = ae(p, 0, 1), h = ae(p, -1);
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
})), Bo = /* @__PURE__ */ U(((e, t) => {
	var n = zo(), r = Fo(), i = r([n("%String.prototype.indexOf%")]);
	t.exports = function(e, t) {
		var a = n(e, !!t);
		return typeof a == "function" && i(e, ".prototype.") > -1 ? r([a]) : a;
	};
})), Vo = /* @__PURE__ */ U(((e, t) => {
	var n = zo(), r = Bo(), i = io(), a = no(), o = n("%Map%", !0), s = r("Map.prototype.get", !0), c = r("Map.prototype.set", !0), l = r("Map.prototype.has", !0), u = r("Map.prototype.delete", !0), d = r("Map.prototype.size", !0);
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
})), Ho = /* @__PURE__ */ U(((e, t) => {
	var n = zo(), r = Bo(), i = io(), a = Vo(), o = no(), s = n("%WeakMap%", !0), c = r("WeakMap.prototype.get", !0), l = r("WeakMap.prototype.set", !0), u = r("WeakMap.prototype.has", !0), d = r("WeakMap.prototype.delete", !0);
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
})), Uo = /* @__PURE__ */ U(((e, t) => {
	var n = no(), r = io(), i = ao(), a = Vo(), o = Ho() || a || i;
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
})), Wo = /* @__PURE__ */ U(((e, t) => {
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
})), Go = /* @__PURE__ */ U(((e, t) => {
	var n = Wo(), r = Uo(), i = wo(), a = Object.prototype.hasOwnProperty, o = Array.isArray, s = r(), c = function(e, t) {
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
})), Ko = /* @__PURE__ */ U(((e, t) => {
	var n = Uo(), r = Go(), i = Wo(), a = Object.prototype.hasOwnProperty, o = {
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
			var P = ne[ie], ae = typeof P == "object" && P && P.value !== void 0 ? P.value : D[P];
			if (!(d && ae === null)) {
				var F = y && h ? String(P).replace(/\./g, "%2E") : String(P), I = s(D) ? typeof a == "function" ? a(re, F) : re : re + (y ? "." + F : "[" + F + "]");
				T.set(t, k);
				var oe = n();
				oe.set(m, T), l(te, e(ae, I, a, o, c, u, d, h, a === "comma" && C && s(D) ? null : g, _, v, y, b, x, S, C, w, oe, E, ee + 1));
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
})), qo = /* @__PURE__ */ U(((e, t) => {
	var n = Uo(), r = Go(), i = Object.prototype.hasOwnProperty, a = Array.isArray, o = Object.getPrototypeOf, s = String.fromCharCode, c = function(e) {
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
})), Jo = /* @__PURE__ */ Qe((/* @__PURE__ */ U(((e, t) => {
	var n = Ko(), r = qo();
	t.exports = {
		formats: Wo(),
		parse: r,
		stringify: n
	};
})))(), 1);
async function Yo(e) {
	try {
		return [null, await e()];
	} catch (e) {
		return [e, null];
	}
}
Yo.sync = function(e) {
	try {
		return [null, e()];
	} catch (e) {
		return [e, null];
	}
};
var Xo = class {
	static __container_entry_key = "ToastService";
	success(e, t) {
		console.log("Success:", e, t);
	}
	error(e, t) {
		console.error("Error:", e, t);
	}
}, Zo = tt.proxy(Xo), Qo = class {
	static __container_entry_key = "FetchService";
	async handleError(e) {
		if (e.headers.get("Content-Type")?.includes("json")) {
			let t = await e.json().catch(() => ({ message: $t("Internal Server Error") }));
			return t.message && Zo.error(t.message), t;
		}
		return Zo.error($t("Internal Server Error")), { message: $t("Internal Server Error") };
	}
	buildUrl(e, t) {
		if (!t) return e;
		let n = Jo.default.stringify(t, { arrayFormat: "brackets" });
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
		return Yo(() => this.fetch(e, t));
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
}, $o = tt.proxy(Qo), es = /* @__PURE__ */ Xe({
	BASE64_REGEX: () => Gs,
	BIC_REGEX: () => Ks,
	CUID2_REGEX: () => qs,
	DECIMAL_REGEX: () => Js,
	DIGITS_REGEX: () => Ys,
	DOMAIN_REGEX: () => Xs,
	EMAIL_REGEX: () => Zs,
	EMOJI_REGEX: () => Qs,
	HEXADECIMAL_REGEX: () => $s,
	HEX_COLOR_REGEX: () => ec,
	IMEI_REGEX: () => tc,
	IPV4_REGEX: () => nc,
	IPV6_REGEX: () => rc,
	IP_REGEX: () => ic,
	ISO_DATE_REGEX: () => ac,
	ISO_DATE_TIME_REGEX: () => oc,
	ISO_DATE_TIME_SECOND_REGEX: () => sc,
	ISO_TIMESTAMP_REGEX: () => uc,
	ISO_TIME_REGEX: () => cc,
	ISO_TIME_SECOND_REGEX: () => lc,
	ISO_WEEK_REGEX: () => dc,
	ISRC_REGEX: () => pc,
	JWS_COMPACT_REGEX: () => fc,
	KSUID_REGEX: () => mc,
	MAC48_REGEX: () => hc,
	MAC64_REGEX: () => gc,
	MAC_REGEX: () => _c,
	NANO_ID_REGEX: () => vc,
	OCTAL_REGEX: () => yc,
	RFC_EMAIL_REGEX: () => bc,
	SLUG_REGEX: () => xc,
	ULID_REGEX: () => Sc,
	UUID_REGEX: () => Cc,
	ValiError: () => Bs,
	_addIssue: () => G,
	_cloneDataset: () => ys,
	_formatCase: () => bs,
	_getByteCount: () => Ss,
	_getCodePointCount: () => Cs,
	_getGraphemeCount: () => Ts,
	_getLastMetadata: () => Es,
	_getWordCount: () => Os,
	_isLuhnAlgo: () => As,
	_isSameValueZero: () => js,
	_isValidObjectKey: () => Ms,
	_isValueMatch: () => Ns,
	_joinExpects: () => Ps,
	_standardSchema: () => K,
	_stringify: () => vs,
	any: () => Ad,
	args: () => Hs,
	argsAsync: () => Us,
	array: () => jd,
	arrayAsync: () => Md,
	assert: () => ld,
	awaitAsync: () => Ws,
	base64: () => wc,
	bic: () => Tc,
	bigint: () => Nd,
	blob: () => Pd,
	boolean: () => Fd,
	brand: () => Ec,
	bytes: () => Dc,
	cache: () => dd,
	cacheAsync: () => fd,
	check: () => Oc,
	checkAsync: () => kc,
	checkItems: () => Ac,
	checkItemsAsync: () => jc,
	codePoints: () => Mc,
	config: () => pd,
	creditCard: () => Ic,
	cuid2: () => Lc,
	custom: () => Id,
	customAsync: () => Ld,
	date: () => Rd,
	decimal: () => Rc,
	deleteGlobalConfig: () => as,
	deleteGlobalMessage: () => ls,
	deleteSchemaMessage: () => ps,
	deleteSpecificMessage: () => _s,
	description: () => zc,
	digits: () => Bc,
	domain: () => Vc,
	email: () => Hc,
	emoji: () => Uc,
	empty: () => Wc,
	endsWith: () => Gc,
	entries: () => Kc,
	entriesFromList: () => Fs,
	entriesFromObjects: () => Is,
	enum: () => zd,
	enum_: () => zd,
	everyItem: () => qc,
	exactOptional: () => Bd,
	exactOptionalAsync: () => Vd,
	examples: () => Jc,
	excludes: () => Yc,
	fallback: () => hd,
	fallbackAsync: () => gd,
	file: () => Hd,
	filterItems: () => Xc,
	findItem: () => Zc,
	finite: () => Qc,
	flatten: () => _d,
	flavor: () => $c,
	forward: () => vd,
	forwardAsync: () => yd,
	function: () => Ud,
	function_: () => Ud,
	getDefault: () => bd,
	getDefaults: () => xd,
	getDefaultsAsync: () => Sd,
	getDescription: () => Cd,
	getDotPath: () => Ls,
	getExamples: () => wd,
	getFallback: () => md,
	getFallbacks: () => Td,
	getFallbacksAsync: () => Ed,
	getGlobalConfig: () => is,
	getGlobalMessage: () => cs,
	getMetadata: () => Dd,
	getSchemaMessage: () => fs,
	getSpecificMessage: () => gs,
	getTitle: () => Od,
	graphemes: () => el,
	gtValue: () => tl,
	guard: () => nl,
	hash: () => il,
	hexColor: () => ol,
	hexadecimal: () => al,
	imei: () => sl,
	includes: () => cl,
	instance: () => Wd,
	integer: () => ll,
	intersect: () => Kd,
	intersectAsync: () => qd,
	ip: () => ul,
	ipv4: () => dl,
	ipv6: () => fl,
	is: () => kd,
	isOfKind: () => Rs,
	isOfType: () => zs,
	isValiError: () => Vs,
	isbn: () => vl,
	isoDate: () => bl,
	isoDateTime: () => xl,
	isoDateTimeSecond: () => Sl,
	isoTime: () => Cl,
	isoTimeSecond: () => wl,
	isoTimestamp: () => Tl,
	isoWeek: () => El,
	isrc: () => yl,
	jwsCompact: () => Dl,
	keyof: () => Xf,
	ksuid: () => Ol,
	lazy: () => Jd,
	lazyAsync: () => Yd,
	length: () => kl,
	literal: () => Xd,
	looseObject: () => Zd,
	looseObjectAsync: () => Qd,
	looseTuple: () => $d,
	looseTupleAsync: () => ef,
	ltValue: () => Al,
	mac: () => jl,
	mac48: () => Ml,
	mac64: () => Nl,
	map: () => tf,
	mapAsync: () => nf,
	mapItems: () => Pl,
	maxBytes: () => Fl,
	maxCodePoints: () => Il,
	maxEntries: () => Ll,
	maxGraphemes: () => Rl,
	maxLength: () => zl,
	maxSize: () => Bl,
	maxValue: () => Vl,
	maxWords: () => Hl,
	message: () => Zf,
	metadata: () => Ul,
	mimeType: () => Wl,
	minBytes: () => Gl,
	minCodePoints: () => Kl,
	minEntries: () => ql,
	minGraphemes: () => Jl,
	minLength: () => Yl,
	minSize: () => Xl,
	minValue: () => Zl,
	minWords: () => Ql,
	multipleOf: () => $l,
	nan: () => rf,
	nanoid: () => eu,
	never: () => af,
	nonEmpty: () => tu,
	nonNullable: () => of,
	nonNullableAsync: () => sf,
	nonNullish: () => cf,
	nonNullishAsync: () => lf,
	nonOptional: () => uf,
	nonOptionalAsync: () => df,
	normalize: () => nu,
	notBytes: () => ru,
	notCodePoints: () => iu,
	notEntries: () => au,
	notGraphemes: () => ou,
	notLength: () => su,
	notSize: () => cu,
	notValue: () => lu,
	notValues: () => uu,
	notWords: () => du,
	null: () => ff,
	null_: () => ff,
	nullable: () => pf,
	nullableAsync: () => mf,
	nullish: () => hf,
	nullishAsync: () => gf,
	number: () => _f,
	object: () => vf,
	objectAsync: () => yf,
	objectWithRest: () => bf,
	objectWithRestAsync: () => xf,
	octal: () => fu,
	omit: () => Qf,
	optional: () => Sf,
	optionalAsync: () => Cf,
	parse: () => $f,
	parseAsync: () => ep,
	parseBoolean: () => hu,
	parseJson: () => gu,
	parser: () => tp,
	parserAsync: () => np,
	partial: () => rp,
	partialAsync: () => ip,
	partialCheck: () => vu,
	partialCheckAsync: () => yu,
	pick: () => ap,
	picklist: () => wf,
	pipe: () => op,
	pipeAsync: () => sp,
	promise: () => Tf,
	rawCheck: () => bu,
	rawCheckAsync: () => xu,
	rawTransform: () => Su,
	rawTransformAsync: () => Cu,
	readonly: () => wu,
	record: () => Ef,
	recordAsync: () => Df,
	reduceItems: () => Tu,
	regex: () => Eu,
	required: () => cp,
	requiredAsync: () => lp,
	returns: () => Du,
	returnsAsync: () => Ou,
	rfcEmail: () => ku,
	safeInteger: () => Au,
	safeParse: () => up,
	safeParseAsync: () => dp,
	safeParser: () => fp,
	safeParserAsync: () => pp,
	set: () => Of,
	setAsync: () => kf,
	setGlobalConfig: () => rs,
	setGlobalMessage: () => ss,
	setSchemaMessage: () => ds,
	setSpecificMessage: () => hs,
	size: () => ju,
	slug: () => Mu,
	someItem: () => Nu,
	sortItems: () => Pu,
	startsWith: () => Fu,
	strictObject: () => Af,
	strictObjectAsync: () => jf,
	strictTuple: () => Mf,
	strictTupleAsync: () => Nf,
	string: () => Pf,
	stringifyJson: () => Iu,
	summarize: () => mp,
	symbol: () => Ff,
	title: () => Lu,
	toBigint: () => Ru,
	toBoolean: () => zu,
	toCamelCase: () => Bu,
	toDate: () => Vu,
	toKebabCase: () => Hu,
	toLowerCase: () => Uu,
	toMaxValue: () => Wu,
	toMinValue: () => Gu,
	toNumber: () => Ku,
	toPascalCase: () => qu,
	toSnakeCase: () => Ju,
	toString: () => Yu,
	toUpperCase: () => Xu,
	transform: () => Zu,
	transformAsync: () => Qu,
	trim: () => $u,
	trimEnd: () => ed,
	trimStart: () => td,
	tuple: () => If,
	tupleAsync: () => Lf,
	tupleWithRest: () => Rf,
	tupleWithRestAsync: () => zf,
	ulid: () => nd,
	undefined: () => Bf,
	undefined_: () => Bf,
	undefinedable: () => Vf,
	undefinedableAsync: () => Hf,
	union: () => Wf,
	unionAsync: () => Gf,
	unknown: () => Kf,
	unwrap: () => hp,
	url: () => rd,
	uuid: () => id,
	value: () => ad,
	values: () => od,
	variant: () => qf,
	variantAsync: () => Jf,
	void: () => Yf,
	void_: () => Yf,
	words: () => sd
}), ts, ns = {
	lang: void 0,
	message: void 0,
	abortEarly: void 0,
	abortPipeEarly: void 0
};
function rs(e) {
	ts = {
		...ts,
		...e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function is(e) {
	return !e && !ts ? ns : {
		lang: e?.lang ?? ts?.lang,
		message: e?.message,
		abortEarly: e?.abortEarly ?? ts?.abortEarly,
		abortPipeEarly: e?.abortPipeEarly ?? ts?.abortPipeEarly
	};
}
function as() {
	ts = void 0;
}
var os;
function ss(e, t) {
	os ||= /* @__PURE__ */ new Map(), os.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function cs(e) {
	return os?.get(e);
}
function ls(e) {
	os?.delete(e);
}
var us;
function ds(e, t) {
	us ||= /* @__PURE__ */ new Map(), us.set(t, e);
}
/* @__NO_SIDE_EFFECTS__ */
function fs(e) {
	return us?.get(e);
}
function ps(e) {
	us?.delete(e);
}
var ms;
function hs(e, t, n) {
	ms ||= /* @__PURE__ */ new Map(), ms.get(e) || ms.set(e, /* @__PURE__ */ new Map()), ms.get(e).set(n, t);
}
/* @__NO_SIDE_EFFECTS__ */
function gs(e, t) {
	return ms?.get(e)?.get(t);
}
function _s(e, t) {
	ms?.get(e)?.delete(t);
}
/* @__NO_SIDE_EFFECTS__ */
function vs(e) {
	let t = typeof e;
	return t === "string" ? `"${e}"` : t === "number" || t === "bigint" || t === "boolean" ? `${e}` : t === "object" || t === "function" ? (e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null" : t;
}
function G(e, t, n, r, i) {
	let a = i && "input" in i ? i.input : n.value, o = i?.expected ?? e.expects ?? null, s = i?.received ?? /* @__PURE__ */ vs(a), c = {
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
	}, l = e.kind === "schema", u = i?.message ?? e.message ?? /* @__PURE__ */ gs(e.reference, c.lang) ?? (l ? /* @__PURE__ */ fs(c.lang) : null) ?? r.message ?? /* @__PURE__ */ cs(c.lang);
	u !== void 0 && (c.message = typeof u == "function" ? u(c) : u), l && (n.typed = !1), n.issues ? n.issues.push(c) : n.issues = [c];
}
/* @__NO_SIDE_EFFECTS__ */
function ys(e) {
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
function bs(e, t, n, r) {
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
var xs;
/* @__NO_SIDE_EFFECTS__ */
function Ss(e) {
	return xs ||= new TextEncoder(), xs.encode(e).length;
}
/* @__NO_SIDE_EFFECTS__ */
function Cs(e) {
	let t = e.length, n = e.length - 1;
	for (let r = 0; r < n;) e.codePointAt(r) <= 65535 ? r++ : (r += 2, t--);
	return t;
}
var ws;
/* @__NO_SIDE_EFFECTS__ */
function Ts(e) {
	ws ||= new Intl.Segmenter();
	let t = ws.segment(e), n = 0;
	for (let e of t) n++;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function Es(e, t) {
	if ("pipe" in e) {
		let n = [];
		for (let r = e.pipe.length - 1; r >= 0; r--) {
			let i = e.pipe[r];
			if (i.kind === "schema" && "pipe" in i) n.push(i);
			else if (i.kind === "metadata" && i.type === t) return i[t];
		}
		for (let e of n) {
			let n = /* @__PURE__ */ Es(e, t);
			if (n !== void 0) return n;
		}
	}
}
var Ds;
/* @__NO_SIDE_EFFECTS__ */
function Os(e, t) {
	Ds ||= /* @__PURE__ */ new Map();
	let n = String(e), r = Ds.get(n);
	r || (r = new Intl.Segmenter(e, { granularity: "word" }), Ds.set(n, r));
	let i = r.segment(t), a = 0;
	for (let e of i) e.isWordLike && a++;
	return a;
}
var ks = /\D/gu;
/* @__NO_SIDE_EFFECTS__ */
function As(e) {
	let t = e.replace(ks, ""), n = t.length, r = 1, i = 0;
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
function js(e, t) {
	return e === t || Number.isNaN(e) && Number.isNaN(t);
}
/* @__NO_SIDE_EFFECTS__ */
function Ms(e, t) {
	return Object.prototype.hasOwnProperty.call(e, t) && t !== "__proto__" && t !== "prototype" && t !== "constructor";
}
/* @__NO_SIDE_EFFECTS__ */
function Ns(e, t) {
	return Number.isNaN(e) && Number.isNaN(t) || e <= t && e >= t;
}
/* @__NO_SIDE_EFFECTS__ */
function Ps(e, t) {
	let n = [...new Set(e)];
	return n.length > 1 ? `(${n.join(` ${t} `)})` : n[0] ?? "never";
}
function K(e) {
	return e["~standard"] = {
		version: 1,
		vendor: "valibot",
		validate: (t) => e["~run"]({ value: t }, /* @__PURE__ */ is())
	}, e;
}
/* @__NO_SIDE_EFFECTS__ */
function Fs(e, t) {
	let n = {};
	for (let r of e) n[r] = t;
	return n;
}
/* @__NO_SIDE_EFFECTS__ */
function Is(e) {
	let t = {};
	for (let n of e) Object.assign(t, n.entries);
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function Ls(e) {
	if (e.path) {
		let t = "";
		for (let n of e.path) if (typeof n.key == "string" || typeof n.key == "number") t += t ? `.${n.key}` : n.key;
		else return null;
		return t;
	}
	return null;
}
/* @__NO_SIDE_EFFECTS__ */
function Rs(e, t) {
	return t.kind === e;
}
/* @__NO_SIDE_EFFECTS__ */
function zs(e, t) {
	return t.type === e;
}
var Bs = class extends Error {
	constructor(e) {
		super(e[0].message), this.name = "ValiError", this.issues = e;
	}
};
/* @__NO_SIDE_EFFECTS__ */
function Vs(e) {
	return e instanceof Bs;
}
/* @__NO_SIDE_EFFECTS__ */
function Hs(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: Hs,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: e }, t);
				if (r.issues) throw new Bs(r.issues);
				return n(...r.value);
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Us(e) {
	return {
		kind: "transformation",
		type: "args",
		reference: Us,
		async: !1,
		schema: e,
		"~run"(t, n) {
			let r = t.value;
			return t.value = async (...t) => {
				let i = await e["~run"]({ value: t }, n);
				if (i.issues) throw new Bs(i.issues);
				return r(...i.value);
			}, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ws() {
	return {
		kind: "transformation",
		type: "await",
		reference: Ws,
		async: !0,
		async "~run"(e) {
			return e.value = await e.value, e;
		}
	};
}
var Gs = /^(?:[\da-z+/]{4})*(?:[\da-z+/]{2}==|[\da-z+/]{3}=)?$/iu, Ks = /^[A-Z]{6}(?!00)[\dA-Z]{2}(?:[\dA-Z]{3})?$/u, qs = /^[a-z][\da-z]*$/u, Js = /^[+-]?(?:\d*\.)?\d+$/u, Ys = /^\d+$/u, Xs = /^(?=.{1,253}$)(?:(?![Xx][Nn]--)[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/u, Zs = /^[\w+-]+(?:\.[\w+-]+)*@[\da-zA-Z]+(?:[.-][\da-zA-Z]+)*\.[a-zA-Z]{2,}$/u, Qs = /^(?:[\u{1F1E6}-\u{1F1FF}]{2}|\u{1F3F4}[\u{E0061}-\u{E007A}]{2}[\u{E0030}-\u{E0039}\u{E0061}-\u{E007A}]{1,3}\u{E007F}|(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation})(?:\u200D(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|(?![\p{Emoji_Modifier_Base}\u{1F1E6}-\u{1F1FF}])\p{Emoji_Presentation}))*)+$/u, $s = /^(?:0[hx])?[\da-fA-F]+$/u, ec = /^#(?:[\da-fA-F]{3,4}|[\da-fA-F]{6}|[\da-fA-F]{8})$/u, tc = /^\d{15}$|^\d{2}-\d{6}-\d{6}-\d$/u, nc = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$/u, rc = /^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, ic = /^(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])(?:\.(?:(?:[1-9]|1\d|2[0-4])?\d|25[0-5])){3}$|^(?:(?:[\da-f]{1,4}:){7}[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,7}:|(?:[\da-f]{1,4}:){1,6}:[\da-f]{1,4}|(?:[\da-f]{1,4}:){1,5}(?::[\da-f]{1,4}){1,2}|(?:[\da-f]{1,4}:){1,4}(?::[\da-f]{1,4}){1,3}|(?:[\da-f]{1,4}:){1,3}(?::[\da-f]{1,4}){1,4}|(?:[\da-f]{1,4}:){1,2}(?::[\da-f]{1,4}){1,5}|[\da-f]{1,4}:(?::[\da-f]{1,4}){1,6}|:(?:(?::[\da-f]{1,4}){1,7}|:)|fe80:(?::[\da-f]{0,4}){0,4}%[\da-z]+|::(?:f{4}(?::0{1,4})?:)?(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d)|(?:[\da-f]{1,4}:){1,4}:(?:(?:25[0-5]|(?:2[0-4]|1?\d)?\d)\.){3}(?:25[0-5]|(?:2[0-4]|1?\d)?\d))$/iu, ac = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])$/u, oc = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3]):[0-5]\d$/u, sc = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, cc = /^(?:0\d|1\d|2[0-3]):[0-5]\d$/u, lc = /^(?:0\d|1\d|2[0-3])(?::[0-5]\d){2}$/u, uc = /^\d{4}-(?:0[1-9]|1[0-2])-(?:[12]\d|0[1-9]|3[01])[T ](?:0\d|1\d|2[0-3])(?::[0-5]\d){2}(?:\.\d{1,9})?(?:Z| ?[+-](?:0\d|1\d|2[0-3])(?::?[0-5]\d)?)$/u, dc = /^\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])$/u, fc = /^(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?\.(?:[\w-]{2,3}|(?:[\w-]{4})+(?:[\w-]{2,3})?)?$/u, pc = /^(?:[A-Z]{2}[A-Z\d]{3}\d{7}|[A-Z]{2}-[A-Z\d]{3}-\d{2}-\d{5})$/u, mc = /^[a-zA-Z0-9]{27}$/u, hc = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$/u, gc = /^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, _c = /^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){5}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){2}[\da-fA-F]{4}$|^(?:[\da-fA-F]{2}:){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{2}-){7}[\da-fA-F]{2}$|^(?:[\da-fA-F]{4}\.){3}[\da-fA-F]{4}$|^(?:[\da-fA-F]{4}:){3}[\da-fA-F]{4}$/u, vc = /^[\w-]+$/u, yc = /^(?:0o)?[0-7]+$/u, bc = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, xc = /^[\da-z]+(?:[-_][\da-z]+)*$/u, Sc = /^[0-7][\da-hjkmnp-tv-zA-HJKMNP-TV-Z]{25}$/u, Cc = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/iu;
/* @__NO_SIDE_EFFECTS__ */
function wc(e) {
	return {
		kind: "validation",
		type: "base64",
		reference: wc,
		async: !1,
		expects: null,
		requirement: Gs,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "Base64", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Tc(e) {
	return {
		kind: "validation",
		type: "bic",
		reference: Tc,
		async: !1,
		expects: null,
		requirement: Ks,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "BIC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ec(e) {
	return {
		kind: "transformation",
		type: "brand",
		reference: Ec,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Dc(e, t) {
	return {
		kind: "validation",
		type: "bytes",
		reference: Dc,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Ss(e.value);
				n !== this.requirement && G(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Oc(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: Oc,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && G(this, "input", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function kc(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: kc,
		async: !0,
		expects: null,
		requirement: e,
		message: t,
		async "~run"(e, t) {
			return e.typed && !await this.requirement(e.value) && G(this, "input", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ac(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: Ac,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) for (let n = 0; n < e.value.length; n++) {
				let r = e.value[n];
				this.requirement(r, n, e.value) || G(this, "item", e, t, {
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
function jc(e, t) {
	return {
		kind: "validation",
		type: "check_items",
		reference: jc,
		async: !0,
		expects: null,
		requirement: e,
		message: t,
		async "~run"(e, t) {
			if (e.typed) {
				let n = await Promise.all(e.value.map(this.requirement));
				for (let r = 0; r < e.value.length; r++) if (!n[r]) {
					let n = e.value[r];
					G(this, "item", e, t, {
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
function Mc(e, t) {
	return {
		kind: "validation",
		type: "code_points",
		reference: Mc,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Cs(e.value);
				n !== this.requirement && G(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var Nc = /^(?:\d{13,19}|\d{4}(?: \d{3,6}){2,4}|\d{4}(?:-\d{3,6}){2,4})$/u, Pc = /[- ]/gu, Fc = [
	/^3[47]\d{13}$/u,
	/^3(?:0[0-5]|[68]\d)\d{11,13}$/u,
	/^6(?:011|5\d{2})\d{12,15}$/u,
	/^(?:2131|1800|35\d{3})\d{11}$/u,
	/^(?:5[1-5]\d{2}|222\d|22[3-9]\d|2[3-6]\d{2}|27[01]\d|2720)\d{12}$/u,
	/^(?:6[27]\d{14,17}|81\d{14,17})$/u,
	/^4\d{12}(?:\d{3,6})?$/u
];
/* @__NO_SIDE_EFFECTS__ */
function Ic(e) {
	return {
		kind: "validation",
		type: "credit_card",
		reference: Ic,
		async: !1,
		expects: null,
		requirement(e) {
			let t;
			return Nc.test(e) && (t = e.replace(Pc, "")) && Fc.some((e) => e.test(t)) && /* @__PURE__ */ As(t);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && G(this, "credit card", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Lc(e) {
	return {
		kind: "validation",
		type: "cuid2",
		reference: Lc,
		async: !1,
		expects: null,
		requirement: qs,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "Cuid2", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Rc(e) {
	return {
		kind: "validation",
		type: "decimal",
		reference: Rc,
		async: !1,
		expects: null,
		requirement: Js,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "decimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zc(e) {
	return {
		kind: "metadata",
		type: "description",
		reference: zc,
		description: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bc(e) {
	return {
		kind: "validation",
		type: "digits",
		reference: Bc,
		async: !1,
		expects: null,
		requirement: Ys,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "digits", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vc(e) {
	return {
		kind: "validation",
		type: "domain",
		reference: Vc,
		expects: null,
		async: !1,
		requirement: Xs,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "domain", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hc(e) {
	return {
		kind: "validation",
		type: "email",
		reference: Hc,
		expects: null,
		async: !1,
		requirement: Zs,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Uc(e) {
	return {
		kind: "validation",
		type: "emoji",
		reference: Uc,
		async: !1,
		expects: null,
		requirement: Qs,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "emoji", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wc(e) {
	return {
		kind: "validation",
		type: "empty",
		reference: Wc,
		async: !1,
		expects: "0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length > 0 && G(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Gc(e, t) {
	return {
		kind: "validation",
		type: "ends_with",
		reference: Gc,
		async: !1,
		expects: `"${e}"`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.endsWith(this.requirement) && G(this, "end", e, t, { received: `"${e.value.slice(-this.requirement.length)}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Kc(e, t) {
	return {
		kind: "validation",
		type: "entries",
		reference: Kc,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n !== this.requirement && G(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qc(e, t) {
	return {
		kind: "validation",
		type: "every_item",
		reference: qc,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.every(this.requirement) && G(this, "item", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Jc(e) {
	return {
		kind: "metadata",
		type: "examples",
		reference: Jc,
		examples: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yc(e, t) {
	let n = /* @__PURE__ */ vs(e);
	return {
		kind: "validation",
		type: "excludes",
		reference: Yc,
		async: !1,
		expects: `!${n}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.includes(this.requirement) && G(this, "content", e, t, { received: n }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xc(e) {
	return {
		kind: "transformation",
		type: "filter_items",
		reference: Xc,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.filter(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zc(e) {
	return {
		kind: "transformation",
		type: "find_item",
		reference: Zc,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.find(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qc(e) {
	return {
		kind: "validation",
		type: "finite",
		reference: Qc,
		async: !1,
		expects: null,
		requirement: Number.isFinite,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && G(this, "finite", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $c(e) {
	return {
		kind: "transformation",
		type: "flavor",
		reference: $c,
		async: !1,
		name: e,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function el(e, t) {
	return {
		kind: "validation",
		type: "graphemes",
		reference: el,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Ts(e.value);
				n !== this.requirement && G(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function tl(e, t) {
	return {
		kind: "validation",
		type: "gt_value",
		reference: tl,
		async: !1,
		expects: `>${e instanceof Date ? e.toJSON() : /* @__PURE__ */ vs(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value > this.requirement) && G(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ vs(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function nl(e, t) {
	return {
		kind: "transformation",
		type: "guard",
		reference: nl,
		async: !1,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && (G(this, "input", e, t), e.typed = !1), e;
		}
	};
}
var rl = {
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
function il(e, t) {
	return {
		kind: "validation",
		type: "hash",
		reference: il,
		expects: null,
		async: !1,
		requirement: RegExp(e.map((e) => `^[a-fA-F0-9]{${rl[e]}}$`).join("|"), "u"),
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "hash", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function al(e) {
	return {
		kind: "validation",
		type: "hexadecimal",
		reference: al,
		async: !1,
		expects: null,
		requirement: $s,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "hexadecimal", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ol(e) {
	return {
		kind: "validation",
		type: "hex_color",
		reference: ol,
		async: !1,
		expects: null,
		requirement: ec,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "hex color", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function sl(e) {
	return {
		kind: "validation",
		type: "imei",
		reference: sl,
		async: !1,
		expects: null,
		requirement(e) {
			return tc.test(e) && /* @__PURE__ */ As(e);
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && G(this, "IMEI", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function cl(e, t) {
	let n = /* @__PURE__ */ vs(e);
	return {
		kind: "validation",
		type: "includes",
		reference: cl,
		async: !1,
		expects: n,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.includes(this.requirement) && G(this, "content", e, t, { received: `!${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ll(e) {
	return {
		kind: "validation",
		type: "integer",
		reference: ll,
		async: !1,
		expects: null,
		requirement: Number.isInteger,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && G(this, "integer", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ul(e) {
	return {
		kind: "validation",
		type: "ip",
		reference: ul,
		async: !1,
		expects: null,
		requirement: ic,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "IP", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function dl(e) {
	return {
		kind: "validation",
		type: "ipv4",
		reference: dl,
		async: !1,
		expects: null,
		requirement: nc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "IPv4", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function fl(e) {
	return {
		kind: "validation",
		type: "ipv6",
		reference: fl,
		async: !1,
		expects: null,
		requirement: rc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "IPv6", e, t), e;
		}
	};
}
function pl(e) {
	let t = e.split("").map((e) => e === "X" ? 10 : parseInt(e)), n = 0;
	for (let e = 0; e < 10; e++) n += t[e] * (10 - e);
	return n % 11 == 0;
}
function ml(e) {
	let t = e.split("").map((e) => parseInt(e)), n = 0;
	for (let e = 0; e < 13; e++) n += t[e] * (e % 2 == 0 ? 1 : 3);
	return n % 10 == 0;
}
var hl = /[- ]/gu, gl = /^\d{9}[\dX]$/u, _l = /^\d{13}$/u;
/* @__NO_SIDE_EFFECTS__ */
function vl(e) {
	return {
		kind: "validation",
		type: "isbn",
		reference: vl,
		async: !1,
		expects: null,
		requirement(e) {
			let t = e.replace(hl, "");
			return gl.test(t) ? pl(t) : _l.test(t) ? ml(t) : !1;
		},
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && G(this, "ISBN", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function yl(e) {
	return {
		kind: "validation",
		type: "isrc",
		reference: yl,
		async: !1,
		expects: null,
		requirement: pc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "ISRC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function bl(e) {
	return {
		kind: "validation",
		type: "iso_date",
		reference: bl,
		async: !1,
		expects: null,
		requirement: ac,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "date", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xl(e) {
	return {
		kind: "validation",
		type: "iso_date_time",
		reference: xl,
		async: !1,
		expects: null,
		requirement: oc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "date-time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Sl(e) {
	return {
		kind: "validation",
		type: "iso_date_time_second",
		reference: Sl,
		async: !1,
		expects: null,
		requirement: sc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "date-time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Cl(e) {
	return {
		kind: "validation",
		type: "iso_time",
		reference: Cl,
		async: !1,
		expects: null,
		requirement: cc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "time", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wl(e) {
	return {
		kind: "validation",
		type: "iso_time_second",
		reference: wl,
		async: !1,
		expects: null,
		requirement: lc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "time-second", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Tl(e) {
	return {
		kind: "validation",
		type: "iso_timestamp",
		reference: Tl,
		async: !1,
		expects: null,
		requirement: uc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "timestamp", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function El(e) {
	return {
		kind: "validation",
		type: "iso_week",
		reference: El,
		async: !1,
		expects: null,
		requirement: dc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "week", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Dl(e) {
	return {
		kind: "validation",
		type: "jws_compact",
		reference: Dl,
		async: !1,
		expects: null,
		requirement: fc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "JWS compact", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ol(e) {
	return {
		kind: "validation",
		type: "ksuid",
		reference: Ol,
		async: !1,
		expects: null,
		requirement: mc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "KSUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function kl(e, t) {
	return {
		kind: "validation",
		type: "length",
		reference: kl,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length !== this.requirement && G(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Al(e, t) {
	return {
		kind: "validation",
		type: "lt_value",
		reference: Al,
		async: !1,
		expects: `<${e instanceof Date ? e.toJSON() : /* @__PURE__ */ vs(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value < this.requirement) && G(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ vs(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function jl(e) {
	return {
		kind: "validation",
		type: "mac",
		reference: jl,
		async: !1,
		expects: null,
		requirement: _c,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ml(e) {
	return {
		kind: "validation",
		type: "mac48",
		reference: Ml,
		async: !1,
		expects: null,
		requirement: hc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "48-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Nl(e) {
	return {
		kind: "validation",
		type: "mac64",
		reference: Nl,
		async: !1,
		expects: null,
		requirement: gc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "64-bit MAC", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Pl(e) {
	return {
		kind: "transformation",
		type: "map_items",
		reference: Pl,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.map(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Fl(e, t) {
	return {
		kind: "validation",
		type: "max_bytes",
		reference: Fl,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Ss(e.value);
				n > this.requirement && G(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Il(e, t) {
	return {
		kind: "validation",
		type: "max_code_points",
		reference: Il,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Cs(e.value);
				n > this.requirement && G(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ll(e, t) {
	return {
		kind: "validation",
		type: "max_entries",
		reference: Ll,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n > this.requirement && G(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Rl(e, t) {
	return {
		kind: "validation",
		type: "max_graphemes",
		reference: Rl,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Ts(e.value);
				n > this.requirement && G(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zl(e, t) {
	return {
		kind: "validation",
		type: "max_length",
		reference: zl,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length > this.requirement && G(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bl(e, t) {
	return {
		kind: "validation",
		type: "max_size",
		reference: Bl,
		async: !1,
		expects: `<=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size > this.requirement && G(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vl(e, t) {
	return {
		kind: "validation",
		type: "max_value",
		reference: Vl,
		async: !1,
		expects: `<=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ vs(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value <= this.requirement) && G(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ vs(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hl(e, t, n) {
	return {
		kind: "validation",
		type: "max_words",
		reference: Hl,
		async: !1,
		expects: `<=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Os(this.locales, e.value);
				n > this.requirement && G(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ul(e) {
	return {
		kind: "metadata",
		type: "metadata",
		reference: Ul,
		metadata: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wl(e, t) {
	return {
		kind: "validation",
		type: "mime_type",
		reference: Wl,
		async: !1,
		expects: /* @__PURE__ */ Ps(e.map((e) => `"${e}"`), "|"),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.includes(e.value.type) && G(this, "MIME type", e, t, { received: `"${e.value.type}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Gl(e, t) {
	return {
		kind: "validation",
		type: "min_bytes",
		reference: Gl,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Ss(e.value);
				n < this.requirement && G(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Kl(e, t) {
	return {
		kind: "validation",
		type: "min_code_points",
		reference: Kl,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Cs(e.value);
				n < this.requirement && G(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ql(e, t) {
	return {
		kind: "validation",
		type: "min_entries",
		reference: ql,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n < this.requirement && G(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Jl(e, t) {
	return {
		kind: "validation",
		type: "min_graphemes",
		reference: Jl,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Ts(e.value);
				n < this.requirement && G(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yl(e, t) {
	return {
		kind: "validation",
		type: "min_length",
		reference: Yl,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length < this.requirement && G(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xl(e, t) {
	return {
		kind: "validation",
		type: "min_size",
		reference: Xl,
		async: !1,
		expects: `>=${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size < this.requirement && G(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zl(e, t) {
	return {
		kind: "validation",
		type: "min_value",
		reference: Zl,
		async: !1,
		expects: `>=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ vs(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value >= this.requirement) && G(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ vs(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ql(e, t, n) {
	return {
		kind: "validation",
		type: "min_words",
		reference: Ql,
		async: !1,
		expects: `>=${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Os(this.locales, e.value);
				n < this.requirement && G(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $l(e, t) {
	return {
		kind: "validation",
		type: "multiple_of",
		reference: $l,
		async: !1,
		expects: `%${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value % this.requirement != 0 && G(this, "multiple", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function eu(e) {
	return {
		kind: "validation",
		type: "nanoid",
		reference: eu,
		async: !1,
		expects: null,
		requirement: vc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "Nano ID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function tu(e) {
	return {
		kind: "validation",
		type: "non_empty",
		reference: tu,
		async: !1,
		expects: "!0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length === 0 && G(this, "length", e, t, { received: "0" }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function nu(e) {
	return {
		kind: "transformation",
		type: "normalize",
		reference: nu,
		async: !1,
		form: e,
		"~run"(e) {
			return e.value = e.value.normalize(this.form), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ru(e, t) {
	return {
		kind: "validation",
		type: "not_bytes",
		reference: ru,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Ss(e.value);
				n === this.requirement && G(this, "bytes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function iu(e, t) {
	return {
		kind: "validation",
		type: "not_code_points",
		reference: iu,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Cs(e.value);
				n === this.requirement && G(this, "code points", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function au(e, t) {
	return {
		kind: "validation",
		type: "not_entries",
		reference: au,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (!e.typed) return e;
			let n = Object.keys(e.value).length;
			return e.typed && n === this.requirement && G(this, "entries", e, t, { received: `${n}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ou(e, t) {
	return {
		kind: "validation",
		type: "not_graphemes",
		reference: ou,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Ts(e.value);
				n === this.requirement && G(this, "graphemes", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function su(e, t) {
	return {
		kind: "validation",
		type: "not_length",
		reference: su,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.length === this.requirement && G(this, "length", e, t, { received: `${e.value.length}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function cu(e, t) {
	return {
		kind: "validation",
		type: "not_size",
		reference: cu,
		async: !1,
		expects: `!${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size === this.requirement && G(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function lu(e, t) {
	return {
		kind: "validation",
		type: "not_value",
		reference: lu,
		async: !1,
		expects: e instanceof Date ? `!${e.toJSON()}` : `!${/* @__PURE__ */ vs(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && /* @__PURE__ */ Ns(this.requirement, e.value) && G(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ vs(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function uu(e, t) {
	return {
		kind: "validation",
		type: "not_values",
		reference: uu,
		async: !1,
		expects: `!${/* @__PURE__ */ Ps(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ vs(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && this.requirement.some((t) => /* @__PURE__ */ Ns(t, e.value)) && G(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ vs(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function du(e, t, n) {
	return {
		kind: "validation",
		type: "not_words",
		reference: du,
		async: !1,
		expects: `!${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Os(this.locales, e.value);
				n === this.requirement && G(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function fu(e) {
	return {
		kind: "validation",
		type: "octal",
		reference: fu,
		async: !1,
		expects: null,
		requirement: yc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "octal", e, t), e;
		}
	};
}
var pu = [
	!0,
	1,
	"true",
	"1",
	"yes",
	"y",
	"on",
	"enabled"
], mu = [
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
function hu(e, t) {
	let n = (e) => typeof e == "string" ? e.toLowerCase() : e, r = e?.truthy ?? pu, i = e?.falsy ?? mu, a = e?.truthy ? e.truthy.map(n) : pu, o = e?.falsy ? e.falsy.map(n) : mu;
	return {
		kind: "transformation",
		type: "parse_boolean",
		reference: hu,
		expects: /* @__PURE__ */ Ps([...r, ...i].map(vs), "|"),
		config: e,
		message: t,
		async: !1,
		"~run"(e, t) {
			let r = n(e.value);
			return a.includes(r) ? e.value = !0 : o.includes(r) ? e.value = !1 : (G(this, "boolean", e, t), e.typed = !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function gu(e, t) {
	return {
		kind: "transformation",
		type: "parse_json",
		reference: gu,
		config: e,
		message: t,
		async: !1,
		"~run"(e, t) {
			try {
				e.value = JSON.parse(e.value, this.config?.reviver);
			} catch (n) {
				if (n instanceof Error) G(this, "JSON", e, t, { received: `"${n.message}"` }), e.typed = !1;
				else throw n;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function _u(e, t) {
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
function vu(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: vu,
		async: !1,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		"~run"(t, n) {
			return (t.typed || /* @__PURE__ */ _u(t, e)) && !this.requirement(t.value) && G(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function yu(e, t, n) {
	return {
		kind: "validation",
		type: "partial_check",
		reference: yu,
		async: !0,
		expects: null,
		paths: e,
		requirement: t,
		message: n,
		async "~run"(t, n) {
			return (t.typed || /* @__PURE__ */ _u(t, e)) && !await this.requirement(t.value) && G(this, "input", t, n), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function bu(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: bu,
		async: !1,
		expects: null,
		"~run"(t, n) {
			return e({
				dataset: t,
				config: n,
				addIssue: (e) => G(this, e?.label ?? "input", t, n, e)
			}), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function xu(e) {
	return {
		kind: "validation",
		type: "raw_check",
		reference: xu,
		async: !0,
		expects: null,
		async "~run"(t, n) {
			return await e({
				dataset: t,
				config: n,
				addIssue: (e) => G(this, e?.label ?? "input", t, n, e)
			}), t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Su(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: Su,
		async: !1,
		"~run"(t, n) {
			let r = e({
				dataset: t,
				config: n,
				addIssue: (e) => G(this, e?.label ?? "input", t, n, e),
				NEVER: null
			});
			return t.issues ? t.typed = !1 : t.value = r, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Cu(e) {
	return {
		kind: "transformation",
		type: "raw_transform",
		reference: Cu,
		async: !0,
		async "~run"(t, n) {
			let r = await e({
				dataset: t,
				config: n,
				addIssue: (e) => G(this, e?.label ?? "input", t, n, e),
				NEVER: null
			});
			return t.issues ? t.typed = !1 : t.value = r, t;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function wu() {
	return {
		kind: "transformation",
		type: "readonly",
		reference: wu,
		async: !1,
		"~run"(e) {
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Tu(e, t) {
	return {
		kind: "transformation",
		type: "reduce_items",
		reference: Tu,
		async: !1,
		operation: e,
		initial: t,
		"~run"(e) {
			return e.value = e.value.reduce(this.operation, this.initial), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Eu(e, t) {
	return {
		kind: "validation",
		type: "regex",
		reference: Eu,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "format", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Du(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: Du,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = (...e) => {
				let r = this.schema["~run"]({ value: n(...e) }, t);
				if (r.issues) throw new Bs(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ou(e) {
	return {
		kind: "transformation",
		type: "returns",
		reference: Ou,
		async: !1,
		schema: e,
		"~run"(e, t) {
			let n = e.value;
			return e.value = async (...e) => {
				let r = await this.schema["~run"]({ value: await n(...e) }, t);
				if (r.issues) throw new Bs(r.issues);
				return r.value;
			}, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ku(e) {
	return {
		kind: "validation",
		type: "rfc_email",
		reference: ku,
		expects: null,
		async: !1,
		requirement: bc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "email", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Au(e) {
	return {
		kind: "validation",
		type: "safe_integer",
		reference: Au,
		async: !1,
		expects: null,
		requirement: Number.isSafeInteger,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && G(this, "safe integer", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ju(e, t) {
	return {
		kind: "validation",
		type: "size",
		reference: ju,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && e.value.size !== this.requirement && G(this, "size", e, t, { received: `${e.value.size}` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Mu(e) {
	return {
		kind: "validation",
		type: "slug",
		reference: Mu,
		async: !1,
		expects: null,
		requirement: xc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "slug", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Nu(e, t) {
	return {
		kind: "validation",
		type: "some_item",
		reference: Nu,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.some(this.requirement) && G(this, "item", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Pu(e) {
	return {
		kind: "transformation",
		type: "sort_items",
		reference: Pu,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = e.value.sort(this.operation), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Fu(e, t) {
	return {
		kind: "validation",
		type: "starts_with",
		reference: Fu,
		async: !1,
		expects: `"${e}"`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !e.value.startsWith(this.requirement) && G(this, "start", e, t, { received: `"${e.value.slice(0, this.requirement.length)}"` }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Iu(e, t) {
	return {
		kind: "transformation",
		type: "stringify_json",
		reference: Iu,
		message: t,
		config: e,
		async: !1,
		"~run"(e, t) {
			try {
				let n = JSON.stringify(e.value, this.config?.replacer, this.config?.space);
				n === void 0 ? (G(this, "JSON", e, t), e.typed = !1) : e.value = n;
			} catch (n) {
				if (n instanceof Error) G(this, "JSON", e, t, { received: `"${n.message}"` }), e.typed = !1;
				else throw n;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Lu(e) {
	return {
		kind: "metadata",
		type: "title",
		reference: Lu,
		title: e
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ru(e) {
	return {
		kind: "transformation",
		type: "to_bigint",
		reference: Ru,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = BigInt(e.value);
			} catch {
				G(this, "bigint", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function zu() {
	return {
		kind: "transformation",
		type: "to_boolean",
		reference: zu,
		async: !1,
		"~run"(e) {
			return e.value = !!e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Bu() {
	return {
		kind: "transformation",
		type: "to_camel_case",
		reference: Bu,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ bs(e.value, "", !1, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Vu(e) {
	return {
		kind: "transformation",
		type: "to_date",
		reference: Vu,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = new Date(e.value), isNaN(e.value) && (G(this, "date", e, t, { received: "\"Invalid Date\"" }), e.typed = !1);
			} catch {
				G(this, "date", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Hu() {
	return {
		kind: "transformation",
		type: "to_kebab_case",
		reference: Hu,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ bs(e.value, "-", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Uu() {
	return {
		kind: "transformation",
		type: "to_lower_case",
		reference: Uu,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toLowerCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Wu(e) {
	return {
		kind: "transformation",
		type: "to_max_value",
		reference: Wu,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value > this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Gu(e) {
	return {
		kind: "transformation",
		type: "to_min_value",
		reference: Gu,
		async: !1,
		requirement: e,
		"~run"(e) {
			return e.value = e.value < this.requirement ? this.requirement : e.value, e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ku(e) {
	return {
		kind: "transformation",
		type: "to_number",
		reference: Ku,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = Number(e.value), isNaN(e.value) && (G(this, "number", e, t), e.typed = !1);
			} catch {
				G(this, "number", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function qu() {
	return {
		kind: "transformation",
		type: "to_pascal_case",
		reference: qu,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ bs(e.value, "", !0, !0), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Ju() {
	return {
		kind: "transformation",
		type: "to_snake_case",
		reference: Ju,
		async: !1,
		"~run"(e) {
			return e.value = /* @__PURE__ */ bs(e.value, "_", !1, !1), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Yu(e) {
	return {
		kind: "transformation",
		type: "to_string",
		reference: Yu,
		async: !1,
		message: e,
		"~run"(e, t) {
			try {
				e.value = String(e.value);
			} catch {
				G(this, "string", e, t), e.typed = !1;
			}
			return e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Xu() {
	return {
		kind: "transformation",
		type: "to_upper_case",
		reference: Xu,
		async: !1,
		"~run"(e) {
			return e.value = e.value.toUpperCase(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Zu(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: Zu,
		async: !1,
		operation: e,
		"~run"(e) {
			return e.value = this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function Qu(e) {
	return {
		kind: "transformation",
		type: "transform",
		reference: Qu,
		async: !0,
		operation: e,
		async "~run"(e) {
			return e.value = await this.operation(e.value), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function $u() {
	return {
		kind: "transformation",
		type: "trim",
		reference: $u,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trim(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ed() {
	return {
		kind: "transformation",
		type: "trim_end",
		reference: ed,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimEnd(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function td() {
	return {
		kind: "transformation",
		type: "trim_start",
		reference: td,
		async: !1,
		"~run"(e) {
			return e.value = e.value.trimStart(), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function nd(e) {
	return {
		kind: "validation",
		type: "ulid",
		reference: nd,
		async: !1,
		expects: null,
		requirement: Sc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "ULID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function rd(e) {
	return {
		kind: "validation",
		type: "url",
		reference: rd,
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
			return e.typed && !this.requirement(e.value) && G(this, "URL", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function id(e) {
	return {
		kind: "validation",
		type: "uuid",
		reference: id,
		async: !1,
		expects: null,
		requirement: Cc,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && G(this, "UUID", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ad(e, t) {
	return {
		kind: "validation",
		type: "value",
		reference: ad,
		async: !1,
		expects: e instanceof Date ? e.toJSON() : /* @__PURE__ */ vs(e),
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !/* @__PURE__ */ Ns(this.requirement, e.value) && G(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ vs(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function od(e, t) {
	return {
		kind: "validation",
		type: "values",
		reference: od,
		async: !1,
		expects: `${/* @__PURE__ */ Ps(e.map((e) => e instanceof Date ? e.toJSON() : /* @__PURE__ */ vs(e)), "|")}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.some((t) => /* @__PURE__ */ Ns(t, e.value)) && G(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ vs(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function sd(e, t, n) {
	return {
		kind: "validation",
		type: "words",
		reference: sd,
		async: !1,
		expects: `${t}`,
		locales: e,
		requirement: t,
		message: n,
		"~run"(e, t) {
			if (e.typed) {
				let n = /* @__PURE__ */ Os(this.locales, e.value);
				n !== this.requirement && G(this, "words", e, t, { received: `${n}` });
			}
			return e;
		}
	};
}
var cd = { abortEarly: !0 };
function ld(e, t) {
	let n = e["~run"]({ value: t }, cd).issues;
	if (n) throw new Bs(n);
}
var ud = class {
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
function dd(e, t) {
	return K({
		...e,
		cacheConfig: t,
		cache: new ud(t),
		"~run"(t, n) {
			let r = this.cache.key(t.value, n), i = this.cache.get(r);
			return i || this.cache.set(r, i = e["~run"](t, n)), /* @__PURE__ */ ys(i);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function fd(e, t) {
	let n;
	return K({
		...e,
		async: !0,
		cacheConfig: t,
		cache: new ud(t),
		async "~run"(t, r) {
			let i = this.cache.key(t.value, r), a = this.cache.get(i);
			if (a) return /* @__PURE__ */ ys(a);
			let o = n?.get(i);
			o || (n ??= /* @__PURE__ */ new Map(), o = Promise.resolve(e["~run"](t, r)), n.set(i, o));
			try {
				let e = await o;
				return this.cache.set(i, e), /* @__PURE__ */ ys(e);
			} finally {
				n?.delete(i);
			}
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function pd(e, t) {
	return K({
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
function md(e, t, n) {
	return typeof e.fallback == "function" ? e.fallback(t, n) : e.fallback;
}
/* @__NO_SIDE_EFFECTS__ */
function hd(e, t) {
	return K({
		...e,
		fallback: t,
		"~run"(t, n) {
			let r = e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: /* @__PURE__ */ md(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function gd(e, t) {
	return K({
		...e,
		fallback: t,
		async: !0,
		async "~run"(t, n) {
			let r = await e["~run"](t, n);
			return r.issues ? {
				typed: !0,
				value: await /* @__PURE__ */ md(this, r, n)
			} : r;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function _d(e) {
	let t = {};
	for (let n of e) if (n.path) {
		let e = /* @__PURE__ */ Ls(n);
		e ? (t.nested ||= {}, Object.prototype.hasOwnProperty.call(t.nested, e) ? t.nested[e].push(n.message) : t.nested[e] = [n.message]) : t.other ? t.other.push(n.message) : t.other = [n.message];
	} else t.root ? t.root.push(n.message) : t.root = [n.message];
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function vd(e, t) {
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
function yd(e, t) {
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
function bd(e, t, n) {
	return typeof e.default == "function" ? e.default(t, n) : e.default;
}
/* @__NO_SIDE_EFFECTS__ */
function xd(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ xd(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(xd) : /* @__PURE__ */ bd(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function Sd(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ Sd(t)]))) : "items" in e ? Promise.all(e.items.map(Sd)) : /* @__PURE__ */ bd(e);
}
/* @__NO_SIDE_EFFECTS__ */
function Cd(e) {
	return /* @__PURE__ */ Es(e, "description");
}
/* @__NO_SIDE_EFFECTS__ */
function wd(e) {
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
function Td(e) {
	if ("entries" in e) {
		let t = {};
		for (let n in e.entries) t[n] = /* @__PURE__ */ Td(e.entries[n]);
		return t;
	}
	return "items" in e ? e.items.map(Td) : /* @__PURE__ */ md(e);
}
/* @__NO_SIDE_EFFECTS__ */
async function Ed(e) {
	return "entries" in e ? Object.fromEntries(await Promise.all(Object.entries(e.entries).map(async ([e, t]) => [e, await /* @__PURE__ */ Ed(t)]))) : "items" in e ? Promise.all(e.items.map(Ed)) : /* @__PURE__ */ md(e);
}
/* @__NO_SIDE_EFFECTS__ */
function Dd(e) {
	let t = {};
	function n(e) {
		if ("pipe" in e) for (let r of e.pipe) r.kind === "schema" && "pipe" in r ? n(r) : r.kind === "metadata" && r.type === "metadata" && Object.assign(t, r.metadata);
	}
	return n(e), t;
}
/* @__NO_SIDE_EFFECTS__ */
function Od(e) {
	return /* @__PURE__ */ Es(e, "title");
}
/* @__NO_SIDE_EFFECTS__ */
function kd(e, t) {
	return !e["~run"]({ value: t }, cd).issues;
}
/* @__NO_SIDE_EFFECTS__ */
function Ad() {
	return K({
		kind: "schema",
		type: "any",
		reference: Ad,
		expects: "any",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function jd(e, t) {
	return K({
		kind: "schema",
		type: "array",
		reference: jd,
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Md(e, t) {
	return K({
		kind: "schema",
		type: "array",
		reference: Md,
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Nd(e) {
	return K({
		kind: "schema",
		type: "bigint",
		reference: Nd,
		expects: "bigint",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "bigint" ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Pd(e) {
	return K({
		kind: "schema",
		type: "blob",
		reference: Pd,
		expects: "Blob",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Blob ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Fd(e) {
	return K({
		kind: "schema",
		type: "boolean",
		reference: Fd,
		expects: "boolean",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "boolean" ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Id(e, t) {
	return K({
		kind: "schema",
		type: "custom",
		reference: Id,
		expects: "unknown",
		async: !1,
		check: e,
		message: t,
		"~run"(e, t) {
			return this.check(e.value) ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ld(e, t) {
	return K({
		kind: "schema",
		type: "custom",
		reference: Ld,
		expects: "unknown",
		async: !0,
		check: e,
		message: t,
		async "~run"(e, t) {
			return await this.check(e.value) ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Rd(e) {
	return K({
		kind: "schema",
		type: "date",
		reference: Rd,
		expects: "Date",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Date ? isNaN(e.value) ? G(this, "type", e, t, { received: "\"Invalid Date\"" }) : e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function zd(e, t) {
	let n = [];
	for (let t in e) `${+t}` === t && typeof e[t] == "string" && Object.is(e[e[t]], +t) || n.push(e[t]);
	return K({
		kind: "schema",
		type: "enum",
		reference: zd,
		expects: /* @__PURE__ */ Ps(n.map(vs), "|"),
		async: !1,
		enum: e,
		options: n,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Bd(e, t) {
	return K({
		kind: "schema",
		type: "exact_optional",
		reference: Bd,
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
function Vd(e, t) {
	return K({
		kind: "schema",
		type: "exact_optional",
		reference: Vd,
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
function Hd(e) {
	return K({
		kind: "schema",
		type: "file",
		reference: Hd,
		expects: "File",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof File ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ud(e) {
	return K({
		kind: "schema",
		type: "function",
		reference: Ud,
		expects: "Function",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "function" ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Wd(e, t) {
	return K({
		kind: "schema",
		type: "instance",
		reference: Wd,
		expects: e.name,
		async: !1,
		class: e,
		message: t,
		"~run"(e, t) {
			return e.value instanceof this.class ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Gd(e, t) {
	if (typeof e == typeof t) {
		if (/* @__PURE__ */ js(e, t) || e instanceof Date && t instanceof Date && /* @__PURE__ */ js(+e, +t)) return { value: e };
		if (e && t && e.constructor === Object && t.constructor === Object) {
			let n = {
				...e,
				...t
			};
			for (let r in t) if (Object.prototype.hasOwnProperty.call(e, r) && Object.prototype.hasOwnProperty.call(t, r)) {
				let i = /* @__PURE__ */ Gd(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
		if (Array.isArray(e) && Array.isArray(t) && e.length === t.length) {
			let n = [...e];
			for (let r = 0; r < e.length; r++) {
				let i = /* @__PURE__ */ Gd(e[r], t[r]);
				if (i.issue) return i;
				n[r] = i.value;
			}
			return { value: n };
		}
	}
	return { issue: !0 };
}
/* @__NO_SIDE_EFFECTS__ */
function Kd(e, t) {
	return K({
		kind: "schema",
		type: "intersect",
		reference: Kd,
		expects: /* @__PURE__ */ Ps(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ Gd(e.value, r[n]);
						if (i.issue) {
							G(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = i.value;
					}
				}
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function qd(e, t) {
	return K({
		kind: "schema",
		type: "intersect",
		reference: qd,
		expects: /* @__PURE__ */ Ps(e.map((e) => e.expects), "&"),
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
						let i = /* @__PURE__ */ Gd(e.value, r[n]);
						if (i.issue) {
							G(this, "type", e, t, { received: "unknown" });
							break;
						}
						e.value = i.value;
					}
				}
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Jd(e) {
	return K({
		kind: "schema",
		type: "lazy",
		reference: Jd,
		expects: "unknown",
		async: !1,
		getter: e,
		"~run"(e, t) {
			return this.getter(e.value)["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Yd(e) {
	return K({
		kind: "schema",
		type: "lazy",
		reference: Yd,
		expects: "unknown",
		async: !0,
		getter: e,
		async "~run"(e, t) {
			return (await this.getter(e.value))["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Xd(e, t) {
	return K({
		kind: "schema",
		type: "literal",
		reference: Xd,
		expects: /* @__PURE__ */ vs(e),
		async: !1,
		literal: e,
		message: t,
		"~run"(e, t) {
			return /* @__PURE__ */ js(e.value, this.literal) ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Zd(e, t) {
	return K({
		kind: "schema",
		type: "loose_object",
		reference: Zd,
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
						let a = r in n ? n[r] : /* @__PURE__ */ bd(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ md(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (G(this, "key", e, t, {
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ Ms(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Qd(e, t) {
	return K({
		kind: "schema",
		type: "loose_object",
		reference: Qd,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ bd(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ md(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (G(this, "key", e, t, {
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
				if (!e.issues || !t.abortEarly) for (let t in n) /* @__PURE__ */ Ms(n, t) && !Object.prototype.hasOwnProperty.call(this.entries, t) && (e.value[t] = n[t]);
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function $d(e, t) {
	return K({
		kind: "schema",
		type: "loose_tuple",
		reference: $d,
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ef(e, t) {
	return K({
		kind: "schema",
		type: "loose_tuple",
		reference: ef,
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function tf(e, t, n) {
	return K({
		kind: "schema",
		type: "map",
		reference: tf,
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function nf(e, t, n) {
	return K({
		kind: "schema",
		type: "map",
		reference: nf,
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function rf(e) {
	return K({
		kind: "schema",
		type: "nan",
		reference: rf,
		expects: "NaN",
		async: !1,
		message: e,
		"~run"(e, t) {
			return Number.isNaN(e.value) ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function af(e) {
	return K({
		kind: "schema",
		type: "never",
		reference: af,
		expects: "never",
		async: !1,
		message: e,
		"~run"(e, t) {
			return G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function of(e, t) {
	return K({
		kind: "schema",
		type: "non_nullable",
		reference: of,
		expects: "!null",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== null && (e = this.wrapped["~run"](e, t)), e.value === null && G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function sf(e, t) {
	return K({
		kind: "schema",
		type: "non_nullable",
		reference: sf,
		expects: "!null",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== null && (e = await this.wrapped["~run"](e, t)), e.value === null && G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function cf(e, t) {
	return K({
		kind: "schema",
		type: "non_nullish",
		reference: cf,
		expects: "(!null & !undefined)",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== null && e.value !== void 0 && (e = this.wrapped["~run"](e, t)), (e.value === null || e.value === void 0) && G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function lf(e, t) {
	return K({
		kind: "schema",
		type: "non_nullish",
		reference: lf,
		expects: "(!null & !undefined)",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== null && e.value !== void 0 && (e = await this.wrapped["~run"](e, t)), (e.value === null || e.value === void 0) && G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function uf(e, t) {
	return K({
		kind: "schema",
		type: "non_optional",
		reference: uf,
		expects: "!undefined",
		async: !1,
		wrapped: e,
		message: t,
		"~run"(e, t) {
			return e.value !== void 0 && (e = this.wrapped["~run"](e, t)), e.value === void 0 && G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function df(e, t) {
	return K({
		kind: "schema",
		type: "non_optional",
		reference: df,
		expects: "!undefined",
		async: !0,
		wrapped: e,
		message: t,
		async "~run"(e, t) {
			return e.value !== void 0 && (e = await this.wrapped["~run"](e, t)), e.value === void 0 && G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ff(e) {
	return K({
		kind: "schema",
		type: "null",
		reference: ff,
		expects: "null",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === null ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function pf(e, t) {
	return K({
		kind: "schema",
		type: "nullable",
		reference: pf,
		expects: `(${e.expects} | null)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = /* @__PURE__ */ bd(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function mf(e, t) {
	return K({
		kind: "schema",
		type: "nullable",
		reference: mf,
		expects: `(${e.expects} | null)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = await /* @__PURE__ */ bd(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function hf(e, t) {
	return K({
		kind: "schema",
		type: "nullish",
		reference: hf,
		expects: `(${e.expects} | null | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = /* @__PURE__ */ bd(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function gf(e, t) {
	return K({
		kind: "schema",
		type: "nullish",
		reference: gf,
		expects: `(${e.expects} | null | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = await /* @__PURE__ */ bd(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function _f(e) {
	return K({
		kind: "schema",
		type: "number",
		reference: _f,
		expects: "number",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "number" && !isNaN(e.value) ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function vf(e, t) {
	return K({
		kind: "schema",
		type: "object",
		reference: vf,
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
						let a = r in n ? n[r] : /* @__PURE__ */ bd(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ md(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (G(this, "key", e, t, {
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function yf(e, t) {
	return K({
		kind: "schema",
		type: "object",
		reference: yf,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ bd(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ md(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (G(this, "key", e, t, {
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function bf(e, t, n) {
	return K({
		kind: "schema",
		type: "object_with_rest",
		reference: bf,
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
						let a = r in n ? n[r] : /* @__PURE__ */ bd(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ md(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (G(this, "key", e, t, {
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
					for (let r in n) if (/* @__PURE__ */ Ms(n, r) && !Object.prototype.hasOwnProperty.call(this.entries, r)) {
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function xf(e, t, n) {
	return K({
		kind: "schema",
		type: "object_with_rest",
		reference: xf,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ bd(r);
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
				})), Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ Ms(n, e) && !Object.prototype.hasOwnProperty.call(this.entries, e)).map(async ([e, n]) => [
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ md(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (G(this, "key", e, t, {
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Sf(e, t) {
	return K({
		kind: "schema",
		type: "optional",
		reference: Sf,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ bd(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Cf(e, t) {
	return K({
		kind: "schema",
		type: "optional",
		reference: Cf,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ bd(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function wf(e, t) {
	return K({
		kind: "schema",
		type: "picklist",
		reference: wf,
		expects: /* @__PURE__ */ Ps(e.map(vs), "|"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Tf(e) {
	return K({
		kind: "schema",
		type: "promise",
		reference: Tf,
		expects: "Promise",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value instanceof Promise ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ef(e, t, n) {
	return K({
		kind: "schema",
		type: "record",
		reference: Ef,
		expects: "Object",
		async: !1,
		key: e,
		value: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in n) if (/* @__PURE__ */ Ms(n, r)) {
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Df(e, t, n) {
	return K({
		kind: "schema",
		type: "record",
		reference: Df,
		expects: "Object",
		async: !0,
		key: e,
		value: t,
		message: n,
		async "~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				let r = await Promise.all(Object.entries(n).filter(([e]) => /* @__PURE__ */ Ms(n, e)).map(([e, n]) => Promise.all([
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Of(e, t) {
	return K({
		kind: "schema",
		type: "set",
		reference: Of,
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function kf(e, t) {
	return K({
		kind: "schema",
		type: "set",
		reference: kf,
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Af(e, t) {
	return K({
		kind: "schema",
		type: "strict_object",
		reference: Af,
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
						let a = r in n ? n[r] : /* @__PURE__ */ bd(i), o = i["~run"]({ value: a }, t);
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
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ md(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (G(this, "key", e, t, {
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
						G(this, "key", e, t, {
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function jf(e, t) {
	return K({
		kind: "schema",
		type: "strict_object",
		reference: jf,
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
						let i = e in n ? n[e] : await /* @__PURE__ */ bd(r);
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
				} else if (o.fallback !== void 0) e.value[i] = await /* @__PURE__ */ md(o);
				else if (o.type !== "exact_optional" && o.type !== "optional" && o.type !== "nullish" && (G(this, "key", e, t, {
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
						G(this, "key", e, t, {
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Mf(e, t) {
	return K({
		kind: "schema",
		type: "strict_tuple",
		reference: Mf,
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
				!(e.issues && t.abortEarly) && this.items.length < n.length && G(this, "type", e, t, {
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Nf(e, t) {
	return K({
		kind: "schema",
		type: "strict_tuple",
		reference: Nf,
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
				!(e.issues && t.abortEarly) && this.items.length < n.length && G(this, "type", e, t, {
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Pf(e) {
	return K({
		kind: "schema",
		type: "string",
		reference: Pf,
		expects: "string",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "string" ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Ff(e) {
	return K({
		kind: "schema",
		type: "symbol",
		reference: Ff,
		expects: "symbol",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "symbol" ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function If(e, t) {
	return K({
		kind: "schema",
		type: "tuple",
		reference: If,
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Lf(e, t) {
	return K({
		kind: "schema",
		type: "tuple",
		reference: Lf,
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Rf(e, t, n) {
	return K({
		kind: "schema",
		type: "tuple_with_rest",
		reference: Rf,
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function zf(e, t, n) {
	return K({
		kind: "schema",
		type: "tuple_with_rest",
		reference: zf,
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
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Bf(e) {
	return K({
		kind: "schema",
		type: "undefined",
		reference: Bf,
		expects: "undefined",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Vf(e, t) {
	return K({
		kind: "schema",
		type: "undefinedable",
		reference: Vf,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ bd(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Hf(e, t) {
	return K({
		kind: "schema",
		type: "undefinedable",
		reference: Hf,
		expects: `(${e.expects} | undefined)`,
		async: !0,
		wrapped: e,
		default: t,
		async "~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = await /* @__PURE__ */ bd(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Uf(e) {
	let t;
	if (e) for (let n of e) if (t) for (let e of n.issues) t.push(e);
	else t = n.issues;
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function Wf(e, t) {
	return K({
		kind: "schema",
		type: "union",
		reference: Wf,
		expects: /* @__PURE__ */ Ps(e.map((e) => e.expects), "|"),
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
				G(this, "type", e, t, { issues: /* @__PURE__ */ Uf(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else G(this, "type", e, t, { issues: /* @__PURE__ */ Uf(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Gf(e, t) {
	return K({
		kind: "schema",
		type: "union",
		reference: Gf,
		expects: /* @__PURE__ */ Ps(e.map((e) => e.expects), "|"),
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
				G(this, "type", e, t, { issues: /* @__PURE__ */ Uf(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else G(this, "type", e, t, { issues: /* @__PURE__ */ Uf(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Kf() {
	return K({
		kind: "schema",
		type: "unknown",
		reference: Kf,
		expects: "unknown",
		async: !1,
		"~run"(e) {
			return e.typed = !0, e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function qf(e, t, n) {
	return K({
		kind: "schema",
		type: "variant",
		reference: qf,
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
								}, cd).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
				G(this, "type", e, t, {
					input: n[a],
					expected: /* @__PURE__ */ Ps(o, "|"),
					path: [{
						type: "object",
						origin: "value",
						input: n,
						key: a,
						value: n[a]
					}]
				});
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Jf(e, t, n) {
	return K({
		kind: "schema",
		type: "variant",
		reference: Jf,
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
								}, cd)).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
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
				G(this, "type", e, t, {
					input: n[a],
					expected: /* @__PURE__ */ Ps(o, "|"),
					path: [{
						type: "object",
						origin: "value",
						input: n,
						key: a,
						value: n[a]
					}]
				});
			} else G(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Yf(e) {
	return K({
		kind: "schema",
		type: "void",
		reference: Yf,
		expects: "void",
		async: !1,
		message: e,
		"~run"(e, t) {
			return e.value === void 0 ? e.typed = !0 : G(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function Xf(e, t) {
	return /* @__PURE__ */ wf(Object.keys(e.entries), t);
}
/* @__NO_SIDE_EFFECTS__ */
function Zf(e, t) {
	return K({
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
function Qf(e, t) {
	let n = { ...e.entries };
	for (let e of t) delete n[e];
	return K({
		...e,
		entries: n
	});
}
function $f(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ is(n));
	if (r.issues) throw new Bs(r.issues);
	return r.value;
}
async function ep(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ is(n));
	if (r.issues) throw new Bs(r.issues);
	return r.value;
}
/* @__NO_SIDE_EFFECTS__ */
function tp(e, t) {
	let n = (n) => $f(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function np(e, t) {
	let n = (n) => ep(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function rp(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ Sf(e.entries[r]) : e.entries[r];
	return K({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ip(e, t) {
	let n = {};
	for (let r in e.entries) n[r] = !t || t.includes(r) ? /* @__PURE__ */ Cf(e.entries[r]) : e.entries[r];
	return K({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ap(e, t) {
	let n = {};
	for (let r of t) n[r] = e.entries[r];
	return K({
		...e,
		entries: n
	});
}
/* @__NO_SIDE_EFFECTS__ */
function op(...e) {
	return K({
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
function sp(...e) {
	return K({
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
function cp(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ uf(e.entries[t], i) : e.entries[t];
	return K({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function lp(e, t, n) {
	let r = Array.isArray(t) ? t : void 0, i = Array.isArray(t) ? n : t, a = {};
	for (let t in e.entries) a[t] = !r || r.includes(t) ? /* @__PURE__ */ df(e.entries[t], i) : e.entries[t];
	return K({
		...e,
		entries: a
	});
}
/* @__NO_SIDE_EFFECTS__ */
function up(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ is(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
async function dp(e, t, n) {
	let r = await e["~run"]({ value: t }, /* @__PURE__ */ is(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
/* @__NO_SIDE_EFFECTS__ */
function fp(e, t) {
	let n = (n) => /* @__PURE__ */ up(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function pp(e, t) {
	let n = (n) => /* @__PURE__ */ dp(e, n, t);
	return n.schema = e, n.config = t, n;
}
/* @__NO_SIDE_EFFECTS__ */
function mp(e) {
	let t = "";
	for (let n of e) {
		t && (t += "\n"), t += `× ${n.message}`;
		let e = /* @__PURE__ */ Ls(n);
		e && (t += `\n  → at ${e}`);
	}
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function hp(e) {
	return e.wrapped;
}
function gp(e = /* @__PURE__ */ Ad()) {
	return /* @__PURE__ */ op(/* @__PURE__ */ Ad(), /* @__PURE__ */ Zu((e) => Array.isArray(e) ? e : [e]), /* @__PURE__ */ jd(e));
}
gp.number = () => gp(/* @__PURE__ */ _f());
var _p = (/* @__PURE__ */ Qe((/* @__PURE__ */ U(((e, t) => {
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
function vp() {
	return /* @__PURE__ */ op(/* @__PURE__ */ Pf(), /* @__PURE__ */ Zu((e) => e));
}
vp.milliseconds = () => /* @__PURE__ */ op(vp(), /* @__PURE__ */ Zu(_p)), vp.futureDate = () => /* @__PURE__ */ op(vp(), /* @__PURE__ */ Zu(_p), /* @__PURE__ */ Zu((e) => new Date(Date.now() + e)));
var yp = 6048e5, bp = 864e5, xp = Symbol.for("constructDateFrom");
function Sp(e, t) {
	return typeof e == "function" ? e(t) : e && typeof e == "object" && xp in e ? e[xp](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
function Cp(e, t) {
	return Sp(t || e, e);
}
var wp = {};
function Tp() {
	return wp;
}
function Ep(e, t) {
	let n = Tp(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = Cp(e, t?.in), a = i.getDay(), o = (a < r ? 7 : 0) + a - r;
	return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
function Dp(e, t) {
	return Ep(e, {
		...t,
		weekStartsOn: 1
	});
}
function Op(e, t) {
	let n = Cp(e, t?.in), r = n.getFullYear(), i = Sp(n, 0);
	i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
	let a = Dp(i), o = Sp(n, 0);
	o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
	let s = Dp(o);
	return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
function kp(e) {
	let t = Cp(e), n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
	return n.setUTCFullYear(t.getFullYear()), +e - n;
}
function Ap(e, ...t) {
	let n = Sp.bind(null, e || t.find((e) => typeof e == "object"));
	return t.map(n);
}
function jp(e, t) {
	let n = Cp(e, t?.in);
	return n.setHours(0, 0, 0, 0), n;
}
function Mp(e, t, n) {
	let [r, i] = Ap(n?.in, e, t), a = jp(r), o = jp(i), s = +a - kp(a), c = +o - kp(o);
	return Math.round((s - c) / bp);
}
function Np(e, t) {
	let n = Op(e, t), r = Sp(t?.in || e, 0);
	return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), Dp(r);
}
function Pp(e) {
	return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
function Fp(e) {
	return !(!Pp(e) && typeof e != "number" || isNaN(+Cp(e)));
}
function Ip(e, t) {
	let n = Cp(e, t?.in);
	return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
var Lp = {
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
}, Rp = (e, t, n) => {
	let r, i = Lp[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
function zp(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
var Bp = {
	date: zp({
		formats: {
			full: "EEEE, MMMM do, y",
			long: "MMMM do, y",
			medium: "MMM d, y",
			short: "MM/dd/yyyy"
		},
		defaultWidth: "full"
	}),
	time: zp({
		formats: {
			full: "h:mm:ss a zzzz",
			long: "h:mm:ss a z",
			medium: "h:mm:ss a",
			short: "h:mm a"
		},
		defaultWidth: "full"
	}),
	dateTime: zp({
		formats: {
			full: "{{date}} 'at' {{time}}",
			long: "{{date}} 'at' {{time}}",
			medium: "{{date}}, {{time}}",
			short: "{{date}}, {{time}}"
		},
		defaultWidth: "full"
	})
}, Vp = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
}, Hp = (e, t, n, r) => Vp[e];
function Up(e) {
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
var Wp = {
	ordinalNumber: (e, t) => {
		let n = Number(e), r = n % 100;
		if (r > 20 || r < 10) switch (r % 10) {
			case 1: return n + "st";
			case 2: return n + "nd";
			case 3: return n + "rd";
		}
		return n + "th";
	},
	era: Up({
		values: {
			narrow: ["B", "A"],
			abbreviated: ["BC", "AD"],
			wide: ["Before Christ", "Anno Domini"]
		},
		defaultWidth: "wide"
	}),
	quarter: Up({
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
	month: Up({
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
	day: Up({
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
	dayPeriod: Up({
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
function Gp(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? qp(s, (e) => e.test(o)) : Kp(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
function Kp(e, t) {
	for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function qp(e, t) {
	for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
function Jp(e) {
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
var Yp = {
	code: "en-US",
	formatDistance: Rp,
	formatLong: Bp,
	formatRelative: Hp,
	localize: Wp,
	match: {
		ordinalNumber: Jp({
			matchPattern: /^(\d+)(th|st|nd|rd)?/i,
			parsePattern: /\d+/i,
			valueCallback: (e) => parseInt(e, 10)
		}),
		era: Gp({
			matchPatterns: {
				narrow: /^(b|a)/i,
				abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
				wide: /^(before christ|before common era|anno domini|common era)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [/^b/i, /^(a|c)/i] },
			defaultParseWidth: "any"
		}),
		quarter: Gp({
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
		month: Gp({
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
		day: Gp({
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
		dayPeriod: Gp({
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
function Xp(e, t) {
	let n = Cp(e, t?.in);
	return Mp(n, Ip(n)) + 1;
}
function Zp(e, t) {
	let n = Cp(e, t?.in), r = +Dp(n) - Np(n);
	return Math.round(r / yp) + 1;
}
function Qp(e, t) {
	let n = Cp(e, t?.in), r = n.getFullYear(), i = Tp(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1, o = Sp(t?.in || e, 0);
	o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
	let s = Ep(o, t), c = Sp(t?.in || e, 0);
	c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
	let l = Ep(c, t);
	return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
function $p(e, t) {
	let n = Tp(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, i = Qp(e, t), a = Sp(t?.in || e, 0);
	return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), Ep(a, t);
}
function em(e, t) {
	let n = Cp(e, t?.in), r = +Ep(n, t) - $p(n, t);
	return Math.round(r / yp) + 1;
}
function tm(e, t) {
	return (e < 0 ? "-" : "") + Math.abs(e).toString().padStart(t, "0");
}
var nm = {
	y(e, t) {
		let n = e.getFullYear(), r = n > 0 ? n : 1 - n;
		return tm(t === "yy" ? r % 100 : r, t.length);
	},
	M(e, t) {
		let n = e.getMonth();
		return t === "M" ? String(n + 1) : tm(n + 1, 2);
	},
	d(e, t) {
		return tm(e.getDate(), t.length);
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
		return tm(e.getHours() % 12 || 12, t.length);
	},
	H(e, t) {
		return tm(e.getHours(), t.length);
	},
	m(e, t) {
		return tm(e.getMinutes(), t.length);
	},
	s(e, t) {
		return tm(e.getSeconds(), t.length);
	},
	S(e, t) {
		let n = t.length, r = e.getMilliseconds();
		return tm(Math.trunc(r * 10 ** (n - 3)), t.length);
	}
}, rm = {
	am: "am",
	pm: "pm",
	midnight: "midnight",
	noon: "noon",
	morning: "morning",
	afternoon: "afternoon",
	evening: "evening",
	night: "night"
}, im = {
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
		return nm.y(e, t);
	},
	Y: function(e, t, n, r) {
		let i = Qp(e, r), a = i > 0 ? i : 1 - i;
		return t === "YY" ? tm(a % 100, 2) : t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : tm(a, t.length);
	},
	R: function(e, t) {
		return tm(Op(e), t.length);
	},
	u: function(e, t) {
		return tm(e.getFullYear(), t.length);
	},
	Q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "Q": return String(r);
			case "QQ": return tm(r, 2);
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
			case "qq": return tm(r, 2);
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
			case "MM": return nm.M(e, t);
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
			case "LL": return tm(r + 1, 2);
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
		let i = em(e, r);
		return t === "wo" ? n.ordinalNumber(i, { unit: "week" }) : tm(i, t.length);
	},
	I: function(e, t, n) {
		let r = Zp(e);
		return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : tm(r, t.length);
	},
	d: function(e, t, n) {
		return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : nm.d(e, t);
	},
	D: function(e, t, n) {
		let r = Xp(e);
		return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : tm(r, t.length);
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
			case "ee": return tm(a, 2);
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
			case "cc": return tm(a, t.length);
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
			case "ii": return tm(i, t.length);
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
		switch (i = r === 12 ? rm.noon : r === 0 ? rm.midnight : r / 12 >= 1 ? "pm" : "am", t) {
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
		switch (i = r >= 17 ? rm.evening : r >= 12 ? rm.afternoon : r >= 4 ? rm.morning : rm.night, t) {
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
		return nm.h(e, t);
	},
	H: function(e, t, n) {
		return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : nm.H(e, t);
	},
	K: function(e, t, n) {
		let r = e.getHours() % 12;
		return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : tm(r, t.length);
	},
	k: function(e, t, n) {
		let r = e.getHours();
		return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : tm(r, t.length);
	},
	m: function(e, t, n) {
		return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : nm.m(e, t);
	},
	s: function(e, t, n) {
		return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : nm.s(e, t);
	},
	S: function(e, t) {
		return nm.S(e, t);
	},
	X: function(e, t, n) {
		let r = e.getTimezoneOffset();
		if (r === 0) return "Z";
		switch (t) {
			case "X": return om(r);
			case "XXXX":
			case "XX": return sm(r);
			default: return sm(r, ":");
		}
	},
	x: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "x": return om(r);
			case "xxxx":
			case "xx": return sm(r);
			default: return sm(r, ":");
		}
	},
	O: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "O":
			case "OO":
			case "OOO": return "GMT" + am(r, ":");
			default: return "GMT" + sm(r, ":");
		}
	},
	z: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "z":
			case "zz":
			case "zzz": return "GMT" + am(r, ":");
			default: return "GMT" + sm(r, ":");
		}
	},
	t: function(e, t, n) {
		return tm(Math.trunc(e / 1e3), t.length);
	},
	T: function(e, t, n) {
		return tm(+e, t.length);
	}
};
function am(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), a = r % 60;
	return a === 0 ? n + String(i) : n + String(i) + t + tm(a, 2);
}
function om(e, t) {
	return e % 60 == 0 ? (e > 0 ? "-" : "+") + tm(Math.abs(e) / 60, 2) : sm(e, t);
}
function sm(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = tm(Math.trunc(r / 60), 2), a = tm(r % 60, 2);
	return n + i + t + a;
}
var cm = (e, t) => {
	switch (e) {
		case "P": return t.date({ width: "short" });
		case "PP": return t.date({ width: "medium" });
		case "PPP": return t.date({ width: "long" });
		default: return t.date({ width: "full" });
	}
}, lm = (e, t) => {
	switch (e) {
		case "p": return t.time({ width: "short" });
		case "pp": return t.time({ width: "medium" });
		case "ppp": return t.time({ width: "long" });
		default: return t.time({ width: "full" });
	}
}, um = {
	p: lm,
	P: (e, t) => {
		let n = e.match(/(P+)(p+)?/) || [], r = n[1], i = n[2];
		if (!i) return cm(e, t);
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
		return a.replace("{{date}}", cm(r, t)).replace("{{time}}", lm(i, t));
	}
}, dm = /^D+$/, fm = /^Y+$/, pm = [
	"D",
	"DD",
	"YY",
	"YYYY"
];
function mm(e) {
	return dm.test(e);
}
function hm(e) {
	return fm.test(e);
}
function gm(e, t, n) {
	let r = _m(e, t, n);
	if (console.warn(r), pm.includes(e)) throw RangeError(r);
}
function _m(e, t, n) {
	let r = e[0] === "Y" ? "years" : "days of the month";
	return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
var vm = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, ym = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, bm = /^'([^]*?)'?$/, xm = /''/g, Sm = /[a-zA-Z]/;
function Cm(e, t, n) {
	let r = Tp(), i = n?.locale ?? r.locale ?? Yp, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, o = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, s = Cp(e, n?.in);
	if (!Fp(s)) throw RangeError("Invalid time value");
	let c = t.match(ym).map((e) => {
		let t = e[0];
		return t === "p" || t === "P" ? (0, um[t])(e, i.formatLong) : e;
	}).join("").match(vm).map((e) => {
		if (e === "''") return {
			isToken: !1,
			value: "'"
		};
		let t = e[0];
		if (t === "'") return {
			isToken: !1,
			value: wm(e)
		};
		if (im[t]) return {
			isToken: !0,
			value: e
		};
		if (t.match(Sm)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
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
		return (!n?.useAdditionalWeekYearTokens && hm(a) || !n?.useAdditionalDayOfYearTokens && mm(a)) && gm(a, t, String(e)), (0, im[a[0]])(s, a, i.localize, l);
	}).join("");
}
function wm(e) {
	let t = e.match(bm);
	return t ? t[1].replace(xm, "'") : e;
}
function Tm(e, t, n, r) {
	var i = -1, a = e == null ? 0 : e.length;
	for (r && a && (n = e[++i]); ++i < a;) n = t(n, e[i], i, e);
	return n;
}
var Em = Ra({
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
}), Dm = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g, Om = RegExp("[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]", "g");
function km(e) {
	return e = jr(e), e && e.replace(Dm, Em).replace(Om, "");
}
var Am = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g;
function jm(e) {
	return e.match(Am) || [];
}
var Mm = /[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/;
function Nm(e) {
	return Mm.test(e);
}
var Pm = "\\ud800-\\udfff", Fm = "\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff", Im = "\\u2700-\\u27bf", Lm = "a-z\\xdf-\\xf6\\xf8-\\xff", Rm = "\\xac\\xb1\\xd7\\xf7", zm = "\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf", Bm = "\\u2000-\\u206f", Vm = " \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000", Hm = "A-Z\\xc0-\\xd6\\xd8-\\xde", Um = "\\ufe0e\\ufe0f", Wm = Rm + zm + Bm + Vm, Gm = "['’]", Km = "[" + Wm + "]", qm = "[" + Fm + "]", Jm = "\\d+", Ym = "[" + Im + "]", Xm = "[" + Lm + "]", Zm = "[^" + Pm + Wm + Jm + Im + Lm + Hm + "]", Qm = "(?:" + qm + "|\\ud83c[\\udffb-\\udfff])", $m = "[^" + Pm + "]", eh = "(?:\\ud83c[\\udde6-\\uddff]){2}", th = "[\\ud800-\\udbff][\\udc00-\\udfff]", nh = "[" + Hm + "]", rh = "\\u200d", ih = "(?:" + Xm + "|" + Zm + ")", ah = "(?:" + nh + "|" + Zm + ")", oh = "(?:" + Gm + "(?:d|ll|m|re|s|t|ve))?", sh = "(?:" + Gm + "(?:D|LL|M|RE|S|T|VE))?", ch = Qm + "?", lh = "[" + Um + "]?", uh = "(?:" + rh + "(?:" + [
	$m,
	eh,
	th
].join("|") + ")" + lh + ch + ")*", dh = "\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])", fh = "\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])", ph = lh + ch + uh, mh = "(?:" + [
	Ym,
	eh,
	th
].join("|") + ")" + ph, hh = RegExp([
	nh + "?" + Xm + "+" + oh + "(?=" + [
		Km,
		nh,
		"$"
	].join("|") + ")",
	ah + "+" + sh + "(?=" + [
		Km,
		nh + ih,
		"$"
	].join("|") + ")",
	nh + "?" + ih + "+" + oh,
	nh + "+" + sh,
	fh,
	dh,
	Jm,
	mh
].join("|"), "g");
function gh(e) {
	return e.match(hh) || [];
}
function _h(e, t, n) {
	return e = jr(e), t = n ? void 0 : t, t === void 0 ? Nm(e) ? gh(e) : jm(e) : e.match(t) || [];
}
var vh = RegExp("['’]", "g");
function yh(e) {
	return function(t) {
		return Tm(_h(km(t).replace(vh, "")), e, "");
	};
}
var bh = yh(function(e, t, n) {
	return e + (n ? "-" : "") + t.toLowerCase();
}), xh = Object.prototype.hasOwnProperty, Sh = Array.isArray, Ch = /* @__PURE__ */ new WeakMap(), wh = function(e, t) {
	return Ch.set(e, t), e;
};
function Th(e) {
	return Ch.has(e);
}
var Eh = function(e) {
	return Ch.get(e);
}, Dh = function(e, t) {
	Ch.set(e, t);
};
(function() {
	let e = [];
	for (let t = 0; t < 256; ++t) e.push("%" + ((t < 16 ? "0" : "") + t.toString(16)).toUpperCase());
	return e;
})();
var Oh = function(e) {
	for (; e.length > 1;) {
		let t = e.pop(), n = t.obj[t.prop];
		if (Sh(n)) {
			let e = [];
			for (let t = 0; t < n.length; ++t) n[t] !== void 0 && e.push(n[t]);
			t.obj[t.prop] = e;
		}
	}
}, kh = function(e, t) {
	let n = t && t.plainObjects ? Object.create(null) : {};
	for (let t = 0; t < e.length; ++t) e[t] !== void 0 && (n[t] = e[t]);
	return n;
}, Ah = function e(t, n, r) {
	if (!n) return t;
	if (typeof n != "object") {
		if (Sh(t)) t.push(n);
		else if (t && typeof t == "object") {
			if (Th(t)) {
				var i = Eh(t) + 1;
				t[i] = n, Dh(t, i);
			} else (r && (r.plainObjects || r.allowPrototypes) || !xh.call(Object.prototype, n)) && (t[n] = !0);
		} else return [t, n];
		return t;
	}
	if (!t || typeof t != "object") {
		if (Th(n)) {
			for (var a = Object.keys(n), o = r && r.plainObjects ? {
				__proto__: null,
				0: t
			} : { 0: t }, s = 0; s < a.length; s++) {
				var c = parseInt(a[s], 10);
				o[c + 1] = n[a[s]];
			}
			return wh(o, Eh(n) + 1);
		}
		return [t].concat(n);
	}
	let l = t;
	return Sh(t) && !Sh(n) && (l = kh(t, r)), Sh(t) && Sh(n) ? (n.forEach(function(n, i) {
		if (xh.call(t, i)) {
			let a = t[i];
			a && typeof a == "object" && n && typeof n == "object" ? t[i] = e(a, n, r) : t.push(n);
		} else t[i] = n;
	}), t) : Object.keys(n).reduce(function(t, i) {
		let a = n[i];
		if (xh.call(t, i) && (a = e(t[i], a, r)), i === "__proto__" ? Object.defineProperty(t, i, {
			configurable: !0,
			enumerable: !0,
			value: a,
			writable: !0
		}) : t[i] = a, Th(n) && !Th(t) && wh(t, Eh(n)), Th(t)) {
			let e = parseInt(i, 10);
			String(e) === i && e >= 0 && e > Eh(t) && Dh(t, e);
		}
		return t;
	}, l);
}, jh = function(e) {
	let t = e.replace(/\+/g, " ");
	try {
		return decodeURIComponent(t);
	} catch {
		return t;
	}
}, Mh = function(e) {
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
	return Oh(t), e;
}, Nh = function(e) {
	return Object.prototype.toString.call(e) === "[object RegExp]";
}, Ph = function(e, t, n, r) {
	if (Th(e)) {
		var i = Eh(e) + 1;
		return e[i] = t, Dh(e, i), e;
	}
	var a = [].concat(e, t);
	return a.length > n ? wh(kh(a, { plainObjects: r }), a.length - 1) : a;
}, Fh = function(e, t) {
	if (Sh(e)) {
		let n = [];
		for (let r = 0; r < e.length; r += 1) n.push(t(e[r]));
		return n;
	}
	return t(e);
}, Ih = Object.prototype.hasOwnProperty, Lh = Array.isArray, Rh = {
	allowDots: !1,
	allowEmptyArrays: !1,
	allowPrototypes: !1,
	allowSparse: !1,
	arrayLimit: 20,
	comma: !1,
	decodeDotInKeys: !1,
	decoder: jh,
	delimiter: "&",
	depth: 5,
	duplicates: "combine",
	ignoreQueryPrefix: !1,
	parameterLimit: 1e3,
	parseArrays: !0,
	plainObjects: !1,
	strictNullHandling: !1
}, zh = function(e, t) {
	return e && typeof e == "string" && t.comma && e.indexOf(",") > -1 ? e.split(",") : e;
}, Bh = function(e, t) {
	let n = { __proto__: null }, r = t.ignoreQueryPrefix ? e.replace(/^\?/, "") : e, i = t.parameterLimit === 1e400 ? void 0 : t.parameterLimit, a = r.split(t.delimiter, i), o = 0;
	for (; o < a.length; ++o) {
		let e = a[o], r = e.indexOf("]="), i = r === -1 ? e.indexOf("=") : r + 1, s, c;
		i === -1 ? (s = t.decoder(e, Rh.decoder, "key"), c = t.strictNullHandling ? null : "") : (s = t.decoder(e.slice(0, i), Rh.decoder, "key"), c = Fh(zh(e.slice(i + 1), t), function(e) {
			return t.decoder(e, Rh.decoder, "value");
		})), e.indexOf("[]=") > -1 && (c = Lh(c) ? [c] : c), t.comma && Lh(c) && c.length > t.arrayLimit && (c = Ph([], c, t.arrayLimit, t.plainObjects));
		let l = Ih.call(n, s);
		l && t.duplicates === "combine" ? n[s] = Ph(n[s], c, t.arrayLimit, t.plainObjects) : l && t.duplicates !== "last" || (n[s] = c);
	}
	return n;
}, Vh = function(e, t, n, r) {
	let i = r ? t : zh(t, n);
	for (let t = e.length - 1; t >= 0; --t) {
		let r, a = e[t];
		if (a === "[]" && n.parseArrays) r = Th(i) ? i : n.allowEmptyArrays && (i === "" || n.strictNullHandling && i === null) ? [] : Ph([], i, n.arrayLimit, n.plainObjects);
		else {
			r = n.plainObjects ? Object.create(null) : {};
			let e = a.charAt(0) === "[" && a.charAt(a.length - 1) === "]" ? a.slice(1, -1) : a, t = n.decodeDotInKeys ? e.replace(/%2E/g, ".") : e, o = parseInt(t, 10), s = !isNaN(o) && a !== t && String(o) === t && o >= 0 && n.parseArrays;
			!n.parseArrays && t === "" ? r = { 0: i } : s && o <= n.arrayLimit ? (r = [], r[o] = i) : s ? (r[o] = i, wh(r, o)) : t !== "__proto__" && (r[t] = i);
		}
		i = r;
	}
	return i;
}, Hh = function(e, t, n, r) {
	if (!e) return;
	let i = n.allowDots ? e.replace(/\.([^.[]+)/g, "[$1]") : e, a = /(\[[^[\]]*])/, o = /(\[[^[\]]*])/g, s = n.depth > 0 && a.exec(i), c = s ? i.slice(0, s.index) : i, l = [];
	if (c) {
		if (!n.plainObjects && Ih.call(Object.prototype, c) && !n.allowPrototypes) return;
		l.push(c);
	}
	let u = 0;
	for (; n.depth > 0 && (s = o.exec(i)) !== null && u < n.depth;) {
		if (u += 1, !n.plainObjects && Ih.call(Object.prototype, s[1].slice(1, -1)) && !n.allowPrototypes) return;
		l.push(s[1]);
	}
	return s && l.push("[" + i.slice(s.index) + "]"), Vh(l, t, n, r);
}, Uh = function(e) {
	if (!e) return Rh;
	if (e.allowEmptyArrays !== void 0 && typeof e.allowEmptyArrays != "boolean") throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
	if (e.decodeDotInKeys !== void 0 && typeof e.decodeDotInKeys != "boolean") throw TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
	if (e.decoder !== null && e.decoder !== void 0 && typeof e.decoder != "function") throw TypeError("Decoder has to be a function.");
	let t = e.duplicates === void 0 ? Rh.duplicates : e.duplicates;
	if (t !== "combine" && t !== "first" && t !== "last") throw TypeError("The duplicates option must be either combine, first, or last");
	return {
		allowDots: e.allowDots === void 0 ? e.decodeDotInKeys === !0 || Rh.allowDots : !!e.allowDots,
		allowEmptyArrays: typeof e.allowEmptyArrays == "boolean" ? !!e.allowEmptyArrays : Rh.allowEmptyArrays,
		allowPrototypes: typeof e.allowPrototypes == "boolean" ? e.allowPrototypes : Rh.allowPrototypes,
		allowSparse: typeof e.allowSparse == "boolean" ? e.allowSparse : Rh.allowSparse,
		arrayLimit: typeof e.arrayLimit == "number" ? e.arrayLimit : Rh.arrayLimit,
		comma: typeof e.comma == "boolean" ? e.comma : Rh.comma,
		decodeDotInKeys: typeof e.decodeDotInKeys == "boolean" ? e.decodeDotInKeys : Rh.decodeDotInKeys,
		decoder: typeof e.decoder == "function" ? e.decoder : Rh.decoder,
		delimiter: typeof e.delimiter == "string" || Nh(e.delimiter) ? e.delimiter : Rh.delimiter,
		depth: typeof e.depth == "number" || e.depth === !1 ? +e.depth : Rh.depth,
		duplicates: t,
		ignoreQueryPrefix: e.ignoreQueryPrefix === !0,
		parameterLimit: typeof e.parameterLimit == "number" ? e.parameterLimit : Rh.parameterLimit,
		parseArrays: e.parseArrays !== !1,
		plainObjects: typeof e.plainObjects == "boolean" ? e.plainObjects : Rh.plainObjects,
		strictNullHandling: typeof e.strictNullHandling == "boolean" ? e.strictNullHandling : Rh.strictNullHandling
	};
};
function Wh(e, t) {
	let n = Uh(t);
	if (e === "" || e == null) return n.plainObjects ? Object.create(null) : {};
	let r = typeof e == "string" ? Bh(e, n) : e, i = n.plainObjects ? Object.create(null) : {}, a = Object.keys(r);
	for (let t = 0; t < a.length; ++t) {
		let o = a[t], s = Hh(o, r[o], n, typeof e == "string");
		i = Ah(i, s, n);
	}
	return n.allowSparse === !0 ? i : Mh(i);
}
var Gh = () => /* @__PURE__ */ op(/* @__PURE__ */ Wf([/* @__PURE__ */ Pf(), /* @__PURE__ */ _f()]), /* @__PURE__ */ Zu(Number), /* @__PURE__ */ ll()), Kh = () => /* @__PURE__ */ op(/* @__PURE__ */ Wf([/* @__PURE__ */ Pf(), /* @__PURE__ */ Fd()]), /* @__PURE__ */ Zu((e) => e === !0 || e === "true")), qh = () => /* @__PURE__ */ op(/* @__PURE__ */ Wf([/* @__PURE__ */ Pf(), /* @__PURE__ */ Rd()]), /* @__PURE__ */ Zu((e) => e instanceof Date ? e : new Date(e)), /* @__PURE__ */ Zu((e) => e && Cm(e, "yyyy-MM-dd"))), Jh = () => /* @__PURE__ */ op(/* @__PURE__ */ Wf([/* @__PURE__ */ Pf(), /* @__PURE__ */ Rd()]), /* @__PURE__ */ Zu((e) => e && (e === "null" ? null : (typeof e == "string" && (e = new Date(e)), Cm(e, "yyyy-MM-dd HH:mm"))))), Yh = (e = /* @__PURE__ */ Ad()) => /* @__PURE__ */ op(/* @__PURE__ */ Wf([/* @__PURE__ */ Pf(), /* @__PURE__ */ jd(/* @__PURE__ */ Pf())]), /* @__PURE__ */ Zu((e) => Array.isArray(e) ? e : e.split(",")), /* @__PURE__ */ jd(e)), Xh = () => /* @__PURE__ */ op(/* @__PURE__ */ Wf([
	/* @__PURE__ */ Pf(),
	/* @__PURE__ */ _f(),
	/* @__PURE__ */ jd(/* @__PURE__ */ Pf()),
	/* @__PURE__ */ jd(/* @__PURE__ */ _f())
]), /* @__PURE__ */ Zu((e) => Array.isArray(e) ? e.map(Number) : typeof e == "string" ? e.split(",").map(Number) : [Number(e)]), /* @__PURE__ */ Zu((e) => e.map(Number))), Zh = () => /* @__PURE__ */ op(/* @__PURE__ */ Wf([/* @__PURE__ */ Pf(), /* @__PURE__ */ Ef(/* @__PURE__ */ Pf(), /* @__PURE__ */ Ad())]), /* @__PURE__ */ Zu((e) => typeof e == "string" ? Wh(e) : e), /* @__PURE__ */ Zu((e) => {
	let t = {};
	for (let n in e) zr(t, n, Hr(e, n));
	return t;
}));
function Qh() {
	return Zh();
}
Qh.number = Gh, Qh.boolean = Kh, Qh.date = qh, Qh.datetime = Jh, Qh.array = Yh, Qh.arrayNumber = Xh, Qh.object = Zh;
var $h = () => /* @__PURE__ */ op(/* @__PURE__ */ Pf(), /* @__PURE__ */ Zu((e) => {
	let t = e.split(/[;\n]/).filter(Boolean).filter((e) => e.includes("=")).map((e) => e.trim().split("=")), n = Object.fromEntries(t), r = {};
	for (let [e, t] of Object.entries(n)) {
		let n = t;
		t.startsWith("bool:") && (n = t.replace("bool:", "").trim() === "true"), zr(r, e, n);
	}
	return r;
})), eg = (e = {}) => /* @__PURE__ */ vf({
	page: /* @__PURE__ */ Sf(Qh.number(), 1),
	limit: /* @__PURE__ */ Sf(Qh.number(), e.maxLimit || 100),
	orderBy: /* @__PURE__ */ hf(e.orderFields ? Qh.array(/* @__PURE__ */ wf(e.orderFields)) : Qh.array(/* @__PURE__ */ Pf()), []),
	orderDirection: /* @__PURE__ */ hf(Qh.array(/* @__PURE__ */ Wf([/* @__PURE__ */ Xd("asc"), /* @__PURE__ */ Xd("desc")])), [])
});
function tg(e = {}) {
	return eg(e);
}
tg.base = eg;
var ng = /* @__PURE__ */ Xe({
	array: () => gp,
	arrayNumber: () => Xh,
	base: () => eg,
	boolean: () => Kh,
	date: () => qh,
	datetime: () => Jh,
	keyValue: () => $h,
	ms: () => vp,
	number: () => Gh,
	object: () => Zh,
	pagination: () => tg,
	url: () => Qh
}), rg = class {
	static __container_entry_key = "ValidatorService";
	v = {
		...es,
		extras: ng
	};
	create(e) {
		return e(this.v);
	}
	validate(e, t) {
		let { output: n, issues: r, success: i } = /* @__PURE__ */ up(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ _d(r), t = [];
			e.root && t.push(...e.root), e.nested && Object.entries(e.nested).forEach((e) => {
				let [n, r] = e;
				t.push(...r.map((e) => `${n}: ${e}`));
			});
			let n = new $e(t.length ? t.join(", ") : "Validation failed", 422);
			throw n.name = "ValidationError", Object.assign(n, { messages: t }), n;
		}
		return n;
	}
	async validateAsync(e, t) {
		let { output: n, issues: r, success: i } = await /* @__PURE__ */ dp(typeof t == "function" ? t(this.v) : t, e);
		if (!i) {
			let e = /* @__PURE__ */ Error("Validation failed"), t = /* @__PURE__ */ _d(r), n = {
				...t.root,
				...t.nested
			};
			throw Object.assign(e, { details: n }), e;
		}
		return n;
	}
	isValid(e, t) {
		let { success: n } = /* @__PURE__ */ up(typeof t == "function" ? t(this.v) : t, e);
		return n;
	}
}, ig = (e) => e !== null && !!e && typeof e == "object" && !Array.isArray(e);
function ag(e) {
	return Number(e) >= 0;
}
function og(e) {
	return typeof e == "object" && !!e;
}
function sg(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
function cg(e) {
	if (!og(e) || sg(e) !== "[object Object]") return !1;
	if (Object.getPrototypeOf(e) === null) return !0;
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
function lg(e, t) {
	return Object.keys(t).forEach((n) => {
		cg(t[n]) && cg(e[n]) ? (e[n] || (e[n] = {}), lg(e[n], t[n])) : e[n] = t[n];
	}), e;
}
function ug(e) {
	let t = e.split(".");
	if (!t.length) return "";
	let n = String(t[0]);
	for (let e = 1; e < t.length; e++) ag(t[e]) ? n += `[${t[e]}]` : n += `.${t[e]}`;
	return n;
}
function dg(e, t) {
	return {
		__type: "VVTypedSchema",
		async parse(n) {
			let r = await /* @__PURE__ */ dp(e, n, t);
			if (r.success) return {
				value: r.output,
				errors: []
			};
			let i = {};
			return fg(r.issues, i), { errors: Object.values(i) };
		},
		cast(n) {
			if (e.async) return n;
			let r = /* @__PURE__ */ up(e, n, t);
			if (r.success) return r.output;
			let i = /* @__PURE__ */ bd(/* @__PURE__ */ Sf(e));
			return ig(i) && ig(n) ? lg(i, n) : n;
		},
		describe(t) {
			try {
				if (!t) return {
					required: !mg(e),
					exists: !0
				};
				let n = pg(t, e);
				return n ? {
					required: !mg(n),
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
function fg(e, t) {
	e.forEach((e) => {
		let n = ug(/* @__PURE__ */ Ls(e) || "");
		e.issues && (fg(e.issues.flatMap((e) => e.issues || []), t), !n) || (t[n] || (t[n] = {
			errors: [],
			path: n
		}), t[n].errors.push(e.message));
	});
}
function pg(e, t) {
	if (_g(t) || vg(t)) return t.options.map((t) => pg(e, t)).find(Boolean) ?? null;
	if (!gg(t)) return null;
	if (Me(e)) return t.entries[je(e)];
	let n = (e || "").split(/\.|\[(\d+)\]/).filter(Boolean), r = t;
	for (let e = 0; e <= n.length; e++) {
		let t = n[e];
		if (!t || !r) return r;
		_g(r) && (r = r.options.find((e) => gg(e) && e.entries[t]) ?? r), vg(r) && (r = r.options.find((e) => gg(e) && e.entries[t]) ?? r), gg(r) ? r = r.entries[t] || null : ag(t) && hg(r) && (r = r.item);
	}
	return null;
}
function mg(e) {
	return e.type === "optional";
}
function hg(e) {
	return ig(e) && "item" in e;
}
function gg(e) {
	return ig(e) && "entries" in e;
}
function _g(e) {
	return e.type === "intersect";
}
function vg(e) {
	return e.type === "variant";
}
var yg = class {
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
		if (!t) throw new $e(`Layout ${e} not found`);
		return t;
	}
	getOptions() {
		return this.options;
	}
	getCurrent() {
		return this.currendId ? this.get(this.currendId) : null;
	}
	setCurrent(e) {
		this.currendId = e, rt.emit("layout:change", e);
	}
	setOptions(e = {}) {
		this.options = e, rt.emit("layout:set-options", e);
	}
};
tt.proxy(yg), I(/* @__PURE__ */ new Map());
var bg = tt.proxy("route"), xg = class {
	static __container_entry_key = "RouterClientService";
	vueRouter;
	constructor(e = {}) {
		let t = e.ssr ?? !1, n = Be({
			history: t ? ze() : Ve(),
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
			typeof d == "function" && u.push(d), Array.isArray(d) && u.push(...d), e.layout && typeof e.layout == "string" && zr(l, "meta.layout", e.layout), e.layout && typeof e.layout == "function" && zr(l, "meta.layout", e.layout(l)), u.length && (l.beforeEnter = u), e.transform && e.transform(l), i.push(l);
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
}, Sg = tt.proxy(xg);
function Cg(e, t) {
	return y() ? (N(e, t), !0) : !1;
}
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var wg = /* @__PURE__ */ new WeakMap();
function Tg(e, t, n = {}) {
	let { mode: r = "replace", route: i = He(), router: a = Ue(), transform: o } = n, s = (e) => e, c = (e) => e;
	typeof o == "function" ? s = o : o && (o.get && (s = o.get), o.set && (c = o.set)), wg.has(a) || wg.set(a, /* @__PURE__ */ new Map());
	let l = wg.get(a), u = i.query[e];
	Cg(() => {
		u = void 0;
	});
	let d, f = h((n, o) => (d = o, {
		get() {
			return n(), s(u === void 0 ? z(t) : u);
		},
		set(n) {
			n = c(n), u !== n && (u = n === z(t) ? void 0 : n, l.set(e, n === z(t) ? void 0 : n), o(), k(() => {
				if (l.size === 0) return;
				let e = Object.fromEntries(l.entries());
				l.clear();
				let { params: t, query: n, hash: o } = i;
				a[z(r)]({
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
	return V(() => i.query[e], (e) => {
		u !== s(e) && (u = e, d());
	}, { flush: "sync" }), f;
}
var Eg = (e, t, n) => Tg(e, t, {
	route: He() || bg,
	router: Ue() || Sg,
	...n
});
function Dg(e) {
	return typeof e == "string" ? `'${e}'` : new Og().serialize(e);
}
var Og = /*@__PURE__*/ function() {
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
function kg(e, t) {
	return e === t || Dg(e) === Dg(t);
}
function Ag(e, t, n) {
	let r = e.findIndex((e) => kg(e, t)), i = e.findIndex((e) => kg(e, n));
	if (r === -1 || i === -1) return [];
	let [a, o] = [r, i].sort((e, t) => e - t);
	return e.slice(a, o + 1);
}
function jg(e, t = -1e400, n = 1e400) {
	return Math.min(n, Math.max(t, e));
}
function q(e, t) {
	let n = typeof e == "string" && !t ? `${e}Context` : t, r = Symbol(n);
	return [(t) => {
		let n = C(r, t);
		if (n || n === null) return n;
		throw Error(`Injection \`${r.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
	}, (e) => (ae(r, e), e)];
}
function Mg() {
	let e = document.activeElement;
	if (e == null) return null;
	for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null;) e = e.shadowRoot.activeElement;
	return e;
}
function Ng(e, t, n) {
	let r = n.originalEvent.target, i = new CustomEvent(e, {
		bubbles: !1,
		cancelable: !0,
		detail: n
	});
	t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(i);
}
function Pg(e) {
	return e == null;
}
function Fg(e, t) {
	return Pg(e) ? !1 : Array.isArray(e) ? e.some((e) => kg(e, t)) : kg(e, t);
}
function Ig(e) {
	return e ? e.flatMap((e) => e.type === r ? Ig(e.children) : [e]) : [];
}
var Lg = ["INPUT", "TEXTAREA"];
function Rg(e, t, n, r = {}) {
	if (!t || r.enableIgnoredElement && Lg.includes(t.nodeName)) return null;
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
	return v || _ ? b = zg(y, t, {
		goForward: _ ? m : c === "ltr" ? d : f,
		loop: s
	}) : h ? b = y.at(0) || null : g && (b = y.at(-1) || null), u && b?.focus(), b;
}
function zg(e, t, n, r = e.includes(t) ? e.length : e.length + 1) {
	if (--r === 0) return null;
	let i = e.indexOf(t), a;
	if (a = i === -1 ? n.goForward ? 0 : e.length - 1 : n.goForward ? i + 1 : i - 1, !n.loop && (a < 0 || a >= e.length)) return null;
	let o = e[(a + e.length) % e.length];
	return o ? o.hasAttribute("disabled") && o.getAttribute("disabled") !== "false" ? zg(e, o, n, r) : o : null;
}
var [Bg, Vg] = /*#__PURE__*/ q("ConfigProvider"), Hg = /* @__PURE__ */ new WeakMap();
function Ug(e, t) {
	let n = Hg.get(e);
	n || (n = {
		owners: /* @__PURE__ */ new Set(),
		original: e.body.style.pointerEvents
	}, Hg.set(e, n)), n.owners.add(t), e.body.style.pointerEvents = "none";
}
function Wg(e, t) {
	let n = Hg.get(e);
	n?.owners.delete(t) && n.owners.size === 0 && (Hg.delete(e), e.body.style.pointerEvents = n.original);
}
function Gg(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null || Symbol.iterator in e ? !1 : Symbol.toStringTag in e ? Object.prototype.toString.call(e) === "[object Module]" : !0;
}
function Kg(e, t, n = ".", r) {
	if (!Gg(t)) return Kg(e, {}, n, r);
	let i = { ...t };
	for (let t of Object.keys(e)) {
		if (t === "__proto__" || t === "constructor") continue;
		let a = e[t];
		a != null && (r && r(i, t, a, n) || (i[t] = Array.isArray(a) && Array.isArray(i[t]) ? [...a, ...i[t]] : Gg(a) && Gg(i[t]) ? Kg(a, i[t], (n ? `${n}.` : "") + t.toString(), r) : a));
	}
	return i;
}
function qg(e) {
	return (...t) => t.reduce((t, n) => Kg(t, n, "", e), {});
}
var Jg = qg(), Yg = Symbol("useBodyScrollLock"), Xg = Ct(() => {
	let e = I(/* @__PURE__ */ new Map()), t = I(), n = s(() => {
		for (let t of e.value.values()) if (t) return !0;
		return !1;
	}), r = Bg({ scrollBody: I(!0) }), i = null, a = () => {
		document.body.style.paddingRight = "", document.body.style.marginRight = "", Wg(document, Yg), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", mt && i?.(), t.value = void 0;
	};
	return V(n, (e, o) => {
		if (!lt) return;
		if (!e) {
			o && a();
			return;
		}
		t.value === void 0 && (t.value = document.body.style.overflow);
		let s = window.innerWidth - document.documentElement.clientWidth, c = {
			padding: s,
			margin: 0
		}, l = r.scrollBody?.value ? typeof r.scrollBody.value == "object" ? Jg({
			padding: r.scrollBody.value.padding === !0 ? s : r.scrollBody.value.padding,
			margin: r.scrollBody.value.margin === !0 ? s : r.scrollBody.value.margin
		}, c) : c : {
			padding: 0,
			margin: 0
		};
		s > 0 && (document.body.style.paddingRight = typeof l.padding == "number" ? `${l.padding}px` : String(l.padding), document.body.style.marginRight = typeof l.margin == "number" ? `${l.margin}px` : String(l.margin), document.documentElement.style.setProperty("--scrollbar-width", `${s}px`), document.body.style.overflow = "hidden"), mt && (i = Ft(document, "touchmove", (e) => $g(e), { passive: !1 })), k(() => {
			n.value && (Ug(document, Yg), document.body.style.overflow = "hidden");
		});
	}, {
		immediate: !0,
		flush: "sync"
	}), e;
});
function Zg(e) {
	let t = Math.random().toString(36).substring(2, 7), n = Xg();
	n.value.set(t, e ?? !1);
	let r = s({
		get: () => n.value.get(t) ?? !1,
		set: (e) => n.value.set(t, e)
	});
	return Ot(() => {
		n.value.delete(t);
	}), r;
}
function Qg(e) {
	let t = window.getComputedStyle(e);
	if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
	{
		let t = e.parentNode;
		return !(t instanceof Element) || t.tagName === "BODY" ? !1 : Qg(t);
	}
}
function $g(e) {
	let t = e || window.event, n = t.target;
	return n instanceof Element && Qg(n) ? !1 : t.touches.length > 1 || (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
function e_(e, t) {
	return e - t * Math.floor(e / t);
}
var t_ = 1721426;
function n_(e, t, n, r) {
	t = i_(e, t);
	let i = t - 1, a = -2;
	return n <= 2 ? a = 0 : r_(t) && (a = -1), 1721425 + 365 * i + Math.floor(i / 4) - Math.floor(i / 100) + Math.floor(i / 400) + Math.floor((367 * n - 362) / 12 + a + r);
}
function r_(e) {
	return e % 4 == 0 && (e % 100 != 0 || e % 400 == 0);
}
function i_(e, t) {
	return e === "BC" ? 1 - t : t;
}
function a_(e) {
	let t = "AD";
	return e <= 0 && (t = "BC", e = 1 - e), [t, e];
}
var o_ = {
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
}, s_ = class {
	fromJulianDay(e) {
		let t = e, n = t - t_, r = Math.floor(n / 146097), i = e_(n, 146097), a = Math.floor(i / 36524), o = e_(i, 36524), s = Math.floor(o / 1461), c = e_(o, 1461), l = Math.floor(c / 365), [u, d] = a_(r * 400 + a * 100 + s * 4 + l + +(a !== 4 && l !== 4)), f = t - n_(u, d, 1, 1), p = 2;
		t < n_(u, d, 3, 1) ? p = 0 : r_(d) && (p = 1);
		let m = Math.floor(((f + p) * 12 + 373) / 367);
		return new w1(u, d, m, t - n_(u, d, m, 1) + 1);
	}
	toJulianDay(e) {
		return n_(e.era, e.year, e.month, e.day);
	}
	getDaysInMonth(e) {
		return o_[r_(e.year) ? "leapyear" : "standard"][e.month - 1];
	}
	getMonthsInYear(e) {
		return 12;
	}
	getDaysInYear(e) {
		return r_(e.year) ? 366 : 365;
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
}, c_ = {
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
function l_(e, t) {
	return t = K_(t, e.calendar), e.era === t.era && e.year === t.year && e.month === t.month && e.day === t.day;
}
function u_(e, t) {
	return t = K_(t, e.calendar), e = E_(e), t = E_(t), e.era === t.era && e.year === t.year && e.month === t.month;
}
function d_(e, t) {
	return p_(e.calendar, t.calendar) && l_(e, t);
}
function f_(e, t) {
	return p_(e.calendar, t.calendar) && u_(e, t);
}
function p_(e, t) {
	return e.isEqual?.(t) ?? t.isEqual?.(e) ?? e.identifier === t.identifier;
}
function m_(e, t) {
	return l_(e, v_(t));
}
var h_ = {
	sun: 0,
	mon: 1,
	tue: 2,
	wed: 3,
	thu: 4,
	fri: 5,
	sat: 6
};
function g_(e, t, n) {
	let r = e.calendar.toJulianDay(e), i = n ? h_[n] : j_(t), a = Math.ceil(r + 1 - i) % 7;
	return a < 0 && (a += 7), a;
}
function __(e) {
	return H_(Date.now(), e);
}
function v_(e) {
	return W_(__(e));
}
function y_(e, t) {
	return e.calendar.toJulianDay(e) - t.calendar.toJulianDay(t);
}
function b_(e, t) {
	return x_(e) - x_(t);
}
function x_(e) {
	return e.hour * 36e5 + e.minute * 6e4 + e.second * 1e3 + e.millisecond;
}
var S_ = null, C_ = !1;
function w_() {
	return S_ ??= new Intl.DateTimeFormat().resolvedOptions().timeZone, S_;
}
function T_() {
	return C_;
}
function E_(e) {
	return e.subtract({ days: e.day - 1 });
}
function D_(e) {
	return e.add({ days: e.calendar.getDaysInMonth(e) - e.day });
}
var O_ = /* @__PURE__ */ new Map(), k_ = /* @__PURE__ */ new Map();
function A_(e) {
	if (Intl.Locale) {
		let t = O_.get(e);
		return t || (t = new Intl.Locale(e).maximize().region, t && O_.set(e, t)), t;
	}
	let t = e.split("-")[1];
	return t === "u" ? void 0 : t;
}
function j_(e) {
	let t = k_.get(e);
	if (!t) {
		if (Intl.Locale) {
			let n = new Intl.Locale(e);
			if ("getWeekInfo" in n && (t = n.getWeekInfo(), t)) return k_.set(e, t), t.firstDay;
		}
		let n = A_(e);
		if (e.includes("-fw-")) {
			let n = e.split("-fw-")[1].split("-")[0];
			t = n === "mon" ? { firstDay: 1 } : n === "tue" ? { firstDay: 2 } : n === "wed" ? { firstDay: 3 } : n === "thu" ? { firstDay: 4 } : n === "fri" ? { firstDay: 5 } : n === "sat" ? { firstDay: 6 } : { firstDay: 0 };
		} else t = e.includes("-ca-iso8601") ? { firstDay: 1 } : { firstDay: n && c_[n] || 0 };
		k_.set(e, t);
	}
	return t.firstDay;
}
function M_(e) {
	return e = K_(e, new s_()), N_(i_(e.era, e.year), e.month, e.day, e.hour, e.minute, e.second, e.millisecond);
}
function N_(e, t, n, r, i, a, o) {
	let s = /* @__PURE__ */ new Date();
	return s.setUTCHours(r, i, a, o), s.setUTCFullYear(e, t - 1, n), s.getTime();
}
function P_(e, t) {
	if (t === "UTC") return 0;
	if (e > 0 && t === w_() && !T_()) return new Date(e).getTimezoneOffset() * -6e4;
	let { year: n, month: r, day: i, hour: a, minute: o, second: s } = I_(e, t);
	return N_(n, r, i, a, o, s, 0) - Math.floor(e / 1e3) * 1e3;
}
var F_ = /* @__PURE__ */ new Map();
function I_(e, t) {
	let n = F_.get(t);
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
	}), F_.set(t, n));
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
var L_ = 864e5;
function R_(e, t, n, r) {
	return (n === r ? [n] : [n, r]).filter((n) => z_(e, t, n));
}
function z_(e, t, n) {
	let r = I_(n, t);
	return e.year === r.year && e.month === r.month && e.day === r.day && e.hour === r.hour && e.minute === r.minute && e.second === r.second;
}
function B_(e, t, n = "compatible") {
	let r = G_(e);
	if (t === "UTC") return M_(r);
	if (t === w_() && n === "compatible" && !T_()) {
		r = K_(r, new s_());
		let e = /* @__PURE__ */ new Date(), t = i_(r.era, r.year);
		return e.setFullYear(t, r.month - 1, r.day), e.setHours(r.hour, r.minute, r.second, r.millisecond), e.getTime();
	}
	let i = M_(r), a = P_(i - L_, t), o = P_(i + L_, t), s = R_(r, t, i - a, i - o);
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
function V_(e, t, n = "compatible") {
	return new Date(B_(e, t, n));
}
function H_(e, t) {
	let n = P_(e, t), r = new Date(e + n), i = r.getUTCFullYear(), a = r.getUTCMonth() + 1, o = r.getUTCDate(), s = r.getUTCHours(), c = r.getUTCMinutes(), l = r.getUTCSeconds(), u = r.getUTCMilliseconds();
	return new E1(i < 1 ? "BC" : "AD", i < 1 ? -i + 1 : i, a, o, t, n, s, c, l, u);
}
function U_(e, t) {
	return H_(e.getTime(), t);
}
function W_(e) {
	return new w1(e.calendar, e.era, e.year, e.month, e.day);
}
function G_(e, t) {
	let n = 0, r = 0, i = 0, a = 0;
	if ("timeZone" in e) ({hour: n, minute: r, second: i, millisecond: a} = e);
	else if ("hour" in e && !t) return e;
	return t && ({hour: n, minute: r, second: i, millisecond: a} = t), new T1(e.calendar, e.era, e.year, e.month, e.day, n, r, i, a);
}
function K_(e, t) {
	if (p_(e.calendar, t)) return e;
	let n = t.fromJulianDay(e.calendar.toJulianDay(e)), r = e.copy();
	return r.calendar = t, r.era = n.era, r.year = n.year, r.month = n.month, r.day = n.day, n1(r), r;
}
function q_(e, t, n) {
	return e instanceof E1 ? e.timeZone === t ? e : Y_(e, t) : H_(B_(e, t, n), t);
}
function J_(e) {
	let t = M_(e) - e.offset;
	return new Date(t);
}
function Y_(e, t) {
	return K_(H_(M_(e) - e.offset, t), e.calendar);
}
var X_ = 36e5;
function Z_(e, t) {
	let n = e.copy(), r = "hour" in n ? u1(n, t) : 0;
	Q_(n, t.years || 0), n.calendar.balanceYearMonth && n.calendar.balanceYearMonth(n, e), n.month += t.months || 0, $_(n), t1(n), n.day += (t.weeks || 0) * 7, n.day += t.days || 0, n.day += r, e1(n), n.calendar.balanceDate && n.calendar.balanceDate(n), n.year < 1 && (n.year = 1, n.month = 1, n.day = 1);
	let i = n.calendar.getYearsInEra(n);
	if (n.year > i) {
		let e = n.calendar.isInverseEra?.(n);
		n.year = i, n.month = e ? 1 : n.calendar.getMonthsInYear(n), n.day = e ? 1 : n.calendar.getDaysInMonth(n);
	}
	n.month < 1 && (n.month = 1, n.day = 1);
	let a = n.calendar.getMonthsInYear(n);
	return n.month > a && (n.month = a, n.day = n.calendar.getDaysInMonth(n)), n.day = Math.max(1, Math.min(n.calendar.getDaysInMonth(n), n.day)), n;
}
function Q_(e, t) {
	e.calendar.isInverseEra?.(e) && (t = -t), e.year += t;
}
function $_(e) {
	for (; e.month < 1;) Q_(e, -1), e.month += e.calendar.getMonthsInYear(e);
	let t = 0;
	for (; e.month > (t = e.calendar.getMonthsInYear(e));) e.month -= t, Q_(e, 1);
}
function e1(e) {
	for (; e.day < 1;) e.month--, $_(e), e.day += e.calendar.getDaysInMonth(e);
	for (; e.day > e.calendar.getDaysInMonth(e);) e.day -= e.calendar.getDaysInMonth(e), e.month++, $_(e);
}
function t1(e) {
	e.month = Math.max(1, Math.min(e.calendar.getMonthsInYear(e), e.month)), e.day = Math.max(1, Math.min(e.calendar.getDaysInMonth(e), e.day));
}
function n1(e) {
	e.calendar.constrainDate && e.calendar.constrainDate(e), e.year = Math.max(1, Math.min(e.calendar.getYearsInEra(e), e.year)), t1(e);
}
function r1(e) {
	let t = {};
	for (let n in e) typeof e[n] == "number" && (t[n] = -e[n]);
	return t;
}
function i1(e, t) {
	return Z_(e, r1(t));
}
function a1(e, t) {
	let n = e.copy();
	return t.era != null && (n.era = t.era), t.year != null && (n.year = t.year), t.month != null && (n.month = t.month), t.day != null && (n.day = t.day), n1(n), n;
}
function o1(e, t) {
	let n = e.copy();
	return t.hour != null && (n.hour = t.hour), t.minute != null && (n.minute = t.minute), t.second != null && (n.second = t.second), t.millisecond != null && (n.millisecond = t.millisecond), c1(n), n;
}
function s1(e) {
	e.second += Math.floor(e.millisecond / 1e3), e.millisecond = l1(e.millisecond, 1e3), e.minute += Math.floor(e.second / 60), e.second = l1(e.second, 60), e.hour += Math.floor(e.minute / 60), e.minute = l1(e.minute, 60);
	let t = Math.floor(e.hour / 24);
	return e.hour = l1(e.hour, 24), t;
}
function c1(e) {
	e.millisecond = Math.max(0, Math.min(e.millisecond, 1e3)), e.second = Math.max(0, Math.min(e.second, 59)), e.minute = Math.max(0, Math.min(e.minute, 59)), e.hour = Math.max(0, Math.min(e.hour, 23));
}
function l1(e, t) {
	let n = e % t;
	return n < 0 && (n += t), n;
}
function u1(e, t) {
	return e.hour += t.hours || 0, e.minute += t.minutes || 0, e.second += t.seconds || 0, e.millisecond += t.milliseconds || 0, s1(e);
}
function d1(e, t, n, r) {
	let i = e.copy();
	switch (t) {
		case "era": {
			let t = e.calendar.getEras(), a = t.indexOf(e.era);
			if (a < 0) throw Error("Invalid era: " + e.era);
			a = p1(a, n, 0, t.length - 1, r?.round), i.era = t[a], n1(i);
			break;
		}
		case "year":
			i.calendar.isInverseEra?.(i) && (n = -n), i.year = p1(e.year, n, -1e400, 9999, r?.round), i.year === -1e400 && (i.year = 1), i.calendar.balanceYearMonth && i.calendar.balanceYearMonth(i, e);
			break;
		case "month":
			i.month = p1(e.month, n, 1, e.calendar.getMonthsInYear(e), r?.round);
			break;
		case "day":
			i.day = p1(e.day, n, 1, e.calendar.getDaysInMonth(e), r?.round);
			break;
		default: throw Error("Unsupported field " + t);
	}
	return e.calendar.balanceDate && e.calendar.balanceDate(i), n1(i), i;
}
function f1(e, t, n, r) {
	let i = e.copy();
	switch (t) {
		case "hour": {
			let t = e.hour, a = 0, o = 23;
			if (r?.hourCycle === 12) {
				let e = t >= 12;
				a = e ? 12 : 0, o = e ? 23 : 11;
			}
			i.hour = p1(t, n, a, o, r?.round);
			break;
		}
		case "minute":
			i.minute = p1(e.minute, n, 0, 59, r?.round);
			break;
		case "second":
			i.second = p1(e.second, n, 0, 59, r?.round);
			break;
		case "millisecond":
			i.millisecond = p1(e.millisecond, n, 0, 999, r?.round);
			break;
		default: throw Error("Unsupported field " + t);
	}
	return i;
}
function p1(e, t, n, r, i = !1) {
	if (i) {
		e += Math.sign(t), e < n && (e = r);
		let i = Math.abs(t);
		e = t > 0 ? Math.ceil(e / i) * i : Math.floor(e / i) * i, e > r && (e = n);
	} else e += t, e < n ? e = r - (n - e - 1) : e > r && (e = n + (e - r - 1));
	return e;
}
function m1(e, t) {
	let n;
	return n = t.years != null && t.years !== 0 || t.months != null && t.months !== 0 || t.weeks != null && t.weeks !== 0 || t.days != null && t.days !== 0 ? B_(Z_(G_(e), {
		years: t.years,
		months: t.months,
		weeks: t.weeks,
		days: t.days
	}), e.timeZone) : M_(e) - e.offset, n += t.milliseconds || 0, n += (t.seconds || 0) * 1e3, n += (t.minutes || 0) * 6e4, n += (t.hours || 0) * 36e5, K_(H_(n, e.timeZone), e.calendar);
}
function h1(e, t) {
	return m1(e, r1(t));
}
function g1(e, t, n, r) {
	switch (t) {
		case "hour": {
			let t = 0, i = 23;
			if (r?.hourCycle === 12) {
				let n = e.hour >= 12;
				t = n ? 12 : 0, i = n ? 23 : 11;
			}
			let a = G_(e), o = K_(o1(a, { hour: t }), new s_()), s = [B_(o, e.timeZone, "earlier"), B_(o, e.timeZone, "later")].filter((t) => H_(t, e.timeZone).day === o.day)[0], c = K_(o1(a, { hour: i }), new s_()), l = [B_(c, e.timeZone, "earlier"), B_(c, e.timeZone, "later")].filter((t) => H_(t, e.timeZone).day === c.day).pop(), u = M_(e) - e.offset, d = Math.floor(u / X_), f = u % X_;
			return u = p1(d, n, Math.floor(s / X_), Math.floor(l / X_), r?.round) * X_ + f, K_(H_(u, e.timeZone), e.calendar);
		}
		case "minute":
		case "second":
		case "millisecond": return f1(e, t, n, r);
		case "era":
		case "year":
		case "month":
		case "day": return K_(H_(B_(d1(G_(e), t, n, r), e.timeZone), e.timeZone), e.calendar);
		default: throw Error("Unsupported field " + t);
	}
}
function _1(e, t, n) {
	let r = G_(e), i = o1(a1(r, t), t);
	return i.compare(r) === 0 ? e : K_(H_(B_(i, e.timeZone, n), e.timeZone), e.calendar);
}
function v1(e) {
	return `${String(e.hour).padStart(2, "0")}:${String(e.minute).padStart(2, "0")}:${String(e.second).padStart(2, "0")}${e.millisecond ? String(e.millisecond / 1e3).slice(1) : ""}`;
}
function y1(e) {
	let t = K_(e, new s_()), n;
	return n = t.era === "BC" ? t.year === 1 ? "0000" : "-" + String(Math.abs(1 - t.year)).padStart(6, "00") : String(t.year).padStart(4, "0"), `${n}-${String(t.month).padStart(2, "0")}-${String(t.day).padStart(2, "0")}`;
}
function b1(e) {
	return `${y1(e)}T${v1(e)}`;
}
function x1(e) {
	let t = Math.sign(e) < 0 ? "-" : "+";
	e = Math.abs(e);
	let n = Math.floor(e / 36e5), r = Math.floor(e % 36e5 / 6e4), i = Math.floor(e % 36e5 % 6e4 / 1e3), a = `${t}${String(n).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
	return i !== 0 && (a += `:${String(i).padStart(2, "0")}`), a;
}
function S1(e) {
	return `${b1(e)}${x1(e.offset)}[${e.timeZone}]`;
}
function C1(e) {
	let t = typeof e[0] == "object" ? e.shift() : new s_(), n;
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
var w1 = class e {
	constructor(...e) {
		let [t, n, r, i, a] = C1(e);
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, n1(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day) : new e(this.calendar, this.year, this.month, this.day);
	}
	add(e) {
		return Z_(this, e);
	}
	subtract(e) {
		return i1(this, e);
	}
	set(e) {
		return a1(this, e);
	}
	cycle(e, t, n) {
		return d1(this, e, t, n);
	}
	toDate(e) {
		return V_(this, e);
	}
	toString() {
		return y1(this);
	}
	compare(e) {
		return y_(this, e);
	}
}, T1 = class e {
	constructor(...e) {
		let [t, n, r, i, a] = C1(e);
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, this.hour = e.shift() || 0, this.minute = e.shift() || 0, this.second = e.shift() || 0, this.millisecond = e.shift() || 0, n1(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond) : new e(this.calendar, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return Z_(this, e);
	}
	subtract(e) {
		return i1(this, e);
	}
	set(e) {
		return a1(o1(this, e), e);
	}
	cycle(e, t, n) {
		switch (e) {
			case "era":
			case "year":
			case "month":
			case "day": return d1(this, e, t, n);
			default: return f1(this, e, t, n);
		}
	}
	toDate(e, t) {
		return V_(this, e, t);
	}
	toString() {
		return b1(this);
	}
	compare(e) {
		let t = y_(this, e);
		return t === 0 ? b_(this, G_(e)) : t;
	}
}, E1 = class e {
	constructor(...e) {
		let [t, n, r, i, a] = C1(e), o = e.shift(), s = e.shift();
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, this.timeZone = o, this.offset = s, this.hour = e.shift() || 0, this.minute = e.shift() || 0, this.second = e.shift() || 0, this.millisecond = e.shift() || 0, n1(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond) : new e(this.calendar, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return m1(this, e);
	}
	subtract(e) {
		return h1(this, e);
	}
	set(e, t) {
		return _1(this, e, t);
	}
	cycle(e, t, n) {
		return g1(this, e, t, n);
	}
	toDate() {
		return J_(this);
	}
	toString() {
		return S1(this);
	}
	toAbsoluteString() {
		return this.toDate().toISOString();
	}
	compare(e) {
		return this.toDate().getTime() - q_(e, this.timeZone).toDate().getTime();
	}
}, D1 = [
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
], O1 = [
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
], k1 = [
	1867,
	1911,
	1925,
	1988,
	2018
], A1 = [
	"meiji",
	"taisho",
	"showa",
	"heisei",
	"reiwa"
];
function j1(e) {
	let t = D1.findIndex(([t, n, r]) => e.year < t || e.year === t && e.month < n || e.year === t && e.month === n && e.day < r);
	return t === -1 ? D1.length - 1 : t === 0 ? 0 : t - 1;
}
function M1(e) {
	let t = k1[A1.indexOf(e.era)];
	if (!t) throw Error("Unknown era: " + e.era);
	return new w1(e.year + t, e.month, e.day);
}
var N1 = class extends s_ {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = j1(t);
		return new w1(this, A1[n], t.year - k1[n], t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(M1(e));
	}
	balanceDate(e) {
		let t = M1(e), n = j1(t);
		A1[n] !== e.era && (e.era = A1[n], e.year = t.year - k1[n]), this.constrainDate(e);
	}
	constrainDate(e) {
		let t = A1.indexOf(e.era), n = O1[t];
		if (n != null) {
			let [r, i, a] = n, o = r - k1[t];
			e.year = Math.max(1, Math.min(o, e.year)), e.year === o && (e.month = Math.min(i, e.month), e.month === i && (e.day = Math.min(a, e.day)));
		}
		if (e.year === 1 && t >= 0) {
			let [, n, r] = D1[t];
			e.month = Math.max(n, e.month), e.month === n && (e.day = Math.max(r, e.day));
		}
	}
	getEras() {
		return A1;
	}
	getYearsInEra(e) {
		let t = A1.indexOf(e.era), n = D1[t], r = D1[t + 1];
		if (r == null) return 9999 - n[0] + 1;
		let i = r[0] - n[0];
		return (e.month < r[1] || e.month === r[1] && e.day < r[2]) && i++, i;
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(M1(e));
	}
	getMinimumMonthInYear(e) {
		let t = P1(e);
		return t ? t[1] : 1;
	}
	getMinimumDayInMonth(e) {
		let t = P1(e);
		return t && e.month === t[1] ? t[2] : 1;
	}
	constructor(...e) {
		super(...e), this.identifier = "japanese";
	}
};
function P1(e) {
	if (e.year === 1) return D1[A1.indexOf(e.era)];
}
var F1 = -543, I1 = class extends s_ {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = i_(t.era, t.year);
		return new w1(this, n - F1, t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(L1(e));
	}
	getEras() {
		return ["BE"];
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(L1(e));
	}
	balanceDate() {}
	constructor(...e) {
		super(...e), this.identifier = "buddhist";
	}
};
function L1(e) {
	let [t, n] = a_(e.year + F1);
	return new w1(t, n, e.month, e.day);
}
var R1 = 1911;
function z1(e) {
	return e.era === "minguo" ? e.year + R1 : 1 - e.year + R1;
}
function B1(e) {
	let t = e - R1;
	return t > 0 ? ["minguo", t] : ["before_minguo", 1 - t];
}
var V1 = class extends s_ {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), [n, r] = B1(i_(t.era, t.year));
		return new w1(this, n, r, t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(H1(e));
	}
	getEras() {
		return ["before_minguo", "minguo"];
	}
	balanceDate(e) {
		let [t, n] = B1(z1(e));
		e.era = t, e.year = n;
	}
	isInverseEra(e) {
		return e.era === "before_minguo";
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(H1(e));
	}
	getYearsInEra(e) {
		return e.era === "before_minguo" ? 9999 : 8088;
	}
	constructor(...e) {
		super(...e), this.identifier = "roc";
	}
};
function H1(e) {
	let [t, n] = a_(z1(e));
	return new w1(t, n, e.month, e.day);
}
var U1 = 1948320, W1 = [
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
], G1 = class {
	fromJulianDay(e) {
		let t = e - U1, n = 1 + Math.floor((33 * t + 3) / 12053), r = t - (365 * (n - 1) + Math.floor((8 * n + 21) / 33)), i = Math.floor(r < 216 ? r / 31 : (r - 6) / 30), a = r - W1[i] + 1;
		return new w1(this, n, i + 1, a);
	}
	toJulianDay(e) {
		let t = 1948319 + 365 * (e.year - 1) + Math.floor((8 * e.year + 21) / 33);
		return t += W1[e.month - 1], t += e.day, t;
	}
	getMonthsInYear() {
		return 12;
	}
	getDaysInMonth(e) {
		return e.month <= 6 ? 31 : e.month <= 11 || e_(25 * e.year + 11, 33) < 8 ? 30 : 29;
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
}, K1 = 78, q1 = 80, J1 = class extends s_ {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = t.year - K1, r = e - n_(t.era, t.year, 1, 1), i;
		r < q1 ? (n--, i = r_(t.year - 1) ? 31 : 30, r += i + 155 + 90 + 10) : (i = r_(t.year) ? 31 : 30, r -= q1);
		let a, o;
		if (r < i) a = 1, o = r + 1;
		else {
			let e = r - i;
			e < 155 ? (a = Math.floor(e / 31) + 2, o = e % 31 + 1) : (e -= 155, a = Math.floor(e / 30) + 7, o = e % 30 + 1);
		}
		return new w1(this, n, a, o);
	}
	toJulianDay(e) {
		let [t, n] = a_(e.year + K1), r, i;
		return r_(n) ? (r = 31, i = n_(t, n, 3, 21)) : (r = 30, i = n_(t, n, 3, 22)), e.month === 1 ? i + e.day - 1 : (i += r + Math.min(e.month - 2, 5) * 31, e.month >= 8 && (i += (e.month - 7) * 30), i += e.day - 1, i);
	}
	getDaysInMonth(e) {
		return e.month === 1 && r_(e.year + K1) || e.month >= 2 && e.month <= 6 ? 31 : 30;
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
}, Y1 = 1948440, X1 = 1948439, Z1 = 1300, Q1 = 1600, $1 = 460322;
function e0(e, t, n, r) {
	return r + Math.ceil(29.5 * (n - 1)) + (t - 1) * 354 + Math.floor((3 + 11 * t) / 30) + e - 1;
}
function t0(e, t, n) {
	let r = Math.floor((30 * (n - t) + 10646) / 10631), i = Math.min(12, Math.ceil((n - (29 + e0(t, r, 1, 1))) / 29.5) + 1);
	return new w1(e, r, i, n - e0(t, r, i, 1) + 1);
}
function n0(e) {
	return (14 + 11 * e) % 30 < 11;
}
var r0 = class {
	fromJulianDay(e) {
		return t0(this, Y1, e);
	}
	toJulianDay(e) {
		return e0(Y1, e.year, e.month, e.day);
	}
	getDaysInMonth(e) {
		let t = 29 + e.month % 2;
		return e.month === 12 && n0(e.year) && t++, t;
	}
	getMonthsInYear() {
		return 12;
	}
	getDaysInYear(e) {
		return n0(e.year) ? 355 : 354;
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
}, i0 = class extends r0 {
	fromJulianDay(e) {
		return t0(this, X1, e);
	}
	toJulianDay(e) {
		return e0(X1, e.year, e.month, e.day);
	}
	constructor(...e) {
		super(...e), this.identifier = "islamic-tbla";
	}
}, a0 = "qgpUDckO1AbqBmwDrQpVBakGkgepC9QF2gpcBS0NlQZKB1QLagutBa4ETwoXBYsGpQbVCtYCWwmdBE0KJg2VDawFtgm6AlsKKwWVCsoG6Qr0AnYJtgJWCcoKpAvSC9kF3AJtCU0FpQpSC6ULtAW2CVcFlwJLBaMGUgdlC2oFqworBZUMSg2lDcoF1gpXCasESwmlClILagt1BXYCtwhbBFUFqQW0BdoJ3QRuAjYJqgpUDbIN1QXaAlsJqwRVCkkLZAtxC7QFtQpVCiUNkg7JDtQG6QprCasEkwpJDaQNsg25CroEWworBZUKKgtVC1wFvQQ9Ah0JlQpKC1oLbQW2AjsJmwRVBqkGVAdqC2wFrQpVBSkLkgupC9QF2gpaBasKlQVJB2QHqgu1BbYCVgpNDiULUgtqC60FrgIvCZcESwalBqwG1gpdBZ0ETQoWDZUNqgW1BdoCWwmtBJUFygbkBuoK9QS2AlYJqgpUC9IL2QXqAm0JrQSVCkoLpQuyBbUJ1gSXCkcFkwZJB1ULagVrCisFiwpGDaMNygXWCtsEawJLCaUKUgtpC3UFdgG3CFsCKwVlBbQF2gntBG0BtgimClINqQ3UBdoKWwmrBFMGKQdiB6kLsgW1ClUFJQuSDckO0gbpCmsFqwRVCikNVA2qDbUJugQ7CpsETQqqCtUK2gJdCV4ELgqaDFUNsga5BroEXQotBZUKUguoC7QLuQXaAloJSgukDdEO6AZqC20FNQWVBkoNqA3UDdoGWwWdAisGFQtKC5ULqgWuCi4JjwwnBZUGqgbWCl0FnQI=", o0, s0;
function c0(e) {
	return $1 + s0[e - Z1];
}
function l0(e, t) {
	let n = e - Z1, r = 1 << 11 - (t - 1);
	return (o0[n] & r) === 0 ? 29 : 30;
}
function u0(e, t) {
	let n = c0(e);
	for (let r = 1; r < t; r++) n += l0(e, r);
	return n;
}
function d0(e) {
	return s0[e + 1 - Z1] - s0[e - Z1];
}
var f0 = class extends r0 {
	constructor() {
		if (super(), this.identifier = "islamic-umalqura", o0 ||= new Uint16Array(Uint8Array.from(atob(a0), (e) => e.charCodeAt(0)).buffer), !s0) {
			s0 = /* @__PURE__ */ new Uint32Array(301);
			let e = 0;
			for (let t = Z1; t <= Q1; t++) {
				s0[t - Z1] = e;
				for (let n = 1; n <= 12; n++) e += l0(t, n);
			}
		}
	}
	fromJulianDay(e) {
		let t = e - Y1, n = c0(Z1), r = c0(Q1);
		if (t < n || t > r) return super.fromJulianDay(e);
		{
			let e = 1299, n = 1, r = 1;
			for (; r > 0;) {
				e++, r = t - c0(e) + 1;
				let i = d0(e);
				if (r === i) {
					n = 12;
					break;
				}
				if (r < i) {
					let t = l0(e, n);
					for (n = 1; r > t;) r -= t, n++, t = l0(e, n);
					break;
				}
			}
			return new w1(this, e, n, t - u0(e, n) + 1);
		}
	}
	toJulianDay(e) {
		return e.year < Z1 || e.year > Q1 ? super.toJulianDay(e) : Y1 + u0(e.year, e.month) + (e.day - 1);
	}
	getDaysInMonth(e) {
		return e.year < Z1 || e.year > Q1 ? super.getDaysInMonth(e) : l0(e.year, e.month);
	}
	getDaysInYear(e) {
		return e.year < Z1 || e.year > Q1 ? super.getDaysInYear(e) : d0(e.year);
	}
}, p0 = 347997, m0 = 25920, h0 = 765433;
function g0(e) {
	return e_(e * 7 + 1, 19) < 7;
}
function _0(e) {
	let t = Math.floor((235 * e - 234) / 19), n = 12084 + 13753 * t, r = t * 29 + Math.floor(n / 25920);
	return e_(3 * (r + 1), 7) < 3 && (r += 1), r;
}
function v0(e) {
	let t = _0(e - 1), n = _0(e);
	return _0(e + 1) - n === 356 ? 2 : +(n - t === 382);
}
function y0(e) {
	return _0(e) + v0(e);
}
function b0(e) {
	return y0(e + 1) - y0(e);
}
function x0(e) {
	let t = b0(e);
	switch (t > 380 && (t -= 30), t) {
		case 353: return 0;
		case 354: return 1;
		case 355: return 2;
	}
}
function S0(e, t) {
	if (t >= 6 && !g0(e) && t++, t === 4 || t === 7 || t === 9 || t === 11 || t === 13) return 29;
	let n = x0(e);
	return t === 2 ? n === 2 ? 30 : 29 : t === 3 ? n === 0 ? 29 : 30 : t === 6 ? g0(e) ? 30 : 0 : 30;
}
var C0 = class {
	fromJulianDay(e) {
		let t = e - p0, n = t * m0 / h0, r = Math.floor((19 * n + 234) / 235) + 1, i = y0(r), a = Math.floor(t - i);
		for (; a < 1;) r--, i = y0(r), a = Math.floor(t - i);
		let o = 1, s = 0;
		for (; s < a;) s += S0(r, o), o++;
		o--, s -= S0(r, o);
		let c = a - s;
		return new w1(this, r, o, c);
	}
	toJulianDay(e) {
		let t = y0(e.year);
		for (let n = 1; n < e.month; n++) t += S0(e.year, n);
		return t + e.day + p0;
	}
	getDaysInMonth(e) {
		return S0(e.year, e.month);
	}
	getMonthsInYear(e) {
		return g0(e.year) ? 13 : 12;
	}
	getDaysInYear(e) {
		return b0(e.year);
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
		t.year !== e.year && (g0(t.year) && !g0(e.year) && t.month > 6 ? e.month-- : !g0(t.year) && g0(e.year) && t.month > 6 && e.month++);
	}
	constructor() {
		this.identifier = "hebrew";
	}
}, w0 = 1723856, T0 = 1824665, E0 = 5500;
function D0(e, t, n, r) {
	return e + 365 * t + Math.floor(t / 4) + 30 * (n - 1) + r - 1;
}
function O0(e, t) {
	let n = Math.floor(4 * (t - e) / 1461), r = 1 + Math.floor((t - D0(e, n, 1, 1)) / 30);
	return [
		n,
		r,
		t + 1 - D0(e, n, r, 1)
	];
}
function k0(e) {
	return Math.floor(e % 4 / 3);
}
function A0(e, t) {
	return t % 13 == 0 ? k0(e) + 5 : 30;
}
var j0 = class {
	fromJulianDay(e) {
		let [t, n, r] = O0(w0, e), i = "AM";
		return t <= 0 && (i = "AA", t += E0), new w1(this, i, t, n, r);
	}
	toJulianDay(e) {
		let t = e.year;
		return e.era === "AA" && (t -= E0), D0(w0, t, e.month, e.day);
	}
	getDaysInMonth(e) {
		return A0(e.year, e.month);
	}
	getMonthsInYear() {
		return 13;
	}
	getDaysInYear(e) {
		return 365 + k0(e.year);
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
}, M0 = class extends j0 {
	fromJulianDay(e) {
		let [t, n, r] = O0(w0, e);
		return t += E0, new w1(this, "AA", t, n, r);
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
}, N0 = class extends j0 {
	fromJulianDay(e) {
		let [t, n, r] = O0(T0, e), i = "CE";
		return t <= 0 && (i = "BCE", t = 1 - t), new w1(this, i, t, n, r);
	}
	toJulianDay(e) {
		let t = e.year;
		return e.era === "BCE" && (t = 1 - t), D0(T0, t, e.month, e.day);
	}
	getDaysInMonth(e) {
		let t = e.year;
		return e.era === "BCE" && (t = 1 - t), A0(t, e.month);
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
function P0(e) {
	switch (e) {
		case "buddhist": return new I1();
		case "ethiopic": return new j0();
		case "ethioaa": return new M0();
		case "coptic": return new N0();
		case "hebrew": return new C0();
		case "indian": return new J1();
		case "islamic-civil": return new r0();
		case "islamic-tbla": return new i0();
		case "islamic-umalqura": return new f0();
		case "japanese": return new N1();
		case "persian": return new G1();
		case "roc": return new V1();
		default: return new s_();
	}
}
var F0 = /* @__PURE__ */ new Map(), I0 = class {
	constructor(e, t = {}) {
		this.formatter = R0(e, t), this.options = t;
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
		return H0() && (this.resolvedHourCycle ||= U0(e.locale, this.options), e.hourCycle = this.resolvedHourCycle, e.hour12 = this.resolvedHourCycle === "h11" || this.resolvedHourCycle === "h12"), e.calendar === "ethiopic-amete-alem" && (e.calendar = "ethioaa"), e;
	}
}, L0 = {
	true: { ja: "h11" },
	false: {}
};
function R0(e, t = {}) {
	if (typeof t.hour12 == "boolean" && B0()) {
		t = { ...t };
		let n = L0[String(t.hour12)][e.split("-")[0]], r = t.hour12 ? "h12" : "h23";
		t.hourCycle = n ?? r, delete t.hour12;
	}
	let n = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (F0.has(n)) return F0.get(n);
	let r = new Intl.DateTimeFormat(e, t);
	return F0.set(n, r), r;
}
var z0 = null;
function B0() {
	return z0 ??= new Intl.DateTimeFormat("en-US", {
		hour: "numeric",
		hour12: !1
	}).format(new Date(2020, 2, 3, 0)) === "24", z0;
}
var V0 = null;
function H0() {
	return V0 ??= new Intl.DateTimeFormat("fr", {
		hour: "numeric",
		hour12: !1
	}).resolvedOptions().hourCycle === "h12", V0;
}
function U0(e, t) {
	if (!t.timeStyle && !t.hour) return;
	e = e.replace(/(-u-)?-nu-[a-zA-Z0-9]+/, ""), e += (e.includes("-u-") ? "" : "-u") + "-nu-latn";
	let n = R0(e, {
		...t,
		timeZone: void 0
	}), r = parseInt(n.formatToParts(new Date(2020, 2, 3, 0)).find((e) => e.type === "hour").value, 10), i = parseInt(n.formatToParts(new Date(2020, 2, 3, 23)).find((e) => e.type === "hour").value, 10);
	if (r === 0 && i === 23) return "h23";
	if (r === 24 && i === 23) return "h24";
	if (r === 0 && i === 11) return "h11";
	if (r === 12 && i === 11) return "h12";
	throw Error("Unexpected hour cycle result");
}
function W0(e, t = w_()) {
	return K0(e) ? e.toDate() : e.toDate(t);
}
function G0(e) {
	return e instanceof T1;
}
function K0(e) {
	return e instanceof E1;
}
function q0(e) {
	return G0(e) || K0(e);
}
function J0(e) {
	if (e instanceof Date) {
		let t = e.getFullYear(), n = e.getMonth() + 1;
		return new Date(t, n, 0).getDate();
	}
	return e.set({ day: 100 }).day;
}
function Y0(e, t) {
	return e.compare(t) < 0;
}
function X0(e, t) {
	return e.compare(t) > 0;
}
function Z0(e, t, n) {
	let r = g_(e, n, "sun");
	return t > r ? e.subtract({ days: r + 7 - t }) : t === r ? e : e.subtract({ days: r - t });
}
function Q0(e, t, n) {
	let r = g_(e, n, "sun"), i = t === 0 ? 6 : t - 1;
	return r === i ? e : r > i ? e.add({ days: 7 - r + i }) : e.add({ days: i - r });
}
function $0(e, t, n) {
	return e === t ? !0 : Array.isArray(e) || Array.isArray(t) ? !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length ? !1 : e.every((e, r) => {
		let i = t[r];
		return !!i && n(e, i);
	}) : !e || !t ? !1 : n(e, t);
}
function ev(e) {
	return Array.isArray(e) ? e.at(-1) : e;
}
function tv(e) {
	let { defaultValue: t, defaultPlaceholder: n, granularity: r = "day", locale: i = "en" } = e;
	if (Array.isArray(t) && t.length) return t.at(-1).copy();
	if (t && !Array.isArray(t)) return t.copy();
	if (n) return n.copy();
	let a = /* @__PURE__ */ new Date(), o = a.getFullYear(), s = a.getMonth() + 1, c = a.getDate(), l = [
		"hour",
		"minute",
		"second"
	], u = P0(new I0(i).resolvedOptions().calendar);
	return l.includes(r ?? "day") ? K_(new T1(o, s, c, 0, 0, 0), u) : K_(new w1(o, s, c), u);
}
function nv(e, t) {
	let n = [];
	for (let r = 0; r < e.length; r += t) n.push(e.slice(r, r + t));
	return n;
}
function rv(e) {
	let t = e.querySelector("[data-selected]");
	if (t) return t.focus();
	let n = e.querySelector("[data-today]");
	if (n) return n.focus();
	let r = e.querySelector("[data-value]:not([data-outside-view]):not([data-disabled])");
	if (r) return r.focus();
}
function iv(e, t) {
	let n = [], r = e.add({ days: 1 }), i = t;
	for (; r.compare(i) < 0;) n.push(r), r = r.add({ days: 1 });
	return n;
}
function av(e) {
	let { dateObj: t, weekStartsOn: n, fixedWeeks: r, locale: i } = e, a = J0(t), o = Array.from({ length: a }, (e, n) => t.set({ day: n + 1 })), s = E_(t), c = D_(t), l = Z0(s, n, i), u = Q0(c, n, i), d = iv(l.subtract({ days: 1 }), s), f = iv(c, u.add({ days: 1 })), p = d.length + o.length + f.length;
	if (r && p < 42) {
		let e = 42 - p, n = f.at(-1);
		n ||= D_(t);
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
		rows: nv(m, 7)
	};
}
function ov(e) {
	let { numberOfMonths: t, dateObj: n, ...r } = e, i = [];
	if (!t || t === 1) return i.push(av({
		...r,
		dateObj: n
	})), i;
	i.push(av({
		...r,
		dateObj: n
	}));
	for (let e = 1; e < t; e++) {
		let t = n.add({ months: e });
		i.push(av({
			...r,
			dateObj: t
		}));
	}
	return i;
}
function sv(e) {
	return (1 - g_(new w1(2025, 1, 6), e) + 7) % 7;
}
function cv(e) {
	let { baseDate: t, boundary: n, locale: r, weekStartsOn: i } = e, a = n === "start" ? Z0(t, i, r) : Q0(t, i, r), o = n === "start" ? -1 : 1;
	mv({
		...e,
		target: a,
		directionSign: o,
		allowOutsideView: !0
	});
}
function lv(e) {
	let { baseDate: t, isNext: n, isYear: r, isOutsideVisibleView: i } = e, a = n ? 1 : -1, o = pv(uv(t, r ? "year" : "month", a), e.minValue, e.maxValue), s = (e) => (r ? e.add({ years: a }) : e.add({ months: a })).set({ day: 1 });
	i(o) && (n && !e.isNextButtonDisabled(s) ? e.nextPage(s) : !n && !e.isPrevButtonDisabled(s) && e.prevPage(s)), mv({
		...e,
		target: o,
		directionSign: a
	});
}
function uv(e, t, n) {
	let r = e.add(t === "month" ? { months: n } : { years: n }), i = J0(r), a = Math.min(e.day, i);
	return r.set({ day: a });
}
function dv(e, t) {
	return W_(e).compare(W_(t));
}
function fv(e, t) {
	let n = K_(W_(t), e.calendar);
	return e.set({
		era: n.era,
		year: n.year,
		month: n.month,
		day: n.day
	});
}
function pv(e, t, n) {
	let r = e;
	return t && dv(r, t) < 0 && (r = fv(r, t)), n && dv(r, n) > 0 && (r = fv(r, n)), r;
}
function mv(e) {
	let t = pv(e.target, e.minValue, e.maxValue), n = 0, r = e.minValue && dv(t, e.minValue) === 0, i = e.maxValue && dv(t, e.maxValue) === 0;
	r || i ? r && e.directionSign < 0 ? n = 1 : i && e.directionSign > 0 && (n = -1) : n = e.allowOutsideView ? -e.directionSign : e.directionSign, e.onPlaceholderChange(t), k(() => hv(e.parentElement, t, n, 0, e));
}
function hv(e, t, n, r, i) {
	if (r >= 24) return;
	let a = `[data-value='${t.toString()}']`, o = e.querySelector(`${a}:not([data-outside-view])`) ?? (i.allowOutsideView ? e.querySelector(a) : null);
	if (!o) k(() => hv(e, t, n, r + 1, i));
	else if (o.hasAttribute("data-disabled") || o.hasAttribute("data-unavailable")) {
		if (!n) return;
		let a = pv(t.add({ days: n }), i.minValue, i.maxValue);
		if (a.compare(t) === 0) return;
		i.onPlaceholderChange(a), k(() => hv(e, a, n, r + 1, i));
	} else i.allowOutsideView && o.hasAttribute("data-outside-view") && !o.hasAttribute("tabindex") && o.setAttribute("tabindex", "-1"), o.focus();
}
var gv = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}]/u, _v = /android/i;
function vv() {
	return typeof navigator < "u" && _v.test(navigator.userAgent);
}
function yv(e) {
	let t = I(!1), n = I(!0), r = I(!1), i = s(() => t.value && n.value);
	function a() {
		t.value = !0, n.value = !0, r.value = !1;
	}
	function o(e) {
		e.data && (gv.test(e.data) ? (n.value = !0, r.value = !0) : vv() && !r.value && (n.value = !1));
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
		handleCompositionUpdate: o,
		handleCompositionEnd: c
	};
}
function bv(e, t = {}) {
	let n = I(e);
	function r() {
		return n.value;
	}
	function i(e) {
		n.value = e;
	}
	function a(e, r) {
		return new I0(n.value, {
			...t,
			...r
		}).format(e);
	}
	function o(e, t = !0) {
		return q0(e) && t ? a(W0(e), {
			dateStyle: "long",
			timeStyle: "long"
		}) : a(W0(e), { dateStyle: "long" });
	}
	function s(e, r = {}) {
		return new I0(n.value, {
			...t,
			month: "long",
			year: "numeric",
			...r
		}).format(e);
	}
	function c(e, r = {}) {
		return new I0(n.value, {
			...t,
			month: "long",
			...r
		}).format(e);
	}
	function l() {
		let e = v_(w_());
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
			label: c(W0(e.set({ month: t }))),
			value: t
		}));
	}
	function u(e, r = {}) {
		return new I0(n.value, {
			...t,
			year: "numeric",
			...r
		}).format(e);
	}
	function d(e, r) {
		return K0(e) ? new I0(n.value, {
			...t,
			...r,
			timeZone: e.timeZone
		}).formatToParts(W0(e)) : new I0(n.value, {
			...t,
			...r
		}).formatToParts(W0(e));
	}
	function f(e, r = "narrow") {
		return new I0(n.value, {
			...t,
			weekday: r
		}).format(e);
	}
	function p(e, r) {
		let i = new I0(n.value, {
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
function xv(e) {
	let t = Bg({ dir: I("ltr") });
	return s(() => e?.value || t.dir?.value || "ltr");
}
function Sv(e) {
	let t = v(), n = t?.type.emits, r = {};
	return n?.length || console.warn(`No emitted event found. Please check component: ${t?.type.__name}`), n?.forEach((t) => {
		r[de(a(t))] = (...n) => e(t, ...n);
	}), r;
}
function Cv(e) {
	let t = s(() => B(e)), n = s(() => new Intl.Collator("en", {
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
var wv = 0;
function Tv() {
	be((e) => {
		if (!lt) return;
		let t = document.querySelectorAll("[data-reka-focus-guard]");
		document.body.insertAdjacentElement("afterbegin", t[0] ?? Ev()), document.body.insertAdjacentElement("beforeend", t[1] ?? Ev()), wv++, e(() => {
			wv === 1 && document.querySelectorAll("[data-reka-focus-guard]").forEach((e) => e.remove()), wv--;
		});
	});
}
function Ev() {
	let e = document.createElement("span");
	return e.setAttribute("data-reka-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
function Dv(e) {
	return s(() => !z(e) || !!Pt(e)?.closest("form"));
}
function J() {
	let e = v(), t = I(), n = s(() => r());
	ie(() => {
		n.value !== r() && he(t);
	});
	function r() {
		return t.value && "$el" in t.value && ["#text", "#comment"].includes(t.value.$el.nodeName) ? t.value.$el.nextElementSibling : Pt(t);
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
	function o(n) {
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
		forwardRef: o,
		currentRef: t,
		currentElement: n
	};
}
function Ov(e) {
	let t = v(), n = Object.keys(t?.type.props ?? {}).reduce((e, n) => {
		let r = (t?.type.props[n]).default;
		return r !== void 0 && (e[n] = r), e;
	}, {}), r = pe(e);
	return s(() => {
		let e = {}, i = t?.vnode.props ?? {};
		return Object.keys(i).forEach((t) => {
			e[a(t)] = i[t];
		}), Object.keys({
			...n,
			...e
		}).reduce((e, t) => (r.value[t] !== void 0 && (e[t] = r.value[t]), e), {});
	});
}
function kv(e, t) {
	let n = Ov(e), r = t ? Sv(t) : {};
	return s(() => ({
		...n.value,
		...r
	}));
}
function Av() {
	let e = v()?.vnode?.scopeId;
	return e ? { [e]: "" } : {};
}
function jv(e, t) {
	let n = Et(!1, 300);
	it(() => {
		n.value = !1;
	});
	let r = I(null), i = at();
	function a() {
		r.value = null, n.value = !1;
	}
	function o(e, t) {
		if (!t) return;
		let i = e.currentTarget, a = {
			x: e.clientX,
			y: e.clientY
		}, o = Nv(a, Mv(a, i.getBoundingClientRect()), 1), s = Pv(t.getBoundingClientRect()), c = Iv([...o, ...s]);
		r.value = c, n.value = !0;
	}
	return be((n) => {
		if (e.value && t.value) {
			let r = e.value, i = t.value, a = (e) => o(e, i), s = (e) => o(e, r);
			r.addEventListener("pointerleave", a), i.addEventListener("pointerleave", s), n(() => {
				r.removeEventListener("pointerleave", a), i.removeEventListener("pointerleave", s);
			});
		}
	}), be((n) => {
		if (r.value) {
			let o = (n) => {
				if (!r.value || !(n.target instanceof Element)) return;
				let o = n.target, s = {
					x: n.clientX,
					y: n.clientY
				}, c = e.value?.contains(o) || t.value?.contains(o), l = !Fv(s, r.value), u = !!o.closest("[data-grace-area-trigger]");
				c ? a() : (l || u) && (a(), i.trigger());
			}, s = e.value?.ownerDocument;
			s?.addEventListener("pointermove", o), n(() => s?.removeEventListener("pointermove", o));
		}
	}), {
		isPointerInTransit: n,
		onPointerExit: i.on
	};
}
function Mv(e, t) {
	let n = Math.abs(t.top - e.y), r = Math.abs(t.bottom - e.y), i = Math.abs(t.right - e.x), a = Math.abs(t.left - e.x);
	switch (Math.min(n, r, i, a)) {
		case a: return "left";
		case i: return "right";
		case n: return "top";
		case r: return "bottom";
		default: throw Error("unreachable");
	}
}
function Nv(e, t, n = 5) {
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
function Pv(e) {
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
function Fv(e, t) {
	let { x: n, y: r } = e, i = !1;
	for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
		let o = t[e].x, s = t[e].y, c = t[a].x, l = t[a].y;
		s > r != l > r && n < (c - o) * (r - s) / (l - s) + o && (i = !i);
	}
	return i;
}
function Iv(e) {
	let t = e.slice();
	return t.sort((e, t) => e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : +(e.y > t.y)), Lv(t);
}
function Lv(e) {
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
var Rv = function(e) {
	return typeof document > "u" ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
}, zv = /* @__PURE__ */ new WeakMap(), Bv = /* @__PURE__ */ new WeakMap(), Vv = {}, Hv = 0, Uv = function(e) {
	return e && (e.host || Uv(e.parentNode));
}, Wv = function(e, t) {
	return t.map(function(t) {
		if (e.contains(t)) return t;
		var n = Uv(t);
		return n && e.contains(n) ? n : (console.error("aria-hidden", t, "in not contained inside", e, ". Doing nothing"), null);
	}).filter(function(e) {
		return !!e;
	});
}, Gv = function(e, t, n, r) {
	var i = Wv(t, Array.isArray(e) ? e : [e]);
	Vv[n] || (Vv[n] = /* @__PURE__ */ new WeakMap());
	var a = Vv[n], o = [], s = /* @__PURE__ */ new Set(), c = new Set(i), l = function(e) {
		e && !s.has(e) && (s.add(e), l(e.parentNode));
	};
	i.forEach(l);
	var u = function(e) {
		e && !c.has(e) && Array.prototype.forEach.call(e.children, function(e) {
			if (s.has(e)) u(e);
			else try {
				var t = e.getAttribute(r), i = t !== null && t !== "false", c = (zv.get(e) || 0) + 1, l = (a.get(e) || 0) + 1;
				zv.set(e, c), a.set(e, l), o.push(e), c === 1 && i && Bv.set(e, !0), l === 1 && e.setAttribute(n, "true"), i || e.setAttribute(r, "true");
			} catch (t) {
				console.error("aria-hidden: cannot operate on ", e, t);
			}
		});
	};
	return u(t), s.clear(), Hv++, function() {
		o.forEach(function(e) {
			var t = zv.get(e) - 1, i = a.get(e) - 1;
			zv.set(e, t), a.set(e, i), t || (Bv.has(e) || e.removeAttribute(r), Bv.delete(e)), i || e.removeAttribute(n);
		}), Hv--, Hv || (zv = /* @__PURE__ */ new WeakMap(), zv = /* @__PURE__ */ new WeakMap(), Bv = /* @__PURE__ */ new WeakMap(), Vv = {});
	};
}, Kv = function(e, t, n) {
	n === void 0 && (n = "data-aria-hidden");
	var r = Array.from(Array.isArray(e) ? e : [e]), i = t || Rv(e);
	return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), Gv(r, i, n, "aria-hidden")) : function() {
		return null;
	};
};
function qv(e) {
	let t;
	V(() => Pt(e), (e) => {
		let n = !1;
		try {
			n = !!e?.closest("[popover]:not(:popover-open)");
		} catch {}
		e && !n ? t = Kv(e) : t && t();
	}), re(() => {
		t && t();
	});
}
var Jv = 0;
function Yv(e, n = "reka") {
	if (e) return e;
	let r, i = Bg({ useId: void 0 });
	return r = i.useId ? i.useId() : "useId" in t ? t.useId?.() : `${++Jv}`, n ? `${n}-${r}` : r;
}
function Xv() {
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
function Zv(e) {
	let t = Bg({ locale: I("en") });
	return s(() => e?.value || t.locale?.value || "en");
}
function Qv(e) {
	let t = I(), n = s(() => t.value?.width ?? 0), r = s(() => t.value?.height ?? 0), i;
	return M(() => {
		let n = Pt(e);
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
	}), re(() => {
		i?.disconnect(), i = void 0;
	}), {
		width: n,
		height: r
	};
}
function $v(e, t) {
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
function ey(e) {
	let t = Et("", 1e3);
	return {
		search: t,
		handleTypeaheadSearch: (n, r) => {
			if (t.value += n, e) e(n);
			else {
				let e = Mg(), n = r.map((e) => ({
					...e,
					textValue: e.value?.textValue ?? e.ref.textContent?.trim() ?? ""
				})), i = n.find((t) => t.ref === e), a = ny(n.map((e) => e.textValue), t.value, i?.textValue), o = n.find((e) => e.textValue === a);
				return o && o.ref.focus(), o?.ref;
			}
		},
		resetTypeahead: () => {
			t.value = "";
		}
	};
}
function ty(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
function ny(e, t, n) {
	let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1, a = ty(e, Math.max(i, 0));
	r.length === 1 && (a = a.filter((e) => e !== n));
	let o = a.find((e) => e.toLowerCase().startsWith(r.toLowerCase()));
	return o === n ? void 0 : o;
}
function ry(e, t) {
	let n = I({}), r = I("none"), i = I(e), a = e.value ? "mounted" : "unmounted", o, c = t.value?.ownerDocument.defaultView ?? Nt, { state: l, dispatch: u } = $v(a, {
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
		if (lt) {
			let n = new CustomEvent(e, {
				bubbles: !1,
				cancelable: !1
			});
			t.value?.dispatchEvent(n);
		}
	};
	V(e, async (e, i) => {
		let a = i !== e;
		if (await k(), a) {
			let a = r.value, o = iy(t.value);
			e ? (u("MOUNT"), d("enter"), o === "none" && d("after-enter")) : o === "none" || o === "undefined" || n.value?.display === "none" ? (u("UNMOUNT"), d("leave"), d("after-leave")) : i && a !== o ? (u("ANIMATION_OUT"), d("leave")) : (u("UNMOUNT"), d("after-leave"));
		}
	}, { immediate: !0 });
	let f = (e) => {
		if (e.target !== t.value) return;
		let n = iy(t.value), r = n.includes(CSS.escape(e.animationName)), a = l.value === "mounted" ? "enter" : "leave";
		if (r && (d(`after-${a}`), u("ANIMATION_END"), !i.value)) {
			let e = t.value.style.animationFillMode;
			t.value.style.animationFillMode = "forwards", o = c?.setTimeout(() => {
				t.value?.style.animationFillMode === "forwards" && (t.value.style.animationFillMode = e);
			});
		}
		n === "none" && u("ANIMATION_END");
	}, p = (e) => {
		e.target === t.value && (r.value = iy(t.value));
	}, m = V(t, (e, t) => {
		e ? (n.value = getComputedStyle(e), e.addEventListener("animationstart", p), e.addEventListener("animationcancel", f), e.addEventListener("animationend", f)) : (u("ANIMATION_END"), o !== void 0 && c?.clearTimeout(o), t?.removeEventListener("animationstart", p), t?.removeEventListener("animationcancel", f), t?.removeEventListener("animationend", f));
	}, { immediate: !0 }), h = V(l, () => {
		let e = iy(t.value);
		r.value = l.value === "mounted" ? e : "none";
	});
	return re(() => {
		m(), h(), t.value && (t.value.removeEventListener("animationstart", p), t.value.removeEventListener("animationcancel", f), t.value.removeEventListener("animationend", f)), o !== void 0 && c?.clearTimeout(o);
	}), { isPresent: s(() => ["mounted", "unmountSuspended"].includes(l.value)) };
}
function iy(e) {
	return e && getComputedStyle(e).animationName || "none";
}
var ay = /*#__PURE__*/ g({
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
		let { present: r, forceMount: i } = me(e), a = I(), { isPresent: o } = ry(r, a);
		n({ present: o });
		let s = t.default({ present: o.value });
		s = Ig(s || []);
		let c = v();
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
		return () => i.value || r.value || o.value ? x(t.default({ present: o.value })[0], { ref: (e) => {
			let t = Pt(e);
			return t?.hasAttribute === void 0 || (t?.hasAttribute("data-reka-popper-content-wrapper") ? a.value = t.firstElementChild : a.value = t), t;
		} }) : null;
	}
}), oy = /*#__PURE__*/ g({
	name: "PrimitiveSlot",
	inheritAttrs: !1,
	setup(e, { attrs: t, slots: r }) {
		return () => {
			if (!r.default) return null;
			let e = Ig(r.default()), i = e.findIndex((e) => e.type !== n);
			if (i === -1) return e;
			let a = e[i];
			delete a.props?.ref;
			let s = a.props ? O(t, a.props) : t, c = o({
				...a,
				props: {}
			}, s);
			return e.length === 1 ? c : (e[i] = c, e);
		};
	}
}), sy = [
	"area",
	"img",
	"input"
], Y = /*#__PURE__*/ g({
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
		return typeof r == "string" && sy.includes(r) ? () => x(r, t) : r === "template" ? () => x(oy, t, { default: n.default }) : () => x(e.as, t, { default: n.default });
	}
});
function cy() {
	let e = I();
	return {
		primitiveElement: e,
		currentElement: s(() => ["#text", "#comment"].includes(e.value?.$el.nodeName) ? e.value?.$el.nextElementSibling : Pt(e))
	};
}
var [ly, uy] = /*#__PURE__*/ q("CollapsibleRoot"), dy = /* @__PURE__ */ g({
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
		let r = e, i = qt(r, "open", n, {
			defaultValue: r.defaultOpen,
			passive: r.open === void 0
		}), { disabled: a, unmountOnHide: o } = me(r);
		return uy({
			contentId: "",
			disabled: a,
			open: i,
			unmountOnHide: o,
			onOpenToggle: () => {
				a.value || (i.value = !i.value);
			}
		}), t({ open: i }), J(), (t, n) => (P(), c(B(Y), {
			as: e.as,
			"as-child": r.asChild,
			"data-state": B(i) ? "open" : "closed",
			"data-disabled": B(a) ? "" : void 0
		}, {
			default: H(() => [L(t.$slots, "default", { open: B(i) })]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"data-state",
			"data-disabled"
		]));
	}
}), fy = /* @__PURE__ */ g({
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
		let n = e, r = t, i = ly();
		i.contentId ||= Yv(void 0, "reka-collapsible-content");
		let a = I(), { forwardRef: o, currentElement: u } = J(), d = I(0), f = I(0), p = s(() => i.open.value), h = I(p.value), g = I();
		V(() => [p.value, a.value?.present], async () => {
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
		let _ = s(() => h.value && i.open.value);
		return M(() => {
			requestAnimationFrame(() => {
				h.value = !1;
			});
		}), Ft(u, "beforematch", (e) => {
			requestAnimationFrame(() => {
				i.onOpenToggle(), r("contentFound");
			});
		}), (t, r) => (P(), c(B(ay), {
			ref_key: "presentRef",
			ref: a,
			present: e.forceMount || B(i).open.value,
			"force-mount": !0
		}, {
			default: H(({ present: r }) => [m(B(Y), O(t.$attrs, {
				id: B(i).contentId,
				ref: B(o),
				"as-child": n.asChild,
				as: e.as,
				hidden: r ? void 0 : B(i).unmountOnHide.value ? "" : "until-found",
				"data-state": _.value ? void 0 : B(i).open.value ? "open" : "closed",
				"data-disabled": B(i).disabled?.value ? "" : void 0,
				style: {
					"--reka-collapsible-content-height": `${f.value}px`,
					"--reka-collapsible-content-width": `${d.value}px`
				}
			}), {
				default: H(() => [!B(i).unmountOnHide.value || r ? L(t.$slots, "default", {}, void 0, void 0, 0) : l("v-if", !0)]),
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
}), py = /* @__PURE__ */ g({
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
		J();
		let n = ly();
		return (r, i) => (P(), c(B(Y), {
			type: e.as === "button" ? "button" : void 0,
			as: e.as,
			"as-child": t.asChild,
			"aria-controls": B(n).contentId,
			"aria-expanded": B(n).open.value,
			"data-state": B(n).open.value ? "open" : "closed",
			"data-disabled": B(n).disabled?.value ? "" : void 0,
			disabled: B(n).disabled?.value,
			onClick: B(n).onOpenToggle
		}, {
			default: H(() => [L(r.$slots, "default")]),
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
}), [my, hy] = /*#__PURE__*/ q("AccordionRoot"), gy = /* @__PURE__ */ function(e) {
	return e.Open = "open", e.Closed = "closed", e;
}(gy || {}), [_y, vy] = /*#__PURE__*/ q("AccordionItem"), [yy, by] = /*#__PURE__*/ q("DialogRoot"), xy = /* @__PURE__ */ g({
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
		let n = e, r = qt(n, "open", t, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), i = I(), a = I(), { modal: o, unmountOnHide: s } = me(n);
		return by({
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
		}), (e, t) => L(e.$slots, "default", {
			open: B(r),
			close: () => r.value = !1
		});
	}
}), Sy = /* @__PURE__ */ g({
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
		J();
		let n = yy();
		return (r, i) => (P(), c(B(Y), O(t, {
			type: e.as === "button" ? "button" : void 0,
			onClick: i[0] ||= (e) => B(n).onOpenChange(!1)
		}), {
			default: H(() => [L(r.$slots, "default")]),
			_: 3
		}, 16, ["type"]));
	}
}), Cy = "dismissableLayer.pointerDownOutside", wy = "dismissableLayer.focusOutside";
function Ty(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e.ownerDocument?.defaultView;
	return typeof Element < "u" && e instanceof Element || !!t && e instanceof t.Element;
}
function Ey(e, t) {
	if (!Ty(t)) return !1;
	if (e.contains(t)) return !0;
	let n = t.closest("[data-dismissable-layer]"), r = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]"), i = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
	return !!(n && (r === n || i.indexOf(r) < i.indexOf(n)));
}
function Dy(e, t, n = !0) {
	let r = I(!1), i = I(() => {});
	return be((a) => {
		if (!lt || !z(n)) return;
		let o = t?.value?.ownerDocument ?? globalThis.document, s = async (n) => {
			let a = n.target;
			if (t?.value && a) {
				if (Ey(t.value, a)) o.removeEventListener("click", i.value), r.value = !1;
				else {
					if (n.target && !r.value) {
						let t = { originalEvent: n };
						function r() {
							Ng(Cy, e, t);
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
		z(n) && (r.value = !0);
	} };
}
function Oy(e, t, n = !0) {
	let r = I(!1);
	return be((i) => {
		if (!lt || !z(n)) return;
		let a = t?.value?.ownerDocument ?? globalThis.document, o = async (n) => {
			if (!t?.value) return;
			await k(), await k();
			let i = n.target;
			t.value && i && !Ey(t.value, i) && n.target && !r.value && Ng(wy, e, { originalEvent: n });
		};
		a.addEventListener("focusin", o), i(() => a.removeEventListener("focusin", o));
	}), {
		onFocusCapture: () => {
			z(n) && (r.value = !0);
		},
		onBlurCapture: () => {
			z(n) && (r.value = !1);
		}
	};
}
var ky = /*#__PURE__*/ F({
	layersRoot: /* @__PURE__ */ new Set(),
	layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
	branches: /* @__PURE__ */ new Set()
}), Ay = /* @__PURE__ */ g({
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
		let n = e, r = t, { forwardRef: i, currentElement: a } = J(), o = s(() => a.value?.ownerDocument ?? globalThis.document), l = s(() => ky.layersRoot), u = s(() => a.value ? Array.from(l.value).indexOf(a.value) : -1), d = s(() => ky.layersWithOutsidePointerEventsDisabled.size > 0), f = s(() => {
			let e = Array.from(l.value), [t] = [...ky.layersWithOutsidePointerEventsDisabled].slice(-1), n = e.indexOf(t);
			return u.value >= n;
		}), p = Dy(async (e) => {
			let t = [...ky.branches].some((t) => t?.contains(e.target));
			n.present && f.value && !t && (r("pointerDownOutside", e), r("interactOutside", e), await k(), e.defaultPrevented || r("dismiss"));
		}, a, () => n.present), m = Oy((e) => {
			let t = [...ky.branches].some((t) => t?.contains(e.target));
			n.present && !t && (r("focusOutside", e), r("interactOutside", e), e.defaultPrevented || r("dismiss"));
		}, a);
		return zt("Escape", (e) => {
			n.present && u.value === l.value.size - 1 && (r("escapeKeyDown", e), e.defaultPrevented || r("dismiss"));
		}, { target: () => o.value?.defaultView ?? globalThis.window }), V([
			a,
			() => n.disableOutsidePointerEvents,
			() => n.present
		], ([e, t, n], r, i) => {
			if (e && n && t) {
				let t = e.ownerDocument;
				Ug(t, e), ky.layersWithOutsidePointerEventsDisabled.add(e), i(() => {
					ky.layersWithOutsidePointerEventsDisabled.delete(e), Wg(t, e);
				});
			}
		}, { immediate: !0 }), V([a, () => n.present], ([e, t], n, r) => {
			e && t && (l.value.add(e), r(() => {
				l.value.delete(e);
			}));
		}, { immediate: !0 }), be((e) => {
			e(() => {
				a.value && (l.value.delete(a.value), ky.layersWithOutsidePointerEventsDisabled.delete(a.value));
			});
		}), (t, n) => (P(), c(B(Y), {
			ref: B(i),
			"as-child": e.asChild,
			as: e.as,
			"data-dismissable-layer": "",
			style: te({ pointerEvents: d.value ? f.value ? "auto" : "none" : void 0 }),
			onFocusCapture: B(m).onFocusCapture,
			onBlurCapture: B(m).onBlurCapture,
			onPointerdownCapture: B(p).onPointerDownCapture
		}, {
			default: H(() => [L(t.$slots, "default")]),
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
}), jy = ot(() => I([]));
function My() {
	let e = jy();
	return {
		add(t) {
			let n = e.value[0];
			t !== n && n?.pause(), e.value = Ny(e.value, t), e.value.unshift(t);
		},
		remove(t) {
			e.value = Ny(e.value, t), e.value[0]?.resume();
		}
	};
}
function Ny(e, t) {
	let n = [...e], r = n.indexOf(t);
	return r !== -1 && n.splice(r, 1), n;
}
var Py = "focusScope.autoFocusOnMount", Fy = "focusScope.autoFocusOnUnmount", Iy = {
	bubbles: !1,
	cancelable: !0
};
function Ly(e, t) {
	let n = t;
	for (; n;) {
		if (e.contains(n)) return !0;
		n = n.getRootNode().host ?? null;
	}
	return !1;
}
function Ry(e, { select: t = !1 } = {}) {
	let n = Mg();
	for (let r of e) if (Wy(r, { select: t }), Mg() !== n) return !0;
}
function zy(e) {
	let t = By(e);
	return [Vy(t, e), Vy(t.reverse(), e)];
}
function By(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => {
		let t = e.tagName === "INPUT" && e.type === "hidden";
		return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	} });
	for (; n.nextNode();) t.push(n.currentNode);
	return t.sort((e, t) => e.tabIndex === t.tabIndex ? 0 : e.tabIndex === 0 ? 1 : t.tabIndex === 0 ? -1 : e.tabIndex - t.tabIndex);
}
function Vy(e, t) {
	for (let n of e) if (!Hy(n, { upTo: t })) return n;
}
function Hy(e, { upTo: t }) {
	if (getComputedStyle(e).visibility === "hidden") return !0;
	for (; e;) {
		if (t !== void 0 && e === t) return !1;
		if (getComputedStyle(e).display === "none") return !0;
		e = e.parentElement;
	}
	return !1;
}
function Uy(e) {
	return e instanceof HTMLInputElement && "select" in e;
}
function Wy(e, { select: t = !1 } = {}) {
	if (e && e.focus) {
		let n = Mg();
		e.focus({ preventScroll: !0 }), e !== n && Uy(e) && t && e.select();
	}
}
var Gy = /* @__PURE__ */ g({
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
		let n = e, r = t, { currentRef: i, currentElement: a } = J(), o = I(null), s = My(), l = /*#__PURE__*/ F({
			paused: !1,
			pause() {
				this.paused = !0;
			},
			resume() {
				this.paused = !1;
			}
		});
		be((e) => {
			if (!lt) return;
			let t = a.value;
			if (!n.trapped) return;
			let r = t?.ownerDocument ?? document, i = t ? t.getRootNode() : r;
			function s(e) {
				if (l.paused || !t) return;
				let n = e.target;
				t.contains(n) ? o.value = n : Wy(o.value, { select: !0 });
			}
			function c(e) {
				if (l.paused || !t) return;
				let n = e.relatedTarget;
				n !== null && (t.contains(n) || Wy(o.value, { select: !0 }));
			}
			function u(e) {
				let n = o.value;
				if (n === null || !e.some((e) => e.removedNodes.length > 0)) return;
				let r = Mg();
				r && t.contains(r) || t.contains(n) || Wy(t);
			}
			function d(e) {
				if (l.paused || !t) return;
				let n = e.composedPath()[0];
				Ly(t, n) || Wy(o.value, { select: !0 });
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
			let n = new CustomEvent(Py, Iy), i = (e) => r("mountAutoFocus", e);
			e.addEventListener(Py, i), e.dispatchEvent(n), e.removeEventListener(Py, i), n.defaultPrevented || (Ry(By(e), { select: !0 }), Mg() === t && Wy(e));
		}
		be(async (e) => {
			let t = a.value;
			if (await k(), !t) return;
			n.present !== !1 && s.add(l);
			let i = Mg();
			!t.contains(i) && n.present !== !1 && u(t, i), e(() => {
				let e = new CustomEvent(Fy, Iy), n = (e) => {
					r("unmountAutoFocus", e);
				};
				t.addEventListener(Fy, n), t.dispatchEvent(e), t.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
					e.defaultPrevented || Wy(i ?? document.body, { select: !0 }), t.removeEventListener(Fy, n), s.remove(l), t.removeAttribute("data-focus-scope-unmounting");
				}, 0);
			});
		}), V(() => n.present, async (e, t) => {
			if (!lt) return;
			if (e === !1 && t === !0) {
				s.remove(l);
				return;
			}
			if (e !== !0 || t !== !1) return;
			s.add(l), await k();
			let n = a.value;
			if (!n) return;
			let r = Mg();
			n.contains(r) || u(n, r);
		});
		function d(e) {
			if (!n.loop && !n.trapped || l.paused) return;
			let t = e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey, r = Mg();
			if (t && r) {
				let t = e.currentTarget, [i, a] = zy(t);
				i && a ? !e.shiftKey && r === a ? (e.preventDefault(), n.loop && Wy(i, { select: !0 })) : e.shiftKey && r === i && (e.preventDefault(), n.loop && Wy(a, { select: !0 })) : r === t && e.preventDefault();
			}
		}
		return (t, n) => (P(), c(B(Y), {
			ref_key: "currentRef",
			ref: i,
			tabindex: "-1",
			"as-child": e.asChild,
			as: e.as,
			onKeydown: d
		}, {
			default: H(() => [L(t.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"]));
	}
}), Ky = "menu.itemSelect", qy = ["Enter", " "], Jy = [
	"ArrowDown",
	"PageUp",
	"Home"
], Yy = [
	"ArrowUp",
	"PageDown",
	"End"
], Xy = [...Jy, ...Yy];
[...qy], [...qy];
function Zy(e) {
	return e ? "open" : "closed";
}
function Qy(e) {
	let { onEntryFocus: t, onEntryFocusOnce: n, ...r } = e;
	return r;
}
function $y(e) {
	let t = Mg();
	for (let n of e) if (n === t || (n.focus(), Mg() !== t)) return;
}
function e2(e, t) {
	let { x: n, y: r } = e, i = !1;
	for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
		let o = t[e].x, s = t[e].y, c = t[a].x, l = t[a].y;
		s > r != l > r && n < (c - o) * (r - s) / (l - s) + o && (i = !i);
	}
	return i;
}
function t2(e, t) {
	return t ? e2({
		x: e.clientX,
		y: e.clientY
	}, t) : !1;
}
function n2(e) {
	return e.pointerType === "mouse";
}
var r2 = "DialogTitle", i2 = "DialogContent";
function a2({ titleName: e = r2, contentName: t = i2, componentLink: n = "dialog.html#title", titleId: r, descriptionId: i, contentElement: a }) {
	let o = `Warning: \`${t}\` requires a \`${e}\` for the component to be accessible for screen reader users.

If you want to hide the \`${e}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://www.reka-ui.com/docs/components/${n}`, s = `Warning: Missing \`Description\` or \`aria-describedby="undefined"\` for ${t}.`;
	M(() => {
		document.getElementById(r) || console.warn(o);
		let e = a.value?.getAttribute("aria-describedby");
		i && e && (document.getElementById(i) || console.warn(s));
	});
}
var o2 = /* @__PURE__ */ g({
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
		let n = e, r = t, i = yy(), { forwardRef: a, currentElement: o } = J();
		return i.titleId ||= Yv(void 0, "reka-dialog-title"), i.descriptionId ||= Yv(void 0, "reka-dialog-description"), M(() => {
			i.contentElement = o, Mg() !== document.body && (i.triggerElement.value = Mg());
		}), process.env.NODE_ENV !== "production" && a2({
			titleName: "DialogTitle",
			contentName: "DialogContent",
			componentLink: "dialog.html#title",
			titleId: i.titleId,
			descriptionId: i.descriptionId,
			contentElement: o
		}), (t, o) => (P(), c(B(Gy), {
			"as-child": "",
			loop: "",
			trapped: n.trapFocus,
			present: n.present,
			onMountAutoFocus: o[5] ||= (e) => r("openAutoFocus", e),
			onUnmountAutoFocus: o[6] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: H(() => [m(B(Ay), O({
				id: B(i).contentId,
				ref: B(a),
				as: e.as,
				"as-child": e.asChild,
				present: n.present,
				"disable-outside-pointer-events": e.disableOutsidePointerEvents,
				role: "dialog",
				"aria-describedby": B(i).descriptionId,
				"aria-labelledby": B(i).titleId,
				"data-state": B(Zy)(B(i).open.value)
			}, t.$attrs, {
				onDismiss: o[0] ||= (e) => B(i).onOpenChange(!1),
				onEscapeKeyDown: o[1] ||= (e) => r("escapeKeyDown", e),
				onFocusOutside: o[2] ||= (e) => r("focusOutside", e),
				onInteractOutside: o[3] ||= (e) => r("interactOutside", e),
				onPointerDownOutside: o[4] ||= (e) => r("pointerDownOutside", e)
			}), {
				default: H(() => [L(t.$slots, "default")]),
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
}), s2 = /* @__PURE__ */ g({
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
		let n = e, r = t, i = yy(), a = Sv(r), { forwardRef: o, currentElement: l } = J();
		qv(s(() => n.present ? l.value : void 0));
		let u = s(() => {
			let { present: e, ...t } = n;
			return t;
		});
		return V(() => n.present, (e, t) => {
			!e && t && i.triggerElement.value?.focus();
		}), (t, r) => (P(), c(o2, O({
			...u.value,
			...B(a)
		}, {
			ref: B(o),
			present: e.present,
			"trap-focus": B(i).open.value,
			"disable-outside-pointer-events": n.disableOutsidePointerEvents,
			onCloseAutoFocus: r[0] ||= (e) => {
				e.defaultPrevented || (e.preventDefault(), B(i).triggerElement.value?.focus());
			},
			onPointerDownOutside: r[1] ||= (e) => {
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0;
				(t.button === 2 || n) && e.preventDefault();
			},
			onFocusOutside: r[2] ||= (e) => {
				e.preventDefault();
			}
		}), {
			default: H(() => [L(t.$slots, "default")]),
			_: 3
		}, 16, [
			"present",
			"trap-focus",
			"disable-outside-pointer-events"
		]));
	}
}), c2 = /* @__PURE__ */ g({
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
		let n = e, r = Sv(t);
		J();
		let i = yy(), a = I(!1), o = I(!1), l = s(() => {
			let { present: e, ...t } = n;
			return t;
		});
		return V(() => n.present, (e, t) => {
			!e && t && (a.value || i.triggerElement.value?.focus(), a.value = !1, o.value = !1);
		}), (t, n) => (P(), c(o2, O({
			...l.value,
			...B(r)
		}, {
			present: e.present,
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			onCloseAutoFocus: n[0] ||= (e) => {
				e.defaultPrevented || (a.value || B(i).triggerElement.value?.focus(), e.preventDefault()), a.value = !1, o.value = !1;
			},
			onInteractOutside: n[1] ||= (e) => {
				e.defaultPrevented || (a.value = !0, e.detail.originalEvent.type === "pointerdown" && (o.value = !0));
				let t = e.target;
				B(i).triggerElement.value?.contains(t) && e.preventDefault(), e.detail.originalEvent.type === "focusin" && o.value && e.preventDefault();
			}
		}), {
			default: H(() => [L(t.$slots, "default")]),
			_: 3
		}, 16, ["present"]));
	}
}), l2 = /* @__PURE__ */ g({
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
		let n = e, r = t, i = yy(), a = Sv(r), { forwardRef: o } = J(), l = s(() => n.forceMount || !i.unmountOnHide.value);
		return (t, r) => (P(), c(B(ay), {
			present: B(i).open.value,
			"force-mount": l.value
		}, {
			default: H(({ present: r }) => [B(i).modal.value ? we((P(), c(s2, O({
				key: 0,
				ref: B(o),
				present: !l.value || r
			}, {
				...n,
				...B(a),
				...t.$attrs
			}), {
				default: H(() => [L(t.$slots, "default")]),
				_: 3
			}, 16, ["present"])), [[ye, e.forceMount || B(i).unmountOnHide.value || r]]) : we((P(), c(c2, O({
				key: 1,
				ref: B(o),
				present: !l.value || r
			}, {
				...n,
				...B(a),
				...t.$attrs
			}), {
				default: H(() => [L(t.$slots, "default")]),
				_: 3
			}, 16, ["present"])), [[ye, e.forceMount || B(i).unmountOnHide.value || r]])]),
			_: 3
		}, 8, ["present", "force-mount"]));
	}
}), u2 = /* @__PURE__ */ g({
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
		J();
		let n = yy();
		return (e, r) => (P(), c(B(Y), O(t, { id: B(n).descriptionId }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), d2 = /* @__PURE__ */ g({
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
		let t = e, n = yy(), r = Zg(t.present);
		return V(() => t.present, (e) => r.value = e), J(), (t, r) => (P(), c(B(Y), {
			as: e.as,
			"as-child": e.asChild,
			"data-state": B(n).open.value ? "open" : "closed",
			style: { "pointer-events": "auto" },
			onPointerdown: r[0] ||= De(() => {}, [
				"left",
				"self",
				"prevent"
			])
		}, {
			default: H(() => [L(t.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"data-state"
		]));
	}
}), f2 = /* @__PURE__ */ g({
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
		let t = e, n = yy(), { forwardRef: r } = J(), i = s(() => t.forceMount || !n.unmountOnHide.value);
		return (t, a) => B(n)?.modal.value ? (P(), c(B(ay), {
			key: 0,
			present: B(n).open.value,
			"force-mount": i.value
		}, {
			default: H(({ present: a }) => [we(m(d2, O(t.$attrs, {
				ref: B(r),
				as: e.as,
				"as-child": e.asChild,
				present: !i.value || a
			}), {
				default: H(() => [L(t.$slots, "default")]),
				_: 3
			}, 16, [
				"as",
				"as-child",
				"present"
			]), [[ye, e.forceMount || B(n).unmountOnHide.value || a]])]),
			_: 3
		}, 8, ["present", "force-mount"])) : l("v-if", !0);
	}
}), p2 = /* @__PURE__ */ g({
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
		let t = e, n = Bg({}), r = s(() => t.to ?? n.teleportTo?.value ?? "body"), a = It();
		return (t, n) => B(a) || e.forceMount ? (P(), c(i, {
			key: 0,
			to: r.value,
			disabled: e.disabled,
			defer: e.defer
		}, [L(t.$slots, "default")], 8, [
			"to",
			"disabled",
			"defer"
		])) : l("v-if", !0);
	}
}), m2 = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(p2), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), h2 = /* @__PURE__ */ g({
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
		let t = e, n = yy();
		return J(), (e, r) => (P(), c(B(Y), O(t, { id: B(n).titleId }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), g2 = /* @__PURE__ */ g({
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
		let t = e, n = yy(), { forwardRef: r, currentElement: i } = J();
		return n.contentId ||= Yv(void 0, "reka-dialog-content"), M(() => {
			n.triggerElement.value = i.value;
		}), (i, a) => (P(), c(B(Y), O(t, {
			ref: B(r),
			type: e.as === "button" ? "button" : void 0,
			"aria-haspopup": "dialog",
			"aria-expanded": B(n).open.value || !1,
			"aria-controls": B(n).open.value ? B(n).contentId : void 0,
			"data-state": B(n).open.value ? "open" : "closed",
			onClick: B(n).onOpenToggle
		}), {
			default: H(() => [L(i.$slots, "default")]),
			_: 3
		}, 16, [
			"type",
			"aria-expanded",
			"aria-controls",
			"data-state",
			"onClick"
		]));
	}
}), _2 = /* @__PURE__ */ g({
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
		return J(), (e, n) => (P(), c(B(Sy), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [v2, y2] = /*#__PURE__*/ q("AlertDialogContent"), b2 = /* @__PURE__ */ g({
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
		let n = e, r = Sv(t);
		J();
		let i = I();
		return y2({ onCancelElementChange: (e) => {
			i.value = e;
		} }), (e, t) => (P(), c(B(l2), O({
			...n,
			...B(r)
		}, {
			role: "alertdialog",
			onPointerDownOutside: t[0] ||= De(() => {}, ["prevent"]),
			onInteractOutside: t[1] ||= De(() => {}, ["prevent"]),
			onOpenAutoFocus: t[2] ||= () => {
				k(() => {
					i.value?.focus({ preventScroll: !0 });
				});
			}
		}), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), x2 = /* @__PURE__ */ g({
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
		let t = e, n = v2(), { forwardRef: r, currentElement: i } = J();
		return M(() => {
			n.onCancelElementChange(i.value);
		}), (e, n) => (P(), c(B(Sy), O(t, { ref: B(r) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), S2 = /* @__PURE__ */ g({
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
		return J(), (e, n) => (P(), c(B(u2), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), C2 = /* @__PURE__ */ g({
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
		return J(), (e, n) => (P(), c(B(f2), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), w2 = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(p2), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), T2 = /* @__PURE__ */ g({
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
		let n = kv(e, t);
		return J(), (e, t) => (P(), c(B(xy), O(B(n), { modal: !0 }), {
			default: H((t) => [L(e.$slots, "default", j(b(t)))]),
			_: 3
		}, 16));
	}
}), E2 = /* @__PURE__ */ g({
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
		return J(), (e, n) => (P(), c(B(h2), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), D2 = /* @__PURE__ */ g({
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
		return J(), (e, n) => (P(), c(B(g2), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), O2 = "data-reka-collection-item";
function k2(e = {}) {
	let { key: t = "", isProvider: n = !1 } = e, r = `${t}CollectionProvider`, i;
	if (n) {
		let e = I(/* @__PURE__ */ new Map());
		i = {
			collectionRef: I(),
			itemMap: e
		}, ae(r, i);
	} else i = C(r);
	let a = (e, t = !1) => {
		if (!i.collectionRef.value) return;
		let n = i.itemMap.value.get(e);
		return n && (t || n.ref.dataset.disabled !== "") ? n : void 0;
	}, o = (e = !1) => {
		let t = i.collectionRef.value;
		if (!t) return [];
		let n = Array.from(t.querySelectorAll(`[${O2}]`)), r = new Map(n.map((e, t) => [e, t])), a = Array.from(i.itemMap.value.values()).sort((e, t) => (r.get(e.ref) ?? -1) - (r.get(t.ref) ?? -1));
		return e ? a : a.filter((e) => e.ref.dataset.disabled !== "");
	}, c = /*#__PURE__*/ g({
		name: "CollectionSlot",
		inheritAttrs: !1,
		setup(e, { slots: t, attrs: n }) {
			let { primitiveElement: r, currentElement: a } = cy();
			return V(a, () => {
				i.collectionRef.value = a.value;
			}), () => x(oy, {
				ref: r,
				...n
			}, t);
		}
	}), l = /*#__PURE__*/ g({
		name: "CollectionItem",
		inheritAttrs: !1,
		props: { value: { validator: () => !0 } },
		setup(e, { slots: t, attrs: n }) {
			let { primitiveElement: r, currentElement: a } = cy();
			return be((t) => {
				if (a.value) {
					let n = E(a.value);
					i.itemMap.value.set(n, {
						ref: a.value,
						value: e.value
					}), t(() => i.itemMap.value.delete(n));
				}
			}), () => x(oy, {
				...n,
				[O2]: "",
				ref: r
			}, t);
		}
	});
	return {
		getItems: o,
		getItem: a,
		reactiveItems: s(() => Array.from(i.itemMap.value.values())),
		itemMapSize: s(() => i.itemMap.value.size),
		CollectionSlot: c,
		CollectionItem: l
	};
}
var A2 = /* @__PURE__ */ g({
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
		return (t, n) => (P(), c(B(Y), {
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
			default: H(() => [L(t.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"aria-hidden",
			"data-hidden",
			"tabindex"
		]));
	}
}), j2 = /* @__PURE__ */ g({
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
		let t = e, { primitiveElement: n, currentElement: r } = cy(), i = s(() => t.checked ?? t.value);
		return V(i, (e, t) => {
			if (!r.value) return;
			let n = r.value, i = window.HTMLInputElement.prototype, a = Object.getOwnPropertyDescriptor(i, "value").set;
			if (a && e !== t) {
				let t = new Event("input", { bubbles: !0 }), r = new Event("change", { bubbles: !0 });
				a.call(n, e), n.dispatchEvent(t), n.dispatchEvent(r);
			}
		}), (e, r) => (P(), c(A2, O({
			ref_key: "primitiveElement",
			ref: n
		}, {
			...t,
			...e.$attrs
		}, { as: "input" }), null, 16));
	}
}), M2 = /* @__PURE__ */ g({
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
		let t = e, n = s(() => typeof t.value == "object" && Array.isArray(t.value) && t.value.length === 0 && t.required), i = s(() => typeof t.value == "string" || typeof t.value == "number" || typeof t.value == "boolean" || t.value === null || t.value === void 0 ? [{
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
		return (a, o) => (P(), u(r, null, [l(" We render single input if it's required "), n.value ? (P(), c(j2, O({ key: e.name }, {
			...t,
			...a.$attrs
		}, {
			name: e.name,
			value: e.value
		}), null, 16, ["name", "value"])) : (P(!0), u(r, { key: 1 }, oe(i.value, (e) => (P(), c(j2, O({ key: e.name }, { ref_for: !0 }, {
			...t,
			...a.$attrs
		}, {
			name: e.name,
			value: e.value
		}), null, 16, ["name", "value"]))), 128))], 2112));
	}
});
function N2(e, t, n) {
	return e === void 0 ? !1 : Array.isArray(e) ? e.some((e) => P2(e, t, n)) : P2(e, t, n);
}
function P2(e, t, n) {
	return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? e?.[n] === t?.[n] : kg(e, t);
}
var F2 = "rovingFocusGroup.onEntryFocus", I2 = {
	bubbles: !1,
	cancelable: !0
}, L2 = {
	ArrowLeft: "prev",
	ArrowUp: "prev",
	ArrowRight: "next",
	ArrowDown: "next",
	PageUp: "first",
	Home: "first",
	PageDown: "last",
	End: "last"
};
function R2(e, t) {
	return t === "rtl" ? e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e : e;
}
function z2(e, t, n) {
	let r = R2(e.key, n);
	if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r))) return L2[r];
}
function B2(e, t = !1) {
	let n = Mg();
	for (let r of e) if (r === n || (r.focus({ preventScroll: t }), Mg() !== n)) return;
}
function V2(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
var [H2, U2] = /*#__PURE__*/ q("ListboxRoot"), [W2, G2] = /*#__PURE__*/ q("ListboxHighlightScroll"), K2 = /* @__PURE__ */ g({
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
		let r = e, i = n, { multiple: a, highlightOnHover: o, loop: s, orientation: u, disabled: d, selectionBehavior: f, dir: p } = me(r), { getItems: m, getItem: h } = k2({ isProvider: !0 }), { handleTypeaheadSearch: g } = ey(), { primitiveElement: _, currentElement: v } = cy(), y = Xv(), b = xv(p), x = W2(null);
		G2({
			suppressHighlightScroll: I(!1),
			onHighlightScrollRequest: () => {}
		});
		let S = Dv(v), C = I(), w = I(!1), T = I(!0), E = qt(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? (a.value ? [] : void 0),
			passive: r.modelValue === void 0,
			deep: !0
		});
		function ee(e) {
			if (w.value = !0, r.multiple) {
				let t = Array.isArray(E.value) ? [...E.value] : [], n = t.findIndex((t) => P2(t, e, r.by));
				r.selectionBehavior === "toggle" ? (n === -1 ? t.push(e) : t.splice(n, 1), E.value = t) : (E.value = [e], C.value = e);
			} else r.selectionBehavior === "toggle" && P2(E.value, e, r.by) ? E.value = void 0 : E.value = e;
			setTimeout(() => {
				w.value = !1;
			}, 1);
		}
		let D = I(null), O = I(null), A = I(!1), j = I(!1), te = at(), ne = at(), M = at();
		function N() {
			return m().map((e) => e.ref).filter((e) => e.dataset.disabled !== "");
		}
		function re(e, t = !0, n) {
			if (!e) return;
			D.value = e;
			let r = x?.suppressHighlightScroll.value ?? !1;
			(n ?? T.value) && (r ? D.value.focus({ preventScroll: !0 }) : D.value.focus()), r ? x?.onHighlightScrollRequest(t ? () => {
				let e = D.value;
				e?.isConnected && e.scrollIntoView({ block: "nearest" });
			} : void 0) : t && D.value.scrollIntoView({ block: "nearest" });
			let a = h(e);
			i("highlight", a);
		}
		function ie(e) {
			if (A.value) M.trigger(e);
			else {
				let t = m().find((t) => P2(t.value, e, r.by));
				t && (D.value = t.ref, re(t.ref));
			}
		}
		function ae(e) {
			if (D.value && D.value.isConnected) {
				if (e.ctrlKey || e.metaKey || e.altKey) return;
				e.preventDefault(), e.stopPropagation(), j.value || D.value.click();
			}
		}
		function F(e) {
			if (T.value) {
				if (w.value = !0, A.value) ne.trigger(e);
				else {
					let t = e.altKey || e.ctrlKey || e.metaKey;
					if (t && e.key === "a" && a.value) {
						let t = m(), n = t.map((e) => e.value);
						E.value = [...n], e.preventDefault();
						let r = t.at(-1);
						r && re(r.ref);
					} else if (!t) {
						let t = g(e.key, m());
						t && re(t);
					}
				}
				setTimeout(() => {
					w.value = !1;
				}, 1);
			}
		}
		function oe() {
			j.value = !0;
		}
		function se() {
			k(() => {
				j.value = !1;
			});
		}
		function ce() {
			k(() => {
				de(new KeyboardEvent("keydown", { key: "PageUp" }));
			});
		}
		function le(e) {
			let t = D.value;
			t?.isConnected && (O.value = t), D.value = null, i("leave", e);
		}
		function ue(e) {
			let t = new CustomEvent("listbox.entryFocus", {
				bubbles: !1,
				cancelable: !0
			});
			e.currentTarget?.dispatchEvent(t), i("entryFocus", t), t.defaultPrevented || (O.value ? re(O.value) : re(N()?.[0]));
		}
		function R(e) {
			let t = m(!0).map((e) => e.ref), n = e === "next" ? t.at(-1) : t[0];
			if (!n) return !1;
			let r = Number(n.getAttribute("aria-posinset")), i = Number(n.getAttribute("aria-setsize"));
			return e === "next" ? r === i : r === 1;
		}
		function de(e) {
			let t = z2(e, u.value, b.value);
			if (!t) return;
			let n = N();
			if (D.value) {
				if (t === "last") n.reverse();
				else if (t === "prev" || t === "next") {
					t === "prev" && n.reverse();
					let r = n.indexOf(D.value), i = s.value && r === n.length - 1;
					if (i && A.value) {
						if (R(t)) {
							let n = t === "next" ? y.HOME : y.END;
							return ne.trigger(new KeyboardEvent("keydown", {
								key: n,
								shiftKey: e.shiftKey
							}));
						}
						n = [];
					} else n = i ? n.slice(0, 1) : n.slice(r + 1);
				}
				fe(e, n[0]);
			}
			if (n.length) {
				let e = !D.value && t === "prev" ? n.length - 1 : 0;
				re(n[e]);
			}
			if (A.value) return ne.trigger(e);
		}
		function fe(e, t) {
			if (!A.value && r.selectionBehavior === "replace" && a.value && Array.isArray(E.value) && (!e.altKey && !e.ctrlKey && !e.metaKey || e.shiftKey) && e.shiftKey) {
				let n = m().filter((e) => e.ref.dataset.disabled !== ""), r = n.find((e) => e.ref === t)?.value;
				if (e.key === y.END ? r = n.at(-1)?.value : e.key === y.HOME && (r = n[0]?.value), !r || !C.value) return;
				let i = Ag(n.map((e) => e.value), C.value, r);
				E.value = i;
			}
		}
		async function pe(e, t = !0) {
			if (lt) {
				if (await k(), A.value) te.trigger({
					event: e,
					scroll: t
				});
				else {
					let e = N(), n = e.find((e) => e.dataset.state === "checked"), r = t ? void 0 : !1;
					n ? re(n, t, r) : e.length && re(e[0], t, r);
				}
			}
		}
		let z = !1;
		return V(E, () => {
			if (!w.value) {
				let e = z;
				z = !0, k(() => {
					pe(void 0, e);
				});
			}
		}, {
			immediate: !0,
			deep: !0
		}), t({
			highlightedElement: D,
			highlightItem: ie,
			highlightFirstItem: ce,
			highlightSelected: pe,
			getItems: m
		}), U2({
			modelValue: E,
			onValueChange: ee,
			multiple: a,
			orientation: u,
			dir: b,
			disabled: d,
			highlightOnHover: o,
			loop: s,
			highlightedElement: D,
			isVirtual: A,
			virtualFocusHook: te,
			virtualKeydownHook: ne,
			virtualHighlightHook: M,
			by: r.by,
			firstValue: C,
			selectionBehavior: f,
			focusable: T,
			onLeave: le,
			onEnter: ue,
			changeHighlight: re,
			onKeydownEnter: ae,
			onKeydownNavigation: de,
			onKeydownTypeAhead: F,
			onCompositionStart: oe,
			onCompositionEnd: se,
			highlightFirstItem: ce
		}), (t, n) => (P(), c(B(Y), {
			ref_key: "primitiveElement",
			ref: _,
			as: e.as,
			"as-child": e.asChild,
			dir: B(b),
			"data-disabled": B(d) ? "" : void 0,
			onPointerleave: le,
			onFocusout: n[0] ||= async (e) => {
				let t = e.relatedTarget || e.target;
				await k(), D.value && B(v) && !B(v).contains(t) && le(e);
			}
		}, {
			default: H(() => [L(t.$slots, "default", { modelValue: B(E) }), B(S) && e.name ? (P(), c(B(M2), {
				key: 0,
				name: e.name,
				value: B(E),
				disabled: B(d),
				required: e.required
			}, null, 8, [
				"name",
				"value",
				"disabled",
				"required"
			])) : l("v-if", !0)]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"dir",
			"data-disabled"
		]));
	}
}), q2 = /* @__PURE__ */ g({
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
		let { CollectionSlot: t } = k2(), n = H2(), r = Et(!1, 10);
		return (i, a) => (P(), c(B(t), null, {
			default: H(() => [m(B(Y), {
				role: "listbox",
				as: e.as,
				"as-child": e.asChild,
				tabindex: B(n).focusable.value ? B(n).highlightedElement.value ? "-1" : "0" : "-1",
				"aria-orientation": B(n).orientation.value,
				"aria-multiselectable": !!B(n).multiple.value,
				"data-orientation": B(n).orientation.value,
				onMousedown: a[0] ||= De((e) => r.value = !0, ["left"]),
				onFocus: a[1] ||= (e) => {
					B(r) || B(n).onEnter(e);
				},
				onKeydown: [
					a[2] ||= Te((e) => {
						(B(n).orientation.value !== "vertical" || e.key !== "ArrowLeft" && e.key !== "ArrowRight") && (B(n).orientation.value !== "horizontal" || e.key !== "ArrowUp" && e.key !== "ArrowDown") && (e.preventDefault(), B(n).focusable.value && B(n).onKeydownNavigation(e));
					}, [
						"down",
						"up",
						"left",
						"right",
						"home",
						"end"
					]),
					Te(B(n).onKeydownEnter, ["enter"]),
					B(n).onKeydownTypeAhead
				]
			}, {
				default: H(() => [L(i.$slots, "default")]),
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
}), J2 = /* @__PURE__ */ g({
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
		let n = e, r = qt(n, "modelValue", t, {
			defaultValue: "",
			passive: n.modelValue === void 0
		}), i = H2(), { primitiveElement: a, currentElement: o } = cy(), l = s(() => n.disabled || i.disabled.value || !1), u = I();
		Se(() => u.value = i.highlightedElement.value?.id), M(() => {
			i.focusable.value = !1, setTimeout(() => {
				n.autoFocus && o.value?.focus();
			}, 1);
		}), re(() => {
			i.focusable.value = !0;
		});
		let { isComposing: d, shouldDeferInput: f, handleCompositionStart: p, handleCompositionUpdate: m, handleCompositionEnd: h } = yv((e) => {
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
		return (t, n) => (P(), c(B(Y), {
			ref_key: "primitiveElement",
			ref: a,
			as: e.as,
			"as-child": e.asChild,
			value: B(r),
			disabled: l.value ? "" : void 0,
			"data-disabled": l.value ? "" : void 0,
			"aria-disabled": l.value ?? void 0,
			"aria-activedescendant": u.value,
			type: "text",
			onKeydown: [Te(v, [
				"down",
				"up",
				"home",
				"end"
			]), Te(y, ["enter"])],
			onInput: _,
			onCompositionstart: g,
			onCompositionupdate: B(m),
			onCompositionend: B(h)
		}, {
			default: H(() => [L(t.$slots, "default", { modelValue: B(r) })]),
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
}), [Y2, X2] = /*#__PURE__*/ q("ListboxGroup"), Z2 = /* @__PURE__ */ g({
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
		let t = e, n = Yv(void 0, "reka-listbox-group");
		return X2({ id: n }), (e, r) => (P(), c(B(Y), O({ role: "group" }, t, { "aria-labelledby": B(n) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["aria-labelledby"]));
	}
}), Q2 = "listbox.select", [$2, e4] = /*#__PURE__*/ q("ListboxItem"), t4 = /* @__PURE__ */ g({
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
		let n = e, r = t, i = Yv(void 0, "reka-listbox-item"), { CollectionItem: a } = k2(), { forwardRef: o, currentElement: l } = J(), u = H2(), d = s(() => l.value != null && l.value === u.highlightedElement.value), f = s(() => N2(u.modelValue.value, n.value, u.by)), p = s(() => u.disabled.value || n.disabled);
		async function h(e) {
			r("select", e), e?.defaultPrevented || !p.value && e && (u.onValueChange(n.value), u.changeHighlight(l.value));
		}
		function g(e) {
			Ng(Q2, h, {
				originalEvent: e,
				value: n.value
			});
		}
		return e4({ isSelected: f }), (t, n) => (P(), c(B(a), { value: e.value }, {
			default: H(() => [Ee([
				d.value,
				f.value,
				p.value,
				B(u).focusable.value,
				...Object.entries(t.$attrs).flat()
			], () => m(B(Y), O({ id: B(i) }, t.$attrs, {
				ref: B(o),
				role: "option",
				tabindex: B(u).focusable.value ? d.value ? "0" : "-1" : -1,
				"aria-selected": f.value,
				as: e.as,
				"as-child": e.asChild,
				disabled: p.value ? "" : void 0,
				"data-disabled": p.value ? "" : void 0,
				"data-highlighted": d.value ? "" : void 0,
				"data-state": f.value ? "checked" : "unchecked",
				onClick: g,
				onKeydown: Te(De(g, ["prevent"]), ["space"]),
				onPointermove: n[0] ||= () => {
					B(u).highlightedElement.value !== B(l) && B(u).highlightOnHover.value && B(u).changeHighlight(B(l), !1, !1);
				}
			}), {
				default: H(() => [L(t.$slots, "default", { selected: f.value })]),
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
}), n4 = /* @__PURE__ */ g({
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
		let { forwardRef: t } = J(), n = $2();
		return (r, i) => (P(), c(B(ay), { present: e.forceMount || B(n).isSelected.value }, {
			default: H(() => [m(B(Y), {
				ref: B(t),
				"aria-hidden": "true",
				"data-state": B(n).isSelected.value ? "checked" : "unchecked",
				as: e.as,
				"as-child": e.asChild
			}, {
				default: H(() => [L(r.$slots, "default")]),
				_: 3
			}, 8, [
				"data-state",
				"as",
				"as-child"
			])]),
			_: 3
		}, 8, ["present"]));
	}
}), [r4, i4] = /*#__PURE__*/ q("PopperRoot"), a4 = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "PopperRoot",
	setup(e) {
		let t = I();
		return i4({
			anchor: t,
			onAnchorChange: (e) => t.value = e
		}), (e, t) => L(e.$slots, "default");
	}
}), o4 = /* @__PURE__ */ g({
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
		let t = e, { forwardRef: n, currentElement: r } = J(), i = r4();
		return xe(() => {
			i.onAnchorChange(t.reference ?? r.value);
		}), (t, r) => (P(), c(B(Y), {
			ref: B(n),
			as: e.as,
			"as-child": e.asChild
		}, {
			default: H(() => [L(t.$slots, "default")]),
			_: 3
		}, 8, ["as", "as-child"]));
	}
}), s4 = {
	key: 0,
	d: "M0 0L6 6L12 0"
}, c4 = {
	key: 1,
	d: "M0 0L4.58579 4.58579C5.36683 5.36683 6.63316 5.36684 7.41421 4.58579L12 0"
}, l4 = /* @__PURE__ */ g({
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
		return J(), (n, r) => (P(), c(B(Y), O(t, {
			width: e.width,
			height: e.height,
			viewBox: e.asChild ? void 0 : "0 0 12 6",
			preserveAspectRatio: e.asChild ? void 0 : "none"
		}), {
			default: H(() => [L(n.$slots, "default", {}, () => [e.rounded ? (P(), u("path", c4)) : (P(), u("path", s4))])]),
			_: 3
		}, 16, [
			"width",
			"height",
			"viewBox",
			"preserveAspectRatio"
		]));
	}
});
function u4(e) {
	return e !== null;
}
function d4(e) {
	return {
		name: "transformOrigin",
		options: e,
		fn(t) {
			let { placement: n, rects: r, middlewareData: i } = t, a = i.arrow?.centerOffset !== 0, o = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, l] = f4(n), u = {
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
function f4(e) {
	let [t, n = "center"] = e.split("-");
	return [t, n];
}
var p4 = [
	"top",
	"right",
	"bottom",
	"left"
], m4 = Math.min, h4 = Math.max, g4 = Math.round, _4 = Math.floor, v4 = (e) => ({
	x: e,
	y: e
}), y4 = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function b4(e, t, n) {
	return h4(e, m4(t, n));
}
function x4(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function S4(e) {
	return e.split("-")[0];
}
function C4(e) {
	return e.split("-")[1];
}
function w4(e) {
	return e === "x" ? "y" : "x";
}
function T4(e) {
	return e === "y" ? "height" : "width";
}
function E4(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function D4(e) {
	return w4(E4(e));
}
function O4(e, t, n) {
	n === void 0 && (n = !1);
	let r = C4(e), i = D4(e), a = T4(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = L4(o)), [o, L4(o)];
}
function k4(e) {
	let t = L4(e);
	return [
		A4(e),
		t,
		A4(t)
	];
}
function A4(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var j4 = ["left", "right"], M4 = ["right", "left"], N4 = ["top", "bottom"], P4 = ["bottom", "top"];
function F4(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? M4 : j4 : t ? j4 : M4;
		case "left":
		case "right": return t ? N4 : P4;
		default: return [];
	}
}
function I4(e, t, n, r) {
	let i = C4(e), a = F4(S4(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(A4)))), a;
}
function L4(e) {
	let t = S4(e);
	return y4[t] + e.slice(t.length);
}
function R4(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function z4(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : R4(e);
}
function B4(e) {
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
function V4(e, t, n) {
	let { reference: r, floating: i } = e, a = E4(t), o = D4(t), s = T4(o), c = S4(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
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
	let m = C4(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function H4(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = x4(t, e), p = z4(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = B4(await i.getClippingRect({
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
	}, y = B4(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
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
var U4 = 50, W4 = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: H4
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = V4(l, r, c), f = r, p = 0, m = {};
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
		}, x && p < U4 && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = V4(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, G4 = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = x4(e, t) || {};
		if (l == null) return {};
		let d = z4(u), f = {
			x: n,
			y: r
		}, p = D4(i), m = T4(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l)), C = S ? S[y] : 0;
		C && await (o.isElement == null ? void 0 : o.isElement(S)) || (C = s.floating[y] || a.floating[m]);
		let w = b / 2 - x / 2, T = C / 2 - h[m] / 2 - 1, E = m4(d[_], T), ee = m4(d[v], T), D = C - h[m] - ee, O = C / 2 - h[m] / 2 + w, k = b4(E, O, D), A = !c.arrow && C4(i) != null && O !== k && a.reference[m] / 2 - (O < E ? E : ee) - h[m] / 2 < 0, j = A ? O < E ? O - E : O - D : 0;
		return {
			[p]: f[p] + j,
			data: {
				[p]: k,
				centerOffset: O - k - j,
				...A && { alignmentOffset: j }
			},
			reset: A
		};
	}
}), K4 = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = x4(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = S4(r), _ = E4(o), v = S4(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [L4(o)] : k4(o)), x = p !== "none";
			!d && x && b.push(...I4(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = O4(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === E4(t) || T.every((e) => E4(e.placement) !== _ || e.overflows[0] > 0))) return {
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
								let t = E4(e.placement);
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
function q4(e, t) {
	return {
		top: e.top - t.height,
		right: e.right - t.width,
		bottom: e.bottom - t.height,
		left: e.left - t.width
	};
}
function J4(e) {
	return p4.some((t) => e[t] >= 0);
}
var Y4 = function(e) {
	return e === void 0 && (e = {}), {
		name: "hide",
		options: e,
		async fn(t) {
			let { rects: n, platform: r } = t, { strategy: i = "referenceHidden", ...a } = x4(e, t);
			switch (i) {
				case "referenceHidden": {
					let e = q4(await r.detectOverflow(t, {
						...a,
						elementContext: "reference"
					}), n.reference);
					return { data: {
						referenceHiddenOffsets: e,
						referenceHidden: J4(e)
					} };
				}
				case "escaped": {
					let e = q4(await r.detectOverflow(t, {
						...a,
						altBoundary: !0
					}), n.floating);
					return { data: {
						escapedOffsets: e,
						escaped: J4(e)
					} };
				}
				default: return {};
			}
		}
	};
}, X4 = /*#__PURE__*/ new Set(["left", "top"]);
async function Z4(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = S4(n), s = C4(n), c = E4(n) === "y", l = X4.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = x4(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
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
var Q4 = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await Z4(t, e);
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
}, $4 = function(e) {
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
			} }, ...l } = x4(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = E4(i), p = w4(f), m = u[p], h = u[f], g = (e, t) => b4(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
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
}, e3 = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = x4(e, t), u = {
				x: n,
				y: r
			}, d = E4(i), f = w4(d), p = u[f], m = u[d], h = x4(s, t), g = typeof h == "number" ? {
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
				let e = f === "y" ? "width" : "height", t = X4.has(S4(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, t3 = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = x4(e, t), c = await i.detectOverflow(t, s), l = S4(n), u = C4(n), d = E4(n) === "y", { width: f, height: p } = r.floating, m, h;
			l === "top" || l === "bottom" ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = m4(p - c[m], g), y = m4(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * h4(c.left, c.right) : S = p - 2 * h4(c.top, c.bottom)), await o({
				...t,
				availableWidth: C,
				availableHeight: S
			});
			let w = await i.getDimensions(a.floating);
			return f !== w.width || p !== w.height ? { reset: { rects: !0 } } : {};
		}
	};
};
function n3() {
	return typeof window < "u";
}
function r3(e) {
	return o3(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function i3(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function a3(e) {
	return ((o3(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function o3(e) {
	return n3() ? e instanceof Node || e instanceof i3(e).Node : !1;
}
function s3(e) {
	return n3() ? e instanceof Element || e instanceof i3(e).Element : !1;
}
function c3(e) {
	return n3() ? e instanceof HTMLElement || e instanceof i3(e).HTMLElement : !1;
}
function l3(e) {
	return !n3() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof i3(e).ShadowRoot;
}
function u3(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = x3(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function d3(e) {
	return /^(table|td|th)$/.test(r3(e));
}
function f3(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var p3 = /transform|translate|scale|rotate|perspective|filter/, m3 = /paint|layout|strict|content/, h3 = (e) => !!e && e !== "none", g3;
function _3(e) {
	let t = s3(e) ? x3(e) : e;
	return h3(t.transform) || h3(t.translate) || h3(t.scale) || h3(t.rotate) || h3(t.perspective) || !y3() && (h3(t.backdropFilter) || h3(t.filter)) || p3.test(t.willChange || "") || m3.test(t.contain || "");
}
function v3(e) {
	let t = C3(e);
	for (; c3(t) && !b3(t);) {
		if (_3(t)) return t;
		if (f3(t)) return null;
		t = C3(t);
	}
	return null;
}
function y3() {
	return g3 ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), g3;
}
function b3(e) {
	return /^(html|body|#document)$/.test(r3(e));
}
function x3(e) {
	return i3(e).getComputedStyle(e);
}
function S3(e) {
	return s3(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function C3(e) {
	if (r3(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || l3(e) && e.host || a3(e);
	return l3(t) ? t.host : t;
}
function w3(e) {
	let t = C3(e);
	return b3(t) ? (e.ownerDocument || e).body : c3(t) && u3(t) ? t : w3(t);
}
function T3(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = w3(e), i = r === e.ownerDocument?.body, a = i3(r);
	if (i) {
		let e = E3(a);
		return t.concat(a, a.visualViewport || [], u3(r) ? r : [], e && n ? T3(e) : []);
	}
	return t.concat(r, T3(r, [], n));
}
function E3(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function D3(e) {
	let t = x3(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = c3(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = g4(n) !== a || g4(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function O3(e) {
	return s3(e) ? e : e.contextElement;
}
function k3(e) {
	let t = O3(e);
	if (!c3(t)) return v4(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = D3(t), o = (a ? g4(n.width) : n.width) / r, s = (a ? g4(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var A3 = /*#__PURE__*/ v4(0);
function j3(e) {
	let t = i3(e);
	return !y3() || !t.visualViewport ? A3 : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function M3(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === i3(e);
}
function N3(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = O3(e), o = v4(1);
	t && (r ? s3(r) && (o = k3(r)) : o = k3(e));
	let s = M3(a, n, r) ? j3(a) : v4(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = i3(a), t = s3(r) ? i3(r) : r, n = e, i = E3(n);
		for (; i && t !== n;) {
			let e = k3(i), t = i.getBoundingClientRect(), r = x3(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = i3(i), i = E3(n);
		}
	}
	return B4({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function P3(e, t) {
	let n = S3(e).scrollLeft;
	return t ? t.left + n : N3(a3(e)).left + n;
}
function F3(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - P3(e, n),
		y: n.top + t.scrollTop
	};
}
function I3(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = a3(r), s = t ? f3(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = v4(1), u = v4(0), d = c3(r);
	if ((d || !a) && ((r3(r) !== "body" || u3(o)) && (c = S3(r)), d)) {
		let e = N3(r);
		l = k3(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? F3(o, c) : v4(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function L3(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function R3(e) {
	let t = S3(e), n = e.ownerDocument.body, r = h4(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = h4(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + P3(e), o = -t.scrollTop;
	return x3(n).direction === "rtl" && (a += h4(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var z3 = 25;
function B3(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = i3(e), a = a3(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !y3() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (P3(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= z3 && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function V3(e, t) {
	let n = N3(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = k3(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function H3(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = B3(e, n, t);
	else if (t === "document") r = R3(a3(e));
	else if (s3(t)) r = V3(t, n);
	else {
		let n = j3(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return B4(r);
}
function U3(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = T3(e, [], !1).filter((e) => s3(e) && r3(e) !== "body"), i = null, a = x3(e).position === "fixed", o = a ? C3(e) : e;
	for (; s3(o) && !b3(o);) {
		let e = x3(o), t = _3(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = C3(o);
	}
	return t.set(e, r), r;
}
function W3(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? f3(t) ? [] : U3(t, this._c) : [].concat(n), r], o = H3(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = H3(t, a[e], i);
		s = h4(n.top, s), c = m4(n.right, c), l = m4(n.bottom, l), u = h4(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function G3(e) {
	let { width: t, height: n } = D3(e);
	return {
		width: t,
		height: n
	};
}
function K3(e, t, n) {
	let r = c3(t), i = a3(t), a = n === "fixed", o = N3(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = v4(0);
	if ((r || !a) && ((r3(t) !== "body" || u3(i)) && (s = S3(t)), r)) {
		let e = N3(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = P3(i));
	let l = i && !r && !a ? F3(i, s) : v4(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function q3(e) {
	return x3(e).position === "static";
}
function J3(e, t) {
	if (!c3(e) || x3(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return a3(e) === n && (n = n.ownerDocument.body), n;
}
function Y3(e, t) {
	let n = i3(e);
	if (f3(e)) return n;
	if (!c3(e)) {
		let t = C3(e);
		for (; t && !b3(t);) {
			if (s3(t) && !q3(t)) return t;
			t = C3(t);
		}
		return n;
	}
	let r = J3(e, t);
	for (; r && d3(r) && q3(r);) r = J3(r, t);
	return r && b3(r) && q3(r) && !_3(r) ? n : r || v3(e) || n;
}
var X3 = async function(e) {
	let t = this.getOffsetParent || Y3, n = await (0, this.getDimensions)(e.floating);
	return {
		reference: K3(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: n.width,
			height: n.height
		}
	};
};
function Z3(e) {
	return x3(e).direction === "rtl";
}
var Q3 = {
	convertOffsetParentRelativeRectToViewportRelativeRect: I3,
	getDocumentElement: a3,
	getClippingRect: W3,
	getOffsetParent: Y3,
	getElementRects: X3,
	getClientRects: L3,
	getDimensions: G3,
	getScale: k3,
	isElement: s3,
	isRTL: Z3
};
function $3(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function e6(e, t, n) {
	let r = null, i, a = a3(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = _4(d), h = _4(a.clientWidth - (u + f)), g = _4(a.clientHeight - (d + p)), _ = _4(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: h4(0, m4(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!$3(l, e.getBoundingClientRect())) return s();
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
	let c = i3(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function t6(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = O3(e), u = i || a ? [...l ? T3(l) : [], ...t ? T3(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? e6(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? N3(e) : null;
	c && g();
	function g() {
		let t = N3(e);
		h && !$3(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var n6 = Q4, r6 = $4, i6 = K4, a6 = t3, o6 = Y4, s6 = G4, c6 = e3, l6 = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...Q3,
		...i.platform,
		_c: r
	};
	return W4(e, t, {
		...i,
		platform: a
	});
};
function u6(e) {
	return typeof e == "object" && !!e && "$el" in e;
}
function d6(e) {
	if (u6(e)) {
		let t = e.$el;
		return o3(t) && r3(t) === "#comment" ? null : t;
	}
	return e;
}
function f6(e) {
	return {
		name: "arrow",
		options: e,
		fn(t) {
			let n = d6(z(e.element));
			return n == null ? {} : s6({
				element: n,
				padding: e.padding
			}).fn(t);
		}
	};
}
function p6(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function m6(e, t) {
	let n = p6(e);
	return Math.round(t * n) / n;
}
function h6(e, t, n) {
	n === void 0 && (n = {});
	let r = n.whileElementsMounted, i = s(() => z(n.open) ?? !0), a = s(() => z(n.middleware)), o = s(() => z(n.placement) ?? "bottom"), c = s(() => z(n.strategy) ?? "absolute"), l = s(() => z(n.transform) ?? !0), u = s(() => d6(e.value)), d = s(() => d6(t.value)), f = I(0), p = I(0), m = I(c.value), h = I(o.value), g = ue({}), _ = I(!1), v = s(() => {
		let e = {
			position: m.value,
			left: "0",
			top: "0"
		};
		if (!d.value) return e;
		let t = m6(d.value, f.value), n = m6(d.value, p.value);
		return l.value ? {
			...e,
			transform: "translate(" + t + "px, " + n + "px)",
			...p6(d.value) >= 1.5 && { willChange: "transform" }
		} : {
			position: m.value,
			left: t + "px",
			top: n + "px"
		};
	}), b;
	function x() {
		if (u.value == null || d.value == null) return;
		let e = i.value;
		l6(u.value, d.value, {
			middleware: a.value,
			placement: o.value,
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
	return V([
		a,
		o,
		c,
		i
	], x, { flush: "sync" }), V([u, d], C, { flush: "sync" }), V(i, w, { flush: "sync" }), y() && N(S), {
		x: le(f),
		y: le(p),
		strategy: le(m),
		placement: le(h),
		middlewareData: le(g),
		isPositioned: le(_),
		floatingStyles: v,
		update: x
	};
}
var g6 = ["dir"], _6 = {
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
}, [v6, y6] = /*#__PURE__*/ q("PopperContent"), b6 = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "PopperContent",
	props: /* @__PURE__ */ ee({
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
	}, { ..._6 }),
	emits: ["placed"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = r4(), { forwardRef: a, currentElement: o } = J(), l = xv(s(() => n.dir)), d = I(), f = I(), { width: p, height: m } = Qv(f), h = s(() => n.side + (n.align === "center" ? "" : `-${n.align}`)), g = s(() => typeof n.collisionPadding == "number" ? n.collisionPadding : {
			top: 0,
			right: 0,
			bottom: 0,
			left: 0,
			...n.collisionPadding
		}), _ = s(() => Array.isArray(n.collisionBoundary) ? n.collisionBoundary : [n.collisionBoundary]), v = s(() => ({
			padding: g.value,
			boundary: _.value.filter(u4),
			altBoundary: _.value.length > 0
		})), y = s(() => ({
			mainAxis: n.sideFlip,
			crossAxis: n.alignFlip
		})), b = s(() => [
			n6({
				mainAxis: n.sideOffset + m.value,
				alignmentAxis: n.alignOffset
			}),
			n.prioritizePosition && n.avoidCollisions && i6({
				...v.value,
				...y.value
			}),
			n.avoidCollisions && r6({
				mainAxis: !0,
				crossAxis: !!n.prioritizePosition,
				limiter: n.sticky === "partial" ? c6() : void 0,
				...v.value
			}),
			!n.prioritizePosition && n.avoidCollisions && i6({
				...v.value,
				...y.value
			}),
			a6({
				...v.value,
				apply: ({ elements: e, rects: t, availableWidth: n, availableHeight: r }) => {
					let { width: i, height: a } = t.reference, o = e.floating.style;
					o.setProperty("--reka-popper-available-width", `${n}px`), o.setProperty("--reka-popper-available-height", `${r}px`), o.setProperty("--reka-popper-anchor-width", `${i}px`), o.setProperty("--reka-popper-anchor-height", `${a}px`);
				}
			}),
			f.value && f6({
				element: f.value,
				padding: n.arrowPadding
			}),
			d4({
				arrowWidth: p.value,
				arrowHeight: m.value,
				dir: l.value
			}),
			n.hideWhenDetached && o6({
				strategy: "referenceHidden",
				...v.value
			})
		]), { floatingStyles: x, placement: S, isPositioned: C, middlewareData: w, update: T } = h6(s(() => n.reference ?? i.anchor.value), d, {
			strategy: n.positionStrategy,
			placement: h,
			whileElementsMounted: (...e) => t6(...e, {
				layoutShift: !n.disableUpdateOnLayoutShift,
				animationFrame: n.updatePositionStrategy === "always"
			}),
			middleware: b
		}), E = s(() => f4(S.value)[0]), ee = s(() => f4(S.value)[1]);
		xe(() => {
			C.value && r("placed");
		});
		let D = s(() => {
			let e = w.value.arrow?.centerOffset !== 0;
			return n.hideShiftedArrow && e;
		}), k = I("");
		return be(() => {
			o.value && (k.value = window.getComputedStyle(o.value).zIndex);
		}), y6({
			placedSide: E,
			onArrowChange: (e) => f.value = e,
			arrowX: s(() => w.value.arrow?.x ?? 0),
			arrowY: s(() => w.value.arrow?.y ?? 0),
			shouldHideArrow: D
		}), (e, t) => (P(), u("div", {
			ref_key: "floatingRef",
			ref: d,
			"data-reka-popper-content-wrapper": "",
			dir: B(l),
			style: te({
				...B(x),
				transform: B(C) ? B(x).transform : "translate(0, -200%)",
				minWidth: "max-content",
				zIndex: k.value,
				"--reka-popper-transform-origin": [B(w).transformOrigin?.x, B(w).transformOrigin?.y].join(" "),
				...B(w).hide?.referenceHidden && {
					visibility: "hidden",
					pointerEvents: "none"
				}
			})
		}, [n.memoDependencies ? Ee([
			n.asChild,
			n.as,
			E.value,
			ee.value,
			B(C),
			...Object.values(e.$attrs),
			...n.memoDependencies
		], () => (P(), c(B(Y), O({
			key: 0,
			ref: B(a)
		}, e.$attrs, {
			"as-child": n.asChild,
			as: n.as,
			"data-side": E.value,
			"data-align": ee.value,
			style: { animation: B(C) ? void 0 : "none" }
		}), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, [
			"as-child",
			"as",
			"data-side",
			"data-align",
			"style"
		])), t, 0) : (P(), c(B(Y), O({
			key: 1,
			ref: B(a)
		}, e.$attrs, {
			"as-child": n.asChild,
			as: n.as,
			"data-side": E.value,
			"data-align": ee.value,
			dir: B(l),
			style: { animation: B(C) ? void 0 : "none" }
		}), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, [
			"as-child",
			"as",
			"data-side",
			"data-align",
			"dir",
			"style"
		]))], 12, g6));
	}
}), x6 = {
	top: "bottom",
	right: "left",
	bottom: "top",
	left: "right"
}, S6 = /* @__PURE__ */ g({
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
		let { forwardRef: t } = J(), n = v6(), r = s(() => x6[n.placedSide.value]);
		return (i, a) => (P(), u("span", {
			ref: (e) => {
				B(n).onArrowChange(e ?? void 0);
			},
			style: te({
				position: "absolute",
				left: B(n).arrowX?.value ? `${B(n).arrowX?.value}px` : void 0,
				top: B(n).arrowY?.value ? `${B(n).arrowY?.value}px` : void 0,
				[r.value]: 0,
				transformOrigin: {
					top: "",
					right: "0 0",
					bottom: "center 0",
					left: "100% 0"
				}[B(n).placedSide.value],
				transform: {
					top: "translateY(100%)",
					right: "translateY(50%) rotate(90deg) translateX(-50%)",
					bottom: "rotate(180deg)",
					left: "translateY(50%) rotate(-90deg) translateX(50%)"
				}[B(n).placedSide.value],
				visibility: B(n).shouldHideArrow.value ? "hidden" : void 0
			})
		}, [m(l4, O(i.$attrs, {
			ref: B(t),
			style: { display: "block" },
			as: e.as,
			"as-child": e.asChild,
			rounded: e.rounded,
			width: e.width,
			height: e.height
		}), {
			default: H(() => [L(i.$slots, "default")]),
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
function C6(e) {
	let t = I("inline"), n = I(!1), r = I(), i = s(() => t.value === "popper" && !n.value), a;
	G2({
		suppressHighlightScroll: i,
		onHighlightScrollRequest(e) {
			a = e;
		}
	});
	function o(e, i) {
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
		onContentPositionChange: o,
		onContentPlaced: c,
		onContentUnmount: l
	};
}
var [w6, T6] = /*#__PURE__*/ q("ComboboxRoot"), E6 = /* @__PURE__ */ g({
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
		let r = e, i = n, { primitiveElement: a, currentElement: o } = cy(), { multiple: l, disabled: u, ignoreFilter: d, resetSearchTermOnSelect: f, openOnFocus: p, openOnClick: h, dir: g, resetModelValueOnClear: _, highlightOnHover: y, loop: b, unmountOnHide: x } = me(r), S = xv(g), C = qt(r, "modelValue", i, {
			defaultValue: r.defaultValue ?? (l.value ? [] : void 0),
			passive: r.modelValue === void 0,
			deep: !0
		}), T = qt(r, "open", i, {
			defaultValue: r.defaultOpen,
			passive: r.open === void 0
		});
		async function E(e) {
			T.value = e, F.value = "", e ? (await k(), a.value?.highlightSelected(), D.value = !0, j.value?.focus()) : (D.value = !1, setTimeout(() => {
				!e && r.resetSearchTermOnBlur && ee.trigger();
			}, 1));
		}
		let ee = at(), D = I(!1), A = I(!1), j = I(), te = I(), ne = s(() => a.value?.highlightedElement ?? void 0), N = C6(T), re = I(/* @__PURE__ */ new Map()), ie = I(/* @__PURE__ */ new Map()), { contains: ae } = Cv({ sensitivity: "base" }), F = I(""), oe = s((e) => {
			if (!F.value || r.ignoreFilter || A.value) return {
				count: re.value.size,
				items: e?.items ?? /* @__PURE__ */ new Map(),
				groups: e?.groups ?? new Set(ie.value.keys())
			};
			let t = 0, n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
			for (let [e, r] of re.value) {
				let i = ae(r, F.value);
				n.set(e, +!!i), i && t++;
			}
			for (let [e, t] of ie.value) for (let r of t) if (n.get(r) > 0) {
				i.add(e);
				break;
			}
			return {
				count: t,
				items: n,
				groups: i
			};
		}), se = v();
		return M(() => {
			se?.exposed && (se.exposed.highlightItem = a.value?.highlightItem, se.exposed.highlightFirstItem = a.value?.highlightFirstItem, se.exposed.highlightSelected = a.value?.highlightSelected);
		}), t({
			filtered: oe,
			highlightedElement: ne,
			highlightItem: a.value?.highlightItem,
			highlightFirstItem: a.value?.highlightFirstItem,
			highlightSelected: a.value?.highlightSelected
		}), T6({
			modelValue: C,
			multiple: l,
			disabled: u,
			open: T,
			onOpenChange: E,
			...N,
			contentId: "",
			isUserInputted: D,
			isVirtual: A,
			inputElement: j,
			highlightedElement: ne,
			onInputElementChange: (e) => j.value = e,
			triggerElement: te,
			onTriggerElementChange: (e) => te.value = e,
			parentElement: o,
			resetSearchTermOnSelect: f,
			onResetSearchTerm: ee.on,
			allItems: re,
			allGroups: ie,
			filterSearch: F,
			filterState: oe,
			ignoreFilter: d,
			openOnFocus: p,
			openOnClick: h,
			resetModelValueOnClear: _,
			unmountOnHide: x
		}), (t, n) => (P(), c(B(a4), null, {
			default: H(() => [m(B(K2), O({
				ref_key: "primitiveElement",
				ref: a
			}, t.$attrs, {
				modelValue: B(C),
				"onUpdate:modelValue": n[0] ||= (e) => w(C) ? C.value = e : null,
				style: { pointerEvents: B(T) ? "auto" : void 0 },
				as: e.as,
				"as-child": e.asChild,
				dir: B(S),
				multiple: B(l),
				name: e.name,
				required: e.required,
				disabled: B(u),
				"highlight-on-hover": B(y),
				loop: B(b),
				by: r.by,
				onHighlight: n[1] ||= (e) => i("highlight", e)
			}), {
				default: H(() => [L(t.$slots, "default", {
					open: B(T),
					modelValue: B(C)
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
}), D6 = /* @__PURE__ */ g({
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
		let { forwardRef: t } = J();
		return (n, r) => (P(), c(B(o4), {
			"as-child": "",
			reference: e.reference
		}, {
			default: H(() => [m(B(Y), O({
				ref: B(t),
				"as-child": e.asChild,
				as: e.as
			}, n.$attrs), {
				default: H(() => [L(n.$slots, "default")]),
				_: 3
			}, 16, ["as-child", "as"])]),
			_: 3
		}, 8, ["reference"]));
	}
}), [O6, k6] = /*#__PURE__*/ q("ComboboxContent"), A6 = /* @__PURE__ */ g({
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
		let n = e, r = t, { position: i } = me(n), a = w6(), o = Symbol("ComboboxContent");
		V(i, (e) => a.onContentPositionChange(o, e), { immediate: !0 });
		let l = s(() => a.ignoreFilter.value ? a.allItems.value.size === 0 : a.filterState.value.count === 0), { forwardRef: u, currentElement: d } = J(), f = Zg(n.present && n.bodyLock);
		V([() => n.present, () => n.bodyLock], ([e, t]) => f.value = e && t), Tv(), qv(s(() => n.present ? a.parentElement.value : void 0));
		let p = Ov(s(() => {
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
		k6({ position: i });
		let g = I(!1);
		M(() => {
			a.inputElement.value && (g.value = d.value.contains(a.inputElement.value), n.present && g.value && a.inputElement.value.focus());
		}), V(() => n.present, async (e, t) => {
			if (e || !t) return;
			let n = Mg();
			n && d.value.contains(n) && (await k(), a.triggerElement.value?.focus());
		}), re(() => {
			a.onContentUnmount(o);
			let e = Mg();
			g.value && (!e || e === document.body) && a.triggerElement.value?.focus();
		});
		function _(e) {
			if (a.parentElement.value?.contains(e)) return !0;
			let t = (e instanceof Element ? e.closest("label") : null)?.control;
			return !!t && !!a.parentElement.value?.contains(t);
		}
		let v = { placed: () => a.onContentPlaced(o) };
		return (t, o) => (P(), c(B(q2), { "as-child": "" }, {
			default: H(() => [m(B(Gy), {
				"as-child": "",
				present: n.present,
				onMountAutoFocus: o[5] ||= De(() => {}, ["prevent"]),
				onUnmountAutoFocus: o[6] ||= De(() => {}, ["prevent"])
			}, {
				default: H(() => [m(B(Ay), {
					"as-child": "",
					present: n.present,
					"disable-outside-pointer-events": e.disableOutsidePointerEvents,
					onDismiss: o[0] ||= (e) => B(a).onOpenChange(!1),
					onFocusOutside: o[1] ||= (e) => {
						_(e.target) && e.preventDefault(), r("focusOutside", e);
					},
					onInteractOutside: o[2] ||= (e) => r("interactOutside", e),
					onEscapeKeyDown: o[3] ||= (e) => r("escapeKeyDown", e),
					onPointerDownOutside: o[4] ||= (e) => {
						_(e.target) && e.preventDefault(), r("pointerDownOutside", e);
					}
				}, {
					default: H(() => [(P(), c(ce(B(i) === "popper" ? B(b6) : B(Y)), O({
						...t.$attrs,
						...B(p)
					}, {
						id: B(a).contentId,
						ref: B(u),
						"memo-dependencies": B(i) === "popper" ? [B(a).filterSearch.value, B(a).filterState.value] : void 0,
						"data-state": B(a).open.value ? "open" : "closed",
						"data-empty": l.value ? "" : void 0,
						style: {
							display: n.hideWhenEmpty && l.value ? "none" : "flex",
							flexDirection: "column",
							outline: "none",
							...B(i) === "popper" ? h : {}
						}
					}, fe(B(i) === "popper" ? v : {})), {
						default: H(() => [L(t.$slots, "default")]),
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
}), j6 = /* @__PURE__ */ g({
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
		let n = kv(e, t), { forwardRef: r } = J(), i = w6();
		return i.contentId ||= Yv(void 0, "reka-combobox-content"), (t, a) => (P(), c(B(ay), {
			present: e.forceMount || B(i).open.value,
			"force-mount": e.forceMount || !B(i).unmountOnHide.value
		}, {
			default: H(({ present: e }) => [we(m(A6, O({
				...B(n),
				...t.$attrs
			}, {
				ref: B(r),
				present: B(i).unmountOnHide.value || e
			}), {
				default: H(() => [L(t.$slots, "default")]),
				_: 3
			}, 16, ["present"]), [[ye, B(i).unmountOnHide.value || e]])]),
			_: 3
		}, 8, ["present", "force-mount"]));
	}
}), M6 = /* @__PURE__ */ g({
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
		let t = e, n = w6(), r = s(() => n.ignoreFilter.value ? n.allItems.value.size === 0 : n.filterState.value.count === 0);
		return (e, n) => r.value ? (P(), c(B(Y), j(O({ key: 0 }, t)), {
			default: H(() => [L(e.$slots, "default", {}, () => [n[0] ||= p("No options", -1)])]),
			_: 3
		}, 16)) : l("v-if", !0);
	}
}), [N6, P6] = /*#__PURE__*/ q("ComboboxGroup"), F6 = /* @__PURE__ */ g({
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
		let t = e, n = Yv(void 0, "reka-combobox-group"), r = w6(), i = s(() => r.ignoreFilter.value ? !0 : !r.filterSearch.value || r.filterState.value.groups.has(n)), a = P6({
			id: n,
			labelId: ""
		});
		return M(() => {
			r.allGroups.value.has(n) || r.allGroups.value.set(n, /* @__PURE__ */ new Set());
		}), re(() => {
			r.allGroups.value.delete(n);
		}), (e, r) => (P(), c(B(Z2), O({
			id: B(n),
			"aria-labelledby": B(a).labelId
		}, t, { hidden: !i.value || void 0 }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, [
			"id",
			"aria-labelledby",
			"hidden"
		]));
	}
}), I6 = /* @__PURE__ */ g({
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
		let n = e, r = t, i = w6(), a = H2(), { primitiveElement: o, currentElement: s } = cy(), l = qt(n, "modelValue", r, { passive: n.modelValue === void 0 });
		M(() => {
			s.value && i.onInputElementChange(s.value);
		});
		let { isComposing: u, shouldDeferInput: d, handleCompositionStart: f, handleCompositionUpdate: p, handleCompositionEnd: m } = yv((e) => {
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
		}), V(i.modelValue, async () => {
			!i.isUserInputted.value && i.resetSearchTermOnSelect.value && x();
		}, {
			immediate: !0,
			deep: !0
		}), V(i.filterState, (e, t) => {
			!i.isVirtual.value && t.count === 0 && a.highlightFirstItem();
		}), (t, n) => (P(), c(B(J2), {
			ref_key: "primitiveElement",
			ref: o,
			modelValue: B(l),
			"onUpdate:modelValue": n[0] ||= (e) => w(l) ? l.value = e : null,
			as: e.as,
			"as-child": e.asChild,
			"auto-focus": e.autoFocus,
			disabled: e.disabled,
			"aria-expanded": B(i).open.value,
			"aria-controls": B(i).contentId,
			"aria-autocomplete": "list",
			role: "combobox",
			autocomplete: "off",
			onClick: b,
			onInput: _,
			onKeydown: Te(h, ["down", "up"]),
			onFocus: v,
			onBlur: y,
			onCompositionstart: B(f),
			onCompositionupdate: B(p),
			onCompositionend: B(m)
		}, {
			default: H(() => [L(t.$slots, "default")]),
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
}), L6 = /* @__PURE__ */ g({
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
		let n = e, r = t, i = Yv(void 0, "reka-combobox-item"), a = w6(), o = N6(null), { primitiveElement: u, currentElement: d } = cy();
		if (n.value === "") throw Error("A <ComboboxItem /> must have a value prop that is not an empty string. This is because the Combobox value can be set to an empty string to clear the selection and show the placeholder.");
		let f = s(() => {
			if (a.isVirtual.value || a.ignoreFilter.value || !a.filterSearch.value) return !0;
			{
				let e = a.filterState.value.items.get(i);
				return e === void 0 || e > 0;
			}
		});
		return M(() => {
			a.allItems.value.set(i, n.textValue || d.value.textContent || d.value.innerText);
			let e = o?.id;
			e && (a.allGroups.value.has(e) ? a.allGroups.value.get(e)?.add(i) : a.allGroups.value.set(e, /* @__PURE__ */ new Set([i])));
		}), re(() => {
			a.allItems.value.delete(i);
		}), (t, o) => f.value ? Ee([
			f.value,
			B(a).filterSearch.value,
			B(a).disabled.value,
			e.disabled,
			n.value,
			n.as,
			n.asChild,
			...Object.values(t.$attrs)
		], () => (P(), c(B(t4), O({ key: 0 }, n, {
			id: B(i),
			ref_key: "primitiveElement",
			ref: u,
			disabled: B(a).disabled.value || e.disabled,
			onSelect: o[0] ||= (t) => {
				r("select", t), t.defaultPrevented || (!B(a).multiple.value && !e.disabled && !B(a).disabled.value ? (t.preventDefault(), B(a).onOpenChange(!1), B(a).modelValue.value = n.value) : B(a).multiple.value && B(a).inputElement.value?.focus());
			}
		}), {
			default: H((n) => [L(t.$slots, "default", j(b(n)), () => [p(R(e.value), 1)])]),
			_: 3
		}, 16, ["id", "disabled"])), o, 1) : l("v-if", !0);
	}
}), R6 = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(n4), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), z6 = /* @__PURE__ */ g({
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
		J();
		let n = N6({
			id: "",
			labelId: ""
		});
		return n.labelId ||= Yv(void 0, "reka-combobox-group-label"), (e, r) => (P(), c(B(Y), O(t, { id: B(n).labelId }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), B6 = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(p2), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), V6 = /* @__PURE__ */ g({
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
		let t = e, { forwardRef: n, currentElement: r } = J(), i = w6(), a = s(() => t.disabled || i.disabled.value || !1);
		return M(() => {
			r.value && i.onTriggerElementChange(r.value);
		}), (r, o) => (P(), c(B(Y), O(t, {
			ref: B(n),
			type: e.as === "button" ? "button" : void 0,
			tabindex: "-1",
			"aria-label": "Show popup",
			"aria-haspopup": "listbox",
			"aria-expanded": B(i).open.value,
			"aria-controls": B(i).contentId,
			"data-state": B(i).open.value ? "open" : "closed",
			disabled: a.value,
			"data-disabled": a.value ? "" : void 0,
			"aria-disabled": a.value ?? void 0,
			onClick: o[0] ||= (e) => B(i).onOpenChange(!B(i).open.value)
		}), {
			default: H(() => [L(r.$slots, "default")]),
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
function H6(e) {
	let t = Bg({ nonce: I() });
	return s(() => e?.value || t.nonce?.value);
}
var [U6, W6] = /*#__PURE__*/ q("AvatarRoot"), G6 = /* @__PURE__ */ g({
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
		return J(), W6({ imageLoadingStatus: I("idle") }), (t, n) => (P(), c(B(Y), {
			"as-child": e.asChild,
			as: e.as
		}, {
			default: H(() => [L(t.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"]));
	}
}), K6 = /* @__PURE__ */ g({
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
		let t = e, n = U6();
		J();
		let r = I(t.delayMs === void 0);
		return be((e) => {
			if (t.delayMs && lt) {
				let n = window.setTimeout(() => {
					r.value = !0;
				}, t.delayMs);
				e(() => {
					window.clearTimeout(n);
				});
			}
		}), (t, i) => r.value && B(n).imageLoadingStatus.value !== "loaded" ? (P(), c(B(Y), {
			key: 0,
			"as-child": e.asChild,
			as: e.as
		}, {
			default: H(() => [L(t.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"])) : l("v-if", !0);
	}
});
function q6(e, t) {
	return e ? t ? (e.src !== t && (e.src = t), e.complete && e.naturalWidth > 0 ? "loaded" : "loading") : "error" : "idle";
}
function J6(e, { referrerPolicy: t, crossOrigin: n } = {}) {
	let r = I(!1), i = I(null), a = s(() => r.value ? (!i.value && lt && (i.value = new window.Image()), i.value) : null), o = I(q6(a.value, e.value)), c = (e) => () => {
		r.value && (o.value = e);
	};
	return M(() => {
		r.value = !0, be((r) => {
			let i = a.value;
			if (!i) return;
			o.value = q6(i, e.value);
			let s = c("loaded"), l = c("error");
			i.addEventListener("load", s), i.addEventListener("error", l), t?.value && (i.referrerPolicy = t.value), typeof n?.value == "string" && (i.crossOrigin = n.value), r(() => {
				i.removeEventListener("load", s), i.removeEventListener("error", l);
			});
		});
	}), re(() => {
		r.value = !1;
	}), o;
}
var Y6 = /* @__PURE__ */ g({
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
		let n = e, r = t, { src: i, referrerPolicy: a, crossOrigin: o } = me(n);
		J();
		let s = U6(), l = J6(i, {
			referrerPolicy: a,
			crossOrigin: o
		});
		return V(l, (e) => {
			r("loadingStatusChange", e), e !== "idle" && (s.imageLoadingStatus.value = e);
		}, { immediate: !0 }), (t, n) => we((P(), c(B(Y), {
			role: "img",
			"as-child": e.asChild,
			as: e.as,
			src: B(i),
			referrerpolicy: B(a),
			crossorigin: B(o)
		}, {
			default: H(() => [L(t.$slots, "default")]),
			_: 3
		}, 8, [
			"as-child",
			"as",
			"src",
			"referrerpolicy",
			"crossorigin"
		])), [[ye, B(l) === "loaded"]]);
	}
});
function X6(e) {
	function t(t) {
		return Array.isArray(e.date.value) ? e.date.value.some((e) => l_(e, t)) : e.date.value ? l_(e.date.value, t) : !1;
	}
	return {
		isDateSelected: t,
		isInvalid: s(() => {
			if (Array.isArray(e.date.value)) {
				if (!e.date.value.length) return !1;
				for (let t of e.date.value) if (e.isDateDisabled?.(t) || e.isDateUnavailable?.(t)) return !0;
			} else {
				if (!e.date.value) return !1;
				if (e.isDateDisabled?.(e.date.value) || e.isDateUnavailable?.(e.date.value)) return !0;
			}
			return !1;
		}),
		hasSelectedDate: s(() => Array.isArray(e.date.value) ? e.date.value.length > 0 : !!e.date.value),
		isSelectedDateDisabled: s(() => Array.isArray(e.date.value) ? e.date.value.length ? e.date.value.some((t) => e.isDateDisabled?.(t)) : !1 : e.date.value ? !!e.isDateDisabled?.(e.date.value) : !1)
	};
}
function Z6(e, t) {
	let n = t(e), r = n.compare(e), i = {};
	return r >= 7 && (i.day = 1), r >= J0(e) && (i.month = 1), n.set({ ...i });
}
function Q6(e, t) {
	let n = t(e), r = e.compare(n), i = {};
	return r >= 7 && (i.day = 35), r >= J0(e) && (i.month = 13), n.set({ ...i });
}
function $6(e, t) {
	return t(e);
}
function eb(e, t) {
	return t(e);
}
function tb(e) {
	let t = bv(e.locale.value), n = s(() => {
		let t = { calendar: e.placeholder.value.calendar.identifier };
		return e.placeholder.value.calendar.identifier === "gregory" && e.placeholder.value.era === "BC" && (t.era = "short"), t;
	}), r = I(ov({
		dateObj: e.placeholder.value,
		weekStartsOn: e.weekStartsOn.value,
		locale: e.locale.value,
		fixedWeeks: e.fixedWeeks.value,
		numberOfMonths: e.numberOfMonths.value
	})), i = s(() => r.value.map((e) => e.value));
	function a(e) {
		return !i.value.some((t) => f_(e, t));
	}
	let o = (t) => {
		if (!e.maxValue.value || !r.value.length) return !1;
		if (e.disabled.value) return !0;
		let n = r.value.at(-1).value;
		return !t && !e.nextPage.value ? X0(n.add({ months: 1 }).set({ day: 1 }), e.maxValue.value) : X0(Z6(n, t || e.nextPage.value), e.maxValue.value);
	}, c = (t) => {
		if (!e.minValue.value || !r.value.length) return !1;
		if (e.disabled.value) return !0;
		let n = r.value[0].value;
		return !t && !e.prevPage.value ? Y0(n.subtract({ months: 1 }).set({ day: 35 }), e.minValue.value) : Y0(Q6(n, t || e.prevPage.value), e.minValue.value);
	};
	function l(t) {
		return !!(e.isDateDisabled?.(t) || e.disabled.value || e.maxValue.value && X0(t, e.maxValue.value) || e.minValue.value && Y0(t, e.minValue.value));
	}
	let u = (t) => !!e.isDateUnavailable?.(t), d = s(() => r.value.length ? r.value[0].rows[0].map((n) => t.dayOfWeek(W0(n), e.weekdayFormat.value)) : []), f = (t) => {
		let n = r.value[0].value;
		if (!t && !e.nextPage.value) {
			let t = ov({
				dateObj: n.add({ months: e.pagedNavigation.value ? e.numberOfMonths.value : 1 }),
				weekStartsOn: e.weekStartsOn.value,
				locale: e.locale.value,
				fixedWeeks: e.fixedWeeks.value,
				numberOfMonths: e.numberOfMonths.value
			});
			r.value = t, e.placeholder.value = t[0].value.set({ day: 1 });
			return;
		}
		let i = ov({
			dateObj: $6(n, t || e.nextPage.value),
			weekStartsOn: e.weekStartsOn.value,
			locale: e.locale.value,
			fixedWeeks: e.fixedWeeks.value,
			numberOfMonths: e.numberOfMonths.value
		});
		r.value = i;
		let a = {};
		if (!t) {
			let e = i[0].value.compare(n);
			e >= J0(n) && (a.day = 1), e >= 365 && (a.month = 1);
		}
		e.placeholder.value = i[0].value.set({ ...a });
	}, p = (t) => {
		let n = r.value[0].value;
		if (!t && !e.prevPage.value) {
			let t = ov({
				dateObj: n.subtract({ months: e.pagedNavigation.value ? e.numberOfMonths.value : 1 }),
				weekStartsOn: e.weekStartsOn.value,
				locale: e.locale.value,
				fixedWeeks: e.fixedWeeks.value,
				numberOfMonths: e.numberOfMonths.value
			});
			r.value = t, e.placeholder.value = t[0].value.set({ day: 1 });
			return;
		}
		let i = ov({
			dateObj: eb(n, t || e.prevPage.value),
			weekStartsOn: e.weekStartsOn.value,
			locale: e.locale.value,
			fixedWeeks: e.fixedWeeks.value,
			numberOfMonths: e.numberOfMonths.value
		});
		r.value = i;
		let a = {};
		if (!t) {
			let e = n.compare(i[0].value);
			e >= J0(n) && (a.day = 1), e >= 365 && (a.month = 1);
		}
		e.placeholder.value = i[0].value.set({ ...a });
	};
	V(e.placeholder, (t) => {
		i.value.some((e) => f_(e, t)) || (r.value = ov({
			dateObj: t,
			weekStartsOn: e.weekStartsOn.value,
			locale: e.locale.value,
			fixedWeeks: e.fixedWeeks.value,
			numberOfMonths: e.numberOfMonths.value
		}));
	}), V([
		e.locale,
		e.weekStartsOn,
		e.fixedWeeks,
		e.numberOfMonths
	], () => {
		r.value = ov({
			dateObj: e.placeholder.value,
			weekStartsOn: e.weekStartsOn.value,
			locale: e.locale.value,
			fixedWeeks: e.fixedWeeks.value,
			numberOfMonths: e.numberOfMonths.value
		});
	});
	let m = s(() => {
		if (!r.value.length) return "";
		if (e.locale.value !== t.getLocale() && t.setLocale(e.locale.value), r.value.length === 1) {
			let e = r.value[0].value;
			return `${t.fullMonthAndYear(W0(e), n.value)}`;
		}
		let i = W0(r.value[0].value), a = W0(r.value.at(-1).value), o = t.fullMonth(i, n.value), s = t.fullMonth(a, n.value), c = t.fullYear(i, n.value), l = t.fullYear(a, n.value);
		return c === l ? `${o} - ${s} ${l}` : `${o} ${c} - ${s} ${l}`;
	});
	return {
		isDateDisabled: l,
		isDateUnavailable: u,
		isNextButtonDisabled: o,
		isPrevButtonDisabled: c,
		grid: r,
		weekdays: d,
		visibleView: i,
		isOutsideVisibleView: a,
		formatter: t,
		nextPage: f,
		prevPage: p,
		headingValue: m,
		fullCalendarLabel: s(() => `${e.calendarLabel.value ?? "Event Date"}, ${m.value}`),
		isPlaceholderFocusable: s(() => !(l(e.placeholder.value) || u(e.placeholder.value) || a(e.placeholder.value))),
		firstFocusableDate: s(() => {
			for (let t of r.value) {
				if (e.minValue.value && Y0(t.value, e.minValue.value)) continue;
				let n = J0(t.value), r = e.minValue.value && u_(e.minValue.value, t.value) ? e.minValue.value.day : 1;
				for (let e = r; e <= n; e++) {
					let n = t.value.set({ day: e });
					if (!(l(n) || u(n))) return n;
				}
			}
		})
	};
}
var nb = { style: {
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
} }, rb = {
	role: "heading",
	"aria-level": "2"
}, [ib, ab] = /*#__PURE__*/ q("CalendarRoot"), ob = /* @__PURE__ */ g({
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
		let n = e, r = t, { disabled: i, readonly: a, initialFocus: o, pagedNavigation: l, weekdayFormat: u, fixedWeeks: f, multiple: p, minValue: m, maxValue: h, numberOfMonths: g, preventDeselect: _, isDateDisabled: v, isDateUnavailable: y, calendarLabel: b, defaultValue: x, nextPage: S, prevPage: C, dir: w, locale: T, disableDaysOutsideCurrentView: E } = me(n), { primitiveElement: ee, currentElement: D } = cy(), O = Zv(T), k = xv(w), A = s(() => n.weekStartsOn ?? sv(O.value)), j = qt(n, "modelValue", r, {
			defaultValue: x.value,
			passive: n.modelValue === void 0
		}), te = tv({
			defaultPlaceholder: n.placeholder,
			defaultValue: j.value,
			locale: n.locale
		}), ne = qt(n, "placeholder", r, {
			defaultValue: n.defaultPlaceholder ?? te.copy(),
			passive: n.placeholder === void 0
		});
		function N(e) {
			ne.value = e.copy();
		}
		let { fullCalendarLabel: re, headingValue: ie, isDateDisabled: ae, isDateUnavailable: F, isNextButtonDisabled: I, isPrevButtonDisabled: oe, weekdays: se, isOutsideVisibleView: ce, nextPage: le, prevPage: ue, formatter: de, grid: fe, isPlaceholderFocusable: pe, firstFocusableDate: z } = tb({
			locale: O,
			placeholder: ne,
			weekStartsOn: A,
			fixedWeeks: f,
			numberOfMonths: g,
			minValue: m,
			maxValue: h,
			disabled: i,
			weekdayFormat: u,
			pagedNavigation: l,
			isDateDisabled: v.value,
			isDateUnavailable: y.value,
			calendarLabel: b,
			nextPage: S,
			prevPage: C
		}), { isInvalid: he, isDateSelected: ge, hasSelectedDate: _e, isSelectedDateDisabled: ve } = X6({
			date: j,
			isDateDisabled: ae,
			isDateUnavailable: F
		});
		V(j, (e, t) => {
			if ($0(t, e, d_)) return;
			let n = ev(e);
			n && !d_(ne.value, n) && N(n);
		});
		function ye(e) {
			if (!p.value) {
				if (!j.value) {
					j.value = e.copy();
					return;
				}
				!_.value && d_(j.value, e) ? (ne.value = e.copy(), j.value = void 0) : j.value = e.copy();
			} else if (!j.value) j.value = [e.copy()];
			else if (Array.isArray(j.value)) {
				if (j.value.findIndex((t) => l_(t, e)) === -1) j.value = [...j.value, e];
				else if (!_.value) {
					let t = j.value.filter((t) => !l_(t, e));
					if (!t.length) {
						ne.value = e.copy(), j.value = void 0;
						return;
					}
					j.value = t.map((e) => e.copy());
				}
			}
		}
		return M(() => {
			o.value && rv(D.value);
		}), ab({
			isDateUnavailable: F,
			dir: k,
			isDateDisabled: ae,
			locale: O,
			formatter: de,
			modelValue: j,
			placeholder: ne,
			disabled: i,
			initialFocus: o,
			pagedNavigation: l,
			grid: fe,
			weekDays: se,
			weekStartsOn: A,
			weekdayFormat: u,
			fixedWeeks: f,
			multiple: p,
			numberOfMonths: g,
			readonly: a,
			preventDeselect: _,
			fullCalendarLabel: re,
			headingValue: ie,
			isInvalid: he,
			isDateSelected: ge,
			isNextButtonDisabled: I,
			isPrevButtonDisabled: oe,
			isOutsideVisibleView: ce,
			nextPage: le,
			prevPage: ue,
			parentElement: D,
			onPlaceholderChange: N,
			onDateChange: ye,
			disableDaysOutsideCurrentView: E,
			minValue: m,
			maxValue: h,
			isPlaceholderFocusable: pe,
			firstFocusableDate: z,
			hasSelectedDate: _e,
			isSelectedDateDisabled: ve
		}), (t, n) => (P(), c(B(Y), {
			ref_key: "primitiveElement",
			ref: ee,
			as: e.as,
			"as-child": e.asChild,
			"aria-label": B(re),
			"data-readonly": B(a) ? "" : void 0,
			"data-disabled": B(i) ? "" : void 0,
			"data-invalid": B(he) ? "" : void 0,
			dir: B(k)
		}, {
			default: H(() => [L(t.$slots, "default", {
				date: B(ne),
				grid: B(fe),
				weekDays: B(se),
				weekStartsOn: A.value,
				locale: B(O),
				fixedWeeks: B(f),
				modelValue: B(j)
			}), d("div", nb, [d("div", rb, R(B(re)), 1)])]),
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
}), sb = /* @__PURE__ */ g({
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
		let t = ib();
		return (n, r) => (P(), c(B(Y), {
			as: e.as,
			"as-child": e.asChild,
			role: "gridcell",
			"aria-selected": B(t).isDateSelected(e.date) ? !0 : void 0,
			"aria-disabled": B(t).isDateDisabled(e.date) || B(t).isDateUnavailable?.(e.date) || B(t).disableDaysOutsideCurrentView.value,
			"data-disabled": B(t).isDateDisabled(e.date) || B(t).disableDaysOutsideCurrentView.value ? "" : void 0
		}, {
			default: H(() => [L(n.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"aria-selected",
			"aria-disabled",
			"data-disabled"
		]));
	}
}), cb = /* @__PURE__ */ g({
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
		let t = e, n = Xv(), r = ib(), { primitiveElement: i, currentElement: a } = cy(), o = s(() => t.day.day.toLocaleString(r.locale.value)), l = s(() => r.formatter.custom(W0(t.day), {
			weekday: "long",
			month: "long",
			day: "numeric",
			year: "numeric"
		})), u = s(() => r.isDateUnavailable?.(t.day) ?? !1), d = s(() => m_(t.day, w_())), f = s(() => !u_(t.day, t.month)), m = s(() => r.isOutsideVisibleView(t.day)), h = s(() => r.isDateDisabled(t.day) || r.disableDaysOutsideCurrentView.value && f.value), g = s(() => f.value || h.value ? !1 : !r.disabled.value && r.isPlaceholderFocusable.value && l_(t.day, r.placeholder.value) ? !0 : (!r.hasSelectedDate.value || r.isSelectedDateDisabled.value) && !r.isPlaceholderFocusable.value ? r.firstFocusableDate.value && l_(t.day, r.firstFocusableDate.value) : !1), _ = s(() => r.isDateSelected(t.day));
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
					cv({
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
					cv({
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
					lv({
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
					lv({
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
		return (n, r) => (P(), c(B(Y), {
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
			"data-outside-view": f.value ? "" : void 0,
			"data-outside-visible-view": m.value ? "" : void 0,
			"data-focused": g.value ? "" : void 0,
			tabindex: g.value ? 0 : f.value || h.value ? void 0 : -1,
			onClick: y,
			onKeydown: [Te(b, [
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
			]), r[0] ||= Te(De(() => {}, ["prevent"]), ["enter"])]
		}, {
			default: H(() => [L(n.$slots, "default", {
				dayValue: o.value,
				disabled: h.value,
				today: d.value,
				selected: _.value,
				outsideView: f.value,
				outsideVisibleView: m.value,
				unavailable: u.value
			}, () => [p(R(o.value), 1)])]),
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
}), lb = /* @__PURE__ */ g({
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
		let t = e, n = ib(), r = s(() => n.disabled.value ? !0 : void 0), i = s(() => n.readonly.value ? !0 : void 0);
		return (e, n) => (P(), c(B(Y), O(t, {
			tabindex: "-1",
			role: "application",
			"aria-readonly": i.value,
			"aria-disabled": r.value,
			"data-readonly": i.value && "",
			"data-disabled": r.value && ""
		}), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, [
			"aria-readonly",
			"aria-disabled",
			"data-readonly",
			"data-disabled"
		]));
	}
}), ub = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(Y), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), db = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(Y), O(t, { "aria-hidden": "true" }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), fb = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(Y), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), pb = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(Y), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), mb = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(Y), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), hb = /* @__PURE__ */ g({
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
		let t = e, n = ib();
		return (e, r) => (P(), c(B(Y), O(t, { "data-disabled": B(n).disabled.value ? "" : void 0 }), {
			default: H(() => [L(e.$slots, "default", { headingValue: B(n).headingValue.value }, () => [p(R(B(n).headingValue.value), 1)])]),
			_: 3
		}, 16, ["data-disabled"]));
	}
}), gb = /* @__PURE__ */ g({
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
		let t = e, n = s(() => r.disabled.value || r.isNextButtonDisabled(t.nextPage)), r = ib();
		function i() {
			n.value || r.nextPage(t.nextPage);
		}
		return (e, r) => (P(), c(B(Y), {
			as: t.as,
			"as-child": t.asChild,
			"aria-label": "Next page",
			type: t.as === "button" ? "button" : void 0,
			"aria-disabled": n.value || void 0,
			"data-disabled": n.value || void 0,
			disabled: n.value,
			onClick: i
		}, {
			default: H(() => [L(e.$slots, "default", { disabled: n.value }, () => [r[0] ||= p(" Next page ", -1)])]),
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
}), _b = /* @__PURE__ */ g({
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
		let t = e, n = s(() => r.disabled.value || r.isPrevButtonDisabled(t.prevPage)), r = ib();
		function i() {
			n.value || r.prevPage(t.prevPage);
		}
		return (e, r) => (P(), c(B(Y), {
			"aria-label": "Previous page",
			as: t.as,
			"as-child": t.asChild,
			type: t.as === "button" ? "button" : void 0,
			"aria-disabled": n.value || void 0,
			"data-disabled": n.value || void 0,
			disabled: n.value,
			onClick: i
		}, {
			default: H(() => [L(e.$slots, "default", { disabled: n.value }, () => [r[0] ||= p(" Prev page ", -1)])]),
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
}), [vb, yb] = /*#__PURE__*/ q("RovingFocusGroup"), bb = /* @__PURE__ */ g({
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
		let r = e, i = n, { loop: a, orientation: o, dir: s } = me(r), l = xv(s), u = qt(r, "currentTabStopId", i, {
			defaultValue: r.defaultCurrentTabStopId,
			passive: r.currentTabStopId === void 0
		}), d = I(!1), f = I(!1), p = I(0), { getItems: h, CollectionSlot: g } = k2({ isProvider: !0 });
		function _(e) {
			let t = !f.value;
			if (e.currentTarget && e.target === e.currentTarget && t && !d.value) {
				let t = new CustomEvent(F2, I2);
				if (e.currentTarget.dispatchEvent(t), i("entryFocus", t), !t.defaultPrevented) {
					let e = h().map((e) => e.ref).filter((e) => e.dataset.disabled !== "");
					B2([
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
		return t({ getItems: h }), yb({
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
				p.value++;
			},
			onFocusableItemRemove: () => {
				p.value--;
			}
		}), (t, n) => (P(), c(B(g), null, {
			default: H(() => [m(B(Y), {
				tabindex: d.value || p.value === 0 ? -1 : 0,
				"data-orientation": B(o),
				as: e.as,
				"as-child": e.asChild,
				dir: B(l),
				style: { outline: "none" },
				onMousedown: n[0] ||= (e) => f.value = !0,
				onMouseup: v,
				onFocus: _,
				onBlur: n[1] ||= (e) => d.value = !1
			}, {
				default: H(() => [L(t.$slots, "default")]),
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
}), xb = /* @__PURE__ */ g({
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
		let t = e, n = vb(), r = Yv(), i = s(() => t.tabStopId || r), a = s(() => n.currentTabStopId.value === i.value), { getItems: o, CollectionItem: l } = k2();
		M(() => {
			t.focusable && n.onFocusableItemAdd();
		}), re(() => {
			t.focusable && n.onFocusableItemRemove();
		}), V(() => t.focusable, (e, t) => {
			e !== t && (e ? n.onFocusableItemAdd() : n.onFocusableItemRemove());
		});
		function u(e) {
			if (e.defaultPrevented) return;
			if (e.key === "Tab" && e.shiftKey) {
				n.onItemShiftTab();
				return;
			}
			if (e.target !== e.currentTarget) return;
			let r = z2(e, n.orientation.value, n.dir.value);
			if (r !== void 0) {
				if (e.metaKey || e.ctrlKey || e.altKey || !t.allowShiftKey && e.shiftKey) return;
				e.preventDefault();
				let i = [...o().map((e) => e.ref).filter((e) => e.dataset.disabled !== "")];
				if (r === "last") i.reverse();
				else if (r === "prev" || r === "next") {
					r === "prev" && i.reverse();
					let t = i.indexOf(e.currentTarget);
					i = n.loop.value ? V2(i, t + 1) : i.slice(t + 1);
				}
				k(() => B2(i));
			}
		}
		let { forwardRef: d, currentElement: f } = J(), p = ue();
		V(f, (e) => {
			p.value = e;
		}, {
			immediate: !0,
			flush: "post"
		}), Ft(p, "keydown", u);
		function h(e) {
			p.value = e.currentTarget;
		}
		return (t, r) => (P(), c(B(l), null, {
			default: H(() => [m(B(Y), {
				ref: B(d),
				tabindex: a.value ? 0 : -1,
				"data-orientation": B(n).orientation.value,
				"data-active": e.active ? "" : void 0,
				"data-disabled": e.focusable ? void 0 : "",
				as: e.as,
				"as-child": e.asChild,
				onMousedown: r[0] ||= (t) => {
					e.focusable ? B(n).onItemFocus(i.value) : t.preventDefault();
				},
				onFocus: r[1] ||= (e) => B(n).onItemFocus(i.value),
				onFocusin: h
			}, {
				default: H(() => [L(t.$slots, "default")]),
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
}), [Sb, Cb] = /*#__PURE__*/ q("CheckboxGroupRoot"), [wb, Tb] = /*#__PURE__*/ q("FieldRoot"), Eb = /* @__PURE__ */ g({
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
		return J(), (e, n) => (P(), c(B(Y), O(t, { onMousedown: n[0] ||= (e) => {
			!e.defaultPrevented && e.detail > 1 && e.preventDefault();
		} }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
});
function Db(e) {
	return e === "indeterminate";
}
function Ob(e) {
	return Db(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
var [kb, Ab] = /*#__PURE__*/ q("CheckboxRoot"), jb = /* @__PURE__ */ g({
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
		let n = e, i = t, { forwardRef: a, currentElement: o } = J(), d = Sb(null), f = wb(null), p = qt(n, "modelValue", i, {
			defaultValue: n.defaultValue ?? n.falseValue,
			passive: n.modelValue === void 0
		}), m = s(() => {
			let e = d?.max.value;
			if (Pg(e)) return !1;
			let t = d.modelValue.value ?? [];
			return !Fg(t, n.value) && t.length >= e;
		}), h = s(() => !!(d?.disabled.value || n.disabled || f?.disabled.value)), g = s(() => h.value || m.value), _ = s(() => !!f && !d), v = s(() => n.id ?? (_.value ? f?.fieldId.value : void 0)), y = s(() => n.name ?? f?.name.value), b = s(() => f ? n.required || f.required.value : n.required), x = s(() => kg(p.value, n.trueValue)), S = s(() => Pg(d?.modelValue.value) ? p.value === "indeterminate" ? "indeterminate" : x.value : Fg(d.modelValue.value, n.value));
		function C() {
			if (g.value) return;
			let e = S.value !== !0;
			if (Pg(d?.modelValue.value)) p.value === "indeterminate" ? p.value = n.trueValue : p.value = x.value ? n.falseValue : n.trueValue;
			else {
				let e = [...d.modelValue.value || []];
				if (Fg(e, n.value)) {
					let t = e.findIndex((e) => kg(e, n.value));
					e.splice(t, 1);
				} else e.push(n.value);
				d.modelValue.value = e;
			}
			_.value && f?.handleControlInput({ value: e });
		}
		V(S, (e) => {
			_.value && f?.reportControlState({ filled: e === !0 });
		});
		let w = Dv(o), T = Av(), E = ge(), ee = s(() => {
			if (!E["aria-label"]) return v.value && o.value ? document.querySelector(`[for="${v.value}"]`)?.innerText : void 0;
		});
		function D() {
			let e = (e, t) => [e, t].filter(Boolean).join(" ") || void 0;
			return {
				"aria-labelledby": e(E["aria-labelledby"], _.value ? f?.labelId.value : void 0),
				"aria-describedby": e(E["aria-describedby"], f?.describedBy.value),
				"aria-invalid": E["aria-invalid"] ?? (f?.invalid.value || void 0)
			};
		}
		function k() {
			f?.handleControlFocus();
		}
		function A() {
			_.value ? f?.handleControlBlur() : f?.reportControlState({
				focused: !1,
				touched: !0
			});
		}
		let j;
		return M(() => {
			_.value && (j = f?.registerControl({
				id: () => v.value,
				element: () => o.value,
				getValue: () => S.value,
				required: () => n.required,
				isFilled: (e) => e === !0
			}));
		}), ne(() => j?.()), Ab({
			disabled: h,
			state: S
		}), (t, n) => (P(), u(r, null, [(P(), c(ce(B(d)?.rovingFocus.value ? B(xb) : B(Y)), O({
			...B(f)?.dataAttributes.value,
			...t.$attrs,
			...B(T),
			...D()
		}, {
			id: v.value,
			ref: B(a),
			role: "checkbox",
			"as-child": e.asChild,
			as: e.as,
			type: e.as === "button" ? "button" : void 0,
			"aria-checked": B(Db)(S.value) ? "mixed" : S.value,
			"aria-required": b.value,
			"aria-label": t.$attrs["aria-label"] || ee.value,
			"data-state": B(Ob)(S.value),
			"aria-disabled": g.value ? "true" : void 0,
			"data-disabled": h.value ? "" : void 0,
			disabled: h.value,
			focusable: B(d)?.rovingFocus.value ? !h.value : void 0,
			onKeydown: Te(De(() => {}, ["prevent"]), ["enter"]),
			onClick: C,
			onFocus: k,
			onBlur: A
		}), {
			default: H(() => [L(t.$slots, "default", {
				modelValue: B(p),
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
		])), B(w) && y.value && !B(d) ? (P(), c(B(M2), O({
			key: 0,
			type: "checkbox",
			checked: !!S.value,
			name: y.value,
			value: e.value,
			disabled: h.value,
			required: b.value
		}, B(T)), null, 16, [
			"checked",
			"name",
			"value",
			"disabled",
			"required"
		])) : l("v-if", !0)], 64));
	}
}), Mb = /* @__PURE__ */ g({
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
		let { forwardRef: t } = J(), n = kb();
		return (r, i) => (P(), c(B(ay), { present: e.forceMount || B(Db)(B(n).state.value) || B(n).state.value === !0 }, {
			default: H(() => [m(B(Y), O({
				ref: B(t),
				"data-state": B(Ob)(B(n).state.value),
				"data-disabled": B(n).disabled.value ? "" : void 0,
				style: { pointerEvents: "none" },
				"as-child": e.asChild,
				as: e.as
			}, r.$attrs), {
				default: H(() => [L(r.$slots, "default")]),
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
}), [Nb, Pb] = /*#__PURE__*/ q(["SliderVertical", "SliderHorizontal"]), [Fb, Ib] = /*#__PURE__*/ q("SliderRoot"), Lb = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(o4), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
});
function Rb() {
	let e = I(!1);
	return M(() => {
		Ft("keydown", () => {
			e.value = !0;
		}, {
			capture: !0,
			passive: !0
		}), Ft(["pointerdown", "pointermove"], () => {
			e.value = !1;
		}, {
			capture: !0,
			passive: !0
		});
	}), e;
}
var zb = Ct(Rb), [Bb, Vb] = /*#__PURE__*/ q(["MenuRoot", "MenuSub"], "MenuContext"), [Hb, Ub] = /*#__PURE__*/ q("MenuRoot"), Wb = /* @__PURE__ */ g({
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
		let n = e, r = t, { modal: i, dir: a } = me(n), o = xv(a), s = qt(n, "open", r), l = I(), u = zb();
		return Vb({
			open: s,
			onOpenChange: (e) => {
				s.value = e;
			},
			content: l,
			onContentChange: (e) => {
				l.value = e;
			}
		}), Ub({
			onClose: () => {
				s.value = !1;
			},
			isUsingKeyboardRef: u,
			dir: o,
			modal: i
		}), (e, t) => (P(), c(B(a4), null, {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}));
	}
}), [Gb, Kb] = /*#__PURE__*/ q("MenuContent"), qb = /* @__PURE__ */ g({
	__name: "MenuContentImpl",
	props: /* @__PURE__ */ ee({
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
	}, { ..._6 }),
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
		let n = e, r = t, i = Bb(), a = Hb(), { trapFocus: o, disableOutsidePointerEvents: s, loop: l } = me(n);
		Tv(), Zg(s.value);
		let u = I(""), d = I(0), f = I(0), p = I(null), h = I("right"), g = I(0), _ = I(null), v = I(), { forwardRef: y, currentElement: b } = J(), { handleTypeaheadSearch: x } = ey(), S = I();
		function C(e) {
			let t = Rg(e, S.value || Mg(), b.value, {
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
		V(S, (e) => {
			if (E.value && (e === void 0 || e !== E.value.trigger.value)) {
				if (e === void 0) return;
				E.value.onOpenChange(!1), E.value = void 0;
			}
		}), V(b, (e) => {
			i.onContentChange(e);
		}), re(() => {
			window.clearTimeout(d.value);
		});
		function ee(e) {
			return h.value === p.value?.side && t2(e, p.value?.area);
		}
		async function D(e) {
			r("openAutoFocus", e), e.defaultPrevented || (e.preventDefault(), b.value?.focus({ preventScroll: !0 }));
		}
		function O(e) {
			if (e.defaultPrevented) return;
			let t = e.target, n = t.closest("[data-reka-menu-content]") === e.currentTarget, r = ["input", "textarea"].includes(t.tagName.toLowerCase()), i = e.ctrlKey || e.altKey || e.metaKey, o = e.key.length === 1, s = Rg(e, Mg(), b.value, {
				loop: l.value,
				arrowKeyOptions: "vertical",
				dir: a?.dir.value,
				focus: !0,
				attributeName: "[data-reka-collection-item]:not([data-disabled])"
			});
			if (s) return s?.focus();
			if (e.code === "Space") return;
			let c = v.value?.getItems() ?? [];
			if (n && (e.key === "Tab" && a.modal.value && e.preventDefault(), !i && o && !r && x(e.key, c)), e.target !== b.value || !Xy.includes(e.key)) return;
			e.preventDefault();
			let u = [...c.map((e) => e.ref)];
			Yy.includes(e.key) && u.reverse(), $y(u);
		}
		function k(e) {
			e?.currentTarget?.contains?.(e.target) || (window.clearTimeout(d.value), u.value = "");
		}
		function A(e) {
			if (!n2(e)) return;
			let t = e.target, n = g.value !== e.clientX;
			if ((e?.currentTarget)?.contains(t) && n) {
				let t = e.clientX > g.value ? "right" : "left";
				h.value = t, g.value = e.clientX;
			}
		}
		function j(e) {
			n2(e) && T.value && T.value.focus();
		}
		return Kb({
			onItemEnter: (e) => !!ee(e),
			onItemLeave: (e) => ee(e) ? !0 : (["INPUT", "TEXTAREA"].includes(Mg()?.tagName || "") || b.value?.focus(), _.value = null, !1),
			onTriggerLeave: (e) => !!ee(e),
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
				p.value = e;
			}
		}), (t, n) => (P(), c(B(Gy), {
			"as-child": "",
			trapped: B(o),
			onMountAutoFocus: D,
			onUnmountAutoFocus: n[7] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: H(() => [m(B(Ay), {
				"as-child": "",
				"disable-outside-pointer-events": B(s),
				onEscapeKeyDown: n[2] ||= (e) => r("escapeKeyDown", e),
				onPointerDownOutside: n[3] ||= (e) => r("pointerDownOutside", e),
				onFocusOutside: n[4] ||= (e) => r("focusOutside", e),
				onInteractOutside: n[5] ||= (e) => r("interactOutside", e),
				onDismiss: n[6] ||= (e) => r("dismiss")
			}, {
				default: H(() => [m(B(bb), {
					ref_key: "rovingFocusGroupRef",
					ref: v,
					"current-tab-stop-id": _.value,
					"onUpdate:currentTabStopId": n[0] ||= (e) => _.value = e,
					"as-child": "",
					orientation: "vertical",
					dir: B(a).dir.value,
					loop: B(l),
					onEntryFocus: n[1] ||= (e) => {
						r("entryFocus", e), B(a).isUsingKeyboardRef.value || e.preventDefault();
					}
				}, {
					default: H(() => [m(B(b6), {
						ref: B(y),
						role: "menu",
						as: e.as,
						"as-child": e.asChild,
						"aria-orientation": "vertical",
						"data-reka-menu-content": "",
						"data-state": B(Zy)(B(i).open.value),
						dir: B(a).dir.value,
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
						onKeydown: O,
						onBlur: k,
						onPointermove: A,
						onPointerenter: j
					}, {
						default: H(() => [L(t.$slots, "default")]),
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
}), Jb = /* @__PURE__ */ g({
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
		let t = e, n = Gb(), { forwardRef: r, currentElement: i } = J(), { CollectionItem: a } = k2(), o = I(!1), l = s(() => o.value || i.value != null && n.highlightedElement.value === i.value);
		async function u(e) {
			if (!e.defaultPrevented && n2(e)) {
				if (t.disabled) n.onItemLeave(e);
				else if (!n.onItemEnter(e)) {
					let t = e.currentTarget;
					n.highlightedElement.value = t, ["INPUT", "TEXTAREA"].includes(Mg()?.tagName || "") || t.focus({ preventScroll: !0 });
				}
			}
		}
		async function d(e) {
			await k(), e.defaultPrevented || n2(e) && n.highlightedElement.value === i.value && !n.onItemLeave(e) && n.highlightedElement.value === i.value && (n.highlightedElement.value = void 0);
		}
		return (t, i) => (P(), c(B(a), { value: { textValue: e.textValue } }, {
			default: H(() => [m(B(Y), O({
				ref: B(r),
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
					await k(), t.defaultPrevented || e.disabled || (o.value = !0, B(n).highlightedElement.value = r);
				},
				onBlur: i[1] ||= async (e) => {
					await k(), e.defaultPrevented || (o.value = !1);
				}
			}), {
				default: H(() => [L(t.$slots, "default")]),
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
}), Yb = /* @__PURE__ */ g({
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
		let n = e, r = t, { forwardRef: i, currentElement: a } = J(), o = Hb(), s = Gb(), l = I(!1);
		async function u() {
			let e = a.value;
			if (!n.disabled && e) {
				let e = new CustomEvent(Ky, {
					bubbles: !0,
					cancelable: !0
				});
				r("select", e), await k(), e.defaultPrevented ? l.value = !1 : o.onClose();
			}
		}
		return (t, r) => (P(), c(Jb, O(n, {
			ref: B(i),
			onClick: u,
			onPointerdown: r[0] ||= () => {
				l.value = !0;
			},
			onPointerup: r[1] ||= async (e) => {
				await k(), e.defaultPrevented || l.value || e.currentTarget?.click();
			},
			onKeydown: r[2] ||= async (t) => {
				let n = B(s).searchRef.value !== "";
				e.disabled || n && t.key === " " || B(qy).includes(t.key) && (t.currentTarget?.click(), t.preventDefault());
			}
		}), {
			default: H(() => [L(t.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [Xb, Zb] = /*#__PURE__*/ q(["MenuCheckboxItem", "MenuRadioItem"], "MenuItemIndicatorContext"), Qb = /* @__PURE__ */ g({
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
		let n = e, r = t, i = kv(n, r), a = Bb(), { forwardRef: o, currentElement: s } = J();
		return qv(s), (e, t) => (P(), c(qb, O(B(i), {
			ref: B(o),
			"trap-focus": B(a).open.value,
			"disable-outside-pointer-events": B(a).open.value,
			"disable-outside-scroll": !0,
			onDismiss: t[0] ||= (e) => B(a).onOpenChange(!1),
			onFocusOutside: t[1] ||= De((e) => r("focusOutside", e), ["prevent"])
		}), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["trap-focus", "disable-outside-pointer-events"]));
	}
}), $b = /* @__PURE__ */ g({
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
		let n = kv(e, t), r = Bb();
		return (e, t) => (P(), c(qb, O(B(n), {
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			"disable-outside-scroll": !1,
			onDismiss: t[0] ||= (e) => B(r).onOpenChange(!1)
		}), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), e8 = /* @__PURE__ */ g({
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
		let n = kv(e, t), r = Bb(), i = Hb();
		return (t, a) => (P(), c(B(ay), { present: e.forceMount || B(r).open.value }, {
			default: H(() => [B(i).modal.value ? (P(), c(Qb, j(O({ key: 0 }, {
				...t.$attrs,
				...B(n)
			})), {
				default: H(() => [L(t.$slots, "default")]),
				_: 3
			}, 16)) : (P(), c($b, j(O({ key: 1 }, {
				...t.$attrs,
				...B(n)
			})), {
				default: H(() => [L(t.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), [t8, n8] = /*#__PURE__*/ q("MenuGroup"), r8 = /* @__PURE__ */ g({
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
		let t = e, n = Yv(void 0, "reka-menu-group");
		return n8({ id: n }), (e, r) => (P(), c(B(Y), O({ role: "group" }, t, { "aria-labelledby": B(n) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["aria-labelledby"]));
	}
}), i8 = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(p2), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [a8, o8] = /*#__PURE__*/ q("MenuRadioGroup"), [s8, c8] = /*#__PURE__*/ q("MenuSub"), [l8, u8] = /*#__PURE__*/ q("ContextMenuRoot"), [d8, f8] = /*#__PURE__*/ q("PopoverRoot"), p8 = /* @__PURE__ */ g({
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
		let n = e, r = t, { modal: i } = me(n), a = qt(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		});
		return f8({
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
		}), (e, t) => (P(), c(B(a4), null, {
			default: H(() => [L(e.$slots, "default", {
				open: B(a),
				close: () => a.value = !1
			})]),
			_: 3
		}));
	}
}), m8 = /* @__PURE__ */ g({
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
		let n = e, r = t, i = Ov(W(n, "trapFocus", "disableOutsidePointerEvents")), { forwardRef: a } = J(), o = d8();
		return Tv(), (t, n) => (P(), c(B(Gy), {
			"as-child": "",
			loop: "",
			trapped: e.trapFocus,
			onMountAutoFocus: n[5] ||= (e) => r("openAutoFocus", e),
			onUnmountAutoFocus: n[6] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: H(() => [m(B(Ay), {
				"as-child": "",
				"disable-outside-pointer-events": e.disableOutsidePointerEvents,
				onPointerDownOutside: n[0] ||= (e) => r("pointerDownOutside", e),
				onInteractOutside: n[1] ||= (e) => r("interactOutside", e),
				onEscapeKeyDown: n[2] ||= (e) => r("escapeKeyDown", e),
				onFocusOutside: n[3] ||= (e) => r("focusOutside", e),
				onDismiss: n[4] ||= (e) => B(o).onOpenChange(!1)
			}, {
				default: H(() => [m(B(b6), O(B(i), {
					id: B(o).contentId,
					ref: B(a),
					"data-state": B(o).open.value ? "open" : "closed",
					"aria-labelledby": B(o).triggerId,
					style: {
						"--reka-popover-content-transform-origin": "var(--reka-popper-transform-origin)",
						"--reka-popover-content-available-width": "var(--reka-popper-available-width)",
						"--reka-popover-content-available-height": "var(--reka-popper-available-height)",
						"--reka-popover-trigger-width": "var(--reka-popper-anchor-width)",
						"--reka-popover-trigger-height": "var(--reka-popper-anchor-height)"
					},
					role: "dialog"
				}), {
					default: H(() => [L(t.$slots, "default")]),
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
}), h8 = /* @__PURE__ */ g({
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
		let n = e, r = t, i = d8(), a = I(!1);
		Zg(!0);
		let o = kv(n, r), { forwardRef: s, currentElement: l } = J();
		return qv(l), (e, t) => (P(), c(m8, O(B(o), {
			ref: B(s),
			"trap-focus": B(i).open.value,
			"disable-outside-pointer-events": "",
			onCloseAutoFocus: t[0] ||= De((e) => {
				r("closeAutoFocus", e), a.value || B(i).triggerElement.value?.focus();
			}, ["prevent"]),
			onPointerDownOutside: t[1] ||= (e) => {
				r("pointerDownOutside", e);
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0, i = t.button === 2 || n;
				a.value = i;
			},
			onFocusOutside: t[2] ||= De(() => {}, ["prevent"])
		}), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["trap-focus"]));
	}
}), g8 = /* @__PURE__ */ g({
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
		let n = e, r = t, i = d8(), a = I(!1), o = I(!1), s = kv(n, r);
		return (e, t) => (P(), c(m8, O(B(s), {
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			onCloseAutoFocus: t[0] ||= (e) => {
				r("closeAutoFocus", e), e.defaultPrevented || (a.value || B(i).triggerElement.value?.focus(), e.preventDefault()), a.value = !1, o.value = !1;
			},
			onInteractOutside: t[1] ||= async (e) => {
				r("interactOutside", e), e.defaultPrevented || (a.value = !0, e.detail.originalEvent.type === "pointerdown" && (o.value = !0));
				let t = e.target;
				B(i).triggerElement.value?.contains(t) && e.preventDefault(), e.detail.originalEvent.type === "focusin" && o.value && e.preventDefault();
			}
		}), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), _8 = /* @__PURE__ */ g({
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
		let n = e, r = t, i = d8(), a = kv(n, r), { forwardRef: o } = J();
		return i.contentId ||= Yv(void 0, "reka-popover-content"), (t, n) => (P(), c(B(ay), { present: e.forceMount || B(i).open.value }, {
			default: H(() => [B(i).modal.value ? (P(), c(h8, O({ key: 0 }, B(a), { ref: B(o) }), {
				default: H(() => [L(t.$slots, "default")]),
				_: 3
			}, 16)) : (P(), c(g8, O({ key: 1 }, B(a), { ref: B(o) }), {
				default: H(() => [L(t.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), v8 = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(p2), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), y8 = /* @__PURE__ */ g({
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
		let t = e, n = d8(), { forwardRef: r, currentElement: i } = J();
		return n.triggerId ||= Yv(void 0, "reka-popover-trigger"), n.contentId ||= Yv(void 0, "reka-popover-content"), M(() => {
			n.triggerElement.value = i.value;
		}), (i, a) => (P(), c(ce(B(n).hasCustomAnchor.value ? B(Y) : B(o4)), { "as-child": "" }, {
			default: H(() => [m(B(Y), {
				id: B(n).triggerId,
				ref: B(r),
				type: e.as === "button" ? "button" : void 0,
				"aria-haspopup": "dialog",
				"aria-expanded": B(n).open.value,
				"aria-controls": B(n).open.value ? B(n).contentId : void 0,
				"data-state": B(n).open.value ? "open" : "closed",
				as: e.as,
				"as-child": t.asChild,
				onClick: B(n).onOpenToggle
			}, {
				default: H(() => [L(i.$slots, "default")]),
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
}), [b8, x8] = /*#__PURE__*/ q("RangeCalendarRoot"), [S8, C8] = /*#__PURE__*/ q("DropdownMenuRoot"), w8 = /* @__PURE__ */ g({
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
		J();
		let i = qt(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), a = I(), { modal: o, dir: s } = me(n), l = xv(s);
		return C8({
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
		}), (e, t) => (P(), c(B(Wb), {
			open: B(i),
			"onUpdate:open": t[0] ||= (e) => w(i) ? i.value = e : null,
			dir: B(l),
			modal: B(o)
		}, {
			default: H(() => [L(e.$slots, "default", { open: B(i) })]),
			_: 3
		}, 8, [
			"open",
			"dir",
			"modal"
		]));
	}
}), T8 = /* @__PURE__ */ g({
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
		let n = kv(e, t);
		J();
		let r = S8(), i = I(!1);
		function a(e) {
			e.defaultPrevented || (i.value || setTimeout(() => {
				r.triggerElement.value?.focus();
			}, 0), i.value = !1, e.preventDefault());
		}
		return r.contentId ||= Yv(void 0, "reka-dropdown-menu-content"), (e, t) => (P(), c(B(e8), O({
			id: B(r).contentId,
			"aria-labelledby": B(r)?.triggerId,
			style: {
				"--reka-dropdown-menu-content-transform-origin": "var(--reka-popper-transform-origin)",
				"--reka-dropdown-menu-content-available-width": "var(--reka-popper-available-width)",
				"--reka-dropdown-menu-content-available-height": "var(--reka-popper-available-height)",
				"--reka-dropdown-menu-trigger-width": "var(--reka-popper-anchor-width)",
				"--reka-dropdown-menu-trigger-height": "var(--reka-popper-anchor-height)"
			}
		}, {
			...B(n),
			...B(Qy)(e.$attrs)
		}, {
			onCloseAutoFocus: a,
			onInteractOutside: t[0] ||= (e) => {
				if (e.defaultPrevented) return;
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0, a = t.button === 2 || n;
				(!B(r).modal.value || a) && (i.value = !0), B(r).triggerElement.value?.contains(e.target) && e.preventDefault();
			}
		}), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["id", "aria-labelledby"]));
	}
}), E8 = /* @__PURE__ */ g({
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
		return J(), (e, n) => (P(), c(B(r8), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), D8 = /* @__PURE__ */ g({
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
		let n = e, r = Sv(t);
		return J(), (e, t) => (P(), c(B(Yb), j(b({
			...n,
			...B(r)
		})), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), O8 = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(i8), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), k8 = /* @__PURE__ */ g({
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
		let t = e, n = S8(), { forwardRef: r, currentElement: i } = J();
		return M(() => {
			n.triggerElement = i;
		}), n.triggerId ||= Yv(void 0, "reka-dropdown-menu-trigger"), (i, a) => (P(), c(B(Lb), { "as-child": "" }, {
			default: H(() => [m(B(Y), {
				id: B(n).triggerId,
				ref: B(r),
				type: e.as === "button" ? "button" : void 0,
				"as-child": t.asChild,
				as: e.as,
				"aria-haspopup": "menu",
				"aria-expanded": B(n).open.value,
				"aria-controls": B(n).open.value ? B(n).contentId : void 0,
				"data-disabled": e.disabled ? "" : void 0,
				disabled: e.disabled,
				"data-state": B(n).open.value ? "open" : "closed",
				onClick: a[0] ||= async (t) => {
					t.defaultPrevented || !e.disabled && t.button === 0 && t.ctrlKey === !1 && (B(n)?.onOpenToggle(), await k(), B(n).open.value && t.preventDefault());
				},
				onKeydown: a[1] ||= Te((t) => {
					e.disabled || t.defaultPrevented || (["Enter", " "].includes(t.key) && B(n).onOpenToggle(), t.key === "ArrowDown" && B(n).onOpenChange(!0), [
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
				default: H(() => [L(i.$slots, "default")]),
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
}), [A8, j8] = /*#__PURE__*/ q("HoverCardRoot"), [M8, N8] = /*#__PURE__*/ q("MenubarRoot"), [P8, F8] = /*#__PURE__*/ q("MenubarMenu"), [I8, L8] = /*#__PURE__*/ q(["NavigationMenuRoot", "NavigationMenuSub"], "NavigationMenuContext"), [R8, z8] = /*#__PURE__*/ q("NavigationMenuItem"), B8 = /* @__PURE__ */ new Map(), V8 = !1;
try {
	V8 = new Intl.NumberFormat("de-DE", { signDisplay: "exceptZero" }).resolvedOptions().signDisplay === "exceptZero";
} catch {}
var H8 = !1;
try {
	H8 = new Intl.NumberFormat("de-DE", {
		style: "unit",
		unit: "degree"
	}).resolvedOptions().style === "unit";
} catch {}
var U8 = { degree: { narrow: {
	default: "°",
	"ja-JP": " 度",
	"zh-TW": "度",
	"sl-SI": " °"
} } }, W8 = class {
	constructor(e, t = {}) {
		this.numberFormatter = G8(e, t), this.options = t;
	}
	format(e) {
		let t = "";
		if (t = !V8 && this.options.signDisplay != null ? K8(this.numberFormatter, this.options.signDisplay, e) : this.numberFormatter.format(e), this.options.style === "unit" && !H8) {
			let { unit: e, unitDisplay: n = "short", locale: r } = this.resolvedOptions();
			if (!e) return t;
			let i = U8[e]?.[n];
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
		return !V8 && this.options.signDisplay != null && (e = {
			...e,
			signDisplay: this.options.signDisplay
		}), !H8 && this.options.style === "unit" && (e = {
			...e,
			style: "unit",
			unit: this.options.unit,
			unitDisplay: this.options.unitDisplay
		}), e;
	}
};
function G8(e, t = {}) {
	let { numberingSystem: n } = t;
	if (n && e.includes("-nu-") && (e.includes("-u-") || (e += "-u-"), e += `-nu-${n}`), t.style === "unit" && !H8) {
		let { unit: e, unitDisplay: n = "short" } = t;
		if (!e) throw Error("unit option must be provided with style: \"unit\"");
		if (!U8[e]?.[n]) throw Error(`Unsupported unit ${e} with unitDisplay = ${n}`);
		t = {
			...t,
			style: "decimal"
		};
	}
	let r = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : "");
	if (B8.has(r)) return B8.get(r);
	let i = new Intl.NumberFormat(e, t);
	return B8.set(r, i), i;
}
function K8(e, t, n) {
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
var q8 = /* @__PURE__ */ RegExp("^.*\\(.*\\).*$"), J8 = [
	"latn",
	"arab",
	"hanidec",
	"deva",
	"beng",
	"fullwide"
], Y8 = class {
	constructor(e, t = {}) {
		this.locale = e, this.options = t;
	}
	parse(e) {
		return Z8(this.locale, this.options, e).parse(e);
	}
	isValidPartialNumber(e, t, n) {
		return Z8(this.locale, this.options, e).isValidPartialNumber(e, t, n);
	}
	getNumberingSystem(e) {
		return Z8(this.locale, this.options, e).options.numberingSystem;
	}
}, X8 = /* @__PURE__ */ new Map();
function Z8(e, t, n) {
	let r = Q8(e, t);
	if (!e.includes("-nu-") && !r.isValidPartialNumber(n)) {
		for (let i of J8) if (i !== r.options.numberingSystem) {
			let r = Q8(e + (e.includes("-u-") ? "-nu-" : "-u-nu-") + i, t);
			if (r.isValidPartialNumber(n)) return r;
		}
	}
	return r;
}
function Q8(e, t) {
	let n = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : ""), r = X8.get(n);
	return r || (r = new $8(e, t), X8.set(n, r)), r;
}
var $8 = class {
	constructor(e, t = {}) {
		this.locale = e, t.roundingIncrement !== 1 && t.roundingIncrement != null && (t.maximumFractionDigits == null && t.minimumFractionDigits == null ? (t.maximumFractionDigits = 0, t.minimumFractionDigits = 0) : t.maximumFractionDigits == null ? t.maximumFractionDigits = t.minimumFractionDigits : t.minimumFractionDigits ??= t.maximumFractionDigits), this.formatter = new Intl.NumberFormat(e, t), this.options = this.formatter.resolvedOptions(), this.symbols = nx(e, this.formatter, this.options, t), this.options.style === "percent" && ((this.options.minimumFractionDigits ?? 0) > 18 || (this.options.maximumFractionDigits ?? 0) > 18) && console.warn("NumberParser cannot handle percentages with greater than 18 decimal places, please reduce the number in your options.");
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
			return new Y8(this.locale, e).parse(new W8(this.locale, e).format(r));
		}
		return this.options.currencySign === "accounting" && q8.test(e) && (r = -1 * r), r;
	}
	sanitize(e) {
		let t = this.formatter.resolvedOptions().useGrouping;
		return this.symbols.noNumeralUnits.length > 0 && this.symbols.noNumeralUnits.find((t) => t.unit === e) ? this.symbols.noNumeralUnits.find((t) => t.unit === e).value.toString() : (e = e.replace(this.symbols.literals, ""), this.symbols.minusSign && (e = e.replace("-", this.symbols.minusSign)), this.options.numberingSystem === "arab" && (this.symbols.decimal && (e = rx(e, ",", this.symbols.decimal), e = rx(e, "،", this.symbols.decimal)), this.symbols.group && t && (e = rx(e, ".", this.symbols.group))), this.symbols.group === "’" && e.includes("'") && t && (e = rx(e, "'", this.symbols.group)), this.options.locale === "fr-FR" && this.symbols.group && t && (e = rx(e, " ", this.symbols.group), e = rx(e, /\u00A0/g, this.symbols.group)), e);
	}
	isValidPartialNumber(e, t = -1e400, n = 1e400) {
		let r = this.formatter.resolvedOptions().useGrouping;
		return e = this.sanitize(e), this.symbols.minusSign && e.startsWith(this.symbols.minusSign) && t < 0 ? e = e.slice(this.symbols.minusSign.length) : this.symbols.plusSign && e.startsWith(this.symbols.plusSign) && n > 0 && (e = e.slice(this.symbols.plusSign.length)), this.symbols.decimal && e.indexOf(this.symbols.decimal) > -1 && this.options.maximumFractionDigits === 0 ? !1 : (this.symbols.group && r && (e = rx(e, this.symbols.group, "")), e = e.replace(this.symbols.numeral, ""), this.symbols.decimal && (e = e.replace(this.symbols.decimal, "")), e.length === 0);
	}
}, ex = /* @__PURE__ */ new Set([
	"decimal",
	"fraction",
	"integer",
	"minusSign",
	"plusSign",
	"group"
]), tx = [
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
function nx(e, t, n, r) {
	let i = new Intl.NumberFormat(e, {
		...n,
		minimumSignificantDigits: 1,
		maximumSignificantDigits: 21,
		roundingIncrement: 1,
		roundingPriority: "auto",
		roundingMode: "halfExpand",
		useGrouping: !0
	}), a = i.formatToParts(-10000.111), o = i.formatToParts(10000.111), s = tx.map((e) => i.formatToParts(e)), c = s.map((e, t) => {
		let n = e.find((e) => e.type === "unit");
		return n && !e.some((e) => e.type === "integer" || e.type === "fraction") ? {
			unit: n.value,
			value: tx[t]
		} : null;
	}).filter((e) => !!e), l = a.find((e) => e.type === "minusSign")?.value ?? "-", u = o.find((e) => e.type === "plusSign")?.value;
	u || r?.signDisplay !== "exceptZero" && r?.signDisplay !== "always" || (u = "+");
	let d = new Intl.NumberFormat(e, {
		...n,
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	}).formatToParts(.001).find((e) => e.type === "decimal")?.value, f = a.find((e) => e.type === "group")?.value, p = a.filter((e) => !ex.has(e.type)).map((e) => ix(e.value)), m = s.flatMap((e) => e.filter((e) => !ex.has(e.type)).map((e) => ix(e.value))), h = [.../* @__PURE__ */ new Set([...p, ...m])].sort((e, t) => t.length - e.length), g = h.length === 0 ? /* @__PURE__ */ RegExp("\\p{White_Space}|\\p{Cf}", "gu") : RegExp(`${h.join("|")}|\\p{White_Space}|\\p{Cf}`, "gu"), _ = [...new Intl.NumberFormat(n.locale, { useGrouping: !1 }).format(9876543210)].reverse(), v = new Map(_.map((e, t) => [e, t])), y = RegExp(`[${_.join("")}]`, "g");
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
function rx(e, t, n) {
	return e.replaceAll ? e.replaceAll(t, n) : e.split(t).join(n);
}
function ix(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
var [ax, ox] = /*#__PURE__*/ q("NumberFieldRoot"), [sx, cx] = /*#__PURE__*/ q("PaginationRoot"), [lx, ux] = /*#__PURE__*/ q("PinInputRoot"), [dx, fx] = /*#__PURE__*/ q("ProgressRoot"), [px, mx] = /*#__PURE__*/ q("RadioGroupRoot"), [hx, gx] = /*#__PURE__*/ q("RadioGroupItem"), [_x, vx] = /*#__PURE__*/ q("ScrollAreaRoot"), [yx, bx] = /*#__PURE__*/ q("ScrollAreaScrollbar"), [xx, Sx] = /*#__PURE__*/ q("ScrollAreaScrollbarVisible"), Cx = [
	" ",
	"Enter",
	"ArrowUp",
	"ArrowDown"
], wx = [" ", "Enter"];
function Tx(e, t, n) {
	return e === void 0 ? !1 : Array.isArray(e) ? e.some((e) => Ex(e, t, n)) : Ex(e, t, n);
}
function Ex(e, t, n) {
	return e === void 0 || t === void 0 ? !1 : typeof e == "string" ? e === t : typeof n == "function" ? n(e, t) : typeof n == "string" ? e?.[n] === t?.[n] : kg(e, t);
}
function Dx(e) {
	return e == null || e === "" || Array.isArray(e) && e.length === 0;
}
var Ox = ["value"], [kx, Ax] = /*#__PURE__*/ q("SelectRoot"), jx = /* @__PURE__ */ g({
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
		let n = e, i = t, { multiple: a, dir: o } = me(n), d = wb(null), f = s(() => n.name ?? d?.name.value), p = s(() => d ? n.required || d.required.value : n.required), m = s(() => !!(n.disabled || d?.disabled.value)), h = qt(n, "modelValue", i, {
			defaultValue: n.defaultValue ?? (a.value ? [] : void 0),
			passive: n.modelValue === void 0,
			deep: !0
		}), g = qt(n, "open", i, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), _ = I(), v = I(), y = I({
			x: 0,
			y: 0
		}), b = s(() => a.value && Array.isArray(h.value) ? h.value?.length === 0 : Pg(h.value));
		V(h, () => {
			d?.reportControlState({ filled: !b.value });
		}), k2({ isProvider: !0 });
		let x = xv(o), S = Dv(_), C = I(/* @__PURE__ */ new Set()), w = s(() => Array.from(C.value).map((e) => e.value).join(";"));
		function T(e) {
			let t;
			if (a.value) {
				let r = Array.isArray(h.value) ? [...h.value] : [], i = r.findIndex((t) => Ex(t, e, n.by));
				i === -1 ? r.push(e) : r.splice(i, 1), t = [...r];
			} else t = e;
			h.value = t, d?.handleControlInput({ value: t });
		}
		function E(e) {
			return Array.from(C.value).find((t) => Tx(e, t.value, n.by));
		}
		return Ax({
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
			by: n.by,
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
		}), (t, n) => (P(), c(B(a4), null, {
			default: H(() => [L(t.$slots, "default", {
				modelValue: B(h),
				open: B(g)
			}), B(S) && f.value ? (P(), c(Mx, {
				key: w.value,
				"aria-hidden": "true",
				tabindex: "-1",
				multiple: B(a),
				required: p.value,
				name: f.value,
				autocomplete: e.autocomplete,
				disabled: m.value,
				value: B(h)
			}, {
				default: H(() => [B(Pg)(B(h)) ? (P(), u("option", {
					key: 0,
					value: e.nullableValue
				}, null, 8, Ox)) : l("v-if", !0), (P(!0), u(r, null, oe(Array.from(C.value), (e) => (P(), u("option", O({ key: e.value ?? "" }, { ref_for: !0 }, e), null, 16))), 128))]),
				_: 1
			}, 8, [
				"multiple",
				"required",
				"name",
				"autocomplete",
				"disabled",
				"value"
			])) : l("v-if", !0)]),
			_: 3
		}));
	}
}), Mx = /* @__PURE__ */ g({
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
		let t = e, n = I(), r = kx();
		V(() => t.value, (e, t) => {
			let r = window.HTMLSelectElement.prototype, i = Object.getOwnPropertyDescriptor(r, "value").set;
			if (e !== t && i && n.value) {
				let t = new Event("change", { bubbles: !0 });
				i.call(n.value, e), n.value.dispatchEvent(t);
			}
		});
		function i(e) {
			r.onValueChange(e.target.value);
		}
		return (e, r) => (P(), c(B(A2), { "as-child": "" }, {
			default: H(() => [d("select", O({
				ref_key: "selectElement",
				ref: n
			}, t, { onInput: i }), [L(e.$slots, "default")], 16)]),
			_: 3
		}));
	}
}), Nx = /* @__PURE__ */ g({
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
		let t = Ov(e);
		return (e, n) => (P(), c(B(b6), O(B(t), { style: {
			boxSizing: "border-box",
			"--reka-select-content-transform-origin": "var(--reka-popper-transform-origin)",
			"--reka-select-content-available-width": "var(--reka-popper-available-width)",
			"--reka-select-content-available-height": "var(--reka-popper-available-height)",
			"--reka-select-trigger-width": "var(--reka-popper-anchor-width)",
			"--reka-select-trigger-height": "var(--reka-popper-anchor-height)"
		} }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Px = {
	onViewportChange: () => {},
	itemTextRefCallback: () => {},
	itemRefCallback: () => {}
}, [Fx, Ix] = /*#__PURE__*/ q("SelectContent"), Lx = /* @__PURE__ */ g({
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
		let n = e, r = t, i = kx();
		Tv(), Zg(n.bodyLock);
		let { CollectionSlot: a, getItems: o } = k2(), l = I();
		qv(l);
		let { search: u, handleTypeaheadSearch: d } = ey(), f = I(), p = I(), h = I(), g = I(!1), _ = I(!1), v = I(!1);
		function y() {
			p.value && l.value && $y([p.value, l.value]);
		}
		V(g, () => {
			y();
		});
		let { onOpenChange: b, triggerPointerDownPosRef: x } = i;
		be((e) => {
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
			if (!t && e.key.length === 1 && d(e.key, o()), [
				"ArrowUp",
				"ArrowDown",
				"Home",
				"End"
			].includes(e.key)) {
				let t = [...o().map((e) => e.ref)];
				if (["ArrowUp", "End"].includes(e.key) && (t = t.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(e.key)) {
					let r = e.target, i = t.indexOf(r);
					t = n.loop ? ty(t, i + 1) : t.slice(i + 1);
				}
				setTimeout(() => $y(t)), e.preventDefault();
			}
		}
		let C = W(n, "loop"), w = Ov(s(() => n.position === "popper" ? C : {}).value);
		return Ix({
			content: l,
			viewport: f,
			onViewportChange: (e) => {
				f.value = e;
			},
			itemRefCallback: (e, t, n) => {
				let r = !_.value && !n, a = Tx(i.modelValue.value, t, i.by);
				if (i.multiple.value) {
					if (v.value) return;
					(a || r) && (p.value = e, a && (v.value = !0));
				} else (a || r) && (p.value = e);
				r && (_.value = !0);
			},
			selectedItem: p,
			selectedItemText: h,
			onItemLeave: () => {
				l.value?.focus();
			},
			itemTextRefCallback: (e, t, n) => {
				let r = !_.value && !n;
				(Tx(i.modelValue.value, t, i.by) || r) && (h.value = e);
			},
			focusSelectedItem: y,
			position: n.position,
			isPositioned: g,
			searchRef: u
		}), (t, n) => (P(), c(B(a), null, {
			default: H(() => [m(B(Gy), {
				"as-child": "",
				onMountAutoFocus: n[6] ||= De(() => {}, ["prevent"]),
				onUnmountAutoFocus: n[7] ||= (e) => {
					r("closeAutoFocus", e), e.defaultPrevented || (B(i).triggerElement.value?.focus({ preventScroll: !0 }), e.preventDefault());
				}
			}, {
				default: H(() => [m(B(Ay), {
					"as-child": "",
					"disable-outside-pointer-events": e.disableOutsidePointerEvents,
					onFocusOutside: n[2] ||= De(() => {}, ["prevent"]),
					onDismiss: n[3] ||= (e) => B(i).onOpenChange(!1),
					onEscapeKeyDown: n[4] ||= (e) => r("escapeKeyDown", e),
					onPointerDownOutside: n[5] ||= (e) => r("pointerDownOutside", e)
				}, {
					default: H(() => [(P(), c(ce(e.position === "popper" ? Nx : Bx), O({
						...t.$attrs,
						...B(w)
					}, {
						id: B(i).contentId,
						ref: (e) => {
							if (!e) return;
							let t = B(Pt)(e);
							t?.hasAttribute("data-reka-popper-content-wrapper") ? l.value = t.firstElementChild : l.value = t;
						},
						role: "listbox",
						"data-state": B(i).open.value ? "open" : "closed",
						dir: B(i).dir.value,
						style: {
							display: "flex",
							flexDirection: "column",
							outline: "none"
						},
						onContextmenu: n[0] ||= De(() => {}, ["prevent"]),
						onPlaced: n[1] ||= (e) => g.value = !0,
						onKeydown: S
					}), {
						default: H(() => [L(t.$slots, "default")]),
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
}), [Rx, zx] = /*#__PURE__*/ q("SelectItemAlignedPosition"), Bx = /* @__PURE__ */ g({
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
		let n = e, r = t, { getItems: i } = k2(), a = kx(), o = Fx(), s = I(!1), c = I(!0), l = I(), { forwardRef: d, currentElement: f } = J(), { viewport: p, selectedItem: h, selectedItemText: g, focusSelectedItem: _ } = o;
		function v() {
			if (a.triggerElement.value && a.valueElement.value && l.value && f.value && p?.value && h?.value && g?.value) {
				let e = a.triggerElement.value.getBoundingClientRect(), t = f.value.getBoundingClientRect(), n = a.valueElement.value.getBoundingClientRect(), o = g.value.getBoundingClientRect();
				if (a.dir.value !== "rtl") {
					let r = o.left - t.left, i = n.left - r, a = e.left - i, s = e.width + a, c = Math.max(s, t.width), u = window.innerWidth - 10, d = jg(i, 10, Math.max(10, u - c));
					l.value.style.minWidth = `${s}px`, l.value.style.left = `${d}px`;
				} else {
					let r = t.right - o.right, i = window.innerWidth - n.right - r, a = window.innerWidth - e.right - i, s = e.width + a, c = Math.max(s, t.width), u = window.innerWidth - 10, d = jg(i, 10, Math.max(10, u - c));
					l.value.style.minWidth = `${s}px`, l.value.style.right = `${d}px`;
				}
				let c = i().map((e) => e.ref), u = window.innerHeight - 20, d = p.value.scrollHeight, m = window.getComputedStyle(f.value), _ = Number.parseInt(m.borderTopWidth, 10), v = Number.parseInt(m.paddingTop, 10), y = Number.parseInt(m.borderBottomWidth, 10), b = Number.parseInt(m.paddingBottom, 10), x = _ + v + d + b + y, S = Math.min(h.value.offsetHeight * 5, x), C = window.getComputedStyle(p.value), w = Number.parseInt(C.paddingTop, 10), T = Number.parseInt(C.paddingBottom, 10), E = e.top + e.height / 2 - 10, ee = u - E, D = h.value.offsetHeight / 2, O = h.value.offsetTop + D, k = _ + v + O, A = x - k;
				if (k <= E) {
					let e = h.value === c.at(-1);
					l.value.style.bottom = "0px";
					let t = f.value.clientHeight - p.value.offsetTop - p.value.offsetHeight, n = k + Math.max(ee, D + (e ? T : 0) + t + y);
					l.value.style.height = `${n}px`;
				} else {
					let e = h.value === c[0];
					l.value.style.top = "0px";
					let t = Math.max(E, _ + p.value.offsetTop + (e ? w : 0) + D) + A;
					l.value.style.height = `${t}px`, p.value.scrollTop = k - E + p.value.offsetTop;
				}
				l.value.style.margin = "10px 0", l.value.style.minHeight = `${S}px`, l.value.style.maxHeight = `${u}px`, r("placed"), requestAnimationFrame(() => s.value = !0);
			}
		}
		let y = I("");
		M(async () => {
			await k(), v(), f.value && (y.value = window.getComputedStyle(f.value).zIndex);
		});
		function b(e) {
			e && c.value === !0 && (v(), _?.(), c.value = !1);
		}
		return Kt(a.triggerElement, () => {
			v();
		}), zx({
			contentWrapper: l,
			shouldExpandOnScrollRef: s,
			onScrollButtonChange: b
		}), (e, t) => (P(), u("div", {
			ref_key: "contentWrapperElement",
			ref: l,
			style: te({
				display: "flex",
				flexDirection: "column",
				position: "fixed",
				zIndex: y.value
			})
		}, [m(B(Y), O({
			ref: B(d),
			style: {
				boxSizing: "border-box",
				maxHeight: "100%"
			}
		}, {
			...e.$attrs,
			...n
		}), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16)], 4));
	}
}), Vx = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "SelectProvider",
	props: { context: {
		type: Object,
		required: !0
	} },
	setup(e) {
		return Ax(e.context), Ix(Px), (e, t) => L(e.$slots, "default");
	}
}), Hx = { key: 1 }, Ux = /* @__PURE__ */ g({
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
		let n = e, r = kv(n, t), a = kx(), o = I();
		M(() => {
			o.value = new DocumentFragment();
		});
		let d = I(), f = s(() => n.forceMount || a.open.value), p = I(f.value), h;
		function g() {
			h &&= (clearTimeout(h), void 0);
		}
		return V(f, (e, t, n) => {
			g(), h = setTimeout(() => {
				p.value = f.value, h = void 0;
			}), n(g);
		}), re(g), (e, t) => f.value || p.value || d.value?.present ? (P(), c(B(ay), {
			key: 0,
			ref_key: "presenceRef",
			ref: d,
			present: f.value
		}, {
			default: H(() => [m(Lx, j(b({
				...B(r),
				...e.$attrs
			})), {
				default: H(() => [L(e.$slots, "default")]),
				_: 3
			}, 16)]),
			_: 3
		}, 8, ["present"])) : o.value ? (P(), u("div", Hx, [(P(), c(i, { to: o.value }, [m(Vx, { context: B(a) }, {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 8, ["context"])], 8, ["to"]))])) : l("v-if", !0);
	}
}), [Wx, Gx] = /*#__PURE__*/ q("SelectGroup"), Kx = /* @__PURE__ */ g({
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
		let t = e, n = Yv(void 0, "reka-select-group");
		return Gx({ id: n }), (e, r) => (P(), c(B(Y), O({ role: "group" }, t, { "aria-labelledby": B(n) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["aria-labelledby"]));
	}
}), qx = /* @__PURE__ */ g({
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
		return (t, n) => (P(), c(B(Y), {
			"aria-hidden": "true",
			as: e.as,
			"as-child": e.asChild
		}, {
			default: H(() => [L(t.$slots, "default", {}, () => [n[0] ||= p("▼", -1)])]),
			_: 3
		}, 8, ["as", "as-child"]));
	}
}), [Jx, Yx] = /*#__PURE__*/ q("SelectItem"), Xx = /* @__PURE__ */ g({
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
		let n = e, r = t, { disabled: i } = me(n), a = kx(), o = Fx(), { forwardRef: l, currentElement: u } = J(), { CollectionItem: d } = k2(), f = s(() => Tx(a.modelValue?.value, n.value, a.by)), p = I(!1), h = I(n.textValue ?? ""), g = Yv(void 0, "reka-select-item-text");
		async function _(e) {
			e.defaultPrevented || Ng("select.select", v, {
				originalEvent: e,
				value: n.value
			});
		}
		async function v(e) {
			await k(), r("select", e), e.defaultPrevented || i.value || (a.onValueChange(n.value), a.multiple.value || a.onOpenChange(!1));
		}
		async function y(e) {
			await k(), e.defaultPrevented || (i.value ? o.onItemLeave?.() : e.currentTarget?.focus({ preventScroll: !0 }));
		}
		async function b(e) {
			await k(), e.defaultPrevented || e.currentTarget === Mg() && o.onItemLeave?.();
		}
		async function x(e) {
			await k(), e.defaultPrevented || (o.searchRef?.value === "" || e.key !== " ") && (wx.includes(e.key) && _(e), e.key === " " && e.preventDefault());
		}
		if (n.value === "") throw Error("A <SelectItem /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");
		return M(() => {
			u.value && o.itemRefCallback(u.value, n.value, n.disabled);
		}), Yx({
			value: n.value,
			disabled: i,
			textId: g,
			isSelected: f,
			onItemTextChange: (e) => {
				h.value = ((h.value || e?.textContent) ?? "").trim();
			}
		}), (t, n) => (P(), c(B(d), { value: { textValue: h.value } }, {
			default: H(() => [m(B(Y), {
				ref: B(l),
				role: "option",
				"aria-labelledby": B(g),
				"data-highlighted": p.value ? "" : void 0,
				"aria-selected": f.value,
				"data-state": f.value ? "checked" : "unchecked",
				"aria-disabled": B(i) || void 0,
				"data-disabled": B(i) ? "" : void 0,
				tabindex: B(i) ? void 0 : -1,
				as: e.as,
				"as-child": e.asChild,
				onFocus: n[0] ||= (e) => p.value = !0,
				onBlur: n[1] ||= (e) => p.value = !1,
				onPointerup: _,
				onPointerdown: n[2] ||= (e) => {
					e.currentTarget.focus({ preventScroll: !0 });
				},
				onTouchend: n[3] ||= De(() => {}, ["prevent", "stop"]),
				onPointermove: y,
				onPointerleave: b,
				onKeydown: x
			}, {
				default: H(() => [L(t.$slots, "default", { selected: f.value })]),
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
}), Zx = /* @__PURE__ */ g({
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
		let { forwardRef: t } = J(), n = Jx();
		return (r, i) => (P(), c(B(ay), { present: e.forceMount || B(n).isSelected.value }, {
			default: H(() => [m(B(Y), {
				ref: B(t),
				"aria-hidden": "true",
				"data-state": B(n).isSelected.value ? "checked" : "unchecked",
				as: e.as,
				"as-child": e.asChild
			}, {
				default: H(() => [L(r.$slots, "default")]),
				_: 3
			}, 8, [
				"data-state",
				"as",
				"as-child"
			])]),
			_: 3
		}, 8, ["present"]));
	}
}), Qx = /* @__PURE__ */ g({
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
		let t = e, n = kx(), r = Fx(), i = Jx(), { forwardRef: a, currentElement: o } = J(), l = s(() => ({
			value: i.value,
			disabled: i.disabled.value,
			textContent: o.value?.textContent ?? i.value?.toString() ?? ""
		}));
		return M(() => {
			o.value && (i.onItemTextChange(o.value), r.itemTextRefCallback(o.value, i.value, i.disabled.value), n.onOptionAdd(l.value));
		}), re(() => {
			n.onOptionRemove(l.value);
		}), (e, n) => (P(), c(B(Y), O({
			id: B(i).textId,
			ref: B(a)
		}, {
			...t,
			...e.$attrs
		}), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), $x = /* @__PURE__ */ g({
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
		let t = e, n = Wx({ id: "" });
		return (e, r) => (P(), c(B(Y), O(t, { id: B(n).id }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), e5 = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(p2), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), t5 = /* @__PURE__ */ g({
	__name: "SelectScrollButtonImpl",
	emits: ["autoScroll"],
	setup(e, { emit: t }) {
		let n = t, { getItems: r } = k2(), i = Fx(), a = I(null);
		function o() {
			a.value !== null && (window.clearInterval(a.value), a.value = null);
		}
		be(() => {
			r().map((e) => e.ref).find((e) => e === Mg())?.scrollIntoView({ block: "nearest" });
		});
		function s() {
			a.value === null && (a.value = window.setInterval(() => {
				n("autoScroll");
			}, 50));
		}
		function l() {
			i.onItemLeave?.(), a.value === null && (a.value = window.setInterval(() => {
				n("autoScroll");
			}, 50));
		}
		return ne(() => o()), (e, t) => (P(), c(B(Y), O({
			"aria-hidden": "true",
			style: { flexShrink: 0 }
		}, e.$parent?.$props, {
			onPointerdown: s,
			onPointermove: l,
			onPointerleave: t[0] ||= () => {
				o();
			}
		}), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), n5 = /* @__PURE__ */ g({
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
		let t = Fx(), n = t.position === "item-aligned" ? Rx() : void 0, { forwardRef: r, currentElement: i } = J(), a = I(!1);
		return be((e) => {
			if (t.viewport?.value && t.isPositioned?.value) {
				let n = t.viewport.value;
				function r() {
					let e = n.scrollHeight - n.clientHeight;
					a.value = Math.ceil(n.scrollTop) < e;
				}
				r(), n.addEventListener("scroll", r), e(() => n.removeEventListener("scroll", r));
			}
		}), V(i, () => {
			i.value && n?.onScrollButtonChange(i.value);
		}), (e, n) => a.value ? (P(), c(t5, {
			key: 0,
			ref: B(r),
			onAutoScroll: n[0] ||= () => {
				let { viewport: e, selectedItem: n } = B(t);
				e?.value && n?.value && (e.value.scrollTop = e.value.scrollTop + n.value.offsetHeight);
			}
		}, {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 512)) : l("v-if", !0);
	}
}), r5 = /* @__PURE__ */ g({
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
		let t = Fx(), n = t.position === "item-aligned" ? Rx() : void 0, { forwardRef: r, currentElement: i } = J(), a = I(!1);
		return be((e) => {
			if (t.viewport?.value && t.isPositioned?.value) {
				let n = t.viewport.value;
				function r() {
					a.value = n.scrollTop > 0;
				}
				r(), n.addEventListener("scroll", r), e(() => n.removeEventListener("scroll", r));
			}
		}), V(i, () => {
			i.value && n?.onScrollButtonChange(i.value);
		}), (e, n) => a.value ? (P(), c(t5, {
			key: 0,
			ref: B(r),
			onAutoScroll: n[0] ||= () => {
				let { viewport: e, selectedItem: n } = B(t);
				e?.value && n?.value && (e.value.scrollTop = e.value.scrollTop - n.value.offsetHeight);
			}
		}, {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 512)) : l("v-if", !0);
	}
}), i5 = /* @__PURE__ */ g({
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
		let t = e, n = kx(), { forwardRef: r, currentElement: i } = J(), a = s(() => n.disabled?.value || t.disabled);
		n.contentId ||= Yv(void 0, "reka-select-content"), M(() => {
			n.onTriggerChange(i.value);
		});
		let o = wb(null), l = ge();
		function u() {
			return l.id ?? o?.fieldId.value;
		}
		function d() {
			let e = (e, t) => [e, t].filter(Boolean).join(" ") || void 0;
			return {
				...o?.dataAttributes.value,
				id: u(),
				"aria-labelledby": e(l["aria-labelledby"], o?.labelId.value),
				"aria-describedby": e(l["aria-describedby"], o?.describedBy.value),
				"aria-invalid": l["aria-invalid"] ?? (o?.invalid.value || void 0)
			};
		}
		function f() {
			o?.handleControlFocus();
		}
		function p() {
			o?.handleControlBlur();
		}
		let h;
		M(() => {
			h = o?.registerControl({
				id: u,
				element: () => i.value,
				getValue: () => n.modelValue.value,
				required: () => !!n.required?.value
			});
		}), ne(() => h?.());
		let { getItems: g } = k2(), { search: _, handleTypeaheadSearch: v, resetTypeahead: y } = ey();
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
		function ee(e) {
			e.defaultPrevented || (e.preventDefault(), e.pointerType === "touch" && x(e));
		}
		function D(e) {
			if (e.defaultPrevented) return;
			let t = _.value !== "";
			!(e.ctrlKey || e.altKey || e.metaKey) && e.key.length === 1 && v(e.key, g()), t && e.key === " " || Cx.includes(e.key) && (b(), e.preventDefault());
		}
		return (t, i) => (P(), c(B(o4), {
			"as-child": "",
			reference: e.reference
		}, {
			default: H(() => [m(B(Y), O(d(), {
				ref: B(r),
				role: "combobox",
				type: e.as === "button" ? "button" : void 0,
				"aria-controls": B(n).open.value ? B(n).contentId : void 0,
				"aria-expanded": B(n).open.value || !1,
				"aria-required": B(n).required?.value,
				"aria-autocomplete": "none",
				disabled: a.value,
				dir: B(n)?.dir.value,
				"data-state": B(n)?.open.value ? "open" : "closed",
				"data-disabled": a.value ? "" : void 0,
				"data-placeholder": B(Dx)(B(n).modelValue?.value) ? "" : void 0,
				"as-child": e.asChild,
				as: e.as,
				onClick: E,
				onPointerdown: w,
				onMousedown: T,
				onFocus: f,
				onBlur: p,
				onPointerup: ee,
				onKeydown: D
			}), {
				default: H(() => [L(t.$slots, "default")]),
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
}), a5 = /* @__PURE__ */ g({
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
		let t = e, { forwardRef: n, currentElement: r } = J(), i = kx();
		M(() => {
			i.valueElement = r;
		});
		let a = s(() => {
			let e = [], t = Array.from(i.optionsSet.value), n = (e) => t.find((t) => Tx(e, t.value, i.by));
			return e = Array.isArray(i.modelValue.value) ? i.modelValue.value.map((e) => n(e)?.textContent ?? "") : [n(i.modelValue.value)?.textContent ?? ""], e.filter(Boolean);
		}), o = s(() => a.value.length ? a.value.join(", ") : t.placeholder);
		return (r, s) => (P(), c(B(Y), {
			ref: B(n),
			as: e.as,
			"as-child": e.asChild,
			style: { pointerEvents: "none" },
			"data-placeholder": a.value.length ? void 0 : t.placeholder
		}, {
			default: H(() => [L(r.$slots, "default", {
				selectedLabel: a.value,
				modelValue: B(i).modelValue.value
			}, () => [p(R(o.value), 1)])]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"data-placeholder"
		]));
	}
}), o5 = /* @__PURE__ */ g({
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
		let t = e, { nonce: n } = me(t), i = H6(n), a = Fx(), o = a.position === "item-aligned" ? Rx() : void 0, { forwardRef: s, currentElement: c } = J();
		M(() => {
			a?.onViewportChange(c.value);
		});
		let l = I(0);
		function d(e) {
			let t = e.currentTarget, { shouldExpandOnScrollRef: n, contentWrapper: r } = o ?? {};
			if (n?.value && r?.value) {
				let e = Math.abs(l.value - t.scrollTop);
				if (e > 0) {
					let n = window.innerHeight - 20, i = Number.parseFloat(r.value.style.minHeight), a = Number.parseFloat(r.value.style.height), o = Math.max(i, a);
					if (o < n) {
						let i = o + e, a = Math.min(n, i), s = i - a;
						r.value.style.height = `${a}px`, r.value.style.bottom === "0px" && (t.scrollTop = s > 0 ? s : 0, r.value.style.justifyContent = "flex-end");
					}
				}
			}
			l.value = t.scrollTop;
		}
		return (e, n) => (P(), u(r, null, [m(B(Y), O({
			ref: B(s),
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
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16), m(B(Y), {
			as: "style",
			nonce: B(i)
		}, {
			default: H(() => [...n[0] ||= [p(" /* Hide scrollbars cross-browser and enable momentum scroll for touch devices */ [data-reka-select-viewport] { scrollbar-width:none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; } [data-reka-select-viewport]::-webkit-scrollbar { display: none; } ", -1)]]),
			_: 1
		}, 8, ["nonce"])], 64));
	}
}), s5 = /* @__PURE__ */ g({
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
		let i = s(() => r(t.orientation) ? t.orientation : "horizontal"), a = s(() => i.value === "vertical" ? t.orientation : void 0), o = s(() => t.decorative ? { role: "none" } : {
			"aria-orientation": a.value,
			role: "separator"
		});
		return (t, n) => (P(), c(B(Y), O({
			as: e.as,
			"as-child": e.asChild,
			"data-orientation": i.value
		}, o.value), {
			default: H(() => [L(t.$slots, "default")]),
			_: 3
		}, 16, [
			"as",
			"as-child",
			"data-orientation"
		]));
	}
}), c5 = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(s5, j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
});
function l5() {
	if (typeof matchMedia == "function") return matchMedia("(pointer:coarse)").matches ? "coarse" : "fine";
}
l5();
function u5(e) {
	try {
		if (typeof localStorage < "u") e.getItem = (e) => localStorage.getItem(e), e.setItem = (e, t) => {
			localStorage.setItem(e, t);
		};
		else throw TypeError("localStorage not supported in this environment");
	} catch (t) {
		console.error(t), e.getItem = () => null, e.setItem = () => {};
	}
}
var d5 = {
	getItem: (e) => (u5(d5), d5.getItem(e)),
	setItem: (e, t) => {
		u5(d5), d5.setItem(e, t);
	}
}, [f5, p5] = /*#__PURE__*/ q("PanelGroup"), [m5, h5] = /*#__PURE__*/ q("StepperRoot"), [g5, _5] = /*#__PURE__*/ q("StepperItem"), [v5, y5] = /*#__PURE__*/ q("SwitchRoot"), b5 = /* @__PURE__ */ g({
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
		let n = e, i = t, { disabled: a } = me(n), o = qt(n, "modelValue", i, {
			defaultValue: n.defaultValue ?? n.falseValue,
			passive: n.modelValue === void 0
		}), d = s(() => o.value === n.trueValue);
		function f() {
			a.value || (o.value = d.value ? n.falseValue : n.trueValue);
		}
		let { forwardRef: p, currentElement: h } = J(), g = Dv(h), _ = Av(), v = s(() => n.id && h.value ? document.querySelector(`[for="${n.id}"]`)?.innerText : void 0);
		return y5({
			checked: d,
			toggleCheck: f,
			disabled: a
		}), (t, n) => (P(), u(r, null, [m(B(Y), O({
			id: e.id,
			ref: B(p),
			role: "switch",
			type: e.as === "button" ? "button" : void 0,
			value: e.value,
			"aria-label": t.$attrs["aria-label"] || v.value,
			"aria-checked": d.value,
			"aria-required": e.required,
			"data-state": d.value ? "checked" : "unchecked",
			"data-disabled": B(a) ? "" : void 0,
			"as-child": e.asChild,
			as: e.as,
			disabled: B(a)
		}, {
			...B(_),
			...t.$attrs
		}, {
			onClick: f,
			onKeydown: Te(De(f, ["prevent"]), ["enter"])
		}), {
			default: H(() => [L(t.$slots, "default", {
				modelValue: B(o),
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
		]), B(g) && e.name ? (P(), c(B(M2), O({
			key: 0,
			type: "checkbox",
			name: e.name,
			disabled: B(a),
			required: e.required,
			value: e.value,
			checked: d.value
		}, B(_)), null, 16, [
			"name",
			"disabled",
			"required",
			"value",
			"checked"
		])) : l("v-if", !0)], 64));
	}
}), x5 = /* @__PURE__ */ g({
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
		let t = v5();
		return J(), (n, r) => (P(), c(B(Y), {
			"data-state": B(t).checked.value ? "checked" : "unchecked",
			"data-disabled": B(t).disabled.value ? "" : void 0,
			"as-child": e.asChild,
			as: e.as
		}, {
			default: H(() => [L(n.$slots, "default")]),
			_: 3
		}, 8, [
			"data-state",
			"data-disabled",
			"as-child",
			"as"
		]));
	}
}), [S5, C5] = /*#__PURE__*/ q("TabsRoot"), w5 = /* @__PURE__ */ g({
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
		let n = e, r = t, { orientation: i, unmountOnHide: a, dir: o } = me(n), s = xv(o);
		J();
		let l = qt(n, "modelValue", r, {
			defaultValue: n.defaultValue,
			passive: n.modelValue === void 0
		}), u = I(), d = ue(/* @__PURE__ */ new Set());
		return C5({
			modelValue: l,
			changeModelValue: (e) => {
				l.value = e;
			},
			orientation: i,
			dir: s,
			unmountOnHide: a,
			activationMode: n.activationMode,
			baseId: Yv(void 0, "reka-tabs"),
			tabsList: u,
			contentIds: d,
			registerContent: (e) => {
				d.value = /* @__PURE__ */ new Set([...d.value, e]);
			},
			unregisterContent: (e) => {
				let t = new Set(d.value);
				t.delete(e), d.value = t;
			}
		}), (t, n) => (P(), c(B(Y), {
			dir: B(s),
			"data-orientation": B(i),
			"as-child": e.asChild,
			as: e.as
		}, {
			default: H(() => [L(t.$slots, "default", { modelValue: B(l) })]),
			_: 3
		}, 8, [
			"dir",
			"data-orientation",
			"as-child",
			"as"
		]));
	}
});
function T5(e, t) {
	return `${e}-trigger-${t}`;
}
function E5(e, t) {
	return `${e}-content-${t}`;
}
var D5 = /* @__PURE__ */ g({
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
		let t = e, { forwardRef: n } = J(), r = S5(), i = s(() => T5(r.baseId, t.value)), a = s(() => E5(r.baseId, t.value)), o = s(() => t.value === r.modelValue.value), u = I(o.value);
		return M(() => {
			r.registerContent(t.value), requestAnimationFrame(() => {
				u.value = !1;
			});
		}), ne(() => {
			r.unregisterContent(t.value);
		}), (t, s) => (P(), c(B(ay), {
			present: e.forceMount || o.value,
			"force-mount": ""
		}, {
			default: H(({ present: s }) => [m(B(Y), {
				id: a.value,
				ref: B(n),
				"as-child": e.asChild,
				as: e.as,
				role: "tabpanel",
				"data-state": o.value ? "active" : "inactive",
				"data-orientation": B(r).orientation.value,
				"aria-labelledby": i.value,
				hidden: !s,
				tabindex: "0",
				style: te({ animationDuration: u.value ? "0s" : void 0 })
			}, {
				default: H(() => [!B(r).unmountOnHide.value || s ? L(t.$slots, "default", {}, void 0, void 0, 0) : l("v-if", !0)]),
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
}), O5 = /* @__PURE__ */ g({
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
		let { loop: t } = me(e), { forwardRef: n, currentElement: r } = J(), i = S5();
		return i.tabsList = r, (r, a) => (P(), c(B(bb), {
			"as-child": "",
			orientation: B(i).orientation.value,
			dir: B(i).dir.value,
			loop: B(t)
		}, {
			default: H(() => [m(B(Y), {
				ref: B(n),
				role: "tablist",
				"as-child": e.asChild,
				as: e.as,
				"aria-orientation": B(i).orientation.value
			}, {
				default: H(() => [L(r.$slots, "default")]),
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
}), k5 = /* @__PURE__ */ g({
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
		let t = e, { forwardRef: n } = J(), r = S5(), i = s(() => T5(r.baseId, t.value)), a = s(() => r.contentIds.value.has(t.value) ? E5(r.baseId, t.value) : void 0), o = s(() => t.value === r.modelValue.value);
		return (t, s) => (P(), c(B(xb), {
			"as-child": "",
			focusable: !e.disabled,
			active: o.value
		}, {
			default: H(() => [m(B(Y), {
				id: i.value,
				ref: B(n),
				role: "tab",
				type: e.as === "button" ? "button" : void 0,
				as: e.as,
				"as-child": e.asChild,
				"aria-selected": o.value ? "true" : "false",
				"aria-controls": a.value,
				"data-state": o.value ? "active" : "inactive",
				disabled: e.disabled,
				"data-disabled": e.disabled ? "" : void 0,
				"data-orientation": B(r).orientation.value,
				onMousedown: s[0] ||= De((t) => {
					t.defaultPrevented || (!e.disabled && t.ctrlKey === !1 ? B(r).changeModelValue(e.value) : t.preventDefault());
				}, ["left"]),
				onKeydown: s[1] ||= Te((t) => {
					t.defaultPrevented || B(r).changeModelValue(e.value);
				}, ["enter", "space"]),
				onFocus: s[2] ||= () => {
					let t = B(r).activationMode !== "manual";
					!o.value && !e.disabled && t && B(r).changeModelValue(e.value);
				}
			}, {
				default: H(() => [L(t.$slots, "default")]),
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
}), [A5, j5] = /*#__PURE__*/ q("TagsInputRoot"), [M5, N5] = /*#__PURE__*/ q("TagsInputItem"), [P5, F5] = /*#__PURE__*/ q("ToggleGroupRoot"), I5 = /* @__PURE__ */ g({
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
		return J(), (e, n) => (P(), c(B(S6), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [L5, R5] = /*#__PURE__*/ q("TooltipProvider"), z5 = /* @__PURE__ */ g({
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
		let { delayDuration: t, skipDelayDuration: n, disableHoverableContent: r, disableClosingTrigger: i, ignoreNonKeyboardFocus: a, disabled: o, content: s } = me(e);
		J();
		let c = I(!0), l = I(!1), { start: u, stop: d } = At(() => {
			c.value = !0;
		}, n, { immediate: !1 });
		return R5({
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
		}), (e, t) => L(e.$slots, "default");
	}
}), B5 = "tooltip.open", [V5, H5] = /*#__PURE__*/ q("TooltipRoot"), U5 = /* @__PURE__ */ g({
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
		J();
		let i = L5(), a = s(() => n.disableHoverableContent ?? i.disableHoverableContent.value), o = s(() => n.disableClosingTrigger ?? i.disableClosingTrigger.value), l = s(() => n.disabled ?? i.disabled.value), u = s(() => n.delayDuration ?? i.delayDuration.value), d = s(() => n.ignoreNonKeyboardFocus ?? i.ignoreNonKeyboardFocus.value), f = qt(n, "open", r, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		});
		V(f, (e) => {
			i.onClose && (e ? (i.onOpen(), document.dispatchEvent(new CustomEvent(B5))) : i.onClose());
		});
		let p = I(!1), m = I(), h = s(() => f.value ? p.value ? "delayed-open" : "instant-open" : "closed"), { start: g, stop: _ } = At(() => {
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
		return H5({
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
			disableClosingTrigger: o,
			disabled: l,
			ignoreNonKeyboardFocus: d
		}), (e, t) => (P(), c(B(a4), null, {
			default: H(() => [L(e.$slots, "default", { open: B(f) })]),
			_: 3
		}));
	}
}), W5 = /* @__PURE__ */ g({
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
		let n = e, r = t, i = V5(), a = L5(), { forwardRef: o, currentElement: l } = J(), u = s(() => n.ariaLabel || l.value?.textContent), d = s(() => {
			let { ariaLabel: e, ...t } = n;
			return Jg(t, a.content.value ?? {}, {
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
		return M(() => {
			Ft(window, "scroll", (e) => {
				e.target?.contains(i.trigger.value) && i.onClose();
			}, { capture: !0 }), Ft(document, B5, i.onClose);
		}), (e, t) => (P(), c(B(Ay), {
			"as-child": "",
			"disable-outside-pointer-events": !1,
			onEscapeKeyDown: t[0] ||= (e) => r("escapeKeyDown", e),
			onPointerDownOutside: t[1] ||= (e) => {
				B(i).disableClosingTrigger.value && B(i).trigger.value?.contains(e.target) && e.preventDefault(), r("pointerDownOutside", e);
			},
			onFocusOutside: t[2] ||= De(() => {}, ["prevent"]),
			onDismiss: t[3] ||= (e) => B(i).onClose()
		}, {
			default: H(() => [m(B(b6), O({
				ref: B(o),
				"data-state": B(i).stateAttribute.value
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
				default: H(() => [L(e.$slots, "default"), m(B(A2), {
					id: B(i).contentId,
					role: "tooltip"
				}, {
					default: H(() => [p(R(u.value), 1)]),
					_: 1
				}, 8, ["id"])]),
				_: 3
			}, 16, ["data-state"])]),
			_: 3
		}));
	}
}), G5 = /* @__PURE__ */ g({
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
		let t = Ov(e), { forwardRef: n, currentElement: r } = J(), { trigger: i, onClose: a } = V5(), o = L5(), { isPointerInTransit: s, onPointerExit: l } = jv(i, r);
		return o.isPointerInTransitRef = s, l(() => {
			a();
		}), Ft(r, "pointermove", (e) => {
			let t = r.value;
			t && e.pointerType !== "touch" && t.ownerDocument.elementsFromPoint?.(e.clientX, e.clientY).some((e) => {
				if (t.contains(e)) return !1;
				let n = e.closest("[data-grace-area-trigger]");
				return !!n && n !== i.value;
			}) && a();
		}), (e, r) => (P(), c(W5, O({ ref: B(n) }, B(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), K5 = /* @__PURE__ */ g({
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
		let n = e, r = t, i = V5(), a = kv(n, r), { forwardRef: o } = J();
		return (t, n) => (P(), c(B(ay), { present: e.forceMount || B(i).open.value }, {
			default: H(() => [(P(), c(ce(B(i).disableHoverableContent.value ? W5 : G5), O({ ref: B(o) }, B(a)), {
				default: H(() => [L(t.$slots, "default")]),
				_: 3
			}, 16))]),
			_: 3
		}, 8, ["present"]));
	}
}), q5 = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(p2), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), J5 = /* @__PURE__ */ g({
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
		let t = e, n = V5(), r = L5();
		n.contentId ||= Yv(void 0, "reka-tooltip-content");
		let { forwardRef: i, currentElement: a } = J(), o = I(!1), l = I(!1), u = s(() => n.disabled.value ? {} : {
			click: v,
			focus: g,
			pointermove: p,
			pointerleave: h,
			pointerdown: f,
			blur: _
		});
		V(a, (e) => {
			n.onTriggerChange(e);
		}, { immediate: !0 });
		function d() {
			setTimeout(() => {
				o.value = !1;
			}, 1);
		}
		function f() {
			n.open && !n.disableClosingTrigger.value && n.onClose(), o.value = !0, document.addEventListener("pointerup", d, { once: !0 });
		}
		function p(e) {
			e.pointerType !== "touch" && !l.value && !r.isPointerInTransitRef.value && (n.onTriggerEnter(), l.value = !0);
		}
		function h() {
			n.onTriggerLeave(), l.value = !1;
		}
		function g(e) {
			o.value || (!n.ignoreNonKeyboardFocus.value || e.target.matches?.(":focus-visible")) && n.onOpen();
		}
		function _() {
			n.onClose();
		}
		function v() {
			n.disableClosingTrigger.value || n.onClose();
		}
		return (r, o) => (P(), c(B(o4), {
			"as-child": "",
			reference: e.reference ?? B(a)
		}, {
			default: H(() => [m(B(Y), O({
				ref: B(i),
				"aria-describedby": B(n).open.value ? B(n).contentId : void 0,
				"data-state": B(n).stateAttribute.value,
				as: e.as,
				"as-child": t.asChild,
				"data-grace-area-trigger": ""
			}, fe(u.value)), {
				default: H(() => [L(r.$slots, "default")]),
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
function Y5(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Y5(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function X5() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Y5(e)) && (r && (r += " "), r += t);
	return r;
}
var Z5 = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, Q5 = (e, t) => ({
	classGroupId: e,
	validator: t
}), $5 = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), e7 = "-", t7 = [], n7 = "arbitrary..", r7 = (e) => {
	let t = o7(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return a7(e);
			let n = e.split(e7);
			return i7(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Z5(i, t) : t : i || t7;
			}
			return n[e] || t7;
		}
	};
}, i7 = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = i7(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(e7) : e.slice(t).join(e7), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, a7 = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? n7 + r : void 0;
})(), o7 = (e) => {
	let { theme: t, classGroups: n } = e;
	return s7(n, t);
}, s7 = (e, t) => {
	let n = $5();
	for (let r in e) c7(e[r], n, r, t);
	return n;
}, c7 = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) l7(e[a], t, n, r);
}, l7 = (e, t, n, r) => {
	typeof e == "string" ? u7(e, t, n) : typeof e == "function" ? d7(e, t, n, r) : f7(e, t, n, r);
}, u7 = (e, t, n) => {
	let r = e === "" ? t : p7(t, e);
	r.classGroupId = n;
}, d7 = (e, t, n, r) => {
	m7(e) ? c7(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(Q5(n, e)));
}, f7 = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		c7(o, p7(t, a), n, r);
	}
}, p7 = (e, t) => {
	let n = e, r = t.split(e7), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = $5(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, m7 = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, h7 = (e) => {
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
}, g7 = "!", _7 = ":", v7 = [], y7 = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), b7 = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === _7) {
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
		s.endsWith(g7) ? (c = s.slice(0, -1), l = !0) : s.startsWith(g7) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return y7(t, l, c, u);
	};
	if (t) {
		let e = t + _7, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : y7(v7, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, x7 = (e) => {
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
}, S7 = (e) => ({
	cache: h7(e.cacheSize),
	parseClassName: b7(e),
	sortModifiers: x7(e),
	postfixLookupClassGroupIds: C7(e),
	...r7(e)
}), C7 = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, w7 = /\s+/, T7 = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(w7), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + g7 : _, y = v + g;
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
}, E7 = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = D7(n)) && (i && (i += " "), i += r);
	return i;
}, D7 = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = D7(e[r])) && (n && (n += " "), n += t);
	return n;
}, O7 = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = S7(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = T7(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(E7(...e));
}, k7 = [], A7 = (e) => {
	let t = (t) => t[e] || k7;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, j7 = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, M7 = /^\((?:(\w[\w-]*):)?(.+)\)$/i, N7 = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, P7 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, F7 = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, I7 = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/, L7 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, R7 = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, z7 = (e) => N7.test(e), X = (e) => !!e && !Number.isNaN(Number(e)), B7 = (e) => !!e && Number.isInteger(Number(e)), V7 = (e) => e.endsWith("%") && X(e.slice(0, -1)), H7 = (e) => P7.test(e), U7 = () => !0, W7 = (e) => F7.test(e) && !I7.test(e), G7 = () => !1, K7 = (e) => L7.test(e), q7 = (e) => R7.test(e), J7 = (e) => !Z(e) && !Q(e), Y7 = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), X7 = (e) => d9(e, h9, G7), Z = (e) => j7.test(e), Z7 = (e) => d9(e, g9, W7), Q7 = (e) => d9(e, _9, X), $7 = (e) => d9(e, y9, U7), e9 = (e) => d9(e, v9, G7), t9 = (e) => d9(e, p9, G7), n9 = (e) => d9(e, m9, q7), r9 = (e) => d9(e, b9, K7), Q = (e) => M7.test(e), i9 = (e) => f9(e, g9), a9 = (e) => f9(e, v9), o9 = (e) => f9(e, p9), s9 = (e) => f9(e, h9), c9 = (e) => f9(e, m9), l9 = (e) => f9(e, b9, !0), u9 = (e) => f9(e, y9, !0), d9 = (e, t, n) => {
	let r = j7.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, f9 = (e, t, n = !1) => {
	let r = M7.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, p9 = (e) => e === "position" || e === "percentage", m9 = (e) => e === "image" || e === "url", h9 = (e) => e === "length" || e === "size" || e === "bg-size", g9 = (e) => e === "length", _9 = (e) => e === "number", v9 = (e) => e === "family-name", y9 = (e) => e === "number" || e === "weight", b9 = (e) => e === "shadow", x9 = /*#__PURE__*/ O7(() => {
	let e = A7("color"), t = A7("font"), n = A7("text"), r = A7("font-weight"), i = A7("tracking"), a = A7("leading"), o = A7("breakpoint"), s = A7("container"), c = A7("spacing"), l = A7("radius"), u = A7("shadow"), d = A7("inset-shadow"), f = A7("text-shadow"), p = A7("drop-shadow"), m = A7("blur"), h = A7("perspective"), g = A7("aspect"), _ = A7("ease"), v = A7("animate"), y = () => [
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
		z7,
		"full",
		"auto",
		...w()
	], E = () => [
		B7,
		"none",
		"subgrid",
		Q,
		Z
	], ee = () => [
		"auto",
		{ span: [
			"full",
			B7,
			Q,
			Z
		] },
		B7,
		Q,
		Z
	], D = () => [
		B7,
		"auto",
		Q,
		Z
	], O = () => [
		"auto",
		"min",
		"max",
		"fr",
		Q,
		Z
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
		z7,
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
		z7,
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
		z7,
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
		Q,
		Z
	], re = () => [
		...b(),
		o9,
		t9,
		{ position: [Q, Z] }
	], ie = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], P = () => [
		"auto",
		"cover",
		"contain",
		s9,
		X7,
		{ size: [Q, Z] }
	], ae = () => [
		V7,
		i9,
		Z7
	], F = () => [
		"",
		"none",
		"full",
		l,
		Q,
		Z
	], I = () => [
		"",
		X,
		i9,
		Z7
	], oe = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], L = () => [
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
	], se = () => [
		X,
		V7,
		o9,
		t9
	], ce = () => [
		"",
		"none",
		m,
		Q,
		Z
	], le = () => [
		"none",
		X,
		Q,
		Z
	], ue = () => [
		"none",
		X,
		Q,
		Z
	], R = () => [
		X,
		Q,
		Z
	], de = () => [
		z7,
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
			blur: [H7],
			breakpoint: [H7],
			color: [U7],
			container: [H7],
			"drop-shadow": [H7],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [J7],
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
			"inset-shadow": [H7],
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
			radius: [H7],
			shadow: [H7],
			spacing: ["px", X],
			text: [H7],
			"text-shadow": [H7],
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
				z7,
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
			"container-named": [Y7],
			columns: [{ columns: [
				X,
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
				B7,
				"auto",
				Q,
				Z
			] }],
			basis: [{ basis: [
				z7,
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
				X,
				z7,
				"auto",
				"initial",
				"none",
				Z
			] }],
			grow: [{ grow: [
				"",
				X,
				Q,
				Z
			] }],
			shrink: [{ shrink: [
				"",
				X,
				Q,
				Z
			] }],
			order: [{ order: [
				B7,
				"first",
				"last",
				"none",
				Q,
				Z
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
				i9,
				Z7
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				u9,
				$7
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
				V7,
				Z
			] }],
			"font-family": [{ font: [
				a9,
				e9,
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
				X,
				"none",
				Q,
				Q7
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
			"placeholder-color": [{ placeholder: N() }],
			"text-color": [{ text: N() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...oe(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				X,
				"from-font",
				"auto",
				Q,
				Z7
			] }],
			"text-decoration-color": [{ decoration: N() }],
			"underline-offset": [{ "underline-offset": [
				X,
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
				B7,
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
			"bg-position": [{ bg: re() }],
			"bg-repeat": [{ bg: ie() }],
			"bg-size": [{ bg: P() }],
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
						B7,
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
						B7,
						Q,
						Z
					]
				},
				c9,
				n9
			] }],
			"bg-color": [{ bg: N() }],
			"gradient-from-pos": [{ from: ae() }],
			"gradient-via-pos": [{ via: ae() }],
			"gradient-to-pos": [{ to: ae() }],
			"gradient-from": [{ from: N() }],
			"gradient-via": [{ via: N() }],
			"gradient-to": [{ to: N() }],
			rounded: [{ rounded: F() }],
			"rounded-s": [{ "rounded-s": F() }],
			"rounded-e": [{ "rounded-e": F() }],
			"rounded-t": [{ "rounded-t": F() }],
			"rounded-r": [{ "rounded-r": F() }],
			"rounded-b": [{ "rounded-b": F() }],
			"rounded-l": [{ "rounded-l": F() }],
			"rounded-ss": [{ "rounded-ss": F() }],
			"rounded-se": [{ "rounded-se": F() }],
			"rounded-ee": [{ "rounded-ee": F() }],
			"rounded-es": [{ "rounded-es": F() }],
			"rounded-tl": [{ "rounded-tl": F() }],
			"rounded-tr": [{ "rounded-tr": F() }],
			"rounded-br": [{ "rounded-br": F() }],
			"rounded-bl": [{ "rounded-bl": F() }],
			"border-w": [{ border: I() }],
			"border-w-x": [{ "border-x": I() }],
			"border-w-y": [{ "border-y": I() }],
			"border-w-s": [{ "border-s": I() }],
			"border-w-e": [{ "border-e": I() }],
			"border-w-bs": [{ "border-bs": I() }],
			"border-w-be": [{ "border-be": I() }],
			"border-w-t": [{ "border-t": I() }],
			"border-w-r": [{ "border-r": I() }],
			"border-w-b": [{ "border-b": I() }],
			"border-w-l": [{ "border-l": I() }],
			"divide-x": [{ "divide-x": I() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": I() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...oe(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...oe(),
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
				...oe(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				X,
				Q,
				Z
			] }],
			"outline-w": [{ outline: [
				"",
				X,
				i9,
				Z7
			] }],
			"outline-color": [{ outline: N() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				l9,
				r9
			] }],
			"shadow-color": [{ shadow: N() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				l9,
				r9
			] }],
			"inset-shadow-color": [{ "inset-shadow": N() }],
			"ring-w": [{ ring: I() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: N() }],
			"ring-offset-w": [{ "ring-offset": [X, Z7] }],
			"ring-offset-color": [{ "ring-offset": N() }],
			"inset-ring-w": [{ "inset-ring": I() }],
			"inset-ring-color": [{ "inset-ring": N() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				l9,
				r9
			] }],
			"text-shadow-color": [{ "text-shadow": N() }],
			opacity: [{ opacity: [
				X,
				Q,
				Z
			] }],
			"mix-blend": [{ "mix-blend": [
				...L(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": L() }],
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
			"mask-image-linear-pos": [{ "mask-linear": [X] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": se() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": se() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": N() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": N() }],
			"mask-image-t-from-pos": [{ "mask-t-from": se() }],
			"mask-image-t-to-pos": [{ "mask-t-to": se() }],
			"mask-image-t-from-color": [{ "mask-t-from": N() }],
			"mask-image-t-to-color": [{ "mask-t-to": N() }],
			"mask-image-r-from-pos": [{ "mask-r-from": se() }],
			"mask-image-r-to-pos": [{ "mask-r-to": se() }],
			"mask-image-r-from-color": [{ "mask-r-from": N() }],
			"mask-image-r-to-color": [{ "mask-r-to": N() }],
			"mask-image-b-from-pos": [{ "mask-b-from": se() }],
			"mask-image-b-to-pos": [{ "mask-b-to": se() }],
			"mask-image-b-from-color": [{ "mask-b-from": N() }],
			"mask-image-b-to-color": [{ "mask-b-to": N() }],
			"mask-image-l-from-pos": [{ "mask-l-from": se() }],
			"mask-image-l-to-pos": [{ "mask-l-to": se() }],
			"mask-image-l-from-color": [{ "mask-l-from": N() }],
			"mask-image-l-to-color": [{ "mask-l-to": N() }],
			"mask-image-x-from-pos": [{ "mask-x-from": se() }],
			"mask-image-x-to-pos": [{ "mask-x-to": se() }],
			"mask-image-x-from-color": [{ "mask-x-from": N() }],
			"mask-image-x-to-color": [{ "mask-x-to": N() }],
			"mask-image-y-from-pos": [{ "mask-y-from": se() }],
			"mask-image-y-to-pos": [{ "mask-y-to": se() }],
			"mask-image-y-from-color": [{ "mask-y-from": N() }],
			"mask-image-y-to-color": [{ "mask-y-to": N() }],
			"mask-image-radial": [{ "mask-radial": [Q, Z] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": se() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": se() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": N() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": N() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [X] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": se() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": se() }],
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
			"mask-size": [{ mask: P() }],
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
			blur: [{ blur: ce() }],
			brightness: [{ brightness: [
				X,
				Q,
				Z
			] }],
			contrast: [{ contrast: [
				X,
				Q,
				Z
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				l9,
				r9
			] }],
			"drop-shadow-color": [{ "drop-shadow": N() }],
			grayscale: [{ grayscale: [
				"",
				X,
				Q,
				Z
			] }],
			"hue-rotate": [{ "hue-rotate": [
				X,
				Q,
				Z
			] }],
			invert: [{ invert: [
				"",
				X,
				Q,
				Z
			] }],
			saturate: [{ saturate: [
				X,
				Q,
				Z
			] }],
			sepia: [{ sepia: [
				"",
				X,
				Q,
				Z
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				Q,
				Z
			] }],
			"backdrop-blur": [{ "backdrop-blur": ce() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				X,
				Q,
				Z
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				X,
				Q,
				Z
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				X,
				Q,
				Z
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				X,
				Q,
				Z
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				X,
				Q,
				Z
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				X,
				Q,
				Z
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				X,
				Q,
				Z
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				X,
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
				X,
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
				X,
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
			rotate: [{ rotate: le() }],
			"rotate-x": [{ "rotate-x": le() }],
			"rotate-y": [{ "rotate-y": le() }],
			"rotate-z": [{ "rotate-z": le() }],
			scale: [{ scale: ue() }],
			"scale-x": [{ "scale-x": ue() }],
			"scale-y": [{ "scale-y": ue() }],
			"scale-z": [{ "scale-z": ue() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: R() }],
			"skew-x": [{ "skew-x": R() }],
			"skew-y": [{ "skew-y": R() }],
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
			translate: [{ translate: de() }],
			"translate-x": [{ "translate-x": de() }],
			"translate-y": [{ "translate-y": de() }],
			"translate-z": [{ "translate-z": de() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				B7,
				Q,
				Z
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
				Q,
				Z
			] }],
			fill: [{ fill: ["none", ...N()] }],
			"stroke-w": [{ stroke: [
				X,
				i9,
				Z7,
				Q7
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
function $(...e) {
	return x9(X5(e));
}
var S9 = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, C9 = (e) => e === "", w9 = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), T9 = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), E9 = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()), D9 = (e) => {
	let t = E9(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, O9 = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, k9 = ({ name: e, iconNode: t, absoluteStrokeWidth: n, "absolute-stroke-width": r, strokeWidth: i, "stroke-width": a, size: o = O9.width, color: s = O9.stroke, ...c }, { slots: l }) => x("svg", {
	...O9,
	...c,
	width: o,
	height: o,
	stroke: s,
	"stroke-width": C9(n) || C9(r) || n === !0 || r === !0 ? Number(i || a || O9["stroke-width"]) * 24 / Number(o) : i || a || O9["stroke-width"],
	class: w9("lucide", c.class, ...e ? [`lucide-${T9(D9(e))}-icon`, `lucide-${T9(e)}`] : ["lucide-icon"]),
	...!l.default && !S9(c) && { "aria-hidden": "true" }
}, [...t.map((e) => x(...e)), ...l.default ? [l.default()] : []]), A9 = (e, t) => (n, { slots: r, attrs: i }) => x(k9, {
	...i,
	...n,
	iconNode: t,
	name: e
}, r), j9 = A9("arrow-up", [["path", {
	d: "m5 12 7-7 7 7",
	key: "hav0vg"
}], ["path", {
	d: "M12 19V5",
	key: "x0mq9r"
}]]), M9 = A9("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]), N9 = A9("chevron-down", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]), P9 = A9("chevron-left", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]), F9 = A9("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]), I9 = A9("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]), L9 = A9("chevrons-left", [["path", {
	d: "m11 17-5-5 5-5",
	key: "13zhaf"
}], ["path", {
	d: "m18 17-5-5 5-5",
	key: "h8a8et"
}]]), R9 = A9("chevrons-up-down", [["path", {
	d: "m7 15 5 5 5-5",
	key: "1hf1tw"
}], ["path", {
	d: "m7 9 5-5 5 5",
	key: "sgt6xg"
}]]), z9 = A9("chevrons-right", [["path", {
	d: "m6 17 5-5-5-5",
	key: "xnjwq"
}], ["path", {
	d: "m13 17 5-5-5-5",
	key: "17xmmf"
}]]), B9 = A9("panel-left", [["rect", {
	width: "18",
	height: "18",
	x: "3",
	y: "3",
	rx: "2",
	key: "afitv7"
}], ["path", {
	d: "M9 3v18",
	key: "fh3hqa"
}]]), V9 = A9("search", [["path", {
	d: "m21 21-4.34-4.34",
	key: "14j7rj"
}], ["circle", {
	cx: "11",
	cy: "11",
	r: "8",
	key: "4ej97u"
}]]), H9 = A9("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]), U9 = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, W9 = X5, G9 = (e, t) => (n) => {
	if (t?.variants == null) return W9(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = U9(t) || U9(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return W9(e, a, t?.compoundVariants?.reduce((e, t) => {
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
}, K9 = /* @__PURE__ */ g({
	__name: "AlertDialog",
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		unmountOnHide: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = kv(e, t);
		return (e, t) => (P(), c(B(T2), O({ "data-slot": "alert-dialog" }, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), q9 = /* @__PURE__ */ g({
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
		return (n, r) => (P(), c(B(Y), {
			"data-slot": "button",
			as: e.as,
			"as-child": e.asChild,
			class: A(B($)(B(J9)({
				variant: e.variant,
				size: e.size
			}), t.class))
		}, {
			default: H(() => [L(n.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"class"
		]));
	}
}), J9 = G9("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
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
}), Y9 = /* @__PURE__ */ g({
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
		let t = e, n = W(t, "class");
		return (e, r) => (P(), c(B(_2), O(B(n), { class: B($)(B(J9)(), t.class) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), X9 = /* @__PURE__ */ g({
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
		let t = e, n = W(t, "class");
		return (e, r) => (P(), c(B(x2), O(B(n), { class: B($)(B(J9)({ variant: "outline" }), "mt-2 sm:mt-0", t.class) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), Z9 = /* @__PURE__ */ g({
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
		let n = e, r = t, i = kv(W(n, "class"), r);
		return (e, t) => (P(), c(B(w2), null, {
			default: H(() => [m(B(C2), {
				"data-slot": "alert-dialog-overlay",
				class: "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80"
			}), m(B(b2), O({ "data-slot": "alert-dialog-content" }, B(i), { class: B($)("bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg", n.class) }), {
				default: H(() => [L(e.$slots, "default")]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}));
	}
}), Q9 = /* @__PURE__ */ g({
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
		let t = e, n = W(t, "class");
		return (e, r) => (P(), c(B(S2), O({ "data-slot": "alert-dialog-description" }, B(n), { class: B($)("text-muted-foreground text-sm", t.class) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), $9 = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("div", {
			"data-slot": "alert-dialog-footer",
			class: A(B($)("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), eS = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("div", {
			"data-slot": "alert-dialog-header",
			class: A(B($)("flex flex-col gap-2 text-center sm:text-left", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), tS = /* @__PURE__ */ g({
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
		let t = e, n = W(t, "class");
		return (e, r) => (P(), c(B(E2), O({ "data-slot": "alert-dialog-title" }, B(n), { class: B($)("text-lg font-semibold", t.class) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), nS = /* @__PURE__ */ g({
	__name: "AlertDialogTrigger",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(D2), O({ "data-slot": "alert-dialog-trigger" }, t), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), rS = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(G6), {
			"data-slot": "avatar",
			class: A(B($)("relative flex size-8 shrink-0 overflow-hidden rounded-full", t.class))
		}, {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), iS = /* @__PURE__ */ g({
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
		let t = e, n = W(t, "class");
		return (e, r) => (P(), c(B(K6), O({ "data-slot": "avatar-fallback" }, B(n), { class: B($)("bg-muted flex size-full items-center justify-center rounded-full", t.class) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), aS = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(Y6), O({ "data-slot": "avatar-image" }, t, { class: "aspect-square size-full" }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), oS = /* @__PURE__ */ g({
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
		let t = e, n = W(t, "class");
		return (r, i) => (P(), c(B(Y), O({
			"data-slot": "badge",
			class: B($)(B(sS)({ variant: e.variant }), t.class)
		}, B(n)), {
			default: H(() => [L(r.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), sS = G9("inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden", {
	variants: { variant: {
		default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
		secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
		destructive: "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
		outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground"
	} },
	defaultVariants: { variant: "default" }
}), cS = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("nav", {
			"aria-label": "breadcrumb",
			"data-slot": "breadcrumb",
			class: A(t.class)
		}, [L(e.$slots, "default")], 2));
	}
}), lS = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("li", {
			"data-slot": "breadcrumb-item",
			class: A(B($)("inline-flex items-center gap-1.5", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), uS = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("ol", {
			"data-slot": "breadcrumb-list",
			class: A(B($)("text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm break-words sm:gap-2.5", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), dS = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("span", {
			"data-slot": "breadcrumb-page",
			role: "link",
			"aria-disabled": "true",
			"aria-current": "page",
			class: A(B($)("text-foreground font-normal", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), fS = { class: "flex items-center gap-2 justify-between" }, pS = { class: "flex flex-col gap-y-4 mt-4 sm:flex-row sm:gap-x-4 sm:gap-y-0" }, mS = /* @__PURE__ */ g({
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
		let n = e, i = t, a = kv(W(n, "class"), i);
		function o(e, t) {
			return t === -1 ? e.subtract({ years: 1 }) : e.add({ years: 1 });
		}
		return (e, t) => (P(), c(B(ob), O({
			"data-slot": "calendar",
			class: B($)("px-2 py-3", n.class)
		}, B(a)), {
			default: H(({ grid: e, weekDays: t }) => [m(B(SS), null, {
				default: H(() => [d("div", fS, [
					m(B(TS), { "prev-page": (e) => o(e, -1) }, {
						default: H(() => [m(B(L9))]),
						_: 1
					}, 8, ["prev-page"]),
					m(B(TS)),
					m(B(CS)),
					m(B(wS)),
					m(B(wS), { "next-page": (e) => o(e, 1) }, {
						default: H(() => [m(B(z9))]),
						_: 1
					}, 8, ["next-page"])
				])]),
				_: 1
			}), d("div", pS, [(P(!0), u(r, null, oe(e, (e) => (P(), c(B(_S), { key: e.value.toString() }, {
				default: H(() => [m(B(yS), null, {
					default: H(() => [m(B(bS), null, {
						default: H(() => [(P(!0), u(r, null, oe(t, (e) => (P(), c(B(xS), { key: e }, {
							default: H(() => [p(R(e), 1)]),
							_: 2
						}, 1024))), 128))]),
						_: 2
					}, 1024)]),
					_: 2
				}, 1024), m(B(vS), null, {
					default: H(() => [(P(!0), u(r, null, oe(e.rows, (t, n) => (P(), c(B(bS), {
						key: `weekDate-${n}`,
						class: "mt-2 w-full"
					}, {
						default: H(() => [(P(!0), u(r, null, oe(t, (t) => (P(), c(B(hS), {
							key: t.toString(),
							date: t
						}, {
							default: H(() => [m(B(gS), {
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
}), hS = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(sb), O({
			"data-slot": "calendar-cell",
			class: B($)("relative p-0 text-center text-sm focus-within:relative focus-within:z-20 [&:has([data-selected])]:rounded-md [&:has([data-selected])]:bg-accent", t.class)
		}, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), gS = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(cb), O({
			"data-slot": "calendar-cell-trigger",
			class: B($)(B(J9)({ variant: "ghost" }), "size-8 p-0 font-normal aria-selected:opacity-100 cursor-default", "[&[data-today]:not([data-selected])]:bg-accent [&[data-today]:not([data-selected])]:text-accent-foreground", "data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[selected]:opacity-100 data-[selected]:hover:bg-primary data-[selected]:hover:text-primary-foreground data-[selected]:focus:bg-primary data-[selected]:focus:text-primary-foreground", "data-[disabled]:text-muted-foreground data-[disabled]:opacity-50", "data-[unavailable]:text-destructive-foreground data-[unavailable]:line-through", "data-[outside-view]:text-muted-foreground", t.class)
		}, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), _S = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(lb), O({
			"data-slot": "calendar-grid",
			class: B($)("w-full border-collapse space-x-1", t.class)
		}, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), vS = /* @__PURE__ */ g({
	__name: "CalendarGridBody",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(ub), O({ "data-slot": "calendar-grid-body" }, t), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), yS = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(db), O({ "data-slot": "calendar-grid-head" }, t), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), bS = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(fb), O({
			"data-slot": "calendar-grid-row",
			class: B($)("h-8", t.class)
		}, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), xS = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(pb), O({
			"data-slot": "calendar-head-cell",
			class: B($)("text-muted-foreground rounded-md w-8 font-normal text-[0.8rem]", t.class)
		}, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), SS = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(mb), O({
			"data-slot": "calendar-header",
			class: B($)("flex justify-center pt-1 relative items-center w-full", t.class)
		}, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), CS = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(hb), O({
			"data-slot": "calendar-heading",
			class: B($)("text-sm font-medium", t.class)
		}, B(n)), {
			default: H(({ headingValue: t }) => [L(e.$slots, "default", { headingValue: t }, () => [p(R(t), 1)])]),
			_: 3
		}, 16, ["class"]));
	}
}), wS = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(gb), O({
			"data-slot": "calendar-next-button",
			class: B($)(B(J9)({ variant: "outline" }), "size-7 bg-transparent p-0 opacity-50 hover:opacity-100", t.class)
		}, B(n)), {
			default: H(() => [L(e.$slots, "default", {}, () => [m(B(F9), { class: "size-4" })])]),
			_: 3
		}, 16, ["class"]));
	}
}), TS = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(_b), O({
			"data-slot": "calendar-prev-button",
			class: B($)(B(J9)({ variant: "outline" }), "size-7 bg-transparent p-0 opacity-50 hover:opacity-100", t.class)
		}, B(n)), {
			default: H(() => [L(e.$slots, "default", {}, () => [m(B(P9), { class: "size-4" })])]),
			_: 3
		}, 16, ["class"]));
	}
}), ES = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(ce(t.tag || "div"), {
			"data-slot": "card",
			class: A(B($)("bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm", t.class))
		}, {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), DS = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("div", {
			"data-slot": "card-content",
			class: A(B($)("px-6", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), OS = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("p", {
			"data-slot": "card-description",
			class: A(B($)("text-muted-foreground text-sm", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), kS = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("div", {
			"data-slot": "card-footer",
			class: A(B($)("flex items-center px-6 [.border-t]:pt-6", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), AS = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("div", {
			"data-slot": "card-header",
			class: A(B($)("@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), jS = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("h3", {
			"data-slot": "card-title",
			class: A(B($)("leading-none font-semibold", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), MS = /* @__PURE__ */ g({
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
		let n = e, r = t, i = kv(W(n, "class"), r);
		return (e, t) => (P(), c(B(jb), O({ "data-slot": "checkbox" }, B(i), { class: B($)("peer border-input data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50", n.class) }), {
			default: H(() => [m(B(Mb), {
				"data-slot": "checkbox-indicator",
				class: "flex items-center justify-center text-current transition-none"
			}, {
				default: H(() => [L(e.$slots, "default", {}, () => [m(B(M9), { class: "size-3.5" })])]),
				_: 3
			})]),
			_: 3
		}, 16, ["class"]));
	}
}), NS = /* @__PURE__ */ g({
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
		let n = kv(e, t);
		return (e, t) => (P(), c(B(dy), O({ "data-slot": "collapsible" }, B(n)), {
			default: H(({ open: t }) => [L(e.$slots, "default", { open: t })]),
			_: 3
		}, 16));
	}
}), PS = /* @__PURE__ */ g({
	__name: "CollapsibleContent",
	props: {
		forceMount: { type: Boolean },
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(fy), O({ "data-slot": "collapsible-content" }, t), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), FS = /* @__PURE__ */ g({
	__name: "CollapsibleTrigger",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(py), O({ "data-slot": "collapsible-trigger" }, t), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), IS = /* @__PURE__ */ g({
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
		let n = kv(e, t);
		return (e, t) => (P(), c(B(E6), O({ "data-slot": "combobox" }, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), LS = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(D6), O({ "data-slot": "combobox-anchor" }, B(n), { class: B($)("w-[200px]", t.class) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), RS = /* @__PURE__ */ g({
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
		let t = e, n = W(t, "class");
		return (e, r) => (P(), c(B(M6), O({ "data-slot": "combobox-empty" }, B(n), { class: B($)("py-6 text-center text-sm", t.class) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), zS = /* @__PURE__ */ g({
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
		let t = e, n = W(t, "class");
		return (r, i) => (P(), c(B(F6), O({ "data-slot": "combobox-group" }, B(n), { class: B($)("overflow-hidden p-1 text-foreground", t.class) }), {
			default: H(() => [e.heading ? (P(), c(B(z6), {
				key: 0,
				class: "px-2 py-1.5 text-xs font-medium text-muted-foreground"
			}, {
				default: H(() => [p(R(e.heading), 1)]),
				_: 1
			})) : l("", !0), L(r.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), BS = {
	"data-slot": "command-input-wrapper",
	class: "flex h-9 items-center gap-2 border-b px-3"
}, VS = /* @__PURE__ */ g({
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
		let n = e, r = t, i = kv(W(n, "class"), r);
		return (e, t) => (P(), u("div", BS, [m(B(V9), { class: "size-4 shrink-0 opacity-50" }), m(B(I6), O({
			"data-slot": "command-input",
			class: B($)("placeholder:text-muted-foreground flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50", n.class)
		}, {
			...B(i),
			...e.$attrs
		}), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"])]));
	}
}), HS = /* @__PURE__ */ g({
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
		let n = e, r = t, i = kv(W(n, "class"), r);
		return (e, t) => (P(), c(B(L6), O({ "data-slot": "combobox-item" }, B(i), { class: B($)("data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", n.class) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), US = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(R6), O({ "data-slot": "combobox-item-indicator" }, B(n), { class: B($)("ml-auto", t.class) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), WS = /* @__PURE__ */ g({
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
		let n = e, r = t, i = kv(W(n, "class"), r);
		return (t, r) => e.portable ? (P(), c(B(B6), { key: 0 }, {
			default: H(() => [m(B(j6), O({ "data-slot": "combobox-list" }, B(i), { class: B($)("z-50 w-[200px] rounded-md border bg-popover text-popover-foreground origin-(--reka-combobox-content-transform-origin) overflow-hidden shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", n.class) }), {
				default: H(() => [L(t.$slots, "default")]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		})) : (P(), c(B(j6), O({
			key: 1,
			"data-slot": "combobox-list"
		}, B(i), { class: B($)("z-50 w-[200px] rounded-md border bg-popover text-popover-foreground origin-(--reka-combobox-content-transform-origin) overflow-hidden shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", n.class) }), {
			default: H(() => [L(t.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), GS = /* @__PURE__ */ g({
	__name: "Dialog",
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		modal: { type: Boolean },
		unmountOnHide: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = kv(e, t);
		return (e, t) => (P(), c(B(xy), O({ "data-slot": "dialog" }, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), KS = /* @__PURE__ */ g({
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
		let t = e, n = W(t, "class");
		return (e, r) => (P(), c(B(f2), O({ "data-slot": "dialog-overlay" }, B(n), { class: B($)("data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80", t.class) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), qS = /* @__PURE__ */ g({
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
		size: {},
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
		let n = C("portal:to", void 0), r = e, i = t, a = kv(W(r, "class"), i);
		return (e, t) => (P(), c(B(m2), { to: B(n) }, {
			default: H(() => [m(KS), m(B(l2), O({
				"data-slot": "dialog-content",
				"data-size": r.size || "default"
			}, B(a), { class: B($)("bg-background fixed top-[50%] left-[50%] z-50 grid w-full translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95", "data-[size=default]:max-w-[calc(100%-2rem)]  sm:data-[size=default]:max-w-lg", "data-[size=sm]:max-w-[calc(100%-2rem)] sm:data-[size=sm]:max-w-md", "data-[size=lg]:max-w-[calc(100%-2rem)] sm:data-[size=lg]:max-w-2xl", "data-[size=xl]:max-w-[calc(100%-2rem)] sm:data-[size=xl]:max-w-4xl", r.class) }), {
				default: H(() => [L(e.$slots, "default"), r.hideClose ? l("", !0) : (P(), c(B(Sy), {
					key: 0,
					class: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
				}, {
					default: H(() => [m(B(H9)), t[0] ||= d("span", { class: "sr-only" }, "Close", -1)]),
					_: 1
				}))]),
				_: 3
			}, 16, ["data-size", "class"])]),
			_: 3
		}, 8, ["to"]));
	}
}), JS = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(u2), O({ "data-slot": "dialog-description" }, B(n), { class: B($)("text-muted-foreground text-sm", t.class) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), YS = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("div", {
			"data-slot": "dialog-footer",
			class: A(B($)("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), XS = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("div", {
			"data-slot": "dialog-header",
			class: A(B($)("flex flex-col gap-2 text-center sm:text-left", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), ZS = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(h2), O({ "data-slot": "dialog-title" }, B(n), { class: B($)("text-lg leading-none font-semibold", t.class) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), QS = /* @__PURE__ */ g({
	__name: "DialogTrigger",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(g2), O({ "data-slot": "dialog-trigger" }, t), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), [$S, eC] = q("Command"), [tC, nC] = q("CommandGroup");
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
var [rC, iC] = q("DrawerRoot"), aC = /* @__PURE__ */ g({
	__name: "DropdownMenu",
	props: {
		defaultOpen: { type: Boolean },
		open: { type: Boolean },
		dir: {},
		modal: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = kv(e, t);
		return (e, t) => (P(), c(B(w8), O({ "data-slot": "dropdown-menu" }, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), oC = /* @__PURE__ */ g({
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
		let n = e, r = t, i = C("portal:to", void 0), a = kv(W(n, "class"), r);
		return (e, t) => (P(), c(B(O8), { to: B(i) }, {
			default: H(() => [m(B(T8), O({ "data-slot": "dropdown-menu-content" }, B(a), { class: B($)("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--reka-dropdown-menu-content-available-height) min-w-[8rem] origin-(--reka-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md", n.class) }), {
				default: H(() => [L(e.$slots, "default")]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}, 8, ["to"]));
	}
}), sC = /* @__PURE__ */ g({
	__name: "DropdownMenuGroup",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(E8), O({ "data-slot": "dropdown-menu-group" }, t), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), cC = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "inset", "variant", "class"));
		return (r, i) => (P(), c(B(D8), O({
			"data-slot": "dropdown-menu-item",
			"data-inset": e.inset ? "" : void 0,
			"data-variant": e.variant
		}, B(n), { class: B($)("focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive-foreground data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/40 data-[variant=destructive]:focus:text-destructive-foreground data-[variant=destructive]:*:[svg]:!text-destructive-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", t.class) }), {
			default: H(() => [L(r.$slots, "default")]),
			_: 3
		}, 16, [
			"data-inset",
			"data-variant",
			"class"
		]));
	}
}), lC = /* @__PURE__ */ g({
	__name: "DropdownMenuTrigger",
	props: {
		disabled: { type: Boolean },
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = Ov(e);
		return (e, n) => (P(), c(B(k8), O({ "data-slot": "dropdown-menu-trigger" }, B(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), uC = Symbol.for("zenith:form-item");
function dC() {
	let e = C(Ae), t = C(uC);
	if (!e) throw Error("useFormField should be used within <FormField>");
	let { name: n } = e, r = t, i = {
		valid: Re(n),
		isDirty: Ie(n),
		isTouched: Le(n),
		error: Pe(n)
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
var fC = /* @__PURE__ */ g({
	__name: "FormControl",
	setup(e) {
		let { error: t, formItemId: n, formDescriptionId: r, formMessageId: i } = dC();
		return (e, a) => (P(), c(B(oy), {
			id: B(n),
			"data-slot": "form-control",
			"aria-describedby": B(t) ? `${B(r)} ${B(i)}` : `${B(r)}`,
			"aria-invalid": !!B(t)
		}, {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 8, [
			"id",
			"aria-describedby",
			"aria-invalid"
		]));
	}
}), pC = ["id"], mC = /* @__PURE__ */ g({
	__name: "FormDescription",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e, { formDescriptionId: n } = dC();
		return (e, r) => (P(), u("p", {
			id: B(n),
			"data-slot": "form-description",
			class: A(B($)("text-muted-foreground text-sm", t.class))
		}, [L(e.$slots, "default")], 10, pC));
	}
}), hC = /* @__PURE__ */ g({
	__name: "FormItem",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e, n = Yv();
		return ae(uC, n), (e, n) => (P(), u("div", {
			"data-slot": "form-item",
			class: A(B($)("grid gap-2", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), gC = /* @__PURE__ */ g({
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
		let t = e, n = W(t, "class");
		return (e, r) => (P(), c(B(Eb), O({ "data-slot": "label" }, B(n), { class: B($)("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", t.class) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), _C = /* @__PURE__ */ g({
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
		let t = e, { error: n, formItemId: r } = dC();
		return (e, i) => (P(), c(B(gC), {
			"data-slot": "form-label",
			"data-error": !!B(n),
			class: A(B($)("data-[error=true]:text-destructive", t.class)),
			for: B(r)
		}, {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 8, [
			"data-error",
			"class",
			"for"
		]));
	}
}), vC = /* @__PURE__ */ g({
	__name: "FormMessage",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e, { name: n, formMessageId: r } = dC();
		return (e, i) => (P(), c(B(Oe), {
			id: B(r),
			"data-slot": "form-message",
			as: "p",
			name: z(B(n)),
			class: A(B($)("text-destructive text-sm", t.class))
		}, null, 8, [
			"id",
			"name",
			"class"
		]));
	}
}), yC = ke, bC = /* @__PURE__ */ g({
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
		let n = e, r = qt(n, "modelValue", t, {
			passive: !0,
			defaultValue: n.defaultValue
		});
		return (e, t) => we((P(), u("input", {
			"onUpdate:modelValue": t[0] ||= (e) => w(r) ? r.value = e : null,
			"data-slot": "input",
			class: A(B($)("file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]", "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", n.class))
		}, null, 2)), [[ve, B(r)]]);
	}
}), xC = /* @__PURE__ */ g({
	__name: "Popover",
	props: {
		defaultOpen: { type: Boolean },
		open: { type: Boolean },
		modal: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = kv(e, t);
		return (e, t) => (P(), c(B(p8), O({ "data-slot": "popover" }, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), SC = /* @__PURE__ */ g({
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
		let n = e, r = t, i = kv(W(n, "class"), r);
		return (e, t) => (P(), c(B(v8), null, {
			default: H(() => [m(B(_8), O({ "data-slot": "popover-content" }, {
				...B(i),
				...e.$attrs
			}, { class: B($)("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 rounded-md border p-4 shadow-md origin-(--reka-popover-content-transform-origin) outline-hidden", n.class) }), {
				default: H(() => [L(e.$slots, "default")]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}));
	}
}), CC = /* @__PURE__ */ g({
	__name: "PopoverTrigger",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(y8), O({ "data-slot": "popover-trigger" }, t), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), wC = /* @__PURE__ */ g({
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
		let n = kv(e, t);
		return (e, t) => (P(), c(B(jx), O({ "data-slot": "select" }, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), TC = /* @__PURE__ */ g({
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
		let n = e, r = t, i = kv(W(n, "class"), r);
		return (t, r) => (P(), c(B(e5), null, {
			default: H(() => [m(B(Ux), O({ "data-slot": "select-content" }, {
				...B(i),
				...t.$attrs
			}, { class: B($)("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--reka-select-content-available-height) min-w-[8rem] overflow-x-hidden overflow-y-auto rounded-md border shadow-md", e.position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", n.class) }), {
				default: H(() => [
					L(t.$slots, "top"),
					m(B(jC)),
					m(B(o5), { class: A(B($)("p-1", e.position === "popper" && "h-[var(--reka-select-trigger-height)] w-full min-w-[var(--reka-select-trigger-width)] scroll-my-1")) }, {
						default: H(() => [L(t.$slots, "default")]),
						_: 3
					}, 8, ["class"]),
					m(B(AC)),
					L(t.$slots, "bottom")
				]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}));
	}
}), EC = /* @__PURE__ */ g({
	__name: "SelectGroup",
	props: {
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(Kx), O({ "data-slot": "select-group" }, t), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), DC = { class: "absolute right-2 flex size-3.5 items-center justify-center" }, OC = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(Xx), O({ "data-slot": "select-item" }, B(n), { class: B($)("focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", t.class) }), {
			default: H(() => [d("span", DC, [m(B(Zx), null, {
				default: H(() => [m(B(M9), { class: "size-4" })]),
				_: 1
			})]), m(B(Qx), null, {
				default: H(() => [L(e.$slots, "default")]),
				_: 3
			})]),
			_: 3
		}, 16, ["class"]));
	}
}), kC = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B($x), {
			"data-slot": "select-label",
			class: A(B($)("px-2 py-1.5 text-sm font-medium", t.class))
		}, {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
}), AC = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(n5), O({ "data-slot": "select-scroll-down-button" }, B(n), { class: B($)("flex cursor-default items-center justify-center py-1", t.class) }), {
			default: H(() => [L(e.$slots, "default", {}, () => [m(B(N9), { class: "size-4" })])]),
			_: 3
		}, 16, ["class"]));
	}
}), jC = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(r5), O({ "data-slot": "select-scroll-up-button" }, B(n), { class: B($)("flex cursor-default items-center justify-center py-1", t.class) }), {
			default: H(() => [L(e.$slots, "default", {}, () => [m(B(I9), { class: "size-4" })])]),
			_: 3
		}, 16, ["class"]));
	}
}), MC = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class", "size"));
		return (r, i) => (P(), c(B(i5), O({
			"data-slot": "select-trigger",
			"data-size": e.size
		}, B(n), { class: B($)("border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-10 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", t.class) }), {
			default: H(() => [L(r.$slots, "default"), m(B(qx), { "as-child": "" }, {
				default: H(() => [m(B(N9), { class: "size-4 opacity-50" })]),
				_: 1
			})]),
			_: 3
		}, 16, ["data-size", "class"]));
	}
}), NC = /* @__PURE__ */ g({
	__name: "SelectValue",
	props: {
		placeholder: {},
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(a5), O({ "data-slot": "select-value" }, t), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), PC = /* @__PURE__ */ g({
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
		let t = e, n = W(t, "class");
		return (e, r) => (P(), c(B(c5), O({ "data-slot": "separator-root" }, B(n), { class: B($)("bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px", t.class) }), null, 16, ["class"]));
	}
}), FC = /* @__PURE__ */ g({
	__name: "Sheet",
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		modal: { type: Boolean },
		unmountOnHide: { type: Boolean }
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = kv(e, t);
		return (e, t) => (P(), c(B(xy), O({ "data-slot": "sheet" }, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), IC = /* @__PURE__ */ g({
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
		let t = e, n = W(t, "class");
		return (e, r) => (P(), c(B(f2), O({
			"data-slot": "sheet-overlay",
			class: B($)("data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80", t.class)
		}, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), LC = /* @__PURE__ */ g({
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
		let n = e, r = t, i = kv(W(n, "class", "side"), r);
		return (t, r) => (P(), c(B(m2), null, {
			default: H(() => [m(IC), m(B(l2), O({
				"data-slot": "sheet-content",
				class: B($)("bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500", e.side === "right" && "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm", e.side === "left" && "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm", e.side === "top" && "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b", e.side === "bottom" && "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t", n.class)
			}, {
				...B(i),
				...t.$attrs
			}), {
				default: H(() => [L(t.$slots, "default"), m(B(Sy), { class: "ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none" }, {
					default: H(() => [m(B(H9), { class: "size-4" }), r[0] ||= d("span", { class: "sr-only" }, "Close", -1)]),
					_: 1
				})]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}));
	}
}), RC = /* @__PURE__ */ g({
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
		let t = e, n = W(t, "class");
		return (e, r) => (P(), c(B(u2), O({
			"data-slot": "sheet-description",
			class: B($)("text-muted-foreground text-sm", t.class)
		}, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), zC = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("div", {
			"data-slot": "sheet-header",
			class: A(B($)("flex flex-col gap-1.5 p-4", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), BC = /* @__PURE__ */ g({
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
		let t = e, n = W(t, "class");
		return (e, r) => (P(), c(B(h2), O({
			"data-slot": "sheet-title",
			class: B($)("text-foreground font-semibold", t.class)
		}, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), VC = "16rem", HC = "18rem", UC = "3rem", [WC, GC] = q("Sidebar"), KC = { class: "flex h-full w-full flex-col" }, qC = [
	"data-state",
	"data-collapsible",
	"data-variant",
	"data-side"
], JC = {
	"data-sidebar": "sidebar",
	class: "bg-sidebar group-data-[variant=floating]:border-sidebar-border flex h-full w-full flex-col group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:shadow-sm"
}, YC = /* @__PURE__ */ g({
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
		let t = e, { isMobile: n, state: r, openMobile: i, setOpenMobile: a } = WC();
		return (o, s) => e.collapsible === "none" ? (P(), u("div", O({
			key: 0,
			"data-slot": "sidebar",
			class: B($)("bg-sidebar text-sidebar-foreground flex h-full w-(--sidebar-width) flex-col", t.class)
		}, o.$attrs), [L(o.$slots, "default")], 16)) : B(n) ? (P(), c(B(FC), O({
			key: 1,
			open: B(i)
		}, o.$attrs, { "onUpdate:open": B(a) }), {
			default: H(() => [m(B(LC), {
				"data-sidebar": "sidebar",
				"data-slot": "sidebar",
				"data-mobile": "true",
				side: e.side,
				class: "bg-sidebar text-sidebar-foreground w-(--sidebar-width) p-0 [&>button]:hidden",
				style: te({ "--sidebar-width": B(HC) })
			}, {
				default: H(() => [m(zC, { class: "sr-only" }, {
					default: H(() => [m(BC, null, {
						default: H(() => [...s[0] ||= [p("Sidebar", -1)]]),
						_: 1
					}), m(RC, null, {
						default: H(() => [...s[1] ||= [p("Displays the mobile sidebar.", -1)]]),
						_: 1
					})]),
					_: 1
				}), d("div", KC, [L(o.$slots, "default")])]),
				_: 3
			}, 8, ["side", "style"])]),
			_: 3
		}, 16, ["open", "onUpdate:open"])) : (P(), u("div", {
			key: 2,
			class: "group peer text-sidebar-foreground hidden md:block",
			"data-slot": "sidebar",
			"data-state": B(r),
			"data-collapsible": B(r) === "collapsed" ? e.collapsible : "",
			"data-variant": e.variant,
			"data-side": e.side
		}, [d("div", { class: A(B($)("relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear", "group-data-[collapsible=offcanvas]:w-0", "group-data-[side=right]:rotate-180", e.variant === "floating" || e.variant === "inset" ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)")) }, null, 2), d("div", O({ class: B($)("fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex", e.side === "left" ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]" : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]", e.variant === "floating" || e.variant === "inset" ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l", t.class) }, o.$attrs), [d("div", JC, [L(o.$slots, "default")])], 16)], 8, qC));
	}
}), XC = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("div", {
			"data-slot": "sidebar-content",
			"data-sidebar": "content",
			class: A(B($)("flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), ZC = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("div", {
			"data-slot": "sidebar-group",
			"data-sidebar": "group",
			class: A(B($)("relative flex w-full min-w-0 flex-col p-2", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), QC = /* @__PURE__ */ g({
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
		return (n, r) => (P(), c(B(Y), {
			"data-slot": "sidebar-group-label",
			"data-sidebar": "group-label",
			as: e.as,
			"as-child": e.asChild,
			class: A(B($)("text-sidebar-foreground/70 ring-sidebar-ring flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium outline-hidden transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0", t.class))
		}, {
			default: H(() => [L(n.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"class"
		]));
	}
}), $C = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("div", {
			"data-slot": "sidebar-header",
			"data-sidebar": "header",
			class: A(B($)("flex flex-col gap-2 p-2", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), ew = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("main", {
			"data-slot": "sidebar-inset",
			class: A(B($)("bg-background relative flex w-full flex-1 flex-col", "md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), tw = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("ul", {
			"data-slot": "sidebar-menu",
			"data-sidebar": "menu",
			class: A(B($)("flex w-full min-w-0 flex-col gap-1", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), nw = /* @__PURE__ */ g({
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
		return (n, r) => (P(), c(B(Y), O({
			"data-slot": "sidebar-menu-button",
			"data-sidebar": "menu-button",
			"data-size": e.size,
			"data-active": e.isActive,
			class: B($)(B(sw)({
				variant: e.variant,
				size: e.size
			}), t.class),
			as: e.as,
			"as-child": e.asChild
		}, n.$attrs), {
			default: H(() => [L(n.$slots, "default")]),
			_: 3
		}, 16, [
			"data-size",
			"data-active",
			"class",
			"as",
			"as-child"
		]));
	}
}), rw = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("li", {
			"data-slot": "sidebar-menu-item",
			"data-sidebar": "menu-item",
			class: A(B($)("group/menu-item relative", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), iw = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("div", {
			"data-slot": "skeleton",
			class: A(B($)("animate-pulse rounded-md bg-primary/10", t.class))
		}, null, 2));
	}
}), aw = /* @__PURE__ */ g({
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
		let t = e, n = Jt().smaller("md"), r = I(!1), i = _e(e, "open");
		function a(e) {
			i.value = e;
		}
		function o(e) {
			r.value = e;
		}
		function l() {
			return n.value ? o(!r.value) : a(!i.value);
		}
		return GC({
			state: s(() => i.value ? "expanded" : "collapsed"),
			open: i,
			setOpen: a,
			isMobile: n,
			openMobile: r,
			setOpenMobile: o,
			toggleSidebar: l
		}), (e, n) => (P(), c(B(z5), { "delay-duration": 0 }, {
			default: H(() => [d("div", O({
				"data-slot": "sidebar-wrapper",
				style: {
					"--sidebar-width": B(VC),
					"--sidebar-width-icon": B(UC)
				},
				class: B($)("group/sidebar-wrapper has-data-[variant=inset]:bg-sidebar flex min-h-svh w-full", t.class)
			}, e.$attrs), [L(e.$slots, "default")], 16)]),
			_: 3
		}));
	}
}), ow = /* @__PURE__ */ g({
	__name: "SidebarTrigger",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		let t = e, { toggleSidebar: n } = WC();
		return (e, r) => (P(), c(B(q9), {
			"data-sidebar": "trigger",
			"data-slot": "sidebar-trigger",
			variant: "ghost",
			size: "icon",
			class: A(B($)("h-7 w-7", t.class)),
			onClick: B(n)
		}, {
			default: H(() => [m(B(B9)), r[0] ||= d("span", { class: "sr-only" }, "Toggle Sidebar", -1)]),
			_: 1
		}, 8, ["class", "onClick"]));
	}
}), sw = G9("peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-hidden ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-data-[sidebar=menu-action]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0", {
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
}), cw = 1, lw = new class {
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
		let { message: t, ...n } = e, r = typeof e.id == "number" || e.id && e.id?.length > 0 ? e.id : cw++, i = this.toasts.find((e) => e.id === r), a = e.dismissible === void 0 || e.dismissible;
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
			if (a = ["resolve", e], T(e)) i = !1, this.create({
				id: n,
				type: "default",
				message: e
			});
			else if (dw(e) && !e.ok) {
				i = !1;
				let r = typeof t.error == "function" ? await t.error(`HTTP error! status: ${e.status}`) : t.error, a = typeof t.description == "function" ? await t.description(`HTTP error! status: ${e.status}`) : t.description, o = typeof r == "object" && !T(r) ? r : {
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
				let r = typeof t.error == "function" ? await t.error(e) : t.error, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !T(r) ? r : {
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
				let r = typeof t.success == "function" ? await t.success(e) : t.success, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !T(r) ? r : {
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
				let r = typeof t.error == "function" ? await t.error(e) : t.error, a = typeof t.description == "function" ? await t.description(e) : t.description, o = typeof r == "object" && !T(r) ? r : {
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
		let n = t?.id || cw++, r = this.toasts.find((e) => e.id === n), i = t?.dismissible === void 0 || t.dismissible;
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
function uw(e, t) {
	let n = t?.id || cw++;
	return lw.create({
		message: e,
		id: n,
		type: "default",
		...t
	}), n;
}
var dw = (e) => e && typeof e == "object" && "ok" in e && typeof e.ok == "boolean" && "status" in e && typeof e.status == "number";
Object.assign(uw, {
	success: lw.success,
	info: lw.info,
	warning: lw.warning,
	error: lw.error,
	custom: lw.custom,
	message: lw.message,
	promise: lw.promise,
	dismiss: lw.dismiss,
	loading: lw.loading
}, {
	getHistory: () => lw.toasts,
	getToasts: () => lw.getActiveToasts()
});
var fw = /* @__PURE__ */ g({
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
		let n = e, r = t, i = kv(W(n, "class"), r);
		return (e, t) => (P(), c(B(b5), O({ "data-slot": "switch" }, B(i), { class: B($)("peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50", n.class) }), {
			default: H(() => [m(B(x5), {
				"data-slot": "switch-thumb",
				class: A(B($)("bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"))
			}, {
				default: H(() => [L(e.$slots, "thumb")]),
				_: 3
			}, 8, ["class"])]),
			_: 3
		}, 16, ["class"]));
	}
}), pw = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("div", {
			"data-slot": "table-container",
			class: A(B($)("relative w-full overflow-auto", t.wrapperClass))
		}, [d("table", {
			"data-slot": "table",
			class: A(B($)("w-full caption-bottom text-sm", t.class))
		}, [L(e.$slots, "default")], 2)], 2));
	}
}), mw = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("tbody", {
			"data-slot": "table-body",
			class: A(B($)("[&_tr:last-child]:border-0", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), hw = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("td", {
			"data-slot": "table-cell",
			class: A(B($)("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), gw = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("tr", {
			"data-slot": "table-row",
			class: A(B($)("hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), _w = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("th", {
			"data-slot": "table-head",
			class: A(B($)("text-muted-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap ", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), vw = /* @__PURE__ */ g({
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
		return (e, n) => (P(), u("thead", {
			"data-slot": "table-header",
			class: A(B($)("[&_tr]:border-b", t.class))
		}, [L(e.$slots, "default")], 2));
	}
}), yw = /* @__PURE__ */ g({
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
		let n = e, r = t, i = kv(W(n, "class"), r);
		return (e, t) => (P(), c(B(w5), O({ "data-slot": "tabs" }, B(i), { class: B($)("flex flex-col gap-2", n.class) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), bw = /* @__PURE__ */ g({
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
		let t = e, n = W(t, "class");
		return (e, r) => (P(), c(B(D5), O({
			"data-slot": "tabs-content",
			class: B($)("flex-1 outline-none", t.class)
		}, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), xw = /* @__PURE__ */ g({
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
		let t = e, n = W(t, "class");
		return (e, r) => (P(), c(B(O5), O({ "data-slot": "tabs-list" }, B(n), { class: B($)("bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]", t.class) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), Sw = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(k5), O({ "data-slot": "tabs-trigger" }, B(n), { class: B($)("data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", t.class) }), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), Cw = /* @__PURE__ */ g({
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
		let n = e, r = qt(n, "modelValue", t, {
			passive: !0,
			defaultValue: n.defaultValue
		});
		return (e, t) => we((P(), u("textarea", {
			"onUpdate:modelValue": t[0] ||= (e) => w(r) ? r.value = e : null,
			"data-slot": "textarea",
			class: A(B($)("border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", n.class))
		}, null, 2)), [[ve, B(r)]]);
	}
}), ww = /* @__PURE__ */ g({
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
		let n = kv(e, t);
		return (e, t) => (P(), c(B(U5), O({ "data-slot": "tooltip" }, B(n)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Tw = /* @__PURE__ */ g({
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
		let n = e, r = t, i = kv(W(n, "class"), r);
		return (e, t) => (P(), c(B(q5), null, {
			default: H(() => [m(B(K5), O({ "data-slot": "tooltip-content" }, {
				...B(i),
				...e.$attrs
			}, { class: B($)("bg-primary text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit rounded-md px-3 py-1.5 text-xs text-balance", n.class) }), {
				default: H(() => [L(e.$slots, "default"), m(B(I5), { class: "bg-primary fill-primary z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]" })]),
				_: 3
			}, 16, ["class"])]),
			_: 3
		}));
	}
}), Ew = /* @__PURE__ */ g({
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
		return (e, n) => (P(), c(B(z5), j(b(t)), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Dw = /* @__PURE__ */ g({
	__name: "TooltipTrigger",
	props: {
		reference: {},
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = e;
		return (e, n) => (P(), c(B(J5), O({ "data-slot": "tooltip-trigger" }, t), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Ow = /* @__PURE__ */ g({
	inheritAttrs: !1,
	__name: "ClientOnly",
	setup(e) {
		let t = I(!1);
		return M(() => {
			t.value = !0;
		}), (e, n) => t.value ? L(e.$slots, "default", {}, void 0, void 0, 0) : L(e.$slots, "fallback", {}, void 0, void 0, 1);
	}
}), kw = /^[a-z0-9]+(-[a-z0-9]+)*$/, Aw = (e, t, n, r = "") => {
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
		return t && !jw(a) ? null : a;
	}
	let a = i[0], o = a.split("-");
	if (o.length > 1) {
		let e = {
			provider: r,
			prefix: o.shift(),
			name: o.join("-")
		};
		return t && !jw(e) ? null : e;
	}
	if (n && r === "") {
		let e = {
			provider: r,
			prefix: "",
			name: a
		};
		return t && !jw(e, n) ? null : e;
	}
	return null;
}, jw = (e, t) => e ? !!((t && e.prefix === "" || e.prefix) && e.name) : !1;
function Mw(e, t) {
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
var Nw = Object.freeze({
	left: 0,
	top: 0,
	width: 16,
	height: 16
}), Pw = Object.freeze({
	rotate: 0,
	vFlip: !1,
	hFlip: !1
}), Fw = Object.freeze({
	...Nw,
	...Pw
}), Iw = Object.freeze({
	...Fw,
	body: "",
	hidden: !1
});
function Lw(e, t) {
	let n = {};
	!e.hFlip != !t.hFlip && (n.hFlip = !0), !e.vFlip != !t.vFlip && (n.vFlip = !0);
	let r = ((e.rotate || 0) + (t.rotate || 0)) % 4;
	return r && (n.rotate = r), n;
}
function Rw(e, t) {
	let n = Lw(e, t);
	for (let r in Iw) r in Pw ? r in e && !(r in n) && (n[r] = Pw[r]) : r in t ? n[r] = t[r] : r in e && (n[r] = e[r]);
	return n;
}
function zw(e, t, n) {
	let r = e.icons, i = e.aliases || Object.create(null), a = {};
	function o(e) {
		a = Rw(r[e] || i[e], a);
	}
	return o(t), n.forEach(o), Rw(e, a);
}
function Bw(e, t) {
	let n = [];
	if (typeof e != "object" || typeof e.icons != "object") return n;
	e.not_found instanceof Array && e.not_found.forEach((e) => {
		t(e, null), n.push(e);
	});
	let r = Mw(e);
	for (let i in r) {
		let a = r[i];
		a && (t(i, zw(e, i, a)), n.push(i));
	}
	return n;
}
var Vw = {
	provider: "",
	aliases: {},
	not_found: {},
	...Nw
};
function Hw(e, t) {
	for (let n in t) if (n in e && typeof e[n] != typeof t[n]) return !1;
	return !0;
}
function Uw(e) {
	if (typeof e != "object" || !e) return null;
	let t = e;
	if (typeof t.prefix != "string" || !e.icons || typeof e.icons != "object" || !Hw(e, Vw)) return null;
	let n = t.icons;
	for (let e in n) {
		let t = n[e];
		if (!e || typeof t.body != "string" || !Hw(t, Iw)) return null;
	}
	let r = t.aliases || Object.create(null);
	for (let e in r) {
		let t = r[e], i = t.parent;
		if (!e || typeof i != "string" || !n[i] && !r[i] || !Hw(t, Iw)) return null;
	}
	return t;
}
var Ww = Object.create(null);
function Gw(e, t) {
	return {
		provider: e,
		prefix: t,
		icons: Object.create(null),
		missing: /* @__PURE__ */ new Set()
	};
}
function Kw(e, t) {
	let n = Ww[e] || (Ww[e] = Object.create(null));
	return n[t] || (n[t] = Gw(e, t));
}
function qw(e, t) {
	return Uw(t) ? Bw(t, (t, n) => {
		n ? e.icons[t] = n : e.missing.add(t);
	}) : [];
}
function Jw(e, t, n) {
	try {
		if (typeof n.body == "string") return e.icons[t] = { ...n }, !0;
	} catch {}
	return !1;
}
var Yw = !1;
function Xw(e) {
	return typeof e == "boolean" && (Yw = e), Yw;
}
function Zw(e) {
	let t = typeof e == "string" ? Aw(e, !0, Yw) : e;
	if (t) {
		let e = Kw(t.provider, t.prefix), n = t.name;
		return e.icons[n] || (e.missing.has(n) ? null : void 0);
	}
}
function Qw(e, t) {
	let n = Aw(e, !0, Yw);
	if (!n) return !1;
	let r = Kw(n.provider, n.prefix);
	return t ? Jw(r, n.name, t) : (r.missing.add(n.name), !0);
}
function $w(e, t) {
	if (typeof e != "object") return !1;
	if (typeof t != "string" && (t = e.provider || ""), Yw && !t && !e.prefix) {
		let t = !1;
		return Uw(e) && (e.prefix = "", Bw(e, (e, n) => {
			Qw(e, n) && (t = !0);
		})), t;
	}
	let n = e.prefix;
	return jw({
		prefix: n,
		name: "a"
	}) ? !!qw(Kw(t, n), e) : !1;
}
function eT(e) {
	return !!Zw(e);
}
var tT = Object.freeze({
	width: null,
	height: null
}), nT = Object.freeze({
	...tT,
	...Pw
}), rT = /(-?[0-9.]*[0-9]+[0-9.]*)/g, iT = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function aT(e, t, n) {
	if (t === 1) return e;
	if (n ||= 100, typeof e == "number") return Math.ceil(e * t * n) / n;
	if (typeof e != "string") return e;
	let r = e.split(rT);
	if (r === null || !r.length) return e;
	let i = [], a = r.shift(), o = iT.test(a);
	for (;;) {
		if (o) {
			let e = parseFloat(a);
			isNaN(e) ? i.push(a) : i.push(Math.ceil(e * t * n) / n);
		} else i.push(a);
		if (a = r.shift(), a === void 0) return i.join("");
		o = !o;
	}
}
function oT(e, t = "defs") {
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
function sT(e, t) {
	return e ? "<defs>" + e + "</defs>" + t : t;
}
function cT(e, t, n) {
	let r = oT(e);
	return sT(r.defs, t + r.content + n);
}
var lT = (e) => e === "unset" || e === "undefined" || e === "none";
function uT(e, t) {
	let n = {
		...Fw,
		...e
	}, r = {
		...nT,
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
		o % 2 == 1 && (i.left !== i.top && (s = i.left, i.left = i.top, i.top = s), i.width !== i.height && (s = i.width, i.width = i.height, i.height = s)), t.length && (a = cT(a, "<g transform=\"" + t.join(" ") + "\">", "</g>"));
	});
	let o = r.width, s = r.height, c = i.width, l = i.height, u, d;
	o === null ? (d = s === null ? "1em" : s === "auto" ? l : s, u = aT(d, c / l)) : (u = o === "auto" ? c : o, d = s === null ? aT(u, l / c) : s === "auto" ? l : s);
	let f = {}, p = (e, t) => {
		lT(t) || (f[e] = t.toString());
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
var dT = /\sid="(\S+)"/g, fT = /* @__PURE__ */ new Map();
function pT(e) {
	e = e.replace(/[0-9]+$/, "") || "a";
	let t = fT.get(e) || 0;
	return fT.set(e, t + 1), t ? `${e}${t}` : e;
}
function mT(e) {
	let t = [], n;
	for (; n = dT.exec(e);) t.push(n[1]);
	if (!t.length) return e;
	let r = "suffix" + (Math.random() * 16777216 | Date.now()).toString(16);
	return t.forEach((t) => {
		let n = pT(t), i = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		e = e.replace(RegExp("([#;\"])(" + i + ")([\")]|\\.[a-z])", "g"), "$1" + n + r + "$3");
	}), e = e.replace(new RegExp(r, "g"), ""), e;
}
var hT = Object.create(null);
function gT(e, t) {
	hT[e] = t;
}
function _T(e) {
	return hT[e] || hT[""];
}
function vT(e) {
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
var yT = Object.create(null);
yT[""] = vT({ resources: ["https://api.iconify.design", "https://api2.iconify.design"] });
function bT(e, t) {
	let n = vT(t);
	return n !== null && (yT[e] = n, !0);
}
function xT(e) {
	return yT[e];
}
var ST = (() => {
	let e;
	try {
		if (e = fetch, typeof e == "function") return e;
	} catch {}
})();
function CT(e, t) {
	let n = xT(e);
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
function wT(e) {
	return e === 404;
}
var TT = (e, t, n) => {
	let r = [], i = CT(e, t), a = "icons", o = {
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
function ET(e) {
	if (typeof e == "string") {
		let t = xT(e);
		if (t) return t.path;
	}
	return "/";
}
var DT = {
	prepare: TT,
	send: (e, t, n) => {
		if (!ST) {
			n("abort", 424);
			return;
		}
		let r = ET(t.provider);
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
		ST(e + r).then((e) => {
			let t = e.status;
			if (t !== 200) setTimeout(() => {
				n(wT(t) ? "abort" : "next", t);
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
function OT(e, t) {
	e.forEach((e) => {
		let n = e.loaderCallbacks;
		n && (e.loaderCallbacks = n.filter((e) => e.id !== t));
	});
}
function kT(e) {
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
			}), a.pending.length !== o && (n || OT([e], t.id), t.callback(a.loaded.slice(0), a.missing.slice(0), a.pending.slice(0), t.abort));
		});
	}));
}
var AT = 0;
function jT(e, t, n) {
	let r = AT++, i = OT.bind(null, n, r);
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
function MT(e) {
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
		let i = e.provider, a = e.prefix, o = e.name, s = n[i] || (n[i] = Object.create(null)), c = s[a] || (s[a] = Kw(i, a)), l;
		l = o in c.icons ? t.loaded : a === "" || c.missing.has(o) ? t.missing : t.pending;
		let u = {
			provider: i,
			prefix: a,
			name: o
		};
		l.push(u);
	}), t;
}
function NT(e, t = !0, n = !1) {
	let r = [];
	return e.forEach((e) => {
		let i = typeof e == "string" ? Aw(e, t, n) : e;
		i && r.push(i);
	}), r;
}
var PT = {
	resources: [],
	index: 0,
	timeout: 2e3,
	rotate: 750,
	random: !1,
	dataAfterTimeout: !1
};
function FT(e, t, n, r) {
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
function IT(e) {
	let t = {
		...PT,
		...e
	}, n = [];
	function r() {
		n = n.filter((e) => e().status === "pending");
	}
	function i(e, i, a) {
		let o = FT(t, e, i, (e, t) => {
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
function LT() {}
var RT = Object.create(null);
function zT(e) {
	if (!RT[e]) {
		let t = xT(e);
		if (!t) return;
		RT[e] = {
			config: t,
			redundancy: IT(t)
		};
	}
	return RT[e];
}
function BT(e, t, n) {
	let r, i;
	if (typeof e == "string") {
		let t = _T(e);
		if (!t) return n(void 0, 424), LT;
		i = t.send;
		let a = zT(e);
		a && (r = a.redundancy);
	} else {
		let t = vT(e);
		if (t) {
			r = IT(t);
			let n = _T(e.resources ? e.resources[0] : "");
			n && (i = n.send);
		}
	}
	return !r || !i ? (n(void 0, 424), LT) : r.query(t, i, n)().abort;
}
function VT() {}
function HT(e) {
	e.iconsLoaderFlag || (e.iconsLoaderFlag = !0, setTimeout(() => {
		e.iconsLoaderFlag = !1, kT(e);
	}));
}
function UT(e) {
	let t = [], n = [];
	return e.forEach((e) => {
		(e.match(kw) ? t : n).push(e);
	}), {
		valid: t,
		invalid: n
	};
}
function WT(e, t, n) {
	function r() {
		let n = e.pendingIcons;
		t.forEach((t) => {
			n && n.delete(t), e.icons[t] || e.missing.add(t);
		});
	}
	if (n && typeof n == "object") try {
		if (!qw(e, n).length) {
			r();
			return;
		}
	} catch (e) {
		console.error(e);
	}
	r(), HT(e);
}
function GT(e, t) {
	e instanceof Promise ? e.then((e) => {
		t(e);
	}).catch(() => {
		t(null);
	}) : t(e);
}
function KT(e, t) {
	e.iconsToLoad = e.iconsToLoad ? e.iconsToLoad.concat(t).sort() : t, e.iconsQueueFlag || (e.iconsQueueFlag = !0, setTimeout(() => {
		e.iconsQueueFlag = !1;
		let { provider: t, prefix: n } = e, r = e.iconsToLoad;
		if (delete e.iconsToLoad, !r || !r.length) return;
		let i = e.loadIcon;
		if (e.loadIcons && (r.length > 1 || !i)) {
			GT(e.loadIcons(r, n, t), (t) => {
				WT(e, r, t);
			});
			return;
		}
		if (i) {
			r.forEach((r) => {
				GT(i(r, n, t), (t) => {
					WT(e, [r], t ? {
						prefix: n,
						icons: { [r]: t }
					} : null);
				});
			});
			return;
		}
		let { valid: a, invalid: o } = UT(r);
		if (o.length && WT(e, o, null), !a.length) return;
		let s = n.match(kw) ? _T(t) : null;
		s ? s.prepare(t, n, a).forEach((n) => {
			BT(t, n, (t) => {
				WT(e, n.icons, t);
			});
		}) : WT(e, a, null);
	}));
}
var qT = (e, t) => {
	let n = MT(NT(e, !0, Xw()));
	if (!n.pending.length) {
		let e = !0;
		return t && setTimeout(() => {
			e && t(n.loaded, n.missing, n.pending, VT);
		}), () => {
			e = !1;
		};
	}
	let r = Object.create(null), i = [], a, o;
	return n.pending.forEach((e) => {
		let { provider: t, prefix: n } = e;
		if (n === o && t === a) return;
		a = t, o = n, i.push(Kw(t, n));
		let s = r[t] || (r[t] = Object.create(null));
		s[n] || (s[n] = []);
	}), n.pending.forEach((e) => {
		let { provider: t, prefix: n, name: i } = e, a = Kw(t, n), o = a.pendingIcons ||= /* @__PURE__ */ new Set();
		o.has(i) || (o.add(i), r[t][n].push(i));
	}), i.forEach((e) => {
		let t = r[e.provider][e.prefix];
		t.length && KT(e, t);
	}), t ? jT(t, n, i) : VT;
};
function JT(e, t) {
	let n = { ...e };
	for (let e in t) {
		let r = t[e], i = typeof r;
		e in tT ? (r === null || r && (i === "string" || i === "number")) && (n[e] = r) : i === typeof n[e] && (n[e] = e === "rotate" ? r % 4 : r);
	}
	return n;
}
var YT = /[\s,]+/;
function XT(e, t) {
	t.split(YT).forEach((t) => {
		switch (t.trim()) {
			case "horizontal":
				e.hFlip = !0;
				break;
			case "vertical": e.vFlip = !0;
		}
	});
}
function ZT(e, t = 0) {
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
function QT(e, t) {
	let n = e.indexOf("xlink:") === -1 ? "" : " xmlns:xlink=\"http://www.w3.org/1999/xlink\"";
	for (let e in t) n += " " + e + "=\"" + t[e] + "\"";
	return "<svg xmlns=\"http://www.w3.org/2000/svg\"" + n + ">" + e + "</svg>";
}
function $T(e) {
	return e.replace(/"/g, "'").replace(/%/g, "%25").replace(/#/g, "%23").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/\s+/g, " ").replace(/:/g, "%3A").replace(/\//g, "%2F");
}
function eE(e) {
	return "data:image/svg+xml," + $T(e);
}
function tE(e) {
	return "url(\"" + eE(e) + "\")";
}
var nE = {
	...nT,
	inline: !1
}, rE = {
	xmlns: "http://www.w3.org/2000/svg",
	"xmlns:xlink": "http://www.w3.org/1999/xlink",
	"aria-hidden": !0,
	role: "img"
}, iE = { display: "inline-block" }, aE = { backgroundColor: "currentColor" }, oE = { backgroundColor: "transparent" }, sE = {
	Image: "var(--svg)",
	Repeat: "no-repeat",
	Size: "100% 100%"
}, cE = {
	webkitMask: aE,
	mask: aE,
	background: oE
};
for (let e in cE) {
	let t = cE[e];
	for (let n in sE) t[e + n] = sE[n];
}
var lE = {};
["horizontal", "vertical"].forEach((e) => {
	let t = e.slice(0, 1) + "Flip";
	lE[e + "-flip"] = t, lE[e.slice(0, 1) + "-flip"] = t, lE[e + "Flip"] = t;
});
function uE(e) {
	return e + (e.match(/^[-0-9.]+$/) ? "px" : "");
}
var dE = (e, t) => {
	let n = JT(nE, t), r = { ...rE }, i = t.mode || "svg", a = {}, o = t.style, s = typeof o == "object" && !(o instanceof Array) ? o : {};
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
				typeof i == "string" ? n[e] = ZT(i) : typeof i == "number" && (n[e] = i);
				break;
			case "ariaHidden":
			case "aria-hidden":
				i !== !0 && i !== "true" && delete r["aria-hidden"];
				break;
			default: {
				let t = lE[e];
				t ? (i === !0 || i === "true" || i === 1) && (n[t] = !0) : nE[e] === void 0 && (r[e] = i);
			}
		}
	}
	typeof t.flip == "string" && XT(n, t.flip);
	let c = uT(e, n), l = c.attributes;
	if (n.inline && (a.verticalAlign = "-0.125em"), i === "svg") return r.style = {
		...a,
		...s
	}, Object.assign(r, l), r.innerHTML = mT(c.body), x("svg", r);
	let { body: u, width: d, height: f } = e, p = i === "mask" || i !== "bg" && u.indexOf("currentColor") !== -1, m = QT(u, {
		...l,
		width: d + "",
		height: f + ""
	});
	return r.style = {
		...a,
		"--svg": tE(m),
		width: uE(l.width),
		height: uE(l.height),
		...iE,
		...p ? aE : oE,
		...s
	}, x("span", r);
};
if (Xw(!0), gT("", DT), typeof document < "u" && typeof window < "u") {
	let e = window;
	if (e.IconifyPreload !== void 0) {
		let t = e.IconifyPreload, n = "Invalid IconifyPreload syntax.";
		typeof t == "object" && t && (t instanceof Array ? t : [t]).forEach((e) => {
			try {
				(typeof e != "object" || !e || e instanceof Array || typeof e.icons != "object" || typeof e.prefix != "string" || !$w(e)) && console.error(n);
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
				bT(e, r) || console.error(n);
			} catch {
				console.error(n);
			}
		}
	}
}
var fE = {
	...Fw,
	body: ""
}, pE = g((e, { emit: t }) => {
	let n = I(null);
	function r() {
		n.value &&= (n.value.abort?.(), null);
	}
	let i = I(!!e.ssr), a = I(""), o = ue(null);
	function s() {
		let i = e.icon;
		if (typeof i == "object" && i && typeof i.body == "string") return a.value = "", { data: i };
		let o;
		if (typeof i != "string" || (o = Aw(i, !1, !0)) === null) return null;
		let s = Zw(o);
		if (!s) {
			let e = n.value;
			return e && e.name === i || (s === null ? n.value = { name: i } : n.value = {
				name: i,
				abort: qT([o], c)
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
	return i.value ? c() : M(() => {
		i.value = !0, c();
	}), V(() => e.icon, c), re(r), () => {
		let t = o.value;
		if (!t) return dE(fE, e);
		let n = e;
		return t.classes && (n = {
			...e,
			class: t.classes.join(" ")
		}), dE({
			...Fw,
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
}), mE = /* @__PURE__ */ g({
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
		let t, n, r = e, i = s(() => {
			let e = r.icon || r.name;
			return e ? typeof e == "string" && e.includes(":") ? e : typeof e == "string" && !e.includes(":") ? `lucide:${bh(e)}` : e : "lucide:circle";
		});
		async function a() {
			if (!eT(i.value)) return new Promise((e) => {
				qT([i.value], () => e());
			});
		}
		return [t, n] = Ce(() => a()), await t, n(), V(i, a), (t, n) => (P(), c(B(pE), {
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
}), hE = mE, gE = {
	key: 1,
	class: "text-sm"
}, _E = /* @__PURE__ */ g({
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
		let n = se("RouterLink"), r = e, i = _e(e, "loading"), a = t;
		async function o() {
			i.value = !0;
			let [e] = await $try(() => r.handler());
			e && console.error(e), i.value = !1;
		}
		function l(e) {
			if (!r.href) {
				if (r.handler) return o();
				a("click", e);
			}
		}
		let d = s(() => r.to ? n : r.href ? "a" : "button");
		return (t, n) => (P(), c(q9, O(t.$attrs, {
			disabled: e.disabled || i.value,
			as: d.value,
			href: e.to ? e.to : e.href,
			to: e.to,
			type: e.type,
			onClick: l
		}), {
			default: H(() => [i.value ? (P(), c(hE, {
				key: 0,
				name: "Loader2",
				class: "animate-spin"
			})) : e.label ? (P(), u("span", gE, R(e.label), 1)) : L(t.$slots, "default", {}, void 0, void 0, 2)]),
			_: 3
		}, 16, [
			"disabled",
			"as",
			"href",
			"to",
			"type"
		]));
	}
}), vE = ["data-size"], yE = { class: "flex relative" }, bE = {
	key: 1,
	class: "text-sm text-muted-foreground"
}, xE = /* @__PURE__ */ g({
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
		let [t, n] = _e(e, "modelValue");
		return (r, i) => (P(), u("div", {
			"data-size": e.size,
			class: "group/field"
		}, [
			e.label && e.variant !== "horizontal" ? (P(), c(gC, {
				key: 0,
				class: A(["mb-4", e.labelClass])
			}, {
				default: H(() => [p(R(e.label), 1)]),
				_: 1
			}, 8, ["class"])) : l("", !0),
			d("div", yE, [
				e.label && e.variant === "horizontal" ? (P(), c(gC, {
					key: 0,
					class: A(["h-10 flex items-center border px-2 rounded-l bg-secondary text-xs", e.labelClass])
				}, {
					default: H(() => [p(R(e.label), 1)]),
					_: 1
				}, 8, ["class"])) : l("", !0),
				L(r.$slots, "prepend"),
				m(B(bC), {
					id: e.id,
					"model-value": B(t),
					type: e.type,
					placeholder: e.placeholder,
					disabled: e.disabled,
					autocomplete: e.autocomplete,
					readonly: e.readonly,
					autofocus: e.autofocus,
					class: A(B($)(e.label && e.variant === "horizontal" ? "rounded-l-none flex-1" : "", e.inputClass, "group-data-[size=default]/field:h-10", "group-data-[size=sm]/field:h-9 group-data-[size=sm]/field:text-sm", "read-only:bg-muted read-only:text-muted-foreground")),
					"onUpdate:modelValue": i[0] ||= (e) => !B(n).lazy && (t.value = e),
					onChange: i[1] ||= (e) => B(n).lazy && (t.value = e.target.value)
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
				e.clearable && B(t) ? (P(), u("button", {
					key: 1,
					class: "absolute right-2 top-1/2 -translate-y-1/2",
					onClick: i[2] ||= (e) => t.value = ""
				}, [m(mE, { name: "x" })])) : l("", !0),
				L(r.$slots, "append")
			]),
			e.hint ? (P(), u("p", bE, R(e.hint), 1)) : l("", !0)
		], 8, vE));
	}
}), SE = { class: "space-y-4" }, CE = { class: "relative w-full h-48 rounded-md overflow-hidden cursor-crosshair" }, wE = { class: "space-y-2" }, TE = { class: "relative h-3 rounded-md overflow-hidden cursor-pointer" }, EE = /* @__PURE__ */ g({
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
		let { hsl: t } = dn(_e(e, "modelValue"));
		function n(e, t, n) {
			return Math.ceil(Math.min(n, Math.max(t, e)));
		}
		let r = s(() => t.value?.h || 0), i = s(() => t.value?.s || 100), a = s(() => t.value?.l || 50), o = s(() => {
			let e = i.value / 100, t = a.value / 100, n = t + e * Math.min(t, 1 - t);
			return n === 0 ? 0 : 2 * (1 - t / n) * 100;
		}), c = s(() => {
			let e = i.value / 100, t = a.value / 100;
			return (t + e * Math.min(t, 1 - t)) * 100;
		});
		function l(e) {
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
		return (e, t) => (P(), u("div", SE, [d("div", CE, [d("div", {
			class: "absolute inset-0",
			style: te({ background: `linear-gradient(to right, #fff, hsl(${r.value}, 100%, 50%))` })
		}, null, 4), d("div", {
			class: "absolute inset-0",
			style: { background: "linear-gradient(to bottom, transparent, #000)" },
			onClick: l
		}, [d("div", {
			class: "absolute w-4 h-4 border-2 border-white rounded-full shadow-lg -translate-x-1/2 -translate-y-1/2 pointer-events-none",
			style: te({
				left: `${o.value}%`,
				top: `${100 - c.value}%`
			})
		}, null, 4)])]), d("div", wE, [t[0] ||= d("label", { class: "text-sm font-medium mb-2 block" }, "Hue", -1), d("div", TE, [d("div", {
			class: "absolute inset-0",
			style: { background: "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)" },
			onClick: f
		}, [d("div", {
			class: "absolute w-1 h-full bg-white shadow-lg -translate-x-1/2 pointer-events-none",
			style: te({ left: `${r.value / 360 * 100}%` })
		}, null, 4)])])])]));
	}
}), DE = { class: "space-y-4" }, OE = { class: "space-y-2" }, kE = { class: "flex items-center justify-between" }, AE = ["onClick"], jE = {
	key: 0,
	class: "flex items-center gap-2 mt-2"
}, ME = { class: "text-xs" }, NE = { class: "space-y-2" }, PE = { class: "grid grid-cols-10 gap-2" }, FE = ["onClick"], IE = [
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
], LE = /* @__PURE__ */ g({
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
			default: () => IE
		}
	}, {
		modelValue: { type: String },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = e, n = I(!1), i = _e(e, "modelValue"), a = on(i), { hex: o, rgb: f, rgba: p, hsl: h, oklch: g } = dn(i), _ = s({
			get() {
				return a.value === "hex" ? o.value : a.value === "rgba" && p.value ? `rgba(${p.value.r}, ${p.value.g}, ${p.value.b}, ${p.value.a})` : a.value === "rgb" && f.value ? `rgb(${f.value.r}, ${f.value.g}, ${f.value.b})` : a.value === "hsl" && h.value ? `hsl(${h.value.h}, ${h.value.s}%, ${h.value.l}%)` : a.value === "oklch" && g.value ? `oklch(${g.value.l} ${g.value.c} ${g.value.h})` : "";
			},
			set(e) {
				e && (i.value = e);
			}
		});
		V(a, (e) => {
			e === "hex" ? _.value = o.value : e === "rgb" && f.value ? _.value = `rgb(${f.value.r}, ${f.value.g}, ${f.value.b})` : e === "rgba" && p.value ? _.value = `rgba(${p.value.r}, ${p.value.g}, ${p.value.b}, ${p.value.a})` : e === "hsl" && h.value ? _.value = `hsl(${h.value.h}, ${h.value.s}%, ${h.value.l}%)` : e === "oklch" && g.value && (_.value = `oklch(${g.value.l} ${g.value.c} ${g.value.h})`);
		});
		function v(e) {
			if (!p.value) return;
			let t = Math.max(0, Math.min(1, Number(e)));
			i.value = `rgba(${p.value.r}, ${p.value.g}, ${p.value.b}, ${t})`;
		}
		return (o, s) => (P(), c(B(xC), {
			open: n.value,
			"onUpdate:open": s[4] ||= (e) => n.value = e
		}, {
			default: H(() => [m(B(CC), { "as-child": "" }, {
				default: H(() => [L(o.$slots, "activator", {
					color: i.value,
					open: n.value
				}, () => [m(xE, {
					modelValue: i.value,
					"onUpdate:modelValue": s[0] ||= (e) => i.value = e,
					label: e.label,
					variant: e.variant,
					placeholder: e.placeholder,
					readonly: e.readonly,
					class: A([t.class, "cursor-pointer"]),
					"input-class": "text-left rounded-l-none"
				}, {
					prepend: H(() => [d("div", {
						class: "size-10 border rounded-l shrink-0",
						style: te({ backgroundColor: i.value })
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
			}), m(B(SC), {
				class: "w-72 p-4",
				align: "start"
			}, {
				default: H(() => [d("div", DE, [
					m(EE, {
						modelValue: i.value,
						"onUpdate:modelValue": s[1] ||= (e) => i.value = e
					}, null, 8, ["modelValue"]),
					d("div", OE, [
						d("div", kE, [(P(), u(r, null, oe([
							"hex",
							"rgb",
							"rgba",
							"hsl",
							"oklch"
						], (e) => d("button", {
							key: e,
							type: "button",
							class: A(["text-xs px-2 py-1 rounded font-medium uppercase", B(a) === e ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/80"]),
							onClick: (t) => a.value = e
						}, R(e), 11, AE)), 64))]),
						m(B(bC), {
							"model-value": _.value,
							class: A([{ uppercase: B(a) === "hex" }, "font-mono"]),
							placeholder: B(a) === "hex" ? "#000000" : B(a) === "rgb" ? "rgb(0, 0, 0)" : B(a) === "rgba" ? "rgba(0, 0, 0, 1)" : B(a) === "hsl" ? "hsl(0, 0%, 0%)" : "oklch(0 0 0)",
							onChange: s[2] ||= (e) => {
								_.value = e.target.value;
							}
						}, null, 8, [
							"model-value",
							"class",
							"placeholder"
						]),
						B(a) === "rgba" && B(p) && B(p) ? (P(), u("div", jE, [d("label", ME, R(o.$t("Opacity")), 1), m(B(bC), {
							type: "number",
							min: "0",
							max: "1",
							step: "0.01",
							"model-value": B(p).a,
							class: "w-16 font-mono",
							onChange: s[3] ||= (e) => v(e.target.value)
						}, null, 8, ["model-value"])])) : l("", !0)
					]),
					d("div", NE, [s[5] ||= d("label", { class: "text-sm font-medium mb-2 block" }, "Presets", -1), d("div", PE, [(P(!0), u(r, null, oe(e.presets, (e) => (P(), u("button", {
						key: e,
						type: "button",
						class: "w-6 h-6 rounded border border-border hover:scale-110 transition-transform",
						style: te({ backgroundColor: e }),
						onClick: () => {
							i.value = e;
						}
					}, null, 12, FE))), 128))])])
				])]),
				_: 1
			})]),
			_: 3
		}, 8, ["open"]));
	}
}), RE = _E, zE = class e {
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
}, BE = tt.proxy(zE), VE = { class: "flex" }, HE = {
	key: 0,
	class: "flex items-center gap-2"
}, UE = { class: "text-sm" }, WE = {
	key: 1,
	class: "flex flex-col"
}, GE = { class: "border-b p-2" }, KE = {
	key: 1,
	class: "flex flex-col"
}, qE = {
	key: 0,
	class: "text-xs text-muted-foreground white-space-normal break-words mt-0.5"
}, JE = { class: "flex space-x-2 p-2 border-t justify-end" }, YE = /* @__PURE__ */ g({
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
		let t = e, n = _e(e, "modelValue"), i = I(""), a = s(() => h.value.map((e) => ({
			label: _(e),
			value: v(e),
			description: y(e),
			color: b(e)
		}))), o = s(() => {
			let e = i.value.trim().toLowerCase();
			return e ? a.value.filter((t) => {
				let n = String(t.label || "").toLowerCase(), r = String(t.description || "").toLowerCase();
				return n.includes(e) || r.includes(e);
			}) : a.value;
		}), h = _e(e, "options"), g = s(() => t.multiple ? a.value.filter((e) => n.value?.includes(e.value)) : a.value.find((e) => e.value === n.value) || null);
		function _(e) {
			return Hr(e, t.labelKey) || e;
		}
		function v(e) {
			return Hr(e, t.valueKey) || e;
		}
		function y(e) {
			return t.descriptionKey ? Hr(e, t.descriptionKey) : null;
		}
		function b(e) {
			return t.colorKey ? Hr(e, t.colorKey) : null;
		}
		function x(e) {
			return t.fetchKey ? Hr(e, t.fetchKey) : e;
		}
		async function S() {
			if (!t.fetch) return;
			let [e, n] = await $o.try(t.fetch, t.fetchOptions);
			e ? BE.error("Select fetch error:", e) : h.value = x(n);
		}
		function C() {
			n.value = o.value.map((e) => e.value);
		}
		function w() {
			n.value = [];
		}
		return M(() => {
			!h.value.length && t.fetch && S();
		}), V(() => t.showSearchInput, (e) => {
			e || (i.value = "");
		}), (t, a) => (P(), u("div", null, [e.label && e.variant !== "horizontal" ? (P(), c(gC, {
			key: 0,
			class: A(["text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 block mb-4", e.labelClass])
		}, {
			default: H(() => [p(R(e.label), 1)]),
			_: 1
		}, 8, ["class"])) : l("", !0), d("div", VE, [e.variant === "horizontal" ? (P(), c(gC, {
			key: 0,
			class: A(["h-10 flex items-center border px-2 rounded-l bg-secondary text-xs", e.labelClass])
		}, {
			default: H(() => [p(R(e.label), 1)]),
			_: 1
		}, 8, ["class"])) : l("", !0), m(B(wC), {
			id: e.id,
			modelValue: n.value,
			"onUpdate:modelValue": a[5] ||= (e) => n.value = e,
			disabled: e.disabled,
			multiple: e.multiple
		}, {
			default: H(() => [m(B(MC), { class: A(B($)(e.variant === "horizontal" ? "rounded-l-none flex-1" : "w-full", t.$attrs.class)) }, {
				default: H(() => [e.multiple && n.value?.length > 2 ? (P(), u("div", HE, [d("span", UE, R(n.value.length) + " selected", 1)])) : g.value && !Array.isArray(g.value) ? (P(), u("div", WE, [d("span", null, R(g.value.label), 1)])) : (P(), c(B(NC), {
					key: 2,
					placeholder: e.placeholder
				}, null, 8, ["placeholder"]))]),
				_: 1
			}, 8, ["class"]), m(B(TC), { class: "max-h-92" }, f({
				default: H(() => [m(B(EC), null, {
					default: H(() => [
						o.value.length ? l("", !0) : (P(), c(B(kC), { key: 0 }, {
							default: H(() => [p(R(t.$t("No items")), 1)]),
							_: 1
						})),
						e.clearable && !e.multiple ? (P(), c(B(OC), {
							key: 1,
							value: null,
							onClick: a[4] ||= (t) => n.value = e.multiple ? [] : null
						}, {
							default: H(() => [p(R(t.$t("None")), 1)]),
							_: 1
						})) : l("", !0),
						(P(!0), u(r, null, oe(o.value, (t) => (P(), c(B(OC), {
							key: t.value,
							value: t.value
						}, {
							default: H(() => [e.badge ? (P(), u("div", {
								key: 0,
								class: "px-2 py-1 rounded-md text-xs font-medium",
								style: te({
									backgroundColor: t.color || "#3b82f6",
									color: "white"
								})
							}, R(t.label), 5)) : l("", !0), e.badge ? l("", !0) : (P(), u("div", KE, [d("span", null, R(t.label), 1), e.descriptionKey ? (P(), u("span", qE, R(t.description), 1)) : l("", !0)]))]),
							_: 2
						}, 1032, ["value"]))), 128))
					]),
					_: 1
				})]),
				_: 2
			}, [e.showSearchInput ? {
				name: "top",
				fn: H(() => [d("div", GE, [m(B(bC), {
					modelValue: i.value,
					"onUpdate:modelValue": a[0] ||= (e) => i.value = e,
					placeholder: t.$t("Search"),
					class: "h-9",
					onKeydown: [a[1] ||= Te(De(() => {}, ["stop"]), ["enter"]), a[2] ||= De(() => {}, ["stop"])],
					onClick: a[3] ||= De(() => {}, ["stop"])
				}, null, 8, ["modelValue", "placeholder"])])]),
				key: "0"
			} : void 0, e.multiple ? {
				name: "bottom",
				fn: H(() => [d("div", JE, [m(RE, {
					variant: "outline",
					size: "sm",
					disabled: h.value.length === n.value?.length,
					onClick: C
				}, {
					default: H(() => [p(R(t.$t("All")), 1)]),
					_: 1
				}, 8, ["disabled"]), e.clearable ? (P(), c(RE, {
					key: 0,
					variant: "outline",
					size: "sm",
					disabled: n.value?.length === 0,
					onClick: w
				}, {
					default: H(() => [p(R(t.$t("Clear")), 1)]),
					_: 1
				}, 8, ["disabled"])) : l("", !0)])]),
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
}), XE = {
	key: 0,
	class: "p-3 border-t"
}, ZE = { class: "flex items-center gap-2" }, QE = { class: "flex-1" }, $E = { class: "text-sm font-medium" }, eD = { class: "flex-1" }, tD = { class: "text-sm font-medium" }, nD = /* @__PURE__ */ g({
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
		let t = e, n = _e(e, "modelValue"), r = I(!1), i = I("00"), a = I("00"), o = s(() => n.value ? t.mode === "datetime" ? Cm(n.value, "yyyy-MM-dd HH:mm") : Cm(n.value, "yyyy-MM-dd") : t.placeholder || $t("Select date"));
		function f() {
			if (!n.value) return;
			let e = new Date(n.value);
			e.setHours(parseInt(i.value) || 0), e.setMinutes(parseInt(a.value) || 0), e.setSeconds(0), e.setMilliseconds(0), n.value = e;
		}
		function h(e) {
			e.stopPropagation(), n.value = null, i.value = "00", a.value = "00";
		}
		let g = s({
			get() {
				return n.value ? U_(new Date(n.value), w_()) : void 0;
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
		return (s, _) => (P(), c(B(xC), {
			open: r.value,
			"onUpdate:open": _[4] ||= (e) => r.value = e
		}, {
			default: H(() => [m(B(CC), { "as-child": "" }, {
				default: H(() => [m(B(q9), {
					variant: "outline",
					class: A(B($)("w-full justify-start text-left font-normal !h-10", !n.value && "text-muted-foreground", t.class)),
					disabled: e.disabled
				}, {
					default: H(() => [
						m(hE, {
							name: "calendar",
							class: "mr-2 h-4 w-4"
						}),
						p(" " + R(o.value) + " ", 1),
						e.clearable && n.value ? (P(), c(hE, {
							key: 0,
							name: "x",
							class: "ml-auto h-4 w-4 opacity-50 hover:opacity-100",
							onClick: h
						})) : l("", !0)
					]),
					_: 1
				}, 8, ["class", "disabled"])]),
				_: 1
			}), m(B(SC), { class: "min-w-[320px] w-auto p-0" }, {
				default: H(() => [m(B(mS), {
					modelValue: g.value,
					"onUpdate:modelValue": _[0] ||= (e) => g.value = e
				}, null, 8, ["modelValue"]), e.mode === "datetime" ? (P(), u("div", XE, [d("div", ZE, [d("div", QE, [d("label", $E, R(s.$t("Hours")), 1), m(B(bC), {
					modelValue: i.value,
					"onUpdate:modelValue": _[1] ||= (e) => i.value = e,
					type: "number",
					min: "0",
					max: "23",
					class: "mt-1",
					onInput: f
				}, null, 8, ["modelValue"])]), d("div", eD, [d("label", tD, R(s.$t("Minutes")), 1), m(B(bC), {
					modelValue: a.value,
					"onUpdate:modelValue": _[2] ||= (e) => a.value = e,
					type: "number",
					min: "0",
					max: "59",
					class: "mt-1",
					onInput: f
				}, null, 8, ["modelValue"])])]), m(B(q9), {
					variant: "default",
					size: "sm",
					class: "w-full mt-3",
					onClick: _[3] ||= (e) => r.value = !1
				}, {
					default: H(() => [p(R(s.$t("Done")), 1)]),
					_: 1
				})])) : l("", !0)]),
				_: 1
			})]),
			_: 1
		}, 8, ["open"]));
	}
}), rD = /* @__PURE__ */ g({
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
		return (t, n) => (P(), c(B(yC), { name: e.name }, {
			default: H(({ componentField: n }) => [m(B(hC), null, {
				default: H(() => [
					m(B(_C), null, {
						default: H(() => [p(R(e.label), 1)]),
						_: 1
					}),
					m(B(fC), null, {
						default: H(() => [m(Cw, O({
							class: "min-h-20",
							rows: e.rows
						}, {
							...t.$attrs,
							...n
						}), null, 16, ["rows"])]),
						_: 2
					}, 1024),
					e.hint ? (P(), c(B(mC), { key: 0 }, {
						default: H(() => [p(R(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(vC))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), iD = /* @__PURE__ */ g({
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
		let t = _e(e, "options");
		return (n, r) => (P(), c(B(yC), {
			name: e.name,
			disabled: e.disabled,
			readonly: e.readonly
		}, {
			default: H(({ componentField: i }) => [m(hC, null, {
				default: H(() => [
					m(_C, null, {
						default: H(() => [p(R(e.label), 1)]),
						_: 1
					}),
					m(YE, O({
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
					e.hint ? (P(), c(mC, { key: 0 }, {
						default: H(() => [p(R(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(vC)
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
}), aD = /* @__PURE__ */ g({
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
		let t = e, n = Ov(W(t, "class"));
		return (e, r) => (P(), c(B(V6), O({ "data-slot": "combobox-trigger" }, B(n), {
			class: B($)("", t.class),
			tabindex: "0"
		}), {
			default: H(() => [L(e.$slots, "default")]),
			_: 3
		}, 16, ["class"]));
	}
}), oD = {
	key: 0,
	class: "flex items-center gap-2 text-left"
}, sD = {
	key: 0,
	class: "flex-shrink-0"
}, cD = { class: "flex flex-col items-start flex-1" }, lD = {
	key: 0,
	class: "text-sm text-muted-foreground white-space-normal break-words truncate max-w-sm"
}, uD = { key: 1 }, dD = { class: "ml-2 flex items-center space-x-2" }, fD = { class: "relative w-full items-center" }, pD = {
	key: 0,
	class: "flex-shrink-0 mr-2"
}, mD = { class: "flex flex-col items-start flex-1" }, hD = {
	key: 0,
	class: "text-sm text-muted-foreground"
}, gD = /* @__PURE__ */ g({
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
		let t = e, { setValue: n, value: i } = Ne(t.name), a = _e(e, "options"), o = _e(e, "loading"), f = _e(e, "search"), h = s(() => a.value.map((e) => t.serialize(e)).map((e) => ({
			label: v(e),
			description: y(e),
			avatar: b(e),
			value: _(e),
			initials: x(e)
		}))), g = s(() => {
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
			return t.valueKey ? typeof t.valueKey == "function" ? t.valueKey(e) : Hr(e, t.valueKey, e) : e;
		}
		function v(e) {
			return t.labelKey ? typeof t.labelKey == "function" ? t.labelKey(e) : Hr(e, t.labelKey, e) : null;
		}
		function y(e) {
			return t.descriptionKey ? typeof t.descriptionKey == "function" ? t.descriptionKey(e) : Hr(e, t.descriptionKey, null) : null;
		}
		function b(e) {
			return t.avatarKey ? typeof t.avatarKey == "function" ? t.avatarKey(e) : Hr(e, t.avatarKey, null) : null;
		}
		function x(e) {
			let t = v(e);
			return t ? String(t).charAt(0).toUpperCase() : "A";
		}
		function S(e) {
			if (!e) {
				n(null);
				return;
			}
			let r = a.value.map((e) => t.serialize(e)).find((t) => _(t) === e.value);
			n(r ? _(r) : null);
		}
		async function C() {
			if (!t.fetchOption || !i.value) return;
			o.value = !0;
			let [e, r] = await Yo(() => typeof t.fetchOption == "string" ? $o.get(t.fetchOption.replace(":value", i.value), { method: "GET" }) : t.fetchOption(i.value));
			if (e) {
				console.error("Failed to load selected option:", e), o.value = !1;
				return;
			}
			let a = t.serialize(r);
			n(_(a)), o.value = !1;
		}
		async function w() {
			o.value = !0, await C();
			let e = {
				...t.fetchQuery,
				search: f.value
			}, [n, r] = await $o.try(t.fetch, {
				method: "GET",
				query: e
			});
			if (n) {
				console.error("Failed to load options:", n), a.value = [], o.value = !1;
				return;
			}
			let i = r?.items || r;
			a.value = i.map((e) => t.serialize(e)), setTimeout(() => {
				o.value = !1;
			}, 500);
		}
		if (t.fetch && jt(f, w, {
			immediate: !0,
			debounce: 1e3
		}), t.initialOption && n(_(t.serialize(t.initialOption))), !t.fetch && !t.initialOption && i.value) {
			let e = h.value.find((e) => e.value === i.value);
			e && S(e);
		}
		return (n, i) => (P(), c(B(yC), { name: t.name }, {
			default: H(() => [m(B(hC), { class: "flex flex-col" }, {
				default: H(() => [
					e.label ? (P(), c(B(_C), { key: 0 }, {
						default: H(() => [p(R(e.label), 1)]),
						_: 1
					})) : l("", !0),
					m(B(IS), {
						"ignore-filter": !!e.fetch,
						disabled: e.disabled,
						by: e.valueKey
					}, {
						default: H(() => [m(B(LS), { "as-child": "" }, {
							default: H(() => [m(aD, { "as-child": "" }, {
								default: H(() => [m(B(q9), {
									variant: "outline",
									class: "justify-between w-full h-auto min-h-10 bg-trasnparent",
									disabled: e.disabled
								}, {
									default: H(() => [g.value ? (P(), u("div", oD, [e.avatarKey ? (P(), u("div", sD, [L(n.$slots, "avatar", { option: g.value }, () => [m(B(rS), { class: "size-6" }, {
										default: H(() => [g.value.avatar ? (P(), c(aS, {
											key: 0,
											src: g.value.avatar,
											alt: g.value.label
										}, null, 8, ["src", "alt"])) : l("", !0), m(iS, null, {
											default: H(() => [p(R(g.value.initials), 1)]),
											_: 1
										})]),
										_: 1
									})])])) : l("", !0), d("div", cD, [L(n.$slots, "label", { option: g.value }, () => [p(R(g.value.label), 1)]), e.descriptionKey ? (P(), u("div", lD, [L(n.$slots, "description", { option: g.value }, () => [p(R(g.value.description || "-"), 1)])])) : l("", !0)])])) : (P(), u("div", uD, R(e.placeholder), 1)), d("div", dD, [o.value ? (P(), c(hE, {
										key: 0,
										name: "Loader2",
										class: "animate-spin"
									})) : l("", !0), m(B(R9), { class: "size-4 shrink-0 opacity-50" })])]),
									_: 3
								}, 8, ["disabled"])]),
								_: 3
							})]),
							_: 3
						}), m(B(WS), O({
							align: "start",
							class: "w-md"
						}, e.listAttrs), {
							default: H(() => [
								d("div", fD, [m(B(VS), {
									modelValue: f.value,
									"onUpdate:modelValue": i[0] ||= (e) => f.value = e,
									disabled: e.disabled
								}, null, 8, ["modelValue", "disabled"])]),
								m(B(RS), { class: "px-6" }, {
									default: H(() => [p(R(n.$t("No results")), 1)]),
									_: 1
								}),
								m(B(zS), { class: "max-h-60 overflow-y-auto" }, {
									default: H(() => [e.clearable ? (P(), u(r, { key: 0 }, [m(B(HS), {
										value: null,
										onClick: i[1] ||= (e) => S(null)
									}, {
										default: H(() => [p(R(n.$t("Clear")), 1)]),
										_: 1
									}), m(PC)], 64)) : l("", !0), (P(!0), u(r, null, oe(h.value, (t) => (P(), c(B(HS), {
										key: t.value,
										value: t.value,
										onClick: (e) => S(t)
									}, {
										default: H(() => [
											e.avatarKey ? (P(), u("div", pD, [L(n.$slots, "avatar", { option: t }, () => [m(B(rS), { class: "size-6" }, {
												default: H(() => [t.avatar ? (P(), c(aS, {
													key: 0,
													src: t.avatar,
													alt: t.label
												}, null, 8, ["src", "alt"])) : l("", !0), m(iS, null, {
													default: H(() => [p(R(t.initials), 1)]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1024)])])) : l("", !0),
											d("div", mD, [L(n.$slots, "label", { option: t }, () => [p(R(t.label), 1)]), e.descriptionKey ? (P(), u("div", hD, [L(n.$slots, "description", { option: t }, () => [p(R(t.description || "-"), 1)])])) : l("", !0)]),
											m(B(US), null, {
												default: H(() => [m(B(M9), { class: A(B($)("ml-auto h-4 w-4")) }, null, 8, ["class"])]),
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
					e.hint ? (P(), c(B(mC), { key: 1 }, {
						default: H(() => [p(R(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(vC))
				]),
				_: 3
			})]),
			_: 3
		}, 8, ["name"]));
	}
}), _D = { class: "space-y-2" }, vD = /* @__PURE__ */ g({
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
		return (t, n) => (P(), c(B(yC), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: H(({ value: t, handleChange: n }) => [m(B(hC), { class: "rounded-lg border p-4 flex items-center justify-between gap-x-4" }, {
				default: H(() => [d("div", _D, [
					m(B(_C), null, {
						default: H(() => [p(R(e.label), 1)]),
						_: 1
					}),
					e.hint ? (P(), c(B(mC), { key: 0 }, {
						default: H(() => [p(R(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(vC))
				]), m(B(fC), null, {
					default: H(() => [m(fw, {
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
}), yD = ["src", "alt"], bD = ["src", "alt"], xD = /* @__PURE__ */ g({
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
		return (t, n) => (P(), c(B(GS), null, {
			default: H(() => [m(B(QS), { "as-child": "" }, {
				default: H(() => [d("img", O({
					src: e.src,
					alt: e.alt
				}, t.$attrs), null, 16, yD)]),
				_: 1
			}), m(B(qS), {
				class: "sm:max-w-auto w-auto p-0 h-auto bg-transparent border-0 shadow-none focus:outline-none",
				"hide-close": ""
			}, {
				default: H(() => [
					m(ZS, { class: "hidden" }, {
						default: H(() => [p(R(e.alt || t.$t("Image preview")), 1)]),
						_: 1
					}),
					m(JS, { class: "hidden" }, {
						default: H(() => [p(R(e.alt || t.$t("Image preview")), 1)]),
						_: 1
					}),
					d("img", {
						src: e.src,
						alt: e.alt,
						class: "block h-[100dvw] max-h-[80dvh] rounded-lg object-contain"
					}, null, 8, bD)
				]),
				_: 1
			})]),
			_: 1
		}));
	}
}), SD = /* @__PURE__ */ g({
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
		let n = e, r = _e(e, "fileId"), i = _e(e, "fileUrl"), a = _e(e, "loading");
		async function o(e) {
			return await $o.post("/api/file-upload-sessions", {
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
			return await $o.put(t, { body: e });
		}
		async function c(e) {
			return await $o.post(e);
		}
		async function l(e) {
			let t = await o(e);
			await s(e, t.upload_url);
			let n = await c(t.create_file_url);
			return r.value = n.id, i.value = n.url, n;
		}
		async function u() {
			return Zo.error("File upload was moved to storage and files plugins"), !1;
		}
		return t({
			handle: u,
			executeFromFile: l
		}), (t, n) => L(t.$slots, "default", {
			handle: u,
			loading: a.value
		}, () => [m(RE, {
			type: "button",
			variant: "outline",
			loading: a.value,
			disabled: e.disabled,
			onClick: u
		}, {
			default: H(() => [m(hE, {
				name: "Upload",
				class: "size-4 mr-2"
			}), p(" " + R(t.$t("Upload")), 1)]),
			_: 1
		}, 8, ["loading", "disabled"])]);
	}
}), CD = { class: "flex flex-col items-baseline space-y-4" }, wD = {
	key: 0,
	class: "relative inline-block border rounded-lg overflow-hidden"
}, TD = { class: "flex flex-wrap flex-col gap-2 sm:flex-row! sm:gap-2 w-full" }, ED = /* @__PURE__ */ g({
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
		let t = _e(e, "loading"), n = _e(e, "fileUrl"), r = I(null);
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
				let [o] = await Yo(() => r.value.executeFromFile(a));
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
		return (o, s) => (P(), c(B(yC), { name: e.name }, {
			default: H(({ value: f, setValue: h }) => [m(B(hC), null, {
				default: H(() => [
					m(B(_C), { class: "mb-2" }, {
						default: H(() => [p(R(e.label), 1)]),
						_: 1
					}),
					m(B(fC), null, {
						default: H(() => [d("div", CD, [L(o.$slots, "preview", {
							value: f,
							url: n.value,
							setValue: h
						}, () => [n.value ? (P(), u("div", wD, [m(xD, {
							src: n.value,
							alt: o.$t("Uploaded image"),
							class: "max-w-xs max-h-48 object-cover w-full"
						}, null, 8, ["src", "alt"])])) : l("", !0)]), m(SD, {
							ref_key: "fileUploaderRef",
							ref: r,
							"file-url": n.value,
							"onUpdate:fileUrl": s[0] ||= (e) => n.value = e,
							loading: t.value,
							"onUpdate:loading": s[1] ||= (e) => t.value = e,
							"file-id": f,
							purpose: e.purpose,
							folder: e.folder,
							"max-size": e.maxSize,
							disabled: e.disabled,
							public: e.public,
							mimetypes: "image/*",
							"onUpdate:fileId": h
						}, {
							default: H(({ handle: n, loading: r }) => [L(o.$slots, "default", {
								handle: n,
								loading: r,
								value: f,
								setValue: h
							}, () => [d("div", TD, [
								f ? (P(), c(RE, {
									key: 0,
									type: "button",
									variant: "outline",
									disabled: e.disabled,
									tooltip: o.$t("Remove image"),
									onClick: () => {
										i(), h(null);
									}
								}, {
									default: H(() => [m(hE, {
										name: "trash",
										class: "size-4"
									})]),
									_: 1
								}, 8, [
									"disabled",
									"tooltip",
									"onClick"
								])) : l("", !0),
								m(RE, {
									type: "button",
									variant: "outline",
									loading: r,
									disabled: e.disabled,
									tooltip: o.$t("Upload image"),
									onClick: n
								}, {
									default: H(() => [m(hE, {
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
								m(RE, {
									type: "button",
									variant: "outline",
									loading: t.value,
									disabled: e.disabled,
									tooltip: o.$t("Paste from clipboard"),
									onClick: a
								}, {
									default: H(() => [m(hE, {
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
					e.hint ? (P(), c(B(mC), { key: 0 }, {
						default: H(() => [p(R(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(vC))
				]),
				_: 2
			}, 1024)]),
			_: 3
		}, 8, ["name"]));
	}
}), DD = /* @__PURE__ */ g({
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
			default: () => IE
		}
	},
	setup(e) {
		return (t, n) => (P(), c(B(yC), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: H(({ componentField: t }) => [m(LE, {
				"model-value": t.modelValue,
				placeholder: e.placeholder,
				readonly: e.readonly,
				presets: e.presets,
				"onUpdate:modelValue": t["onUpdate:modelValue"]
			}, {
				activator: H(({ color: t }) => [m(B(hC), null, {
					default: H(() => [
						m(B(_C), null, {
							default: H(() => [p(R(e.label), 1)]),
							_: 1
						}),
						m(B(fC), null, {
							default: H(() => [m(xE, {
								"model-value": t,
								placeholder: e.placeholder,
								readonly: e.readonly,
								class: "cursor-pointer",
								"input-class": "text-left rounded-l-none"
							}, {
								prepend: H(() => [d("div", {
									class: "size-10 border rounded-l shrink-0",
									style: te({ backgroundColor: t })
								}, null, 4)]),
								_: 2
							}, 1032, [
								"model-value",
								"placeholder",
								"readonly"
							])]),
							_: 2
						}, 1024),
						e.hint ? (P(), c(B(mC), { key: 0 }, {
							default: H(() => [p(R(e.hint), 1)]),
							_: 1
						})) : l("", !0),
						m(B(vC))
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
}), OD = { class: "space-y-2" }, kD = { class: "flex gap-2" }, AD = { class: "space-y-1" }, jD = { class: "text-sm truncate" }, MD = /* @__PURE__ */ g({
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
		let t = _e(e, "modelValue"), n = I("");
		function i() {
			let e = n.value.trim();
			e && (t.value = [...t.value, e], n.value = "");
		}
		function a(e) {
			t.value = t.value.filter((t, n) => n !== e);
		}
		return (o, s) => (P(), u("div", OD, [d("div", kD, [m(B(bC), {
			modelValue: n.value,
			"onUpdate:modelValue": s[0] ||= (e) => n.value = e,
			placeholder: e.placeholder,
			class: "flex-1 h-10",
			disabled: e.disabled,
			onKeydown: Te(De(i, ["prevent"]), ["enter"])
		}, null, 8, [
			"modelValue",
			"placeholder",
			"disabled",
			"onKeydown"
		]), m(B(q9), {
			disabled: e.disabled,
			type: "button",
			class: "h-10",
			onClick: i
		}, {
			default: H(() => [m(hE, {
				name: "plus",
				class: "w-4 h-4"
			})]),
			_: 1
		}, 8, ["disabled"])]), d("div", AD, [(P(!0), u(r, null, oe(t.value, (t, n) => (P(), u("div", {
			key: n,
			class: "flex items-center justify-between rounded border p-2 bg-muted"
		}, [d("div", jD, R(t), 1), m(B(q9), {
			variant: "ghost",
			size: "icon",
			disabled: e.disabled,
			onClick: (e) => a(n)
		}, {
			default: H(() => [m(B(H9), { class: "w-4 h-4" })]),
			_: 1
		}, 8, ["disabled", "onClick"])]))), 128))])]));
	}
}), ND = /* @__PURE__ */ g({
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
		return (t, n) => (P(), c(B(yC), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: H(({ value: t, setValue: n }) => [m(B(hC), null, {
				default: H(() => [
					m(B(_C), null, {
						default: H(() => [p(R(e.label), 1)]),
						_: 1
					}),
					m(B(fC), null, {
						default: H(() => [m(MD, {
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
					e.hint ? (P(), c(B(mC), { key: 0 }, {
						default: H(() => [p(R(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(vC))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), PD = {
	key: 0,
	class: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-2 block"
}, FD = {
	key: 1,
	class: "text-sm text-muted-foreground mt-2"
}, ID = /* @__PURE__ */ g({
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
		let n = _e(e, "modelValue"), r = e, i = t, a = s({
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
		function o() {
			r.mode === "object" && typeof n.value == "object" ? a.value = JSON.stringify(n.value, null, 2) : a.value = JSON.stringify(JSON.parse(a.value), null, 2);
		}
		function c() {
			o(), i("blur");
		}
		return M(o), (t, n) => (P(), u("div", null, [
			e.label ? (P(), u("label", PD, R(e.label), 1)) : l("", !0),
			m(Cw, {
				modelValue: a.value,
				"onUpdate:modelValue": n[0] ||= (e) => a.value = e,
				class: A(["min-h-20 font-mono", e.textareaClass]),
				rows: e.rows || (e.mode === "object" ? 6 : 3),
				onBlur: c
			}, null, 8, [
				"modelValue",
				"rows",
				"class"
			]),
			e.hint ? (P(), u("p", FD, R(e.hint), 1)) : l("", !0)
		]));
	}
}), LD = /* @__PURE__ */ g({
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
		return (t, n) => (P(), c(B(yC), { name: e.name }, {
			default: H(({ value: n, setValue: r }) => [m(B(hC), null, {
				default: H(() => [
					m(B(_C), null, {
						default: H(() => [p(R(e.label), 1)]),
						_: 1
					}),
					m(B(fC), null, {
						default: H(() => [m(ID, O({
							mode: e.mode,
							"model-value": n
						}, t.$attrs, { "onUpdate:modelValue": r }), null, 16, [
							"mode",
							"model-value",
							"onUpdate:modelValue"
						])]),
						_: 2
					}, 1024),
					e.hint ? (P(), c(B(mC), { key: 0 }, {
						default: H(() => [p(R(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(vC))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), RD = /* @__PURE__ */ g({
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
		return (t, n) => (P(), c(B(yC), {
			name: e.name,
			disabled: e.disabled,
			readonly: e.readonly
		}, {
			default: H(({ componentField: n }) => [m(B(hC), null, {
				default: H(() => [
					m(B(_C), null, {
						default: H(() => [p(R(e.label), 1)]),
						_: 1
					}),
					m(B(fC), null, {
						default: H(() => [m(nD, O(t.$attrs, {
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
					e.hint ? (P(), c(B(mC), { key: 0 }, {
						default: H(() => [p(R(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(vC))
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
}), zD = { class: "flex gap-2" }, BD = /* @__PURE__ */ g({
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
		return (t, n) => (P(), c(B(yC), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: H(({ componentField: n }) => [m(B(hC), null, {
				default: H(() => [
					m(B(_C), null, {
						default: H(() => [p(R(e.label), 1)]),
						_: 1
					}),
					m(B(fC), null, {
						default: H(() => [d("div", zD, [
							m(B(bC), O({
								type: e.type,
								placeholder: e.placeholder,
								disabled: e.disabled,
								autocomplete: e.autocomplete,
								readonly: e.readonly,
								autofocus: e.autofocus,
								step: e.step,
								class: "h-10 flex-1 read-only:bg-muted read-only:text-muted-foreground"
							}, n), null, 16, [
								"type",
								"placeholder",
								"disabled",
								"autocomplete",
								"readonly",
								"autofocus",
								"step"
							]),
							e.presets.length > 0 ? (P(), c(B(aC), { key: 0 }, {
								default: H(() => [m(B(lC), { "as-child": "" }, {
									default: H(() => [m(B(q9), {
										variant: "outline",
										size: "sm",
										type: "button",
										class: "h-10"
									}, {
										default: H(() => [m(hE, {
											name: "chevron-down",
											class: "w-4 h-4"
										})]),
										_: 1
									})]),
									_: 1
								}), m(B(oC), { align: "end" }, {
									default: H(() => [(P(!0), u(r, null, oe(e.presets, (e) => (P(), c(B(cC), {
										key: e.value,
										onClick: (t) => n.onChange(e.value)
									}, {
										default: H(() => [p(R(e.label), 1)]),
										_: 2
									}, 1032, ["onClick"]))), 128))]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1024)) : l("", !0),
							L(t.$slots, "append")
						])]),
						_: 2
					}, 1024),
					e.hint ? (P(), c(B(mC), { key: 0 }, {
						default: H(() => [p(R(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(vC))
				]),
				_: 2
			}, 1024)]),
			_: 3
		}, 8, ["name"]));
	}
}), VD = { class: "flex flex-col gap-3" }, HD = { class: "flex items-center gap-2" }, UD = {
	key: 0,
	class: "text-sm text-muted-foreground"
}, WD = /* @__PURE__ */ g({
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
		let t = _e(e, "loading"), n = I(null);
		function r(e) {
			Array.isArray(e) ? n.value = e[0] || null : n.value = e;
		}
		function i(e) {
			n.value = null, e(null);
		}
		return (a, o) => (P(), c(B(yC), { name: e.name }, {
			default: H(({ value: s, setValue: f }) => [m(B(hC), null, {
				default: H(() => [
					m(B(_C), null, {
						default: H(() => [p(R(e.label), 1)]),
						_: 1
					}),
					m(B(fC), null, {
						default: H(() => [d("div", VD, [m(SD, {
							loading: t.value,
							"onUpdate:loading": o[0] ||= (e) => t.value = e,
							"file-id": s,
							purpose: e.purpose,
							folder: e.folder,
							"max-size": e.maxSize,
							disabled: e.disabled,
							public: e.public,
							mimetypes: e.mimetypes,
							"onUpdate:fileId": f,
							onUploaded: r
						}, {
							default: H(({ handle: t, loading: n }) => [d("div", HD, [m(RE, {
								type: "button",
								variant: "outline",
								loading: n,
								disabled: e.disabled,
								onClick: t
							}, {
								default: H(() => [m(hE, {
									name: "Upload",
									class: "size-4 mr-2"
								}), p(" " + R(s ? a.$t("Replace") : a.$t("Upload")), 1)]),
								_: 2
							}, 1032, [
								"loading",
								"disabled",
								"onClick"
							]), s ? (P(), c(RE, {
								key: 0,
								type: "button",
								variant: "destructive",
								disabled: e.disabled,
								onClick: (e) => i(f)
							}, {
								default: H(() => [m(hE, {
									name: "X",
									class: "size-4 mr-2"
								}), p(" " + R(a.$t("Clear")), 1)]),
								_: 1
							}, 8, ["disabled", "onClick"])) : l("", !0)])]),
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
						]), s ? (P(), u("p", UD, R(a.$t("Selected file :0", [n.value?.client_name || s])), 1)) : l("", !0)])]),
						_: 2
					}, 1024),
					e.hint ? (P(), c(B(mC), { key: 0 }, {
						default: H(() => [p(R(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(vC))
				]),
				_: 2
			}, 1024)]),
			_: 1
		}, 8, ["name"]));
	}
}), GD = ["name"], KD = /* @__PURE__ */ g({
	__name: "FormHiddenField",
	props: { name: {
		type: String,
		required: !0
	} },
	setup(e) {
		return (t, n) => (P(), u("input", {
			class: "hidden",
			name: e.name
		}, null, 8, GD));
	}
}), qD = {
	key: 1,
	class: "text-destructive"
}, JD = /* @__PURE__ */ g({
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
		let t = e, n = ue(null), r = ue({}), i = {
			"text-field": BD,
			textarea: rD,
			select: iD,
			autocomplete: gD,
			switch: vD,
			"file-upload": WD,
			"image-upload": ED,
			"color-picker": DD,
			"string-list-input": ND,
			"json-input": LD,
			"date-picker": RD,
			hidden: KD
		};
		async function a() {
			let { component: e, ...a } = t.field, o = null;
			typeof e == "string" && i[e] && (o = i[e]), typeof e == "function" && (o = e()), o ? (r.value = {
				name: t.name,
				...a
			}, n.value = o) : console.error(`Component ${e} not found`);
		}
		return M(a), (e, i) => n.value ? (P(), c(ce(n.value), j(O({ key: 0 }, r.value)), null, 16)) : (P(), u("div", qD, R(e.$t("Error rendering field")) + ": " + R(t.field.component), 1));
	}
}), YD = /* @__PURE__ */ g({
	__name: "FormAutoFieldList",
	props: { fields: {
		type: Object,
		default: () => ({})
	} },
	setup(e) {
		return (t, n) => (P(!0), u(r, null, oe(e.fields, (e, t) => (P(), c(JD, {
			key: t,
			name: t,
			field: e
		}, null, 8, ["name", "field"]))), 128));
	}
}), XD = new rg();
XD.v;
var ZD = {
	key: 0,
	class: "mb-2 text-sm text-red-600"
}, QD = /* @__PURE__ */ g({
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
			default: () => XD.create((e) => e.record(e.string(), e.any()))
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
	setup(e, { expose: t, emit: n }) {
		let i = e, a = n, o = I(!1), f = _e(e, "open"), { handleSubmit: h, errors: g, values: _, resetForm: v, setFieldValue: y } = Fe({
			validationSchema: dg(i.schema),
			initialValues: i.values
		}), b = s(() => {
			let e = {};
			for (let [t, n] of Object.entries(i.fields)) e[t] = typeof n == "function" ? n(_) : n;
			return e;
		}), x = s(() => {
			let e = {};
			for (let [t, n] of Object.entries(g.value)) i.fields[t] || (e[t] = n);
			return e;
		});
		function S(e) {
			return typeof i.fetch == "function" ? i.fetch(e) : $o.fetch(i.fetch, {
				method: i.method || i.fetchMethod,
				data: e
			});
		}
		let C = h(async (e) => {
			if (!i.fetch && !i.handle) {
				f.value = !1;
				return;
			}
			o.value = !0;
			let [t, n] = await Yo(() => i.handle ? i.handle(e) : S(e));
			t ? (o.value = !1, console.error(t)) : (i.toastOnSuccess && Zo.success(i.toastOnSuccess), await new Promise((e) => setTimeout(e, 1e3)), f.value = !1, o.value = !1, v(), a("submit", n));
		});
		return V(f, () => {
			f.value && v({ values: i.values });
		}), t({ setFieldValue: y }), (t, n) => (P(), c(Ow, null, {
			fallback: H(() => [L(t.$slots, "default")]),
			default: H(() => [m(B(GS), {
				open: f.value,
				"onUpdate:open": n[1] ||= (e) => f.value = e
			}, {
				default: H(() => [t.$slots.default ? (P(), c(B(QS), { key: 0 }, {
					default: H(() => [L(t.$slots, "default")]),
					_: 3
				})) : l("", !0), m(B(qS), null, {
					default: H(() => [m(B(XS), null, {
						default: H(() => [m(B(ZS), null, {
							default: H(() => [p(R(e.title), 1)]),
							_: 1
						}), m(B(JS), null, {
							default: H(() => [p(R(e.description), 1)]),
							_: 1
						})]),
						_: 1
					}), d("form", {
						class: "space-y-4 py-2",
						onSubmit: n[0] ||= De((...e) => B(C) && B(C)(...e), ["prevent"])
					}, [
						m(YD, { fields: b.value }, null, 8, ["fields"]),
						Object.keys(x.value).length ? (P(), u("div", ZD, [(P(!0), u(r, null, oe(x.value, (e, t) => (P(), u("div", { key: t }, R(e), 1))), 128))])) : l("", !0),
						m(B(YS), null, {
							default: H(() => [m(RE, {
								type: "submit",
								class: "w-full",
								loading: o.value
							}, {
								default: H(() => [p(R(e.submitText), 1)]),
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
}), $D = $o;
function eO(e) {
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
function tO(e) {
	return new Promise((t, n) => {
		let r = new FileReader();
		r.onload = (e) => {
			e.target?.result instanceof ArrayBuffer ? t(new Uint8Array(e.target.result)) : n(/* @__PURE__ */ Error("Failed to read file as ArrayBuffer"));
		}, r.onerror = () => {
			n(r.error);
		}, r.readAsArrayBuffer(e);
	});
}
async function nO(e) {
	let t = new FormData();
	return t.append("file", e.file), e.directory && t.append("directory", e.directory), $D.post(`/api/drives/${e.driveId}/upload`, {
		body: t,
		query: { directory: e.directory }
	});
}
var rO = {
	pick: eO,
	upload: nO,
	toUint8Array: tO
}, iO = { class: "space-y-3" }, aO = { class: "space-y-3" }, oO = { class: "border rounded-lg p-4 bg-muted/50" }, sO = { class: "flex items-center justify-center p-8 text-muted-foreground" }, cO = {
	key: 0,
	class: "text-center text-sm text-muted-foreground"
}, lO = { class: "flex gap-2" }, uO = /* @__PURE__ */ g({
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
		let t = e, n = s(() => $(t.class)), { setValue: r, value: i } = Ne(t.name);
		async function a() {
			let e = await rO.pick({
				multiple: !1,
				accept: t.accept
			});
			e && r(e);
		}
		function o() {
			r(void 0), Zo.success($t("File removed successfully."));
		}
		return (t, r) => (P(), c(B(yC), {
			name: e.name,
			"validate-on-blur": !1
		}, {
			default: H(() => [m(B(hC), { class: A(n.value) }, {
				default: H(() => [
					m(B(_C), null, {
						default: H(() => [p(R(e.label), 1)]),
						_: 1
					}),
					m(B(fC), null, {
						default: H(() => [d("div", iO, [d("div", aO, [L(t.$slots, "preview", { value: B(i) }, () => [d("div", oO, [d("div", sO, [m(hE, {
							name: "File",
							class: "size-12"
						})]), B(i) ? (P(), u("div", cO, R(B(i).name), 1)) : l("", !0)])]), d("div", lO, [
							B(i) ? l("", !0) : (P(), c(RE, {
								key: 0,
								type: "button",
								variant: "outline",
								size: "sm",
								class: "w-full",
								disabled: e.disabled,
								onClick: a
							}, {
								default: H(() => [m(hE, {
									name: "Upload",
									class: "size-4 mr-2"
								}), p(" " + R(t.$t("Upload")), 1)]),
								_: 1
							}, 8, ["disabled"])),
							B(i) ? (P(), c(RE, {
								key: 1,
								type: "button",
								variant: "outline",
								size: "sm",
								disabled: e.disabled,
								onClick: a
							}, {
								default: H(() => [m(hE, {
									name: "Upload",
									class: "size-4 mr-2"
								}), p(" " + R(t.$t("Replace")), 1)]),
								_: 1
							}, 8, ["disabled"])) : l("", !0),
							B(i) ? (P(), c(RE, {
								key: 2,
								type: "button",
								variant: "outline",
								size: "sm",
								disabled: e.disabled,
								onClick: o
							}, {
								default: H(() => [m(hE, {
									name: "Trash2",
									class: "size-4 mr-2"
								}), p(" " + R(t.$t("Remove")), 1)]),
								_: 1
							}, 8, ["disabled"])) : l("", !0)
						])])])]),
						_: 3
					}),
					e.hint ? (P(), c(B(mC), { key: 0 }, {
						default: H(() => [p(R(e.hint), 1)]),
						_: 1
					})) : l("", !0),
					m(B(vC))
				]),
				_: 3
			}, 8, ["class"])]),
			_: 3
		}, 8, ["name"]));
	}
}), dO = /* @__PURE__ */ g({
	__name: "PageSubtitle",
	props: { tag: {
		type: String,
		default: "h2"
	} },
	setup(e) {
		return (t, n) => (P(), c(ce(e.tag), { class: "text-muted-foreground text-base" }, {
			default: H(() => [L(t.$slots, "default")]),
			_: 3
		}));
	}
}), fO = /* @__PURE__ */ g({
	__name: "PageTitle",
	props: { tag: {
		type: String,
		default: "h1"
	} },
	setup(e) {
		return (t, n) => (P(), c(ce(e.tag), { class: "text-2xl font-bold" }, {
			default: H(() => [L(t.$slots, "default")]),
			_: 3
		}));
	}
}), pO = /* @__PURE__ */ g({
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
		let n = e, r = t, i = _e(e, "open"), a = _e(e, "loading");
		async function o() {
			a.value = !0;
			let [e] = await $try(() => n.handler());
			e && console.error(e), a.value = !1;
		}
		async function s() {
			n.handler && await o(), n.handler || r("confirm"), i.value = !1;
		}
		return (t, n) => (P(), c(Ow, null, {
			fallback: H(() => [L(t.$slots, "default")]),
			default: H(() => [m(B(K9), {
				open: i.value,
				"onUpdate:open": n[0] ||= (e) => i.value = e
			}, {
				default: H(() => [m(B(nS), null, {
					default: H(() => [L(t.$slots, "default")]),
					_: 3
				}), m(B(Z9), null, {
					default: H(() => [m(B(eS), null, {
						default: H(() => [m(B(tS), null, {
							default: H(() => [p(R(e.title), 1)]),
							_: 1
						}), m(B(Q9), null, {
							default: H(() => [p(R(e.description), 1)]),
							_: 1
						})]),
						_: 1
					}), m(B($9), null, {
						default: H(() => [m(B(X9), null, {
							default: H(() => [p(R(t.$t("Cancel")), 1)]),
							_: 1
						}), m(RE, {
							loading: a.value,
							onClick: s
						}, {
							default: H(() => [p(R(t.$t("Confirm")), 1)]),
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
}), mO = /* @__PURE__ */ g({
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
		let n = e, r = _e(e, "loading"), i = t;
		async function a() {
			if (!n.fetch) return;
			r.value = !0;
			let [e, t] = [null, null];
			if (typeof n.fetch == "string" && ([e, t] = await $o.try(n.fetch, { method: n.fetchMethod })), typeof n.fetch == "function") {
				let r = n.fetch;
				[e, t] = await Yo(() => r());
			}
			e ? r.value = !1 : setTimeout(() => {
				r.value = !1, n.toastOnSuccess && Zo.success(n.toastOnSuccess), i("fetched", t);
			}, 500);
		}
		function o() {
			if (n.fetch) return a();
			i("confirm");
		}
		return (t, n) => (P(), c(Ow, null, {
			fallback: H(() => [m(RE, O(t.$attrs, { loading: r.value }), {
				default: H(() => [L(t.$slots, "default")]),
				_: 3
			}, 16, ["loading"])]),
			default: H(() => [m(B(K9), null, {
				default: H(() => [m(B(nS), { "as-child": "" }, {
					default: H(() => [m(RE, O(t.$attrs, { loading: r.value }), {
						default: H(() => [L(t.$slots, "default")]),
						_: 3
					}, 16, ["loading"])]),
					_: 3
				}), m(B(Z9), null, {
					default: H(() => [m(B(eS), null, {
						default: H(() => [m(B(tS), null, {
							default: H(() => [p(R(e.title), 1)]),
							_: 1
						}), m(B(Q9), null, {
							default: H(() => [p(R(e.description), 1)]),
							_: 1
						})]),
						_: 1
					}), m(B($9), null, {
						default: H(() => [m(B(X9), { disabled: r.value }, {
							default: H(() => [p(R(t.$t("Cancel")), 1)]),
							_: 1
						}, 8, ["disabled"]), m(B(Y9), {
							disabled: r.value,
							onClick: o
						}, {
							default: H(() => [p(R(t.$t("Confirm")), 1)]),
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
}), hO = class {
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
}, gO = class extends $e {
	constructor(e) {
		super(`Guard ${String(e)} is not available`, 500);
	}
}, _O = class {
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
			if (!a) throw new gO(r);
			let [o, s] = await Yo(() => a(e, ...i));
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
}, vO = class {
	static __container_key = "ServiceRegistry";
	guards;
	components;
	constructor() {
		this.guards = new _O(), this.components = new hO();
	}
}, yO = tt.proxy(vO), bO = /* @__PURE__ */ g({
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
		let t = e, n = ue([]);
		function i(e) {
			let t = [];
			for (let n of yO.components.findManyByArea(e)) t.push(n);
			return t;
		}
		function a(e) {
			let t = yO.components.find(e);
			return t ? [t] : (BE.warn("z-component", `No component found for id: ${e}`), []);
		}
		function o() {
			let e = [];
			t.area && e.push(...i(t.area)), t.id && e.push(...a(t.id)), t.single && e.length > 1 ? n.value = [e[0]] : n.value = e;
		}
		return V(() => t, o, {
			immediate: !0,
			deep: !0
		}), (e, t) => (P(), u(r, null, [(P(!0), u(r, null, oe(n.value, (e) => (P(), c(ce(e.component), O({ key: e.id }, { ref_for: !0 }, e.props), null, 16))), 128)), n.value.length === 0 ? L(e.$slots, "fallback", {}, void 0, void 0, 0) : l("", !0)], 64));
	}
}), xO = { class: "flex items-center" }, SO = { class: "flex-1" }, CO = /* @__PURE__ */ g({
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
		let t = e, n = _e(e, "selected"), i = _e(e, "loading"), a = _e(e, "rows"), o = _e(e, "columns"), f = _e(e, "orderBy"), h = _e(e, "orderDirection"), g = s(() => o.value.map((e, t) => ({
			id: e.id || String(t),
			...e
		}))), _ = s(() => a.value.map((e) => {
			let t = { _raw: e };
			for (let n of g.value) t[n.id] = v(e, n);
			return t;
		}));
		function v(e, t) {
			return typeof t.field == "function" ? t.field(e) : Hr(e, t.field);
		}
		function y(e) {
			if (!t.itemKey) return;
			let r = Hr(e, t.itemKey);
			if (r) return n.value.includes(r);
		}
		function b(e) {
			if (!t.itemKey) return;
			let r = Hr(e, t.itemKey);
			if (!r) return;
			if (!n.value.includes(r)) {
				n.value.push(r);
				return;
			}
			let i = n.value.indexOf(r);
			n.value.splice(i, 1);
		}
		function x() {
			return Array.isArray(f.value) ? f.value : f.value ? [f.value] : [];
		}
		function S() {
			return Array.isArray(h.value) ? h.value : h.value ? [h.value] : [];
		}
		function C(e) {
			if (t.disableSort || e.sortable === !1) return;
			let n = x(), r = S(), i = n.indexOf(e.id);
			i !== -1 && r[i] === "desc" ? (n.splice(i, 1), r.splice(i, 1)) : i === -1 ? (n.push(e.id), r.push("asc")) : r[i] = "desc", f.value = n, h.value = r;
		}
		function w(e) {
			return x().includes(e.id);
		}
		function T(e) {
			let t = x(), n = S(), r = t.indexOf(e.id);
			return r !== -1 && n[r] === "desc";
		}
		return (n, a) => (P(), c(B(pw), { "wrapper-class": B($)("border rounded-lg", t.class, i.value ? "opacity-50 pointer-events-none" : "") }, {
			default: H(() => [m(B(vw), null, {
				default: H(() => [m(B(gw), null, {
					default: H(() => [e.enableSelection ? (P(), c(B(_w), {
						key: 0,
						class: "w-[50px]"
					})) : l("", !0), (P(!0), u(r, null, oe(g.value, (t, r) => (P(), c(B(_w), {
						key: r,
						class: A(["group", B($)(!e.disableSort && t.sortable !== !1 ? "cursor-pointer select-none" : "", t.class)]),
						onClick: (e) => C(t)
					}, {
						default: H(() => [d("div", xO, [d("div", SO, [L(n.$slots, `column-${t.id}`, { column: t }, () => [p(R(t.label), 1)])]), !e.disableSort && t.sortable !== !1 ? (P(), c(B(j9), {
							key: 0,
							size: 12,
							class: A([w(t) ? "" : "opacity-0 group-hover:opacity-100", T(t) ? "rotate-180" : ""])
						}, null, 8, ["class"])) : l("", !0)])]),
						_: 2
					}, 1032, ["class", "onClick"]))), 128))]),
					_: 3
				})]),
				_: 3
			}), m(B(mw), null, {
				default: H(() => [_.value.length === 0 ? (P(), c(B(gw), { key: 0 }, {
					default: H(() => [m(B(hw), {
						colspan: g.value.length + +!!e.enableSelection,
						class: "text-center py-4"
					}, {
						default: H(() => [p(R(n.$t("No data")), 1)]),
						_: 1
					}, 8, ["colspan"])]),
					_: 1
				})) : l("", !0), (P(!0), u(r, null, oe(_.value, (t, i) => (P(), c(B(gw), { key: i }, {
					default: H(() => [e.enableSelection ? (P(), c(B(hw), {
						key: 0,
						class: "w-[50px]"
					}, {
						default: H(() => [m(MS, {
							"model-value": y(t),
							"onUpdate:modelValue": (e) => b(t)
						}, null, 8, ["model-value", "onUpdate:modelValue"])]),
						_: 2
					}, 1024)) : l("", !0), (P(!0), u(r, null, oe(g.value, (e, r) => (P(), c(B(hw), {
						key: r,
						class: A(e.class)
					}, {
						default: H(() => [L(n.$slots, `row-${e.id}`, {
							row: t._raw,
							column: e
						}, () => [p(R(t[e.id]), 1)])]),
						_: 2
					}, 1032, ["class"]))), 128))]),
					_: 2
				}, 1024))), 128))]),
				_: 3
			})]),
			_: 3
		}, 8, ["wrapper-class"]));
	}
}), wO = { class: "flex items-center space-x-2" }, TO = { class: "sr-only" }, EO = { class: "sr-only" }, DO = { class: "sr-only" }, OO = { class: "sr-only" }, kO = { class: "sr-only" }, AO = { class: "sr-only" }, jO = /* @__PURE__ */ g({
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
		let t = _e(e, "page"), n = _e(e, "totalPages"), i = s(() => {
			let e = t.value, r = n.value, i = [];
			if (r <= 3) {
				for (let e = 1; e <= r; e++) i.push(e);
				return i;
			}
			let a = Math.max(1, e - 1), o = Math.min(r, a + 2);
			o - a < 2 && (a = Math.max(1, o - 2));
			for (let e = a; e <= o; e++) i.push(e);
			return i;
		});
		function a(e, t) {
			let n = [];
			for (let r = e; r <= t; r++) n.push(r);
			return n;
		}
		return (e, o) => (P(), u("div", { class: A(B($)("flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-2 order-1 sm:order-2")) }, [d("div", wO, [
			m(B(q9), {
				variant: "outline",
				class: "w-8 h-8 p-0",
				disabled: t.value === 1,
				onClick: o[0] ||= (e) => t.value = 1
			}, {
				default: H(() => [d("span", TO, R(e.$t("Go to first page")), 1), m(hE, {
					name: "ChevronsLeft",
					class: "w-4 h-4"
				})]),
				_: 1
			}, 8, ["disabled"]),
			m(B(q9), {
				variant: "outline",
				class: "w-8 h-8 p-0",
				disabled: t.value === 1,
				onClick: o[1] ||= (e) => --t.value
			}, {
				default: H(() => [d("span", EO, R(e.$t("Go to previous page")), 1), m(hE, {
					name: "ChevronLeft",
					class: "w-3 h-3 sm:w-4 sm:h-4"
				})]),
				_: 1
			}, 8, ["disabled"]),
			!i.value.includes(1) && n.value > 0 ? (P(), c(aC, { key: 0 }, {
				default: H(() => [m(B(lC), { "as-child": "" }, {
					default: H(() => [m(B(q9), {
						variant: "outline",
						class: "w-8 h-8 p-0"
					}, {
						default: H(() => [d("span", DO, R(e.$t("More pages")), 1), m(hE, {
							name: "MoreHorizontal",
							class: "w-3 h-3 sm:w-4 sm:h-4"
						})]),
						_: 1
					})]),
					_: 1
				}), m(B(oC), { class: "max-h-60 overflow-y-auto" }, {
					default: H(() => [(P(!0), u(r, null, oe(a(1, Math.min(...i.value) - 1), (e) => (P(), c(B(cC), {
						key: e,
						class: "cursor-pointer",
						onClick: (n) => t.value = e
					}, {
						default: H(() => [p(R(e), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				})]),
				_: 1
			})) : l("", !0),
			(P(!0), u(r, null, oe(i.value, (e) => (P(), c(B(q9), {
				key: e,
				variant: t.value === e ? "default" : "outline",
				class: "w-8 h-8 p-0 hidden sm:flex",
				onClick: (n) => t.value = e
			}, {
				default: H(() => [p(R(e), 1)]),
				_: 2
			}, 1032, ["variant", "onClick"]))), 128)),
			!i.value.includes(n.value) && n.value > 0 ? (P(), c(aC, { key: 1 }, {
				default: H(() => [m(B(lC), { "as-child": "" }, {
					default: H(() => [m(B(q9), {
						variant: "outline",
						class: "w-8 h-8 p-0"
					}, {
						default: H(() => [d("span", OO, R(e.$t("More pages")), 1), m(hE, {
							name: "MoreHorizontal",
							class: "w-3 h-3 sm:w-4 sm:h-4"
						})]),
						_: 1
					})]),
					_: 1
				}), m(B(oC), { class: "max-h-60 overflow-y-auto" }, {
					default: H(() => [(P(!0), u(r, null, oe(a(Math.max(...i.value) + 1, n.value), (e) => (P(), c(B(cC), {
						key: e,
						class: "cursor-pointer",
						onClick: (n) => t.value = e
					}, {
						default: H(() => [p(R(e), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				})]),
				_: 1
			})) : l("", !0),
			m(B(q9), {
				variant: "outline",
				class: "w-8 h-8 p-0",
				disabled: t.value === n.value,
				onClick: o[2] ||= (e) => t.value += 1
			}, {
				default: H(() => [d("span", kO, R(e.$t("Go to next page")), 1), m(hE, {
					name: "ChevronRight",
					class: "w-3 h-3 sm:w-4 sm:h-4"
				})]),
				_: 1
			}, 8, ["disabled"]),
			m(B(q9), {
				variant: "outline",
				class: "w-8 h-8 p-0",
				disabled: t.value === n.value,
				onClick: o[3] ||= (e) => t.value = n.value
			}, {
				default: H(() => [d("span", AO, R(e.$t("Go to last page")), 1), m(hE, {
					name: "ChevronsRight",
					class: "w-4 h-4"
				})]),
				_: 1
			}, 8, ["disabled"])
		])], 2));
	}
});
export { rD as $, yw as A, uO as B, YC as C, OS as D, bO as E, mE as F, kS as G, Sw as H, DS as I, AS as J, xw as K, cC as L, CO as M, FS as N, jS as O, bw as P, _E as Q, bC as R, ww as S, pO as T, ES as U, lC as V, oC as W, NS as X, BD as Y, jO as Z, Dw as _, Ew as a, nw as b, tw as c, mO as d, Eg as et, dO as f, oS as g, $C as h, dS as i, fw as j, PS as k, cS as l, lS as m, RE as n, rw as nt, Tw as o, ow as p, sC as q, iw as r, uS as rt, XC as s, aC as t, QD as tt, aw as u, ZC as v, fO as w, xE as x, ew as y, QC as z };

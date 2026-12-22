import { Fragment as e, createBlock as t, createElementBlock as n, createElementVNode as r, createTextVNode as i, createVNode as a, defineComponent as o, isRef as s, normalizeClass as c, openBlock as l, ref as u, renderList as d, renderSlot as f, resolveComponent as p, toDisplayString as m, unref as h, vShow as g, withCtx as _, withDirectives as v } from "vue";
import { _ as y, a as b, c as ee, d as x, h as S, i as C, t as te, v as w } from "./index.es-Gq5Vs5Un.mjs";
import { A as T, B as E, D, F as ne, G as re, H as ie, K as ae, L as oe, O, P as k, Q as A, V as j, X as M, Y as N, Z as P, _ as F, k as I, m as L, n as R, o as z, q as B, tt as V, w as H, z as U } from "./index.es-B4ouj9tw.mjs";
import { t as W } from "./shared-DaItbAM8.mjs";
import { t as G } from "./AdminService-BnenS6db.mjs";
import { t as K } from "./Logo-DnWh5Pwj.mjs";
// node_modules/@sidekick-coder/zenith-plugin-design/dist/expose-client/expose.mjs
var q = W.v, se = q.object({ context: q.optional(q.extras.array(q.string()), []) });
function ce(e) {
	x({
		id: e.id,
		rel: e.rel,
		href: e.href,
		crossorigin: e.crossorigin
	});
}
function le(e, t) {
	let n = [
		"@font-face {",
		`    font-family: '${t.name}';`,
		`    src: url('${e.src}') format('${e.format}');`,
		`    font-weight: ${e.weight};`,
		`    font-style: ${e.style};`,
		"}"
	];
	y({
		id: e.id,
		innerHTML: n.join("\n")
	});
}
function ue(e) {
	for (let t of e.link) ce(t);
	for (let t of e.face) le(t, e);
}
function de(e = {}) {
	let t = "design.fonts", n = W.validate(e, se);
	if (!C.has(t)) {
		ee.warn("no fonts found in container");
		return;
	}
	let r = C.get(t).slice();
	r = r.filter((e) => e.enabled), n.context.length && (r = r.filter((e) => e.context.some((e) => n.context.includes(e)))), r.forEach((e) => ue(e));
}
W.v;
var J = W.v;
J.object({
	id: J.string(),
	src: J.string(),
	weight: J.number(),
	style: J.string(),
	format: J.string()
});
var fe = J.pipe(J.union([J.picklist(["anonymous", "use-credentials"]), J.boolean()]), J.transform((e) => typeof e == "boolean" ? e ? "anonymous" : void 0 : e));
J.looseObject({
	id: J.string(),
	rel: J.picklist(["stylesheet", "preconnect"]),
	href: J.string(),
	crossorigin: J.optional(fe)
});
var Y = W.v;
Y.looseObject({
	type: Y.picklist(["string", "select"]),
	label: Y.optional(Y.string()),
	description: Y.optional(Y.string()),
	default: Y.optional(Y.string())
}), W.v;
var X = W.v;
function Z() {
	return X.object({
		name: X.string(),
		value: X.string(),
		source: X.optional(X.string())
	});
}
Z.css = () => X.object({
	root: X.optional(X.string(), ":root"),
	source: X.optional(X.extras.array(X.string()), [])
}), Z.record = () => W.create((e) => e.pipe(e.record(e.string(), e.union([Z(), e.string()])), e.transform((e) => Object.fromEntries(Object.entries(e).map(([e, t]) => typeof t == "string" ? [e, {
	name: e,
	value: t
}] : [e, t])))));
function pe(e = {}) {
	let t = W.validate(e, (e) => e.intersect([Z.css(), e.object({ id: e.optional(e.string(), "tokens") })])), n = {
		root: t.root,
		source: t.source
	};
	return x({
		id: t.id,
		rel: "stylesheet",
		href: te("/api/design/tokens.css", { query: n }),
		tagPosition: "bodyOpen"
	});
}
// src/client/assets/styles.css?url
var me = "/plugins/01M9XFSHPQJBD2T0NP1PZNN6M1/vendor/styles.css", Q = C.proxy(G), $ = { class: "cursor-pointer hover:bg-muted px-2 rounded-md flex items-center gap-2 py-1" }, he = /* @__PURE__ */ o({
	__name: "AdminLayoutMenu",
	props: { open: {
		type: Boolean,
		default: !0
	} },
	setup(i) {
		let o = p("RouterLink"), s = u([]), f = w("sidebar_groups_open", {
			default: () => Q.menu.groups.map((e) => e.id),
			maxAge: 604800,
			parse: (e) => JSON.parse(e),
			serialize: (e) => JSON.stringify(Array.from(e))
		});
		function g() {
			s.value = Q.menu.mount();
		}
		function v(e, t) {
			t ? (f.value.push(e), f.value = Array.from(new Set(f.value))) : f.value = f.value.filter((t) => t !== e);
		}
		return g(), (u, p) => (l(!0), n(e, null, d(s.value, (s) => (l(), t(h(R), {
			key: s.id,
			open: h(f).includes(s.id),
			class: "group/collapsible",
			"onUpdate:open": (e) => v(s.id, e)
		}, {
			default: _(() => [a(h(ne), { class: c((i.open, "py-0")) }, {
				default: _(() => [a(h(oe), { class: c(["p-0 h-auto", i.open && s.label !== "ungrouped" ? "" : "hidden"]) }, {
					default: _(() => [a(h(L), { "as-child": "" }, {
						default: _(() => [r("div", $, m(s.label), 1)]),
						_: 2
					}, 1024)]),
					_: 2
				}, 1032, ["class"]), a(h(j), null, {
					default: _(() => [a(h(E), { class: "gap-0" }, {
						default: _(() => [(l(!0), n(e, null, d(s.items, (e, n) => (l(), t(h(V), { key: n }, {
							default: _(() => [i.open ? (l(), t(h(A), {
								key: 1,
								as: h(o),
								"is-active": e.to === u.$route.path,
								tooltip: e.label,
								size: "sm",
								to: h(b)(e.to ?? "#"),
								target: e.target ?? "_self"
							}, {
								default: _(() => [a(h(D), {
									icon: e.icon || "lucide:box",
									class: c(h(S)(i.open ? "" : "mx-auto"))
								}, null, 8, ["icon", "class"]), r("span", null, m(e.label.toLowerCase()), 1)]),
								_: 2
							}, 1032, [
								"as",
								"is-active",
								"tooltip",
								"to",
								"target"
							])) : (l(), t(h(M), { key: 0 }, {
								default: _(() => [a(h(I), null, {
									default: _(() => [a(h(k), null, {
										default: _(() => [a(h(A), {
											as: h(o),
											"is-active": e.to === u.$route.path,
											tooltip: e.label,
											size: "sm",
											to: h(b)(e.to ?? "#"),
											target: e.target ?? "_self"
										}, {
											default: _(() => [a(h(D), {
												icon: e.icon || "lucide:box",
												class: c(h(S)(i.open ? "" : "mx-auto"))
											}, null, 8, ["icon", "class"])]),
											_: 2
										}, 1032, [
											"as",
											"is-active",
											"tooltip",
											"to",
											"target"
										])]),
										_: 2
									}, 1024), a(h(ae), { side: "right" }, {
										default: _(() => [r("span", null, m(s.label.toLowerCase()) + " - " + m(e.label), 1)]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1024))]),
							_: 2
						}, 1024))), 128))]),
						_: 2
					}, 1024)]),
					_: 2
				}, 1024)]),
				_: 2
			}, 1032, ["class"])]),
			_: 2
		}, 1032, ["open", "onUpdate:open"]))), 128));
	}
}), ge = { class: "flex items-center gap-2 px-1 py-1.5 text-left text-sm justify-start" }, _e = { class: "font-medium transition-all duration-300 line-clamp-1" }, ve = { class: "flex h-14 shrink-0 items-center gap-2 border-b w-full px-4" }, ye = { class: "flex-1" }, be = /* @__PURE__ */ o({
	inheritAttrs: !1,
	__name: "AdminLayout",
	props: { title: {
		type: String,
		default: "Dashboard"
	} },
	setup(e) {
		pe({
			id: "admin-tokens",
			source: ["system:admin", "custom"]
		}), de({ context: ["system:admin", "admin"] }), x({
			id: "zenith-plugin-admin",
			href: me,
			rel: "stylesheet"
		});
		let n = w("sidebar_open", {
			default: () => !0,
			maxAge: 604800,
			parse: (e) => e === "true",
			serialize: String
		});
		return (o, u) => {
			let d = p("router-link");
			return l(), t(h(H), {
				open: h(n),
				"onUpdate:open": u[0] ||= (e) => s(n) ? n.value = e : null
			}, {
				default: _(() => [a(h(T), {
					collapsible: "icon",
					variant: "sidebar"
				}, {
					default: _(() => [a(d, {
						to: "/admin",
						class: "hover:bg-sidebar-accent mb-4"
					}, {
						default: _(() => [a(h(U), { class: "border-b h-14 shrink-0 justify-center py-0" }, {
							default: _(() => [r("div", ge, [a(K, {
								class: c(["transition-all duration-300", h(S)("transition-all duration-300", h(n) ? "size-8" : "size-6 mx-auto")]),
								"class-icon": h(S)("transition-all duration-300", h(n) ? "size-5" : "size-3")
							}, null, 8, ["class", "class-icon"]), v(r("span", _e, " admin ", 512), [[g, h(n)]])])]),
							_: 1
						})]),
						_: 1
					}), a(h(B), { class: c(h(S)(h(n) ? "gap-4" : "gap-0")) }, {
						default: _(() => [a(he, { open: h(n) }, null, 8, ["open"])]),
						_: 1
					}, 8, ["class"])]),
					_: 1
				}), a(h(ie), null, {
					default: _(() => [r("header", ve, [
						a(h(F)),
						r("div", ye, [a(h(P), null, {
							default: _(() => [a(h(O), null, {
								default: _(() => [a(h(N), null, {
									default: _(() => [a(h(re), { class: "line-clamp-1" }, {
										default: _(() => [i(m(e.title), 1)]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						})]),
						a(h(z), { area: "AdminToolbar" })
					]), r("div", { class: c(h(S)("dashboard-layout-content overflow-auto", "h-[calc(100dvh-56px)]", "lg:max-w-[calc(100dvw-8px-var(--sidebar-width))]", "group-has-data-[collapsible=icon]/sidebar-wrapper:max-w-[calc(100dvw-var(--sidebar-width-icon))]", "p-5")) }, [f(o.$slots, "default")], 2)]),
					_: 3
				})]),
				_: 3
			}, 8, ["open"]);
		};
	}
});
export { be as default };

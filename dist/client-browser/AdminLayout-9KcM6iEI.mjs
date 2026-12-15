import { Fragment as e, createBlock as t, createElementBlock as n, createElementVNode as r, createTextVNode as i, createVNode as a, defineComponent as o, isRef as s, normalizeClass as c, openBlock as l, ref as u, renderList as d, renderSlot as f, resolveComponent as p, toDisplayString as m, unref as h, vShow as g, withCtx as _, withDirectives as v } from "vue";
import { a as y, f as b, o as x, t as S } from "./index.es-BfV3zMXB.mjs";
import { C, E as w, F as T, N as E, S as D, X as O, _ as k, a as A, b as j, c as M, h as N, i as P, k as F, l as I, m as L, nt as R, o as z, p as B, rt as ee, s as V, u as H, v as U, y as W, z as G } from "./index.es-BNFkHDOn.mjs";
import { RouterLink as K } from "vue-router";
import { t as q } from "./AdminService-CFj2wcyc.mjs";
import { t as J } from "./Logo-BxceEwns.mjs";
// src/client/facades/admin.ts
var Y = S.proxy(q), X = { class: "cursor-pointer hover:bg-muted px-2 rounded-md flex items-center gap-2 py-1" }, Z = /* @__PURE__ */ o({
	__name: "AdminLayoutMenu",
	props: { open: {
		type: Boolean,
		default: !0
	} },
	setup(i) {
		let o = u([]), s = b("sidebar_groups_open", {
			default: () => Y.menu.groups.map((e) => e.id),
			maxAge: 604800,
			parse: (e) => JSON.parse(e),
			serialize: (e) => JSON.stringify(Array.from(e))
		});
		function f() {
			o.value = Y.menu.mount();
		}
		function p(e, t) {
			t ? (s.value.push(e), s.value = Array.from(new Set(s.value))) : s.value = s.value.filter((t) => t !== e);
		}
		return f(), (u, f) => (l(!0), n(e, null, d(o.value, (o) => (l(), t(h(O), {
			key: o.id,
			open: h(s).includes(o.id),
			class: "group/collapsible",
			"onUpdate:open": (e) => p(o.id, e)
		}, {
			default: _(() => [a(h(U), { class: c((i.open, "py-0")) }, {
				default: _(() => [a(h(G), { class: c(["p-0 h-auto", i.open && o.label !== "ungrouped" ? "" : "hidden"]) }, {
					default: _(() => [a(h(E), { "as-child": "" }, {
						default: _(() => [r("div", X, m(o.label), 1)]),
						_: 2
					}, 1024)]),
					_: 2
				}, 1032, ["class"]), a(h(F), null, {
					default: _(() => [a(h(M), { class: "gap-0" }, {
						default: _(() => [(l(!0), n(e, null, d(o.items, (e, n) => (l(), t(h(R), { key: n }, {
							default: _(() => [i.open ? (l(), t(h(j), {
								key: 1,
								as: h(K),
								"is-active": e.to === u.$route.path,
								tooltip: e.label,
								size: "sm",
								to: h(y)(e.to ?? "#"),
								target: e.target ?? "_self"
							}, {
								default: _(() => [a(h(T), {
									icon: e.icon || "lucide:box",
									class: c(h(x)(i.open ? "" : "mx-auto"))
								}, null, 8, ["icon", "class"]), r("span", null, m(e.label.toLowerCase()), 1)]),
								_: 2
							}, 1032, [
								"as",
								"is-active",
								"tooltip",
								"to",
								"target"
							])) : (l(), t(h(A), { key: 0 }, {
								default: _(() => [a(h(D), null, {
									default: _(() => [a(h(k), null, {
										default: _(() => [a(h(j), {
											as: h(K),
											"is-active": e.to === u.$route.path,
											tooltip: e.label,
											size: "sm",
											to: h(y)(e.to ?? "#"),
											target: e.target ?? "_self"
										}, {
											default: _(() => [a(h(T), {
												icon: e.icon || "lucide:box",
												class: c(h(x)(i.open ? "" : "mx-auto"))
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
									}, 1024), a(h(z), { side: "right" }, {
										default: _(() => [r("span", null, m(o.label.toLowerCase()) + " - " + m(e.label), 1)]),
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
}), Q = { class: "flex items-center gap-2 px-1 py-1.5 text-left text-sm justify-start" }, $ = { class: "font-medium transition-all duration-300 line-clamp-1" }, te = { class: "flex h-14 shrink-0 items-center gap-2 border-b w-full px-4" }, ne = { class: "flex-1" }, re = /* @__PURE__ */ o({
	inheritAttrs: !1,
	__name: "AdminLayout",
	props: { title: {
		type: String,
		default: "Dashboard"
	} },
	setup(e) {
		let n = b("sidebar_open", {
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
				default: _(() => [a(h(C), {
					collapsible: "icon",
					variant: "sidebar"
				}, {
					default: _(() => [a(d, {
						to: "/admin",
						class: "hover:bg-sidebar-accent mb-4"
					}, {
						default: _(() => [a(h(N), { class: "border-b h-14 shrink-0 justify-center py-0" }, {
							default: _(() => [r("div", Q, [a(J, {
								class: c(["transition-all duration-300", h(x)("transition-all duration-300", h(n) ? "size-8" : "size-6 mx-auto")]),
								"class-icon": h(x)("transition-all duration-300", h(n) ? "size-5" : "size-3")
							}, null, 8, ["class", "class-icon"]), v(r("span", $, " admin ", 512), [[g, h(n)]])])]),
							_: 1
						})]),
						_: 1
					}), a(h(V), { class: c(h(x)(h(n) ? "gap-4" : "gap-0")) }, {
						default: _(() => [a(Z, { open: h(n) }, null, 8, ["open"])]),
						_: 1
					}, 8, ["class"])]),
					_: 1
				}), a(h(W), null, {
					default: _(() => [r("header", te, [
						a(h(B)),
						r("div", ne, [a(h(I), null, {
							default: _(() => [a(h(ee), null, {
								default: _(() => [a(h(L), null, {
									default: _(() => [a(h(P), { class: "line-clamp-1" }, {
										default: _(() => [i(m(e.title), 1)]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						})]),
						a(h(w), { area: "AdminToolbar" })
					]), r("div", { class: c(h(x)("dashboard-layout-content overflow-auto", "h-[calc(100dvh-56px)]", "lg:max-w-[calc(100dvw-8px-var(--sidebar-width))]", "group-has-data-[collapsible=icon]/sidebar-wrapper:max-w-[calc(100dvw-var(--sidebar-width-icon))]", "p-5")) }, [f(o.$slots, "default")], 2)]),
					_: 3
				})]),
				_: 3
			}, 8, ["open"]);
		};
	}
});
export { re as default };

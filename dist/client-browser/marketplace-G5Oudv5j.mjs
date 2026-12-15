import { Fragment as e, createBlock as t, createCommentVNode as n, createElementBlock as r, createElementVNode as i, createTextVNode as a, createVNode as o, defineComponent as s, normalizeClass as c, onMounted as l, openBlock as u, ref as d, renderList as f, toDisplayString as p, unref as m, withCtx as h } from "vue";
import { F as g, G as _, I as v, J as y, O as b, U as x, f as S, g as C, n as w, w as T } from "./index.es-BNFkHDOn.mjs";
import { i as E } from "./index.es-BfV3zMXB.mjs";
// src/client/pages/plugins/marketplace.vue?vue&type=script&setup=true&lang.ts
var D = { class: "mb-6 flex items-center justify-between" }, O = { class: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4" }, k = { class: "flex flex-1 min-w-0 items-center gap-3" }, A = { class: "flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted" }, j = { class: "flex flex-col min-w-0 gap-1" }, M = ["href"], N = {
	key: 0,
	class: "flex gap-2 rounded-md border border-destructive/20 bg-destructive/5 p-2 text-xs leading-relaxed text-destructive"
}, P = /* @__PURE__ */ s({
	__name: "marketplace",
	setup(s) {
		let P = d([]), F = d(!1);
		function I(e) {
			let t = e.zenithConfig?.id || e.name || e.repository_name || e.repository;
			return `/admin/plugins/marketplace/${encodeURIComponent(t)}`;
		}
		async function L() {
			F.value = !0;
			let [e, t] = await E.try("/api/plugins/marketplace");
			F.value = !1, e || (P.value = t.items);
		}
		return l(L), (s, l) => (u(), r(e, null, [i("div", D, [i("div", null, [o(m(T), null, {
			default: h(() => [a(p(s.$t("Plugin marketplace")), 1)]),
			_: 1
		}), o(m(S), null, {
			default: h(() => [a(p(s.$t("Browse plugins available from the marketplace.")), 1)]),
			_: 1
		})]), o(m(w), {
			variant: "outline",
			size: "icon",
			disabled: F.value,
			onClick: L
		}, {
			default: h(() => [o(m(g), {
				name: "RotateCcw",
				class: c({ "animate-spin": F.value })
			}, null, 8, ["class"])]),
			_: 1
		}, 8, ["disabled"])]), i("div", O, [(u(!0), r(e, null, f(P.value, (e) => (u(), t(m(x), {
			key: `${e.repository}:${e.branch}`,
			class: "flex flex-col border-muted/80 transition-shadow hover:shadow-md"
		}, {
			default: h(() => [
				o(m(y), { class: "flex" }, {
					default: h(() => [i("div", k, [i("div", A, [o(m(g), {
						name: "Puzzle",
						class: "size-4 text-muted-foreground"
					})]), i("div", j, [o(m(b), { class: "truncate" }, {
						default: h(() => [a(p(e.name || e.repository_name || e.repository), 1)]),
						_: 2
					}, 1024), i("a", {
						href: e.repository,
						target: "_blank",
						rel: "noreferrer",
						class: "text-xs text-muted-foreground truncate"
					}, p(e.repository_name || e.repository), 9, M)])]), o(m(C), {
						variant: "outline",
						size: "xs",
						class: "h-full"
					}, {
						default: h(() => [a(p(e.hash?.slice(0, 7) || "-"), 1)]),
						_: 2
					}, 1024)]),
					_: 2
				}, 1024),
				o(m(v), null, {
					default: h(() => [i("div", null, p(e.description || s.$t("No description available")), 1), e.error ? (u(), r("div", N, [o(m(g), {
						name: "CircleAlert",
						class: "mt-0.5 size-4 shrink-0"
					}), a(" " + p(e.error), 1)])) : n("", !0)]),
					_: 2
				}, 1024),
				o(m(_), { class: "flex justify-end gap-2" }, {
					default: h(() => [o(m(w), {
						variant: "outline",
						sm: "sm",
						to: I(e)
					}, {
						default: h(() => [o(m(g), {
							name: "Eye",
							class: "size-3.5 shrink-0"
						}), a(" " + p(s.$t("View")), 1)]),
						_: 1
					}, 8, ["to"])]),
					_: 2
				}, 1024)
			]),
			_: 2
		}, 1024))), 128))])], 64));
	}
});
export { P as default };

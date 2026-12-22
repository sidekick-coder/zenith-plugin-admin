import { computed as e, createCommentVNode as t, createElementBlock as n, createElementVNode as r, createTextVNode as i, createVNode as a, defineComponent as o, onMounted as s, openBlock as c, ref as l, toDisplayString as u, unref as d, withCtx as f } from "vue";
import { n as p, o as m, p as h, u as g } from "./index.es-Gq5Vs5Un.mjs";
import { $ as _, D as v, M as y, a as b, g as x, j as S, nt as C, x as w, y as T } from "./index.es-B4ouj9tw.mjs";
// src/client/pages/marketplace/[pluginId].vue?vue&type=script&setup=true&lang.ts
var E = {
	key: 0,
	class: "space-y-4"
}, D = {
	key: 1,
	class: "space-y-6"
}, O = { class: "flex items-start justify-between gap-4" }, k = { class: "min-w-0" }, A = { class: "flex shrink-0 gap-2" }, j = { class: "grid gap-6 lg:grid-cols-[24rem_minmax(0,1fr)]" }, M = ["href"], N = { class: "truncate" }, P = { class: "space-y-4" }, F = { class: "text-xs text-muted-foreground" }, I = { class: "mt-1" }, L = ["title"], R = { key: 1 }, z = {
	key: 0,
	class: "rounded-md border border-destructive/20 bg-destructive/5 p-3 text-xs leading-relaxed text-destructive"
}, B = { class: "bg-muted rounded-md p-4 text-sm leading-relaxed" }, V = ["innerHTML"], H = {
	key: 1,
	class: "text-sm text-muted-foreground"
}, U = /* @__PURE__ */ o({
	__name: "[pluginId]",
	setup(o) {
		let U = m(), W = e(() => U.params.pluginId), G = l(), K = l(!0), q = l(!1);
		async function J() {
			let [e, t] = await p.try(`/api/plugins/marketplace/${encodeURIComponent(W.value)}`);
			K.value = !1, e || (G.value = t);
		}
		async function Y() {
			if (!G.value) return;
			if (!G.value.branches.find((e) => e.main)) {
				g.error($t("No main branch found for this plugin"));
				return;
			}
			q.value = !0;
			let [e] = await p.try("/api/plugins/installed/install", {
				method: "POST",
				data: {
					repository: G.value.repository,
					branch: G.value.branch
				}
			});
			e ? q.value = !1 : (g.success($t("Installed successfully")), await new Promise((e) => setTimeout(e, 800)), h({ redirectTo: "/admin/plugins" }));
		}
		return s(J), (e, o) => K.value ? (c(), n("div", E, [a(d(S), { class: "h-28 w-full" }), a(d(S), { class: "h-96 w-full" })])) : G.value ? (c(), n("div", D, [r("div", O, [r("div", k, [a(d(y), null, {
			default: f(() => [i(u(G.value.name || G.value.repository_name || G.value.repository), 1)]),
			_: 1
		}), a(d(C), null, {
			default: f(() => [i(u(G.value.description || e.$t("No description available")), 1)]),
			_: 1
		})]), r("div", A, [a(d(T), {
			loading: q.value,
			disabled: !!G.value.error,
			onClick: Y
		}, {
			default: f(() => [a(d(v), { name: "Download" }), i(" " + u(e.$t("Install")), 1)]),
			_: 1
		}, 8, ["loading", "disabled"])])]), r("div", j, [a(d(w), null, {
			default: f(() => [a(d(b), null, {
				default: f(() => [a(d(x), null, {
					default: f(() => [i(u(e.$t("Plugin details")), 1)]),
					_: 1
				})]),
				_: 1
			}), a(d(_), { class: "space-y-5 text-sm" }, {
				default: f(() => [
					r("a", {
						href: G.value.repository,
						target: "_blank",
						rel: "noreferrer",
						class: "flex items-center gap-2 rounded-md border px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
					}, [
						a(d(v), {
							name: "Github",
							class: "size-4 shrink-0"
						}),
						r("span", N, u(G.value.repository_name || G.value.repository), 1),
						a(d(v), {
							name: "ExternalLink",
							class: "ml-auto size-3.5 shrink-0"
						})
					], 8, M),
					r("dl", P, [r("div", null, [r("dt", F, u(e.$t("Version")), 1), r("dd", I, [G.value.version ? (c(), n("span", {
						key: 0,
						title: G.value.version,
						class: "cursor-help font-mono text-xs font-medium"
					}, u(G.value.version.slice(0, 7)), 9, L)) : (c(), n("span", R, "-"))])])]),
					G.value.error ? (c(), n("div", z, u(G.value.error), 1)) : t("", !0)
				]),
				_: 1
			})]),
			_: 1
		}), a(d(w), null, {
			default: f(() => [a(d(b), null, {
				default: f(() => [a(d(x), null, {
					default: f(() => [i(u(e.$t("README")), 1)]),
					_: 1
				})]),
				_: 1
			}), a(d(_), null, {
				default: f(() => [r("div", B, [G.value.readme ? (c(), n("div", {
					key: 0,
					class: "whitespace-pre-line",
					innerHTML: G.value.readme
				}, null, 8, V)) : (c(), n("p", H, u(e.$t("No README available")), 1))])]),
				_: 1
			})]),
			_: 1
		})])])) : t("", !0);
	}
});
export { U as default };

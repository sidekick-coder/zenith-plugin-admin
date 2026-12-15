import { computed as e, createCommentVNode as t, createElementBlock as n, createElementVNode as r, createTextVNode as i, createVNode as a, defineComponent as o, onMounted as s, openBlock as c, ref as l, toDisplayString as u, unref as d, withCtx as f } from "vue";
import { useRoute as p } from "vue-router";
import { d as m, i as h, n as g } from "./index.es-BfV3zMXB.mjs";
import { F as _, I as v, J as y, O as b, U as x, f as S, n as C, r as w, w as T } from "./index.es-BNFkHDOn.mjs";
// src/client/pages/plugins/marketplace/[pluginId].vue?vue&type=script&setup=true&lang.ts
var E = {
	key: 0,
	class: "space-y-4"
}, D = {
	key: 1,
	class: "space-y-6"
}, O = { class: "flex items-start justify-between gap-4" }, k = { class: "min-w-0" }, A = { class: "flex shrink-0 gap-2" }, j = { class: "grid gap-6 lg:grid-cols-[24rem_minmax(0,1fr)]" }, M = ["href"], N = { class: "truncate" }, P = { class: "space-y-4" }, F = { class: "text-xs text-muted-foreground" }, I = { class: "mt-1 font-medium" }, L = { class: "text-xs text-muted-foreground" }, R = { class: "mt-1" }, z = ["title"], B = { key: 1 }, V = {
	key: 0,
	class: "rounded-md border border-destructive/20 bg-destructive/5 p-3 text-xs leading-relaxed text-destructive"
}, H = ["innerHTML"], U = {
	key: 1,
	class: "text-sm text-muted-foreground"
}, W = /* @__PURE__ */ o({
	__name: "[pluginId]",
	setup(o) {
		let W = p(), G = e(() => W.params.pluginId), K = l(), q = l(!0), J = l(!1);
		async function Y() {
			let [e, t] = await h.try(`/api/plugins/marketplace/${G.value}`);
			q.value = !1, e || (K.value = t);
		}
		async function X() {
			if (!K.value) return;
			J.value = !0;
			let [e] = await h.try("/api/plugins/install", {
				method: "POST",
				data: {
					repository: K.value.repository,
					branch: K.value.branch
				}
			});
			e ? J.value = !1 : (m.success($t("Installed successfully")), await new Promise((e) => setTimeout(e, 800)), g({ redirectTo: "/admin/plugins" }));
		}
		return s(Y), (e, o) => q.value ? (c(), n("div", E, [a(d(w), { class: "h-28 w-full" }), a(d(w), { class: "h-96 w-full" })])) : K.value ? (c(), n("div", D, [r("div", O, [r("div", k, [a(d(T), null, {
			default: f(() => [i(u(K.value.name || K.value.repository_name || K.value.repository), 1)]),
			_: 1
		}), a(d(S), null, {
			default: f(() => [i(u(K.value.description || e.$t("No description available")), 1)]),
			_: 1
		})]), r("div", A, [a(d(C), {
			variant: "outline",
			to: "/admin/plugins/marketplace"
		}, {
			default: f(() => [i(u(e.$t("Back")), 1)]),
			_: 1
		}), a(d(C), {
			loading: J.value,
			disabled: !!K.value.error,
			onClick: X
		}, {
			default: f(() => [a(d(_), { name: "Download" }), i(" " + u(e.$t("Install")), 1)]),
			_: 1
		}, 8, ["loading", "disabled"])])]), r("div", j, [a(d(x), null, {
			default: f(() => [a(d(y), null, {
				default: f(() => [a(d(b), null, {
					default: f(() => [i(u(e.$t("Plugin details")), 1)]),
					_: 1
				})]),
				_: 1
			}), a(d(v), { class: "space-y-5 text-sm" }, {
				default: f(() => [
					r("a", {
						href: K.value.repository,
						target: "_blank",
						rel: "noreferrer",
						class: "flex items-center gap-2 rounded-md border px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
					}, [
						a(d(_), {
							name: "Github",
							class: "size-4 shrink-0"
						}),
						r("span", N, u(K.value.repository_name || K.value.repository), 1),
						a(d(_), {
							name: "ExternalLink",
							class: "ml-auto size-3.5 shrink-0"
						})
					], 8, M),
					r("dl", P, [r("div", null, [r("dt", F, u(e.$t("Branch")), 1), r("dd", I, u(K.value.branch), 1)]), r("div", null, [r("dt", L, u(e.$t("Version")), 1), r("dd", R, [K.value.version ? (c(), n("span", {
						key: 0,
						title: K.value.version,
						class: "cursor-help font-mono text-xs font-medium"
					}, u(K.value.version.slice(0, 7)), 9, z)) : (c(), n("span", B, "-"))])])]),
					K.value.error ? (c(), n("div", V, u(K.value.error), 1)) : t("", !0)
				]),
				_: 1
			})]),
			_: 1
		}), a(d(x), null, {
			default: f(() => [a(d(y), null, {
				default: f(() => [a(d(b), null, {
					default: f(() => [i(u(e.$t("README")), 1)]),
					_: 1
				})]),
				_: 1
			}), a(d(v), null, {
				default: f(() => [K.value.readme_html ? (c(), n("div", {
					key: 0,
					class: "space-y-4 text-sm leading-6 [&_a]:text-primary [&_a]:underline [&_h1]:text-2xl [&_h1]:font-semibold [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:text-lg [&_h3]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_ol]:space-y-1 [&_p]:text-foreground [&_ul]:space-y-1",
					innerHTML: K.value.readme_html
				}, null, 8, H)) : (c(), n("p", U, u(e.$t("No README available")), 1))]),
				_: 1
			})]),
			_: 1
		})])])) : t("", !0);
	}
});
export { W as default };

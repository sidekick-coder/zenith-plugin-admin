import { Fragment as e, computed as t, createBlock as n, createCommentVNode as r, createElementBlock as i, createElementVNode as a, createTextVNode as o, createVNode as s, defineComponent as c, normalizeClass as l, onMounted as u, openBlock as d, ref as f, renderList as p, toDisplayString as m, unref as h, watch as g, withCtx as _ } from "vue";
import { i as v, n as y } from "./index.es-BfV3zMXB.mjs";
import { D as b, F as x, I as S, J as C, O as w, U as T, Z as E, d as D, g as O, n as k } from "./index.es-BNFkHDOn.mjs";
// src/client/components/PluginVersions.vue?vue&type=script&setup=true&lang.ts
var A = { class: "flex items-center gap-2" }, j = { class: "flex items-center gap-2" }, M = { class: "px-4 py-6 text-center text-sm text-muted-foreground" }, N = { class: "flex flex-wrap gap-2" }, ee = { class: "rounded-md border divide-y" }, te = {
	key: 0,
	class: "px-4 py-6 text-center text-sm text-muted-foreground"
}, ne = {
	key: 0,
	class: "px-4 py-6 text-center text-sm text-muted-foreground"
}, P = { class: "flex items-center gap-3 min-w-0" }, F = { class: "min-w-0" }, I = { class: "flex items-center gap-2" }, L = { class: "text-sm truncate" }, R = { class: "text-xs text-muted-foreground mt-0.5" }, z = { class: "flex items-center gap-2 shrink-0" }, B = /* @__PURE__ */ c({
	inheritAttrs: !1,
	__name: "PluginVersions",
	props: { plugin: {
		type: Object,
		required: !0
	} },
	setup(c) {
		let B = c, V = t(() => B.plugin.branches.filter((e) => !!e.branch)), H = f(null), U = f(), W = f(!1), G = f(10), K = f(0), q = f(0), J = f(1), Y = f(0), X = f([]), Z = f(!1);
		function Q(e) {
			return e.hash === H.value?.git_commit_hash || e.short_hash === H.value?.git_commit_hash;
		}
		async function re() {
			let e = V.value.find((e) => e.main);
			e && (U.value = e.branch), !e && V.value.length > 0 && (U.value = V.value[0].branch);
			let [t, n] = await v.try(`/api/plugins/${B.plugin.id}/version`);
			t || (H.value = n);
		}
		async function $() {
			if (!U.value) return;
			Z.value = !0, X.value = [];
			let e = {
				limit: G.value,
				offset: K.value,
				branch: U.value
			}, [t, n] = await v.try(`/api/plugins/${B.plugin.id}/git/commits`, { query: e });
			t || (X.value = n.items, J.value = Math.floor(K.value / G.value) + 1, q.value = n.total, Y.value = Math.ceil(q.value / G.value)), Z.value = !1;
		}
		function ie(e) {
			J.value = e, K.value = (e - 1) * G.value, $();
		}
		async function ae(e) {
			let [t] = await v.try(`/api/plugins/${B.plugin.id}/checkout`, {
				method: "POST",
				data: {
					commit_hash: e.hash,
					version_channel: U.value
				}
			});
			t || y();
		}
		return g(U, () => {
			K.value = 0, $();
		}), u(async () => {
			await re(), $();
		}), (t, c) => (d(), n(h(T), null, {
			default: _(() => [s(h(C), { class: "flex items-center justify-between" }, {
				default: _(() => [a("div", A, [s(h(x), {
					name: "GitCommit",
					class: "size-5"
				}), a("div", null, [s(h(w), null, {
					default: _(() => [o(m(t.$t("Versions")), 1)]),
					_: 1
				}), s(h(b), null, {
					default: _(() => [o(m(t.$t("Manage plugin version and channel")), 1)]),
					_: 1
				})])]), a("div", j, [s(h(k), {
					variant: "outline",
					size: "icon",
					class: "size-9",
					disabled: Z.value,
					onClick: $
				}, {
					default: _(() => [s(h(x), {
						name: "RefreshCw",
						class: l(["size-4", Z.value ? "animate-spin" : ""])
					}, null, 8, ["class"])]),
					_: 1
				}, 8, ["disabled"]), s(h(k), {
					variant: "outline",
					disabled: W.value,
					to: `/admin/plugins/${B.plugin.id}/update`
				}, {
					default: _(() => [s(h(x), {
						name: "Download",
						class: l(["size-4", W.value ? "animate-pulse" : ""])
					}, null, 8, ["class"]), o(" " + m(t.$t("Update")), 1)]),
					_: 1
				}, 8, ["disabled", "to"])])]),
				_: 1
			}), V.value.length ? (d(), n(h(S), {
				key: 1,
				class: "space-y-4"
			}, {
				default: _(() => [a("div", N, [(d(!0), i(e, null, p(V.value, (e) => (d(), n(h(k), {
					key: e.branch,
					variant: U.value === e.branch ? "default" : "outline",
					size: "sm",
					onClick: (t) => U.value = e.branch
				}, {
					default: _(() => [s(h(x), {
						name: "GitBranch",
						class: "size-3.5"
					}), o(" " + m(e.label || e.branch), 1)]),
					_: 2
				}, 1032, ["variant", "onClick"]))), 128))]), a("div", ee, [Z.value ? (d(), i("div", te, m(t.$t("Loading...")), 1)) : (d(), i(e, { key: 1 }, [X.value.length === 0 ? (d(), i("div", ne, m(t.$t("No commits found")), 1)) : (d(!0), i(e, { key: 1 }, p(X.value, (e) => (d(), i("div", {
					key: e.hash,
					class: l(["flex items-center justify-between gap-4 px-4 py-3 transition-colors", Q(e) ? "bg-primary/5" : "hover:bg-muted/50"])
				}, [a("div", P, [a("div", { class: l(["flex items-center justify-center size-5 rounded-full border-2 shrink-0 transition-colors", Q(e) ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/30"]) }, [Q(e) ? (d(), n(h(x), {
					key: 0,
					name: "Check",
					class: "size-3"
				})) : r("", !0)], 2), a("div", F, [a("div", I, [s(h(O), {
					variant: "outline",
					class: "font-mono text-xs shrink-0"
				}, {
					default: _(() => [o(m(e.short_hash), 1)]),
					_: 2
				}, 1024), a("span", L, m(e.message), 1)]), a("p", R, m(e.author_name) + " · " + m(t.$dt(e.date)), 1)])]), a("div", z, [Q(e) ? (d(), n(h(O), {
					key: 0,
					variant: "secondary"
				}, {
					default: _(() => [o(m(t.$t("Current")), 1)]),
					_: 1
				})) : r("", !0), Q(e) ? r("", !0) : (d(), n(h(D), {
					key: 1,
					variant: "outline",
					size: "sm",
					title: t.$t("Change version"),
					description: t.$t("Are you sure you want to switch to version :0?", [e.short_hash]),
					"toast-on-success": "",
					onConfirm: (t) => ae(e)
				}, {
					default: _(() => [s(h(x), {
						name: "GitPullRequest",
						class: "size-3.5"
					}), o(" " + m(t.$t("Checkout")), 1)]),
					_: 1
				}, 8, [
					"title",
					"description",
					"onConfirm"
				]))])], 2))), 128)), Y.value > 1 ? (d(), n(h(E), {
					key: 2,
					page: J.value,
					"total-pages": Y.value,
					class: "my-4",
					"onUpdate:page": ie
				}, null, 8, ["page", "total-pages"])) : r("", !0)], 64))])]),
				_: 1
			})) : (d(), n(h(S), { key: 0 }, {
				default: _(() => [a("div", M, m(t.$t("No branches declared for this plugin")), 1)]),
				_: 1
			}))]),
			_: 1
		}));
	}
});
export { B as default };

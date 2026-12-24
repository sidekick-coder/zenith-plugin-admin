import { Fragment as e, computed as t, createBlock as n, createCommentVNode as r, createTextVNode as i, createVNode as a, defineComponent as o, onMounted as s, openBlock as c, ref as l, renderList as u, toDisplayString as d, unref as f, useSSRContext as p, watch as m, withCtx as h } from "vue";
import { ssrInterpolate as g, ssrRenderClass as _, ssrRenderComponent as v, ssrRenderList as y } from "vue/server-renderer";
import { fetcher as b, waitForServer as x } from "@sidekick-coder/zenith-kit/client";
import { Badge as S, Card as C, CardContent as w, CardDescription as T, CardHeader as E, CardTitle as D, ZAlert as O, ZButton as k, ZIcon as A, ZPagination as j } from "@sidekick-coder/zenith-kit/components";
// src/client/components/PluginVersions.vue?vue&type=script&setup=true&lang.ts
var M = /*@__PURE__*/ o({
	inheritAttrs: !1,
	__name: "PluginVersions",
	__ssrInlineRender: !0,
	props: { plugin: {
		type: Object,
		required: !0
	} },
	setup(o) {
		let p = o, M = t(() => p.plugin.branches.filter((e) => !!e.branch)), N = l(null), P = l(), F = l(!1), I = l(10), L = l(0), R = l(0), z = l(1), B = l(0), V = l([]), H = l(!1);
		function U(e) {
			return e.hash === N.value?.git_commit_hash || e.short_hash === N.value?.git_commit_hash;
		}
		async function W() {
			let e = M.value.find((e) => e.main);
			e && (P.value = e.branch), !e && M.value.length > 0 && (P.value = M.value[0].branch);
			let [t, n] = await b.try(`/api/plugins/installed/${p.plugin.id}/version`);
			t || (N.value = n);
		}
		async function G() {
			if (!P.value) return;
			H.value = !0, V.value = [];
			let e = {
				limit: I.value,
				offset: L.value,
				branch: P.value
			}, [t, n] = await b.try(`/api/plugins/installed/${p.plugin.id}/git/commits`, { query: e });
			t || (V.value = n.items, z.value = Math.floor(L.value / I.value) + 1, R.value = n.total, B.value = Math.ceil(R.value / I.value)), H.value = !1;
		}
		function K(e) {
			z.value = e, L.value = (e - 1) * I.value, G();
		}
		async function q(e) {
			let [t] = await b.try(`/api/plugins/installed/${p.plugin.id}/checkout`, {
				method: "POST",
				data: {
					commit_hash: e.hash,
					version_channel: P.value
				}
			});
			t || x();
		}
		return m(P, () => {
			L.value = 0, G();
		}), s(async () => {
			await W(), G();
		}), (t, o, s, l) => {
			o(v(f(C), l, {
				default: h((o, s, l, m) => {
					if (s) s(v(f(E), { class: "flex items-center justify-between" }, {
						default: h((e, n, r, o) => {
							if (n) n(`<div class="flex items-center gap-2"${o}>`), n(v(f(A), {
								name: "GitCommit",
								class: "size-5"
							}, null, r, o)), n(`<div${o}>`), n(v(f(D), null, {
								default: h((e, n, r, a) => {
									if (n) n(`${g(t.$t("Versions"))}`);
									else return [i(d(t.$t("Versions")), 1)];
								}),
								_: 1
							}, r, o)), n(v(f(T), null, {
								default: h((e, n, r, a) => {
									if (n) n(`${g(t.$t("Manage plugin version and channel"))}`);
									else return [i(d(t.$t("Manage plugin version and channel")), 1)];
								}),
								_: 1
							}, r, o)), n(`</div></div><div class="flex items-center gap-2"${o}>`), n(v(f(k), {
								variant: "outline",
								size: "icon",
								class: "size-9",
								disabled: H.value,
								onClick: G
							}, {
								default: h((e, t, n, r) => {
									if (t) t(v(f(A), {
										name: "RefreshCw",
										class: ["size-4", H.value ? "animate-spin" : ""]
									}, null, n, r));
									else return [a(f(A), {
										name: "RefreshCw",
										class: ["size-4", H.value ? "animate-spin" : ""]
									}, null, 8, ["class"])];
								}),
								_: 1
							}, r, o)), n(v(f(k), {
								variant: "outline",
								disabled: F.value,
								to: `/admin/plugins/installed/${p.plugin.id}/update`
							}, {
								default: h((e, n, r, o) => {
									if (n) n(v(f(A), {
										name: "Download",
										class: ["size-4", F.value ? "animate-pulse" : ""]
									}, null, r, o)), n(` ${g(t.$t("Update"))}`);
									else return [a(f(A), {
										name: "Download",
										class: ["size-4", F.value ? "animate-pulse" : ""]
									}, null, 8, ["class"]), i(" " + d(t.$t("Update")), 1)];
								}),
								_: 1
							}, r, o)), n("</div>");
							else return [a("div", { class: "flex items-center gap-2" }, [a(f(A), {
								name: "GitCommit",
								class: "size-5"
							}), a("div", null, [a(f(D), null, {
								default: h(() => [i(d(t.$t("Versions")), 1)]),
								_: 1
							}), a(f(T), null, {
								default: h(() => [i(d(t.$t("Manage plugin version and channel")), 1)]),
								_: 1
							})])]), a("div", { class: "flex items-center gap-2" }, [a(f(k), {
								variant: "outline",
								size: "icon",
								class: "size-9",
								disabled: H.value,
								onClick: G
							}, {
								default: h(() => [a(f(A), {
									name: "RefreshCw",
									class: ["size-4", H.value ? "animate-spin" : ""]
								}, null, 8, ["class"])]),
								_: 1
							}, 8, ["disabled"]), a(f(k), {
								variant: "outline",
								disabled: F.value,
								to: `/admin/plugins/installed/${p.plugin.id}/update`
							}, {
								default: h(() => [a(f(A), {
									name: "Download",
									class: ["size-4", F.value ? "animate-pulse" : ""]
								}, null, 8, ["class"]), i(" " + d(t.$t("Update")), 1)]),
								_: 1
							}, 8, ["disabled", "to"])])];
						}),
						_: 1
					}, l, m)), M.value.length ? s(v(f(w), { class: "space-y-4" }, {
						default: h((o, s, l, p) => {
							if (s) s(`<div class="flex flex-wrap gap-2"${p}><!--[-->`), y(M.value, (e) => {
								s(v(f(k), {
									key: e.branch,
									variant: P.value === e.branch ? "default" : "outline",
									size: "sm",
									onClick: (t) => P.value = e.branch
								}, {
									default: h((t, n, r, o) => {
										if (n) n(v(f(A), {
											name: "GitBranch",
											class: "size-3.5"
										}, null, r, o)), n(` ${g(e.label || e.branch)}`);
										else return [a(f(A), {
											name: "GitBranch",
											class: "size-3.5"
										}), i(" " + d(e.label || e.branch), 1)];
									}),
									_: 2
								}, l, p));
							}), s(`<!--]--></div><div class="rounded-md border divide-y"${p}>`), H.value ? s(`<div class="px-4 py-6 text-center text-sm text-muted-foreground"${p}>${g(t.$t("Loading..."))}</div>`) : (s("<!--[-->"), V.value.length === 0 ? s(`<div class="px-4 py-6 text-center text-sm text-muted-foreground"${p}>${g(t.$t("No commits found"))}</div>`) : (s("<!--[-->"), y(V.value, (e) => {
								s(`<div class="${_([U(e) ? "bg-primary/5" : "hover:bg-muted/50", "flex items-center justify-between gap-4 px-4 py-3 transition-colors"])}"${p}><div class="flex items-center gap-3 min-w-0"${p}><div class="${_([U(e) ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/30", "flex items-center justify-center size-5 rounded-full border-2 shrink-0 transition-colors"])}"${p}>`), U(e) ? s(v(f(A), {
									name: "Check",
									class: "size-3"
								}, null, l, p)) : s("<!---->"), s(`</div><div class="min-w-0"${p}><div class="flex items-center gap-2"${p}>`), s(v(f(S), {
									variant: "outline",
									class: "font-mono text-xs shrink-0"
								}, {
									default: h((t, n, r, a) => {
										if (n) n(`${g(e.short_hash)}`);
										else return [i(d(e.short_hash), 1)];
									}),
									_: 2
								}, l, p)), s(`<span class="text-sm truncate"${p}>${g(e.message)}</span></div><p class="text-xs text-muted-foreground mt-0.5"${p}>${g(e.author_name)} · ${g(t.$dt(e.date))}</p></div></div><div class="flex items-center gap-2 shrink-0"${p}>`), U(e) ? s(v(f(S), { variant: "secondary" }, {
									default: h((e, n, r, a) => {
										if (n) n(`${g(t.$t("Current"))}`);
										else return [i(d(t.$t("Current")), 1)];
									}),
									_: 2
								}, l, p)) : s("<!---->"), s(v(f(O), {
									handler: () => q(e),
									title: t.$t("Change version"),
									description: t.$t("Are you sure you want to switch to version :0?", [e.short_hash])
								}, {
									default: h((o, s, l, u) => {
										if (s) U(e) ? s("<!---->") : s(v(f(k), {
											variant: "outline",
											size: "sm"
										}, {
											default: h((e, n, r, o) => {
												if (n) n(v(f(A), {
													name: "GitPullRequest",
													class: "size-3.5"
												}, null, r, o)), n(` ${g(t.$t("Checkout"))}`);
												else return [a(f(A), {
													name: "GitPullRequest",
													class: "size-3.5"
												}), i(" " + d(t.$t("Checkout")), 1)];
											}),
											_: 2
										}, l, u));
										else return [U(e) ? r("", !0) : (c(), n(f(k), {
											key: 0,
											variant: "outline",
											size: "sm"
										}, {
											default: h(() => [a(f(A), {
												name: "GitPullRequest",
												class: "size-3.5"
											}), i(" " + d(t.$t("Checkout")), 1)]),
											_: 1
										}))];
									}),
									_: 2
								}, l, p)), s("</div></div>");
							}), s("<!--]-->")), B.value > 1 ? s(v(f(j), {
								page: z.value,
								"total-pages": B.value,
								class: "my-4",
								"onUpdate:page": K
							}, null, l, p)) : s("<!---->"), s("<!--]-->")), s("</div>");
							else return [a("div", { class: "flex flex-wrap gap-2" }, [(c(!0), n(e, null, u(M.value, (e) => (c(), n(f(k), {
								key: e.branch,
								variant: P.value === e.branch ? "default" : "outline",
								size: "sm",
								onClick: (t) => P.value = e.branch
							}, {
								default: h(() => [a(f(A), {
									name: "GitBranch",
									class: "size-3.5"
								}), i(" " + d(e.label || e.branch), 1)]),
								_: 2
							}, 1032, ["variant", "onClick"]))), 128))]), a("div", { class: "rounded-md border divide-y" }, [H.value ? (c(), n("div", {
								key: 0,
								class: "px-4 py-6 text-center text-sm text-muted-foreground"
							}, d(t.$t("Loading...")), 1)) : (c(), n(e, { key: 1 }, [V.value.length === 0 ? (c(), n("div", {
								key: 0,
								class: "px-4 py-6 text-center text-sm text-muted-foreground"
							}, d(t.$t("No commits found")), 1)) : (c(!0), n(e, { key: 1 }, u(V.value, (e) => (c(), n("div", {
								key: e.hash,
								class: ["flex items-center justify-between gap-4 px-4 py-3 transition-colors", U(e) ? "bg-primary/5" : "hover:bg-muted/50"]
							}, [a("div", { class: "flex items-center gap-3 min-w-0" }, [a("div", { class: ["flex items-center justify-center size-5 rounded-full border-2 shrink-0 transition-colors", U(e) ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/30"] }, [U(e) ? (c(), n(f(A), {
								key: 0,
								name: "Check",
								class: "size-3"
							})) : r("", !0)], 2), a("div", { class: "min-w-0" }, [a("div", { class: "flex items-center gap-2" }, [a(f(S), {
								variant: "outline",
								class: "font-mono text-xs shrink-0"
							}, {
								default: h(() => [i(d(e.short_hash), 1)]),
								_: 2
							}, 1024), a("span", { class: "text-sm truncate" }, d(e.message), 1)]), a("p", { class: "text-xs text-muted-foreground mt-0.5" }, d(e.author_name) + " · " + d(t.$dt(e.date)), 1)])]), a("div", { class: "flex items-center gap-2 shrink-0" }, [U(e) ? (c(), n(f(S), {
								key: 0,
								variant: "secondary"
							}, {
								default: h(() => [i(d(t.$t("Current")), 1)]),
								_: 1
							})) : r("", !0), a(f(O), {
								handler: () => q(e),
								title: t.$t("Change version"),
								description: t.$t("Are you sure you want to switch to version :0?", [e.short_hash])
							}, {
								default: h(() => [U(e) ? r("", !0) : (c(), n(f(k), {
									key: 0,
									variant: "outline",
									size: "sm"
								}, {
									default: h(() => [a(f(A), {
										name: "GitPullRequest",
										class: "size-3.5"
									}), i(" " + d(t.$t("Checkout")), 1)]),
									_: 1
								}))]),
								_: 2
							}, 1032, [
								"handler",
								"title",
								"description"
							])])], 2))), 128)), B.value > 1 ? (c(), n(f(j), {
								key: 2,
								page: z.value,
								"total-pages": B.value,
								class: "my-4",
								"onUpdate:page": K
							}, null, 8, ["page", "total-pages"])) : r("", !0)], 64))])];
						}),
						_: 1
					}, l, m)) : s(v(f(w), null, {
						default: h((e, n, r, i) => {
							if (n) n(`<div class="px-4 py-6 text-center text-sm text-muted-foreground"${i}>${g(t.$t("No branches declared for this plugin"))}</div>`);
							else return [a("div", { class: "px-4 py-6 text-center text-sm text-muted-foreground" }, d(t.$t("No branches declared for this plugin")), 1)];
						}),
						_: 1
					}, l, m));
					else return [a(f(E), { class: "flex items-center justify-between" }, {
						default: h(() => [a("div", { class: "flex items-center gap-2" }, [a(f(A), {
							name: "GitCommit",
							class: "size-5"
						}), a("div", null, [a(f(D), null, {
							default: h(() => [i(d(t.$t("Versions")), 1)]),
							_: 1
						}), a(f(T), null, {
							default: h(() => [i(d(t.$t("Manage plugin version and channel")), 1)]),
							_: 1
						})])]), a("div", { class: "flex items-center gap-2" }, [a(f(k), {
							variant: "outline",
							size: "icon",
							class: "size-9",
							disabled: H.value,
							onClick: G
						}, {
							default: h(() => [a(f(A), {
								name: "RefreshCw",
								class: ["size-4", H.value ? "animate-spin" : ""]
							}, null, 8, ["class"])]),
							_: 1
						}, 8, ["disabled"]), a(f(k), {
							variant: "outline",
							disabled: F.value,
							to: `/admin/plugins/installed/${p.plugin.id}/update`
						}, {
							default: h(() => [a(f(A), {
								name: "Download",
								class: ["size-4", F.value ? "animate-pulse" : ""]
							}, null, 8, ["class"]), i(" " + d(t.$t("Update")), 1)]),
							_: 1
						}, 8, ["disabled", "to"])])]),
						_: 1
					}), M.value.length ? (c(), n(f(w), {
						key: 1,
						class: "space-y-4"
					}, {
						default: h(() => [a("div", { class: "flex flex-wrap gap-2" }, [(c(!0), n(e, null, u(M.value, (e) => (c(), n(f(k), {
							key: e.branch,
							variant: P.value === e.branch ? "default" : "outline",
							size: "sm",
							onClick: (t) => P.value = e.branch
						}, {
							default: h(() => [a(f(A), {
								name: "GitBranch",
								class: "size-3.5"
							}), i(" " + d(e.label || e.branch), 1)]),
							_: 2
						}, 1032, ["variant", "onClick"]))), 128))]), a("div", { class: "rounded-md border divide-y" }, [H.value ? (c(), n("div", {
							key: 0,
							class: "px-4 py-6 text-center text-sm text-muted-foreground"
						}, d(t.$t("Loading...")), 1)) : (c(), n(e, { key: 1 }, [V.value.length === 0 ? (c(), n("div", {
							key: 0,
							class: "px-4 py-6 text-center text-sm text-muted-foreground"
						}, d(t.$t("No commits found")), 1)) : (c(!0), n(e, { key: 1 }, u(V.value, (e) => (c(), n("div", {
							key: e.hash,
							class: ["flex items-center justify-between gap-4 px-4 py-3 transition-colors", U(e) ? "bg-primary/5" : "hover:bg-muted/50"]
						}, [a("div", { class: "flex items-center gap-3 min-w-0" }, [a("div", { class: ["flex items-center justify-center size-5 rounded-full border-2 shrink-0 transition-colors", U(e) ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/30"] }, [U(e) ? (c(), n(f(A), {
							key: 0,
							name: "Check",
							class: "size-3"
						})) : r("", !0)], 2), a("div", { class: "min-w-0" }, [a("div", { class: "flex items-center gap-2" }, [a(f(S), {
							variant: "outline",
							class: "font-mono text-xs shrink-0"
						}, {
							default: h(() => [i(d(e.short_hash), 1)]),
							_: 2
						}, 1024), a("span", { class: "text-sm truncate" }, d(e.message), 1)]), a("p", { class: "text-xs text-muted-foreground mt-0.5" }, d(e.author_name) + " · " + d(t.$dt(e.date)), 1)])]), a("div", { class: "flex items-center gap-2 shrink-0" }, [U(e) ? (c(), n(f(S), {
							key: 0,
							variant: "secondary"
						}, {
							default: h(() => [i(d(t.$t("Current")), 1)]),
							_: 1
						})) : r("", !0), a(f(O), {
							handler: () => q(e),
							title: t.$t("Change version"),
							description: t.$t("Are you sure you want to switch to version :0?", [e.short_hash])
						}, {
							default: h(() => [U(e) ? r("", !0) : (c(), n(f(k), {
								key: 0,
								variant: "outline",
								size: "sm"
							}, {
								default: h(() => [a(f(A), {
									name: "GitPullRequest",
									class: "size-3.5"
								}), i(" " + d(t.$t("Checkout")), 1)]),
								_: 1
							}))]),
							_: 2
						}, 1032, [
							"handler",
							"title",
							"description"
						])])], 2))), 128)), B.value > 1 ? (c(), n(f(j), {
							key: 2,
							page: z.value,
							"total-pages": B.value,
							class: "my-4",
							"onUpdate:page": K
						}, null, 8, ["page", "total-pages"])) : r("", !0)], 64))])]),
						_: 1
					})) : (c(), n(f(w), { key: 0 }, {
						default: h(() => [a("div", { class: "px-4 py-6 text-center text-sm text-muted-foreground" }, d(t.$t("No branches declared for this plugin")), 1)]),
						_: 1
					}))];
				}),
				_: 1
			}, s));
		};
	}
}), N = M.setup;
M.setup = (e, t) => {
	let n = p();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/components/PluginVersions.vue"), N ? N(e, t) : void 0;
};
var P = M;
export { P as default };

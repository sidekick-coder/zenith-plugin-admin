import { computed as e, createBlock as t, createCommentVNode as n, createTextVNode as r, createVNode as i, defineComponent as a, mergeProps as o, onMounted as s, openBlock as c, ref as l, toDisplayString as u, unref as d, useSSRContext as f, withCtx as p } from "vue";
import { ssrInterpolate as m, ssrRenderAttr as h, ssrRenderAttrs as g, ssrRenderComponent as _ } from "vue/server-renderer";
import { useRoute as v } from "vue-router";
import { fetcher as y, toast as b, waitForServer as x } from "@sidekick-coder/zenith-kit/client";
import { Card as S, CardContent as C, CardHeader as w, CardTitle as T, PageSubtitle as E, PageTitle as D, Skeleton as O, ZButton as k, ZIcon as A } from "@sidekick-coder/zenith-kit/components";
// src/client/pages/plugins/marketplace/[pluginId].vue?vue&type=script&setup=true&lang.ts
var j = /*@__PURE__*/ a({
	__name: "[pluginId]",
	__ssrInlineRender: !0,
	setup(a) {
		let f = v(), j = e(() => f.params.pluginId), M = l(), N = l(!0), P = l(!1);
		async function F() {
			let [e, t] = await y.try(`/api/plugins/marketplace/${j.value}`);
			N.value = !1, e || (M.value = t);
		}
		async function I() {
			if (!M.value) return;
			P.value = !0;
			let [e] = await y.try("/api/plugins/install", {
				method: "POST",
				data: {
					repository: M.value.repository,
					branch: M.value.branch
				}
			});
			e ? P.value = !1 : (b.success($t("Installed successfully")), await new Promise((e) => setTimeout(e, 800)), x({ redirectTo: "/admin/plugins" }));
		}
		return s(F), (e, a, s, l) => {
			N.value ? (a(`<div${g(o({ class: "space-y-4" }, l))}>`), a(_(d(O), { class: "h-28 w-full" }, null, s)), a(_(d(O), { class: "h-96 w-full" }, null, s)), a("</div>")) : M.value ? (a(`<div${g(o({ class: "space-y-6" }, l))}><div class="flex items-start justify-between gap-4"><div class="min-w-0">`), a(_(d(D), null, {
				default: p((e, t, n, i) => {
					if (t) t(`${m(M.value.name || M.value.repository_name || M.value.repository)}`);
					else return [r(u(M.value.name || M.value.repository_name || M.value.repository), 1)];
				}),
				_: 1
			}, s)), a(_(d(E), null, {
				default: p((t, n, i, a) => {
					if (n) n(`${m(M.value.description || e.$t("No description available"))}`);
					else return [r(u(M.value.description || e.$t("No description available")), 1)];
				}),
				_: 1
			}, s)), a("</div><div class=\"flex shrink-0 gap-2\">"), a(_(d(k), {
				variant: "outline",
				to: "/admin/plugins/marketplace"
			}, {
				default: p((t, n, i, a) => {
					if (n) n(`${m(e.$t("Back"))}`);
					else return [r(u(e.$t("Back")), 1)];
				}),
				_: 1
			}, s)), a(_(d(k), {
				loading: P.value,
				disabled: !!M.value.error,
				onClick: I
			}, {
				default: p((t, n, a, o) => {
					if (n) n(_(d(A), { name: "Download" }, null, a, o)), n(` ${m(e.$t("Install"))}`);
					else return [i(d(A), { name: "Download" }), r(" " + u(e.$t("Install")), 1)];
				}),
				_: 1
			}, s)), a("</div></div><div class=\"grid gap-6 lg:grid-cols-[24rem_minmax(0,1fr)]\">"), a(_(d(S), null, {
				default: p((a, o, s, l) => {
					if (o) o(_(d(w), null, {
						default: p((t, n, a, o) => {
							if (n) n(_(d(T), null, {
								default: p((t, n, i, a) => {
									if (n) n(`${m(e.$t("Plugin details"))}`);
									else return [r(u(e.$t("Plugin details")), 1)];
								}),
								_: 1
							}, a, o));
							else return [i(d(T), null, {
								default: p(() => [r(u(e.$t("Plugin details")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, s, l)), o(_(d(C), { class: "space-y-5 text-sm" }, {
						default: p((r, a, o, s) => {
							if (a) a(`<a${h("href", M.value.repository)} target="_blank" rel="noreferrer" class="flex items-center gap-2 rounded-md border px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"${s}>`), a(_(d(A), {
								name: "Github",
								class: "size-4 shrink-0"
							}, null, o, s)), a(`<span class="truncate"${s}>${m(M.value.repository_name || M.value.repository)}</span>`), a(_(d(A), {
								name: "ExternalLink",
								class: "ml-auto size-3.5 shrink-0"
							}, null, o, s)), a(`</a><dl class="space-y-4"${s}><div${s}><dt class="text-xs text-muted-foreground"${s}>${m(e.$t("Branch"))}</dt><dd class="mt-1 font-medium"${s}>${m(M.value.branch)}</dd></div><div${s}><dt class="text-xs text-muted-foreground"${s}>${m(e.$t("Version"))}</dt><dd class="mt-1"${s}>`), M.value.version ? a(`<span${h("title", M.value.version)} class="cursor-help font-mono text-xs font-medium"${s}>${m(M.value.version.slice(0, 7))}</span>`) : a(`<span${s}>-</span>`), a("</dd></div></dl>"), M.value.error ? a(`<div class="rounded-md border border-destructive/20 bg-destructive/5 p-3 text-xs leading-relaxed text-destructive"${s}>${m(M.value.error)}</div>`) : a("<!---->");
							else return [
								i("a", {
									href: M.value.repository,
									target: "_blank",
									rel: "noreferrer",
									class: "flex items-center gap-2 rounded-md border px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
								}, [
									i(d(A), {
										name: "Github",
										class: "size-4 shrink-0"
									}),
									i("span", { class: "truncate" }, u(M.value.repository_name || M.value.repository), 1),
									i(d(A), {
										name: "ExternalLink",
										class: "ml-auto size-3.5 shrink-0"
									})
								], 8, ["href"]),
								i("dl", { class: "space-y-4" }, [i("div", null, [i("dt", { class: "text-xs text-muted-foreground" }, u(e.$t("Branch")), 1), i("dd", { class: "mt-1 font-medium" }, u(M.value.branch), 1)]), i("div", null, [i("dt", { class: "text-xs text-muted-foreground" }, u(e.$t("Version")), 1), i("dd", { class: "mt-1" }, [M.value.version ? (c(), t("span", {
									key: 0,
									title: M.value.version,
									class: "cursor-help font-mono text-xs font-medium"
								}, u(M.value.version.slice(0, 7)), 9, ["title"])) : (c(), t("span", { key: 1 }, "-"))])])]),
								M.value.error ? (c(), t("div", {
									key: 0,
									class: "rounded-md border border-destructive/20 bg-destructive/5 p-3 text-xs leading-relaxed text-destructive"
								}, u(M.value.error), 1)) : n("", !0)
							];
						}),
						_: 1
					}, s, l));
					else return [i(d(w), null, {
						default: p(() => [i(d(T), null, {
							default: p(() => [r(u(e.$t("Plugin details")), 1)]),
							_: 1
						})]),
						_: 1
					}), i(d(C), { class: "space-y-5 text-sm" }, {
						default: p(() => [
							i("a", {
								href: M.value.repository,
								target: "_blank",
								rel: "noreferrer",
								class: "flex items-center gap-2 rounded-md border px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
							}, [
								i(d(A), {
									name: "Github",
									class: "size-4 shrink-0"
								}),
								i("span", { class: "truncate" }, u(M.value.repository_name || M.value.repository), 1),
								i(d(A), {
									name: "ExternalLink",
									class: "ml-auto size-3.5 shrink-0"
								})
							], 8, ["href"]),
							i("dl", { class: "space-y-4" }, [i("div", null, [i("dt", { class: "text-xs text-muted-foreground" }, u(e.$t("Branch")), 1), i("dd", { class: "mt-1 font-medium" }, u(M.value.branch), 1)]), i("div", null, [i("dt", { class: "text-xs text-muted-foreground" }, u(e.$t("Version")), 1), i("dd", { class: "mt-1" }, [M.value.version ? (c(), t("span", {
								key: 0,
								title: M.value.version,
								class: "cursor-help font-mono text-xs font-medium"
							}, u(M.value.version.slice(0, 7)), 9, ["title"])) : (c(), t("span", { key: 1 }, "-"))])])]),
							M.value.error ? (c(), t("div", {
								key: 0,
								class: "rounded-md border border-destructive/20 bg-destructive/5 p-3 text-xs leading-relaxed text-destructive"
							}, u(M.value.error), 1)) : n("", !0)
						]),
						_: 1
					})];
				}),
				_: 1
			}, s)), a(_(d(S), null, {
				default: p((n, a, o, s) => {
					if (a) a(_(d(w), null, {
						default: p((t, n, a, o) => {
							if (n) n(_(d(T), null, {
								default: p((t, n, i, a) => {
									if (n) n(`${m(e.$t("README"))}`);
									else return [r(u(e.$t("README")), 1)];
								}),
								_: 1
							}, a, o));
							else return [i(d(T), null, {
								default: p(() => [r(u(e.$t("README")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, o, s)), a(_(d(C), null, {
						default: p((n, r, i, a) => {
							if (r) M.value.readme_html ? r(`<div class="space-y-4 text-sm leading-6 [&amp;_a]:text-primary [&amp;_a]:underline [&amp;_h1]:text-2xl [&amp;_h1]:font-semibold [&amp;_h2]:text-xl [&amp;_h2]:font-semibold [&amp;_h3]:text-lg [&amp;_h3]:font-semibold [&amp;_li]:ml-5 [&amp;_li]:list-disc [&amp;_ol]:space-y-1 [&amp;_p]:text-foreground [&amp;_ul]:space-y-1"${a}>${M.value.readme_html ?? ""}</div>`) : r(`<p class="text-sm text-muted-foreground"${a}>${m(e.$t("No README available"))}</p>`);
							else return [M.value.readme_html ? (c(), t("div", {
								key: 0,
								class: "space-y-4 text-sm leading-6 [&_a]:text-primary [&_a]:underline [&_h1]:text-2xl [&_h1]:font-semibold [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:text-lg [&_h3]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_ol]:space-y-1 [&_p]:text-foreground [&_ul]:space-y-1",
								innerHTML: M.value.readme_html
							}, null, 8, ["innerHTML"])) : (c(), t("p", {
								key: 1,
								class: "text-sm text-muted-foreground"
							}, u(e.$t("No README available")), 1))];
						}),
						_: 1
					}, o, s));
					else return [i(d(w), null, {
						default: p(() => [i(d(T), null, {
							default: p(() => [r(u(e.$t("README")), 1)]),
							_: 1
						})]),
						_: 1
					}), i(d(C), null, {
						default: p(() => [M.value.readme_html ? (c(), t("div", {
							key: 0,
							class: "space-y-4 text-sm leading-6 [&_a]:text-primary [&_a]:underline [&_h1]:text-2xl [&_h1]:font-semibold [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:text-lg [&_h3]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_ol]:space-y-1 [&_p]:text-foreground [&_ul]:space-y-1",
							innerHTML: M.value.readme_html
						}, null, 8, ["innerHTML"])) : (c(), t("p", {
							key: 1,
							class: "text-sm text-muted-foreground"
						}, u(e.$t("No README available")), 1))]),
						_: 1
					})];
				}),
				_: 1
			}, s)), a("</div></div>")) : a("<!---->");
		};
	}
}), M = j.setup;
j.setup = (e, t) => {
	let n = f();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/plugins/marketplace/[pluginId].vue"), M ? M(e, t) : void 0;
};
var N = j;
export { N as default };

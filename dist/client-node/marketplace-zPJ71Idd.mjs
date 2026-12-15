import { createBlock as e, createCommentVNode as t, createTextVNode as n, createVNode as r, defineComponent as i, onMounted as a, openBlock as o, ref as s, toDisplayString as c, unref as l, useSSRContext as u, withCtx as d } from "vue";
import { ssrInterpolate as f, ssrRenderAttr as p, ssrRenderComponent as m, ssrRenderList as h } from "vue/server-renderer";
import { Badge as g, Card as _, CardContent as v, CardFooter as y, CardHeader as b, CardTitle as x, PageSubtitle as S, PageTitle as C, ZButton as w, ZIcon as T } from "@sidekick-coder/zenith-kit/components";
import { fetcher as E } from "@sidekick-coder/zenith-kit/client";
// src/client/pages/plugins/marketplace.vue?vue&type=script&setup=true&lang.ts
var D = /*@__PURE__*/ i({
	__name: "marketplace",
	__ssrInlineRender: !0,
	setup(i) {
		let u = s([]), D = s(!1);
		function O(e) {
			let t = e.zenithConfig?.id || e.name || e.repository_name || e.repository;
			return `/admin/plugins/marketplace/${encodeURIComponent(t)}`;
		}
		async function k() {
			D.value = !0;
			let [e, t] = await E.try("/api/plugins/marketplace");
			D.value = !1, e || (u.value = t.items);
		}
		return a(k), (i, a, s, E) => {
			a("<!--[--><div class=\"mb-6 flex items-center justify-between\"><div>"), a(m(l(C), null, {
				default: d((e, t, r, a) => {
					if (t) t(`${f(i.$t("Plugin marketplace"))}`);
					else return [n(c(i.$t("Plugin marketplace")), 1)];
				}),
				_: 1
			}, s)), a(m(l(S), null, {
				default: d((e, t, r, a) => {
					if (t) t(`${f(i.$t("Browse plugins available from the marketplace."))}`);
					else return [n(c(i.$t("Browse plugins available from the marketplace.")), 1)];
				}),
				_: 1
			}, s)), a("</div>"), a(m(l(w), {
				variant: "outline",
				size: "icon",
				disabled: D.value,
				onClick: k
			}, {
				default: d((e, t, n, i) => {
					if (t) t(m(l(T), {
						name: "RotateCcw",
						class: { "animate-spin": D.value }
					}, null, n, i));
					else return [r(l(T), {
						name: "RotateCcw",
						class: { "animate-spin": D.value }
					}, null, 8, ["class"])];
				}),
				_: 1
			}, s)), a("</div><div class=\"grid gap-3 sm:grid-cols-2 xl:grid-cols-4\"><!--[-->"), h(u.value, (u) => {
				a(m(l(_), {
					key: `${u.repository}:${u.branch}`,
					class: "flex flex-col border-muted/80 transition-shadow hover:shadow-md"
				}, {
					default: d((a, s, h, _) => {
						if (s) s(m(l(b), { class: "flex" }, {
							default: d((e, t, i, a) => {
								if (t) t(`<div class="flex flex-1 min-w-0 items-center gap-3"${a}><div class="flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted"${a}>`), t(m(l(T), {
									name: "Puzzle",
									class: "size-4 text-muted-foreground"
								}, null, i, a)), t(`</div><div class="flex flex-col min-w-0 gap-1"${a}>`), t(m(l(x), { class: "truncate" }, {
									default: d((e, t, r, i) => {
										if (t) t(`${f(u.name || u.repository_name || u.repository)}`);
										else return [n(c(u.name || u.repository_name || u.repository), 1)];
									}),
									_: 2
								}, i, a)), t(`<a${p("href", u.repository)} target="_blank" rel="noreferrer" class="text-xs text-muted-foreground truncate"${a}>${f(u.repository_name || u.repository)}</a></div></div>`), t(m(l(g), {
									variant: "outline",
									size: "xs",
									class: "h-full"
								}, {
									default: d((e, t, r, i) => {
										if (t) t(`${f(u.hash?.slice(0, 7) || "-")}`);
										else return [n(c(u.hash?.slice(0, 7) || "-"), 1)];
									}),
									_: 2
								}, i, a));
								else return [r("div", { class: "flex flex-1 min-w-0 items-center gap-3" }, [r("div", { class: "flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted" }, [r(l(T), {
									name: "Puzzle",
									class: "size-4 text-muted-foreground"
								})]), r("div", { class: "flex flex-col min-w-0 gap-1" }, [r(l(x), { class: "truncate" }, {
									default: d(() => [n(c(u.name || u.repository_name || u.repository), 1)]),
									_: 2
								}, 1024), r("a", {
									href: u.repository,
									target: "_blank",
									rel: "noreferrer",
									class: "text-xs text-muted-foreground truncate"
								}, c(u.repository_name || u.repository), 9, ["href"])])]), r(l(g), {
									variant: "outline",
									size: "xs",
									class: "h-full"
								}, {
									default: d(() => [n(c(u.hash?.slice(0, 7) || "-"), 1)]),
									_: 2
								}, 1024)];
							}),
							_: 2
						}, h, _)), s(m(l(v), null, {
							default: d((a, s, d, p) => {
								if (s) s(`<div${p}>${f(u.description || i.$t("No description available"))}</div>`), u.error ? (s(`<div class="flex gap-2 rounded-md border border-destructive/20 bg-destructive/5 p-2 text-xs leading-relaxed text-destructive"${p}>`), s(m(l(T), {
									name: "CircleAlert",
									class: "mt-0.5 size-4 shrink-0"
								}, null, d, p)), s(` ${f(u.error)}</div>`)) : s("<!---->");
								else return [r("div", null, c(u.description || i.$t("No description available")), 1), u.error ? (o(), e("div", {
									key: 0,
									class: "flex gap-2 rounded-md border border-destructive/20 bg-destructive/5 p-2 text-xs leading-relaxed text-destructive"
								}, [r(l(T), {
									name: "CircleAlert",
									class: "mt-0.5 size-4 shrink-0"
								}), n(" " + c(u.error), 1)])) : t("", !0)];
							}),
							_: 2
						}, h, _)), s(m(l(y), { class: "flex justify-end gap-2" }, {
							default: d((e, t, a, o) => {
								if (t) t(m(l(w), {
									variant: "outline",
									sm: "sm",
									to: O(u)
								}, {
									default: d((e, t, a, o) => {
										if (t) t(m(l(T), {
											name: "Eye",
											class: "size-3.5 shrink-0"
										}, null, a, o)), t(` ${f(i.$t("View"))}`);
										else return [r(l(T), {
											name: "Eye",
											class: "size-3.5 shrink-0"
										}), n(" " + c(i.$t("View")), 1)];
									}),
									_: 2
								}, a, o));
								else return [r(l(w), {
									variant: "outline",
									sm: "sm",
									to: O(u)
								}, {
									default: d(() => [r(l(T), {
										name: "Eye",
										class: "size-3.5 shrink-0"
									}), n(" " + c(i.$t("View")), 1)]),
									_: 1
								}, 8, ["to"])];
							}),
							_: 2
						}, h, _));
						else return [
							r(l(b), { class: "flex" }, {
								default: d(() => [r("div", { class: "flex flex-1 min-w-0 items-center gap-3" }, [r("div", { class: "flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted" }, [r(l(T), {
									name: "Puzzle",
									class: "size-4 text-muted-foreground"
								})]), r("div", { class: "flex flex-col min-w-0 gap-1" }, [r(l(x), { class: "truncate" }, {
									default: d(() => [n(c(u.name || u.repository_name || u.repository), 1)]),
									_: 2
								}, 1024), r("a", {
									href: u.repository,
									target: "_blank",
									rel: "noreferrer",
									class: "text-xs text-muted-foreground truncate"
								}, c(u.repository_name || u.repository), 9, ["href"])])]), r(l(g), {
									variant: "outline",
									size: "xs",
									class: "h-full"
								}, {
									default: d(() => [n(c(u.hash?.slice(0, 7) || "-"), 1)]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1024),
							r(l(v), null, {
								default: d(() => [r("div", null, c(u.description || i.$t("No description available")), 1), u.error ? (o(), e("div", {
									key: 0,
									class: "flex gap-2 rounded-md border border-destructive/20 bg-destructive/5 p-2 text-xs leading-relaxed text-destructive"
								}, [r(l(T), {
									name: "CircleAlert",
									class: "mt-0.5 size-4 shrink-0"
								}), n(" " + c(u.error), 1)])) : t("", !0)]),
								_: 2
							}, 1024),
							r(l(y), { class: "flex justify-end gap-2" }, {
								default: d(() => [r(l(w), {
									variant: "outline",
									sm: "sm",
									to: O(u)
								}, {
									default: d(() => [r(l(T), {
										name: "Eye",
										class: "size-3.5 shrink-0"
									}), n(" " + c(i.$t("View")), 1)]),
									_: 1
								}, 8, ["to"])]),
								_: 2
							}, 1024)
						];
					}),
					_: 2
				}, s));
			}), a("<!--]--></div><!--]-->");
		};
	}
}), O = D.setup;
D.setup = (e, t) => {
	let n = u();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/plugins/marketplace.vue"), O ? O(e, t) : void 0;
};
var k = D;
export { k as default };

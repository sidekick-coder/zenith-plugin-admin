import { createTextVNode as e, createVNode as t, defineComponent as n, mergeProps as r, toDisplayString as i, unref as a, useSSRContext as o, withCtx as s } from "vue";
import { ssrInterpolate as c, ssrRenderAttrs as l, ssrRenderComponent as u } from "vue/server-renderer";
import { Card as d, CardDescription as f, CardFooter as p, CardHeader as m, CardTitle as h, PageSubtitle as g, PageTitle as _, ZButton as v } from "@sidekick-coder/zenith-kit/components";
import { useRoute as y } from "vue-router";
// src/client/pages/plugins/installed/[pluginId]/update.vue?vue&type=script&setup=true&lang.ts
var b = /*@__PURE__*/ n({
	__name: "update",
	__ssrInlineRender: !0,
	setup(n) {
		let o = y().params.pluginId;
		return (n, y, b, x) => {
			y(`<form${l(r({ class: "space-y-4 py-2" }, x))}><div class="flex-1">`), y(u(a(_), null, {
				default: s((t, r, a, o) => {
					if (r) r(`${c(n.$t("Update plugin"))}`);
					else return [e(i(n.$t("Update plugin")), 1)];
				}),
				_: 1
			}, b)), y(u(a(g), null, {
				default: s((t, r, a, o) => {
					if (r) r(`${c(n.$t("Update plugin"))}`);
					else return [e(i(n.$t("Update plugin")), 1)];
				}),
				_: 1
			}, b)), y("</div><div class=\"flex flex-col gap-4\">"), y(u(a(d), null, {
				default: s((r, l, d, g) => {
					if (l) l(u(a(m), null, {
						default: s((r, o, l, d) => {
							if (o) o(u(a(h), null, {
								default: s((t, r, a, o) => {
									if (r) r(`${c(n.$t("Remote repository"))}`);
									else return [e(i(n.$t("Remote repository")), 1)];
								}),
								_: 1
							}, l, d)), o(u(a(f), null, {
								default: s((t, r, a, o) => {
									if (r) r(`${c(n.$t("Update plugin from git remote repository"))}`);
									else return [e(i(n.$t("Update plugin from git remote repository")), 1)];
								}),
								_: 1
							}, l, d));
							else return [t(a(h), null, {
								default: s(() => [e(i(n.$t("Remote repository")), 1)]),
								_: 1
							}), t(a(f), null, {
								default: s(() => [e(i(n.$t("Update plugin from git remote repository")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, d, g)), l(u(a(p), null, {
						default: s((r, l, d, f) => {
							if (l) l(u(a(v), {
								type: "submit",
								to: `/admin/plugins/installed/${a(o)}/update-git`
							}, {
								default: s((t, r, a, o) => {
									if (r) r(`${c(n.$t("Update"))}`);
									else return [e(i(n.$t("Update")), 1)];
								}),
								_: 1
							}, d, f));
							else return [t(a(v), {
								type: "submit",
								to: `/admin/plugins/installed/${a(o)}/update-git`
							}, {
								default: s(() => [e(i(n.$t("Update")), 1)]),
								_: 1
							}, 8, ["to"])];
						}),
						_: 1
					}, d, g));
					else return [t(a(m), null, {
						default: s(() => [t(a(h), null, {
							default: s(() => [e(i(n.$t("Remote repository")), 1)]),
							_: 1
						}), t(a(f), null, {
							default: s(() => [e(i(n.$t("Update plugin from git remote repository")), 1)]),
							_: 1
						})]),
						_: 1
					}), t(a(p), null, {
						default: s(() => [t(a(v), {
							type: "submit",
							to: `/admin/plugins/installed/${a(o)}/update-git`
						}, {
							default: s(() => [e(i(n.$t("Update")), 1)]),
							_: 1
						}, 8, ["to"])]),
						_: 1
					})];
				}),
				_: 1
			}, b)), y(u(a(d), null, {
				default: s((r, l, d, g) => {
					if (l) l(u(a(m), null, {
						default: s((r, o, l, d) => {
							if (o) o(u(a(h), null, {
								default: s((t, r, a, o) => {
									if (r) r(`${c(n.$t("Bundle"))}`);
									else return [e(i(n.$t("Bundle")), 1)];
								}),
								_: 1
							}, l, d)), o(u(a(f), null, {
								default: s((t, r, a, o) => {
									if (r) r(`${c(n.$t("Update plugin from bundle file"))}`);
									else return [e(i(n.$t("Update plugin from bundle file")), 1)];
								}),
								_: 1
							}, l, d));
							else return [t(a(h), null, {
								default: s(() => [e(i(n.$t("Bundle")), 1)]),
								_: 1
							}), t(a(f), null, {
								default: s(() => [e(i(n.$t("Update plugin from bundle file")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, d, g)), l(u(a(p), null, {
						default: s((r, l, d, f) => {
							if (l) l(u(a(v), {
								type: "submit",
								to: `/admin/plugins/installed/${a(o)}/update-bundle`
							}, {
								default: s((t, r, a, o) => {
									if (r) r(`${c(n.$t("Update"))}`);
									else return [e(i(n.$t("Update")), 1)];
								}),
								_: 1
							}, d, f));
							else return [t(a(v), {
								type: "submit",
								to: `/admin/plugins/installed/${a(o)}/update-bundle`
							}, {
								default: s(() => [e(i(n.$t("Update")), 1)]),
								_: 1
							}, 8, ["to"])];
						}),
						_: 1
					}, d, g));
					else return [t(a(m), null, {
						default: s(() => [t(a(h), null, {
							default: s(() => [e(i(n.$t("Bundle")), 1)]),
							_: 1
						}), t(a(f), null, {
							default: s(() => [e(i(n.$t("Update plugin from bundle file")), 1)]),
							_: 1
						})]),
						_: 1
					}), t(a(p), null, {
						default: s(() => [t(a(v), {
							type: "submit",
							to: `/admin/plugins/installed/${a(o)}/update-bundle`
						}, {
							default: s(() => [e(i(n.$t("Update")), 1)]),
							_: 1
						}, 8, ["to"])]),
						_: 1
					})];
				}),
				_: 1
			}, b)), y("</div></form>");
		};
	}
}), x = b.setup;
b.setup = (e, t) => {
	let n = o();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/plugins/installed/[pluginId]/update.vue"), x ? x(e, t) : void 0;
};
var S = b;
export { S as default };

import { createTextVNode as e, createVNode as t, defineComponent as n, mergeProps as r, toDisplayString as i, unref as a, useSSRContext as o, withCtx as s } from "vue";
import { ssrInterpolate as c, ssrRenderAttrs as l, ssrRenderComponent as u } from "vue/server-renderer";
import { Card as d, CardDescription as f, CardFooter as p, CardHeader as m, CardTitle as h, PageSubtitle as g, PageTitle as _, ZButton as v } from "@sidekick-coder/zenith-kit/components";
// src/client/pages/plugins/install.vue?vue&type=script&setup=true&lang.ts
var y = /*@__PURE__*/ n({
	__name: "install",
	__ssrInlineRender: !0,
	setup(n) {
		return (n, o, y, b) => {
			o(`<form${l(r({ class: "space-y-4 py-2" }, b))}><div class="flex-1">`), o(u(a(_), null, {
				default: s((t, r, a, o) => {
					if (r) r(`${c(n.$t("Install plugin"))}`);
					else return [e(i(n.$t("Install plugin")), 1)];
				}),
				_: 1
			}, y)), o(u(a(g), null, {
				default: s((t, r, a, o) => {
					if (r) r(`${c(n.$t("Instlal new plugin"))}`);
					else return [e(i(n.$t("Instlal new plugin")), 1)];
				}),
				_: 1
			}, y)), o("</div><div class=\"flex flex-col gap-4\">"), o(u(a(d), null, {
				default: s((r, o, l, d) => {
					if (o) o(u(a(m), null, {
						default: s((r, o, l, d) => {
							if (o) o(u(a(h), null, {
								default: s((t, r, a, o) => {
									if (r) r(`${c(n.$t("Remote repository"))}`);
									else return [e(i(n.$t("Remote repository")), 1)];
								}),
								_: 1
							}, l, d)), o(u(a(f), null, {
								default: s((t, r, a, o) => {
									if (r) r(`${c(n.$t("Install plugin from git remote repository"))}`);
									else return [e(i(n.$t("Install plugin from git remote repository")), 1)];
								}),
								_: 1
							}, l, d));
							else return [t(a(h), null, {
								default: s(() => [e(i(n.$t("Remote repository")), 1)]),
								_: 1
							}), t(a(f), null, {
								default: s(() => [e(i(n.$t("Install plugin from git remote repository")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, l, d)), o(u(a(p), null, {
						default: s((r, o, l, d) => {
							if (o) o(u(a(v), {
								type: "submit",
								to: "/admin/plugins/install-git"
							}, {
								default: s((t, r, a, o) => {
									if (r) r(`${c(n.$t("Install"))}`);
									else return [e(i(n.$t("Install")), 1)];
								}),
								_: 1
							}, l, d));
							else return [t(a(v), {
								type: "submit",
								to: "/admin/plugins/install-git"
							}, {
								default: s(() => [e(i(n.$t("Install")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, l, d));
					else return [t(a(m), null, {
						default: s(() => [t(a(h), null, {
							default: s(() => [e(i(n.$t("Remote repository")), 1)]),
							_: 1
						}), t(a(f), null, {
							default: s(() => [e(i(n.$t("Install plugin from git remote repository")), 1)]),
							_: 1
						})]),
						_: 1
					}), t(a(p), null, {
						default: s(() => [t(a(v), {
							type: "submit",
							to: "/admin/plugins/install-git"
						}, {
							default: s(() => [e(i(n.$t("Install")), 1)]),
							_: 1
						})]),
						_: 1
					})];
				}),
				_: 1
			}, y)), o(u(a(d), null, {
				default: s((r, o, l, d) => {
					if (o) o(u(a(m), null, {
						default: s((r, o, l, d) => {
							if (o) o(u(a(h), null, {
								default: s((t, r, a, o) => {
									if (r) r(`${c(n.$t("Bundle"))}`);
									else return [e(i(n.$t("Bundle")), 1)];
								}),
								_: 1
							}, l, d)), o(u(a(f), null, {
								default: s((t, r, a, o) => {
									if (r) r(`${c(n.$t("Install plugin from bundle file"))}`);
									else return [e(i(n.$t("Install plugin from bundle file")), 1)];
								}),
								_: 1
							}, l, d));
							else return [t(a(h), null, {
								default: s(() => [e(i(n.$t("Bundle")), 1)]),
								_: 1
							}), t(a(f), null, {
								default: s(() => [e(i(n.$t("Install plugin from bundle file")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, l, d)), o(u(a(p), null, {
						default: s((r, o, l, d) => {
							if (o) o(u(a(v), {
								type: "submit",
								to: "/admin/plugins/install-bundle"
							}, {
								default: s((t, r, a, o) => {
									if (r) r(`${c(n.$t("Install"))}`);
									else return [e(i(n.$t("Install")), 1)];
								}),
								_: 1
							}, l, d));
							else return [t(a(v), {
								type: "submit",
								to: "/admin/plugins/install-bundle"
							}, {
								default: s(() => [e(i(n.$t("Install")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, l, d));
					else return [t(a(m), null, {
						default: s(() => [t(a(h), null, {
							default: s(() => [e(i(n.$t("Bundle")), 1)]),
							_: 1
						}), t(a(f), null, {
							default: s(() => [e(i(n.$t("Install plugin from bundle file")), 1)]),
							_: 1
						})]),
						_: 1
					}), t(a(p), null, {
						default: s(() => [t(a(v), {
							type: "submit",
							to: "/admin/plugins/install-bundle"
						}, {
							default: s(() => [e(i(n.$t("Install")), 1)]),
							_: 1
						})]),
						_: 1
					})];
				}),
				_: 1
			}, y)), o("</div></form>");
		};
	}
}), b = y.setup;
y.setup = (e, t) => {
	let n = o();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/plugins/install.vue"), b ? b(e, t) : void 0;
};
var x = y;
export { x as default };

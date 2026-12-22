import { createTextVNode as e, createVNode as t, defineComponent as n, mergeProps as r, ref as i, toDisplayString as a, unref as o, useSSRContext as s, withCtx as c } from "vue";
import { ssrInterpolate as l, ssrRenderAttrs as u, ssrRenderComponent as d } from "vue/server-renderer";
import { fetcher as f, waitForServer as p } from "@sidekick-coder/zenith-kit/client";
import { Card as m, CardDescription as h, CardHeader as g, CardTitle as _, PageSubtitle as v, PageTitle as y, ZAlertButton as b } from "@sidekick-coder/zenith-kit/components";
// src/client/pages/system/settings.vue?vue&type=script&setup=true&lang.ts
var x = /*@__PURE__*/ n({
	__name: "settings",
	__ssrInlineRender: !0,
	setup(n) {
		let s = i(!1);
		async function x() {
			s.value = !0;
			let [e] = await f.try("/api/server/restart", { method: "POST" });
			e ? s.value = !1 : p({ redirectTo: window.location.href });
		}
		return (n, i, f, p) => {
			i(`<div${u(r({ class: "space-y-6" }, p))}><div>`), i(d(o(y), null, {
				default: c((t, r, i, o) => {
					if (r) r(`${l(n.$t("Settings"))}`);
					else return [e(a(n.$t("Settings")), 1)];
				}),
				_: 1
			}, f)), i(d(o(v), null, {
				default: c((t, r, i, o) => {
					if (r) r(`${l(n.$t("Manage system settings"))}`);
					else return [e(a(n.$t("Manage system settings")), 1)];
				}),
				_: 1
			}, f)), i("</div>"), i(d(o(m), null, {
				default: c((r, i, u, f) => {
					if (i) i(d(o(g), { class: "flex flex-row items-center justify-between gap-4" }, {
						default: c((r, i, u, f) => {
							if (i) i(`<div${f}>`), i(d(o(_), null, {
								default: c((t, r, i, o) => {
									if (r) r(`${l(n.$t("Restart server"))}`);
									else return [e(a(n.$t("Restart server")), 1)];
								}),
								_: 1
							}, u, f)), i(d(o(h), null, {
								default: c((t, r, i, o) => {
									if (r) r(`${l(n.$t("Restart the server to apply system changes."))}`);
									else return [e(a(n.$t("Restart the server to apply system changes.")), 1)];
								}),
								_: 1
							}, u, f)), i("</div>"), i(d(o(b), {
								loading: s.value,
								disabled: s.value,
								description: n.$t("The server will be temporarily unavailable while it restarts."),
								variant: "destructive",
								onConfirm: x
							}, {
								default: c((t, r, i, o) => {
									if (r) r(`${l(n.$t("Restart"))}`);
									else return [e(a(n.$t("Restart")), 1)];
								}),
								_: 1
							}, u, f));
							else return [t("div", null, [t(o(_), null, {
								default: c(() => [e(a(n.$t("Restart server")), 1)]),
								_: 1
							}), t(o(h), null, {
								default: c(() => [e(a(n.$t("Restart the server to apply system changes.")), 1)]),
								_: 1
							})]), t(o(b), {
								loading: s.value,
								disabled: s.value,
								description: n.$t("The server will be temporarily unavailable while it restarts."),
								variant: "destructive",
								onConfirm: x
							}, {
								default: c(() => [e(a(n.$t("Restart")), 1)]),
								_: 1
							}, 8, [
								"loading",
								"disabled",
								"description"
							])];
						}),
						_: 1
					}, u, f));
					else return [t(o(g), { class: "flex flex-row items-center justify-between gap-4" }, {
						default: c(() => [t("div", null, [t(o(_), null, {
							default: c(() => [e(a(n.$t("Restart server")), 1)]),
							_: 1
						}), t(o(h), null, {
							default: c(() => [e(a(n.$t("Restart the server to apply system changes.")), 1)]),
							_: 1
						})]), t(o(b), {
							loading: s.value,
							disabled: s.value,
							description: n.$t("The server will be temporarily unavailable while it restarts."),
							variant: "destructive",
							onConfirm: x
						}, {
							default: c(() => [e(a(n.$t("Restart")), 1)]),
							_: 1
						}, 8, [
							"loading",
							"disabled",
							"description"
						])]),
						_: 1
					})];
				}),
				_: 1
			}, f)), i("</div>");
		};
	}
}), S = x.setup;
x.setup = (e, t) => {
	let n = s();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/system/settings.vue"), S ? S(e, t) : void 0;
};
var C = x;
export { C as default };

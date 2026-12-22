import { createBlock as e, createCommentVNode as t, createElementBlock as n, createElementVNode as r, createTextVNode as i, createVNode as a, defineComponent as o, openBlock as s, ref as c, toDisplayString as l, unref as u, useModel as d, withCtx as f } from "vue";
import { n as p, p as m, u as h } from "./index.es-tC0jsDCQ.mjs";
import { $ as g, C as _, E as v, N as y, S as b, a as x, g as S, x as C } from "./index.es-Dhz14QrF.mjs";
// src/client/components/PluginAdvanced.vue?vue&type=script&setup=true&lang.ts
var w = { class: "space-y-4" }, T = { class: "flex items-center gap-2" }, E = /* @__PURE__ */ o({
	inheritAttrs: !1,
	__name: "PluginAdvanced",
	props: {
		plugin: {
			type: Object,
			required: !0
		},
		pluginModifiers: {}
	},
	emits: ["update:plugin"],
	setup(o) {
		let E = d(o, "plugin"), D = c(!1), O = c(!1);
		async function k() {
			if (D.value) return;
			D.value = !0;
			let [e] = await p.try(`/api/plugins/installed/${E.value.id}/npm-install`, { method: "POST" });
			e ? D.value = !1 : setTimeout(() => {
				D.value = !1, h.success($t("Dependencies installed"));
			}, 500);
		}
		async function A(e) {
			let [t] = await p.try(`/api/plugins/installed/${E.value.id}/uninstall`, {
				method: "DELETE",
				data: e
			});
			t || (await new Promise((e) => setTimeout(e, 500)), m({ redirectTo: "/admin/plugins" }));
		}
		async function j() {
			if (O.value) return;
			O.value = !0;
			let [e] = await p.try(`/api/plugins/installed/${E.value.id}/npm-build`, { method: "POST" });
			e ? O.value = !1 : setTimeout(() => {
				O.value = !1, h.success($t("Builded successfully"));
			}, 500);
		}
		async function M() {
			let [e] = await p.try(`/api/plugins/installed/${E.value.id}/configure`, {
				method: "POST",
				data: { development_mode: !E.value.developmentMode }
			});
			e || (E.value.developmentMode = !E.value.developmentMode, setTimeout(() => {
				h.success($t("Development mode updated"));
			}, 500));
		}
		return (o, c) => (s(), n("div", w, [
			a(u(C), null, {
				default: f(() => [a(u(x), null, {
					default: f(() => [a(u(S), null, {
						default: f(() => [i(l(o.$t("Development mode")), 1)]),
						_: 1
					}), a(u(_), null, {
						default: f(() => [i(l(o.$t("load plugin in development mode. This is used for plugin development")), 1)]),
						_: 1
					})]),
					_: 1
				}), a(u(g), null, {
					default: f(() => [r("div", T, [a(u(b), {
						disabled: D.value,
						loading: D.value,
						title: E.value.developmentMode ? o.$t("Disable") : o.$t("Enable"),
						description: o.$t("This may take some time. Are you sure you want to proceed?"),
						variant: E.value.developmentMode ? "destructive" : "default",
						onConfirm: M
					}, {
						default: f(() => [i(l(E.value.developmentMode ? o.$t("Disable") : o.$t("Enable")), 1)]),
						_: 1
					}, 8, [
						"disabled",
						"loading",
						"title",
						"description",
						"variant"
					])])]),
					_: 1
				})]),
				_: 1
			}),
			a(u(C), null, {
				default: f(() => [a(u(x), null, {
					default: f(() => [a(u(S), null, {
						default: f(() => [i(l(o.$t("Dependencies")), 1)]),
						_: 1
					}), a(u(_), null, {
						default: f(() => [i(l(o.$t("Install/update the module dependencies")), 1)]),
						_: 1
					})]),
					_: 1
				}), a(u(g), null, {
					default: f(() => [a(u(b), {
						disabled: D.value,
						loading: D.value,
						title: o.$t("Install"),
						description: o.$t("This may take some time. Are you sure you want to proceed?"),
						onConfirm: k
					}, {
						default: f(() => [i(l(o.$t("Install")), 1)]),
						_: 1
					}, 8, [
						"disabled",
						"loading",
						"title",
						"description"
					])]),
					_: 1
				})]),
				_: 1
			}),
			a(u(C), null, {
				default: f(() => [a(u(x), null, {
					default: f(() => [a(u(S), null, {
						default: f(() => [i(l(o.$t("Update")), 1)]),
						_: 1
					}), a(u(_), null, {
						default: f(() => [i(l(o.$t("Update plugin")), 1)]),
						_: 1
					})]),
					_: 1
				}), a(u(g), { class: "flex gap-4" }, {
					default: f(() => [a(u(y), {
						disabled: O.value,
						loading: O.value,
						to: `/admin/plugins/installed/${E.value.id}/update-git`
					}, {
						default: f(() => [...c[0] ||= [i(" GIT ", -1)]]),
						_: 1
					}, 8, [
						"disabled",
						"loading",
						"to"
					]), a(u(y), {
						disabled: O.value,
						loading: O.value,
						to: `/admin/plugins/installed/${E.value.id}/update-bundle`
					}, {
						default: f(() => [...c[1] ||= [i(" Bundle ", -1)]]),
						_: 1
					}, 8, [
						"disabled",
						"loading",
						"to"
					])]),
					_: 1
				})]),
				_: 1
			}),
			a(u(C), null, {
				default: f(() => [a(u(x), null, {
					default: f(() => [a(u(S), null, {
						default: f(() => [i(l(o.$t("Build")), 1)]),
						_: 1
					}), a(u(_), null, {
						default: f(() => [i(l(o.$t("Build the plugin. This is an expensive operation that may take several minutes.")), 1)]),
						_: 1
					})]),
					_: 1
				}), a(u(g), null, {
					default: f(() => [a(u(b), {
						variant: "destructive",
						disabled: O.value,
						title: o.$t("Build"),
						description: o.$t("This may take some time. Are you sure you want to proceed?"),
						loading: O.value,
						onConfirm: j
					}, {
						default: f(() => [i(l(o.$t("Build")), 1)]),
						_: 1
					}, 8, [
						"disabled",
						"title",
						"description",
						"loading"
					])]),
					_: 1
				})]),
				_: 1
			}),
			E.value.enabled ? t("", !0) : (s(), e(u(C), { key: 0 }, {
				default: f(() => [a(u(x), null, {
					default: f(() => [a(u(S), null, {
						default: f(() => [i(l(o.$t("Uninstall")), 1)]),
						_: 1
					}), a(u(_), null, {
						default: f(() => [i(l(o.$t("Permanently remove this module and optionally rollback its migrations.")), 1)]),
						_: 1
					})]),
					_: 1
				}), a(u(g), null, {
					default: f(() => [a(u(v), {
						title: o.$t("Uninstall"),
						description: o.$t("Are you sure you want to uninstall \":0\"?", [E.value.name]),
						"submit-text": o.$t("Confirm"),
						handle: (e) => A(e),
						fields: {}
					}, {
						default: f(() => [a(u(y), { variant: "destructive" }, {
							default: f(() => [i(l(o.$t("Uninstall")), 1)]),
							_: 1
						})]),
						_: 1
					}, 8, [
						"title",
						"description",
						"submit-text",
						"handle"
					])]),
					_: 1
				})]),
				_: 1
			}))
		]));
	}
});
export { E as default };

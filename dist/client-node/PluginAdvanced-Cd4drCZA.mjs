import { createTextVNode as e, createVNode as t, defineComponent as n, mergeProps as r, ref as i, toDisplayString as a, unref as o, useModel as s, useSSRContext as c, withCtx as l } from "vue";
import { ssrInterpolate as u, ssrRenderAttrs as d, ssrRenderComponent as f } from "vue/server-renderer";
import { fetcher as p, toast as m, waitForServer as h } from "@sidekick-coder/zenith-kit/client";
import { Card as g, CardContent as _, CardDescription as v, CardHeader as y, CardTitle as b, DialogForm as x, ZAlertButton as S, ZButton as C } from "@sidekick-coder/zenith-kit/components";
// src/client/components/PluginAdvanced.vue?vue&type=script&setup=true&lang.ts
var w = /*@__PURE__*/ n({
	inheritAttrs: !1,
	__name: "PluginAdvanced",
	__ssrInlineRender: !0,
	props: {
		plugin: {
			type: Object,
			required: !0
		},
		pluginModifiers: {}
	},
	emits: ["update:plugin"],
	setup(n) {
		let c = s(n, "plugin"), w = i(!1), T = i(!1);
		async function E() {
			if (w.value) return;
			w.value = !0;
			let [e] = await p.try(`/api/plugins/installed/${c.value.id}/npm-install`, { method: "POST" });
			e ? w.value = !1 : setTimeout(() => {
				w.value = !1, m.success($t("Dependencies installed"));
			}, 500);
		}
		async function D(e) {
			let [t] = await p.try(`/api/plugins/installed/${c.value.id}/uninstall`, {
				method: "DELETE",
				data: e
			});
			t || (await new Promise((e) => setTimeout(e, 500)), h({ redirectTo: "/admin/plugins" }));
		}
		async function O() {
			if (T.value) return;
			T.value = !0;
			let [e] = await p.try(`/api/plugins/installed/${c.value.id}/npm-build`, { method: "POST" });
			e ? T.value = !1 : setTimeout(() => {
				T.value = !1, m.success($t("Builded successfully"));
			}, 500);
		}
		async function k() {
			let [e] = await p.try(`/api/plugins/installed/${c.value.id}/configure`, {
				method: "POST",
				data: { development_mode: !c.value.developmentMode }
			});
			e || (c.value.developmentMode = !c.value.developmentMode, setTimeout(() => {
				m.success($t("Development mode updated"));
			}, 500));
		}
		return (n, i, s, p) => {
			i(`<div${d(r({ class: "space-y-4" }, p))}>`), i(f(o(g), null, {
				default: l((r, i, s, d) => {
					if (i) i(f(o(y), null, {
						default: l((r, i, s, c) => {
							if (i) i(f(o(b), null, {
								default: l((t, r, i, o) => {
									if (r) r(`${u(n.$t("Development mode"))}`);
									else return [e(a(n.$t("Development mode")), 1)];
								}),
								_: 1
							}, s, c)), i(f(o(v), null, {
								default: l((t, r, i, o) => {
									if (r) r(`${u(n.$t("load plugin in development mode. This is used for plugin development"))}`);
									else return [e(a(n.$t("load plugin in development mode. This is used for plugin development")), 1)];
								}),
								_: 1
							}, s, c));
							else return [t(o(b), null, {
								default: l(() => [e(a(n.$t("Development mode")), 1)]),
								_: 1
							}), t(o(v), null, {
								default: l(() => [e(a(n.$t("load plugin in development mode. This is used for plugin development")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, s, d)), i(f(o(_), null, {
						default: l((r, i, s, d) => {
							if (i) i(`<div class="flex items-center gap-2"${d}>`), i(f(o(S), {
								disabled: w.value,
								loading: w.value,
								title: c.value.developmentMode ? n.$t("Disable") : n.$t("Enable"),
								description: n.$t("This may take some time. Are you sure you want to proceed?"),
								variant: c.value.developmentMode ? "destructive" : "default",
								onConfirm: k
							}, {
								default: l((t, r, i, o) => {
									if (r) r(`${u(c.value.developmentMode ? n.$t("Disable") : n.$t("Enable"))}`);
									else return [e(a(c.value.developmentMode ? n.$t("Disable") : n.$t("Enable")), 1)];
								}),
								_: 1
							}, s, d)), i("</div>");
							else return [t("div", { class: "flex items-center gap-2" }, [t(o(S), {
								disabled: w.value,
								loading: w.value,
								title: c.value.developmentMode ? n.$t("Disable") : n.$t("Enable"),
								description: n.$t("This may take some time. Are you sure you want to proceed?"),
								variant: c.value.developmentMode ? "destructive" : "default",
								onConfirm: k
							}, {
								default: l(() => [e(a(c.value.developmentMode ? n.$t("Disable") : n.$t("Enable")), 1)]),
								_: 1
							}, 8, [
								"disabled",
								"loading",
								"title",
								"description",
								"variant"
							])])];
						}),
						_: 1
					}, s, d));
					else return [t(o(y), null, {
						default: l(() => [t(o(b), null, {
							default: l(() => [e(a(n.$t("Development mode")), 1)]),
							_: 1
						}), t(o(v), null, {
							default: l(() => [e(a(n.$t("load plugin in development mode. This is used for plugin development")), 1)]),
							_: 1
						})]),
						_: 1
					}), t(o(_), null, {
						default: l(() => [t("div", { class: "flex items-center gap-2" }, [t(o(S), {
							disabled: w.value,
							loading: w.value,
							title: c.value.developmentMode ? n.$t("Disable") : n.$t("Enable"),
							description: n.$t("This may take some time. Are you sure you want to proceed?"),
							variant: c.value.developmentMode ? "destructive" : "default",
							onConfirm: k
						}, {
							default: l(() => [e(a(c.value.developmentMode ? n.$t("Disable") : n.$t("Enable")), 1)]),
							_: 1
						}, 8, [
							"disabled",
							"loading",
							"title",
							"description",
							"variant"
						])])]),
						_: 1
					})];
				}),
				_: 1
			}, s)), i(f(o(g), null, {
				default: l((r, i, s, c) => {
					if (i) i(f(o(y), null, {
						default: l((r, i, s, c) => {
							if (i) i(f(o(b), null, {
								default: l((t, r, i, o) => {
									if (r) r(`${u(n.$t("Dependencies"))}`);
									else return [e(a(n.$t("Dependencies")), 1)];
								}),
								_: 1
							}, s, c)), i(f(o(v), null, {
								default: l((t, r, i, o) => {
									if (r) r(`${u(n.$t("Install/update the module dependencies"))}`);
									else return [e(a(n.$t("Install/update the module dependencies")), 1)];
								}),
								_: 1
							}, s, c));
							else return [t(o(b), null, {
								default: l(() => [e(a(n.$t("Dependencies")), 1)]),
								_: 1
							}), t(o(v), null, {
								default: l(() => [e(a(n.$t("Install/update the module dependencies")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, s, c)), i(f(o(_), null, {
						default: l((r, i, s, c) => {
							if (i) i(f(o(S), {
								disabled: w.value,
								loading: w.value,
								title: n.$t("Install"),
								description: n.$t("This may take some time. Are you sure you want to proceed?"),
								onConfirm: E
							}, {
								default: l((t, r, i, o) => {
									if (r) r(`${u(n.$t("Install"))}`);
									else return [e(a(n.$t("Install")), 1)];
								}),
								_: 1
							}, s, c));
							else return [t(o(S), {
								disabled: w.value,
								loading: w.value,
								title: n.$t("Install"),
								description: n.$t("This may take some time. Are you sure you want to proceed?"),
								onConfirm: E
							}, {
								default: l(() => [e(a(n.$t("Install")), 1)]),
								_: 1
							}, 8, [
								"disabled",
								"loading",
								"title",
								"description"
							])];
						}),
						_: 1
					}, s, c));
					else return [t(o(y), null, {
						default: l(() => [t(o(b), null, {
							default: l(() => [e(a(n.$t("Dependencies")), 1)]),
							_: 1
						}), t(o(v), null, {
							default: l(() => [e(a(n.$t("Install/update the module dependencies")), 1)]),
							_: 1
						})]),
						_: 1
					}), t(o(_), null, {
						default: l(() => [t(o(S), {
							disabled: w.value,
							loading: w.value,
							title: n.$t("Install"),
							description: n.$t("This may take some time. Are you sure you want to proceed?"),
							onConfirm: E
						}, {
							default: l(() => [e(a(n.$t("Install")), 1)]),
							_: 1
						}, 8, [
							"disabled",
							"loading",
							"title",
							"description"
						])]),
						_: 1
					})];
				}),
				_: 1
			}, s)), i(f(o(g), null, {
				default: l((r, i, s, d) => {
					if (i) i(f(o(y), null, {
						default: l((r, i, s, c) => {
							if (i) i(f(o(b), null, {
								default: l((t, r, i, o) => {
									if (r) r(`${u(n.$t("Update"))}`);
									else return [e(a(n.$t("Update")), 1)];
								}),
								_: 1
							}, s, c)), i(f(o(v), null, {
								default: l((t, r, i, o) => {
									if (r) r(`${u(n.$t("Update plugin"))}`);
									else return [e(a(n.$t("Update plugin")), 1)];
								}),
								_: 1
							}, s, c));
							else return [t(o(b), null, {
								default: l(() => [e(a(n.$t("Update")), 1)]),
								_: 1
							}), t(o(v), null, {
								default: l(() => [e(a(n.$t("Update plugin")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, s, d)), i(f(o(_), { class: "flex gap-4" }, {
						default: l((n, r, i, a) => {
							if (r) r(f(o(C), {
								disabled: T.value,
								loading: T.value,
								to: `/admin/plugins/installed/${c.value.id}/update-git`
							}, {
								default: l((t, n, r, i) => {
									if (n) n(" GIT ");
									else return [e(" GIT ")];
								}),
								_: 1
							}, i, a)), r(f(o(C), {
								disabled: T.value,
								loading: T.value,
								to: `/admin/plugins/installed/${c.value.id}/update-bundle`
							}, {
								default: l((t, n, r, i) => {
									if (n) n(" Bundle ");
									else return [e(" Bundle ")];
								}),
								_: 1
							}, i, a));
							else return [t(o(C), {
								disabled: T.value,
								loading: T.value,
								to: `/admin/plugins/installed/${c.value.id}/update-git`
							}, {
								default: l(() => [e(" GIT ")]),
								_: 1
							}, 8, [
								"disabled",
								"loading",
								"to"
							]), t(o(C), {
								disabled: T.value,
								loading: T.value,
								to: `/admin/plugins/installed/${c.value.id}/update-bundle`
							}, {
								default: l(() => [e(" Bundle ")]),
								_: 1
							}, 8, [
								"disabled",
								"loading",
								"to"
							])];
						}),
						_: 1
					}, s, d));
					else return [t(o(y), null, {
						default: l(() => [t(o(b), null, {
							default: l(() => [e(a(n.$t("Update")), 1)]),
							_: 1
						}), t(o(v), null, {
							default: l(() => [e(a(n.$t("Update plugin")), 1)]),
							_: 1
						})]),
						_: 1
					}), t(o(_), { class: "flex gap-4" }, {
						default: l(() => [t(o(C), {
							disabled: T.value,
							loading: T.value,
							to: `/admin/plugins/installed/${c.value.id}/update-git`
						}, {
							default: l(() => [e(" GIT ")]),
							_: 1
						}, 8, [
							"disabled",
							"loading",
							"to"
						]), t(o(C), {
							disabled: T.value,
							loading: T.value,
							to: `/admin/plugins/installed/${c.value.id}/update-bundle`
						}, {
							default: l(() => [e(" Bundle ")]),
							_: 1
						}, 8, [
							"disabled",
							"loading",
							"to"
						])]),
						_: 1
					})];
				}),
				_: 1
			}, s)), i(f(o(g), null, {
				default: l((r, i, s, c) => {
					if (i) i(f(o(y), null, {
						default: l((r, i, s, c) => {
							if (i) i(f(o(b), null, {
								default: l((t, r, i, o) => {
									if (r) r(`${u(n.$t("Build"))}`);
									else return [e(a(n.$t("Build")), 1)];
								}),
								_: 1
							}, s, c)), i(f(o(v), null, {
								default: l((t, r, i, o) => {
									if (r) r(`${u(n.$t("Build the plugin. This is an expensive operation that may take several minutes."))}`);
									else return [e(a(n.$t("Build the plugin. This is an expensive operation that may take several minutes.")), 1)];
								}),
								_: 1
							}, s, c));
							else return [t(o(b), null, {
								default: l(() => [e(a(n.$t("Build")), 1)]),
								_: 1
							}), t(o(v), null, {
								default: l(() => [e(a(n.$t("Build the plugin. This is an expensive operation that may take several minutes.")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, s, c)), i(f(o(_), null, {
						default: l((r, i, s, c) => {
							if (i) i(f(o(S), {
								variant: "destructive",
								disabled: T.value,
								title: n.$t("Build"),
								description: n.$t("This may take some time. Are you sure you want to proceed?"),
								loading: T.value,
								onConfirm: O
							}, {
								default: l((t, r, i, o) => {
									if (r) r(`${u(n.$t("Build"))}`);
									else return [e(a(n.$t("Build")), 1)];
								}),
								_: 1
							}, s, c));
							else return [t(o(S), {
								variant: "destructive",
								disabled: T.value,
								title: n.$t("Build"),
								description: n.$t("This may take some time. Are you sure you want to proceed?"),
								loading: T.value,
								onConfirm: O
							}, {
								default: l(() => [e(a(n.$t("Build")), 1)]),
								_: 1
							}, 8, [
								"disabled",
								"title",
								"description",
								"loading"
							])];
						}),
						_: 1
					}, s, c));
					else return [t(o(y), null, {
						default: l(() => [t(o(b), null, {
							default: l(() => [e(a(n.$t("Build")), 1)]),
							_: 1
						}), t(o(v), null, {
							default: l(() => [e(a(n.$t("Build the plugin. This is an expensive operation that may take several minutes.")), 1)]),
							_: 1
						})]),
						_: 1
					}), t(o(_), null, {
						default: l(() => [t(o(S), {
							variant: "destructive",
							disabled: T.value,
							title: n.$t("Build"),
							description: n.$t("This may take some time. Are you sure you want to proceed?"),
							loading: T.value,
							onConfirm: O
						}, {
							default: l(() => [e(a(n.$t("Build")), 1)]),
							_: 1
						}, 8, [
							"disabled",
							"title",
							"description",
							"loading"
						])]),
						_: 1
					})];
				}),
				_: 1
			}, s)), c.value.enabled ? i("<!---->") : i(f(o(g), null, {
				default: l((r, i, s, d) => {
					if (i) i(f(o(y), null, {
						default: l((r, i, s, c) => {
							if (i) i(f(o(b), null, {
								default: l((t, r, i, o) => {
									if (r) r(`${u(n.$t("Uninstall"))}`);
									else return [e(a(n.$t("Uninstall")), 1)];
								}),
								_: 1
							}, s, c)), i(f(o(v), null, {
								default: l((t, r, i, o) => {
									if (r) r(`${u(n.$t("Permanently remove this module and optionally rollback its migrations."))}`);
									else return [e(a(n.$t("Permanently remove this module and optionally rollback its migrations.")), 1)];
								}),
								_: 1
							}, s, c));
							else return [t(o(b), null, {
								default: l(() => [e(a(n.$t("Uninstall")), 1)]),
								_: 1
							}), t(o(v), null, {
								default: l(() => [e(a(n.$t("Permanently remove this module and optionally rollback its migrations.")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, s, d)), i(f(o(_), null, {
						default: l((r, i, s, d) => {
							if (i) i(f(o(x), {
								title: n.$t("Uninstall"),
								description: n.$t("Are you sure you want to uninstall \":0\"?", [c.value.name]),
								"submit-text": n.$t("Confirm"),
								handle: (e) => D(e),
								fields: {}
							}, {
								default: l((r, i, s, c) => {
									if (i) i(f(o(C), { variant: "destructive" }, {
										default: l((t, r, i, o) => {
											if (r) r(`${u(n.$t("Uninstall"))}`);
											else return [e(a(n.$t("Uninstall")), 1)];
										}),
										_: 1
									}, s, c));
									else return [t(o(C), { variant: "destructive" }, {
										default: l(() => [e(a(n.$t("Uninstall")), 1)]),
										_: 1
									})];
								}),
								_: 1
							}, s, d));
							else return [t(o(x), {
								title: n.$t("Uninstall"),
								description: n.$t("Are you sure you want to uninstall \":0\"?", [c.value.name]),
								"submit-text": n.$t("Confirm"),
								handle: (e) => D(e),
								fields: {}
							}, {
								default: l(() => [t(o(C), { variant: "destructive" }, {
									default: l(() => [e(a(n.$t("Uninstall")), 1)]),
									_: 1
								})]),
								_: 1
							}, 8, [
								"title",
								"description",
								"submit-text",
								"handle"
							])];
						}),
						_: 1
					}, s, d));
					else return [t(o(y), null, {
						default: l(() => [t(o(b), null, {
							default: l(() => [e(a(n.$t("Uninstall")), 1)]),
							_: 1
						}), t(o(v), null, {
							default: l(() => [e(a(n.$t("Permanently remove this module and optionally rollback its migrations.")), 1)]),
							_: 1
						})]),
						_: 1
					}), t(o(_), null, {
						default: l(() => [t(o(x), {
							title: n.$t("Uninstall"),
							description: n.$t("Are you sure you want to uninstall \":0\"?", [c.value.name]),
							"submit-text": n.$t("Confirm"),
							handle: (e) => D(e),
							fields: {}
						}, {
							default: l(() => [t(o(C), { variant: "destructive" }, {
								default: l(() => [e(a(n.$t("Uninstall")), 1)]),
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
					})];
				}),
				_: 1
			}, s)), i("</div>");
		};
	}
}), T = w.setup;
w.setup = (e, t) => {
	let n = c();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/components/PluginAdvanced.vue"), T ? T(e, t) : void 0;
};
var E = w;
export { E as default };

import { Fragment as e, computed as t, createBlock as n, createTextVNode as r, createVNode as i, defineAsyncComponent as a, defineComponent as o, isRef as s, mergeProps as c, onMounted as l, openBlock as u, ref as d, renderList as f, resolveDynamicComponent as p, toDisplayString as m, unref as h, useSSRContext as g, withCtx as _ } from "vue";
import { ssrInterpolate as v, ssrRenderAttrs as y, ssrRenderComponent as b, ssrRenderList as x, ssrRenderVNode as S } from "vue/server-renderer";
import { useRoute as C } from "vue-router";
import { Card as w, CardContent as T, CardFooter as E, PageSubtitle as D, PageTitle as O, Skeleton as k, Tabs as A, TabsContent as j, TabsList as M, TabsTrigger as N, TextField as P, ZAlert as F, ZBtn as I, useRouteQuery as L } from "@sidekick-coder/zenith-kit/components";
import { fetcher as R, waitForServer as z } from "@sidekick-coder/zenith-kit/client";
// src/client/pages/plugins/installed/[pluginId]/index.vue?vue&type=script&setup=true&lang.ts
var B = /*@__PURE__*/ o({
	__name: "index",
	__ssrInlineRender: !0,
	setup(o) {
		let g = C(), B = t(() => g.params.pluginId), V = d(null), H = d(!0), U = L("tab", "about"), W = [
			{
				id: "about",
				label: $t("About"),
				component: a(() => import("./PluginAbout-CquV3gGF.mjs"))
			},
			{
				id: "versions",
				label: $t("Versions"),
				component: a(() => import("./PluginVersions-BIR-fzbL.mjs"))
			},
			{
				id: "advanced",
				label: $t("Advanced"),
				component: a(() => import("./PluginAdvanced-Cd4drCZA.mjs"))
			}
		];
		async function G() {
			H.value = !0;
			let [e, t] = await R.try(`/api/plugins/installed/${B.value}`);
			e || (V.value = t), H.value = !1;
		}
		async function K() {
			let [e] = await R.try("/api/plugins/installed/state", {
				method: "POST",
				data: {
					id: V.value.id,
					enable: !V.value.enabled
				}
			});
			e || z({ redirectTo: window.location.href });
		}
		return l(G), (t, a, o, l) => {
			H.value ? (a(`<div${y(c({ class: "flex flex-col space-y-3" }, l))}>`), a(b(h(k), { class: "h-[125px] w-full rounded-xl" }, null, o)), a("<div class=\"space-y-2\">"), a(b(h(k), { class: "h-4 w-[80%]" }, null, o)), a(b(h(k), { class: "h-4 w-[60%]" }, null, o)), a("</div></div>")) : (a(`<div${y(c({ class: "flex flex-wrap [&>*]:px-4 gap-y-4 -mx-4" }, l))}><div class="w-full flex items-center justify-between"><div>`), a(b(h(O), null, {
				default: _((e, n, i, a) => {
					if (n) n(`${v(V.value?.name || t.$t("Plugin"))}`);
					else return [r(m(V.value?.name || t.$t("Plugin")), 1)];
				}),
				_: 1
			}, o)), a(b(h(D), null, {
				default: _((e, n, i, a) => {
					if (n) n(`${v(V.value?.description || t.$t("Plugin details and configuration"))}`);
					else return [r(m(V.value?.description || t.$t("Plugin details and configuration")), 1)];
				}),
				_: 1
			}, o)), a("</div></div><div class=\"w-full xl:w-4/12 2xl:w-3/12 flex flex-col space-y-6\">"), V.value ? a(b(h(w), null, {
				default: _((e, n, a, o) => {
					if (n) n(b(h(T), { class: "space-y-4" }, {
						default: _((e, n, r, a) => {
							if (n) n(b(h(P), {
								label: t.$t("ID"),
								"model-value": V.value.id,
								readonly: !0
							}, null, r, a)), n(b(h(P), {
								label: t.$t("Name"),
								"model-value": V.value.name,
								readonly: !0
							}, null, r, a)), n(b(h(P), {
								label: t.$t("Version"),
								"model-value": V.value.version || "-",
								readonly: !0
							}, null, r, a)), n(b(h(P), {
								label: t.$t("Status"),
								"model-value": V.value.enabled ? t.$t("Enabled") : t.$t("Disabled"),
								readonly: !0
							}, null, r, a));
							else return [
								i(h(P), {
									label: t.$t("ID"),
									"model-value": V.value.id,
									readonly: !0
								}, null, 8, ["label", "model-value"]),
								i(h(P), {
									label: t.$t("Name"),
									"model-value": V.value.name,
									readonly: !0
								}, null, 8, ["label", "model-value"]),
								i(h(P), {
									label: t.$t("Version"),
									"model-value": V.value.version || "-",
									readonly: !0
								}, null, 8, ["label", "model-value"]),
								i(h(P), {
									label: t.$t("Status"),
									"model-value": V.value.enabled ? t.$t("Enabled") : t.$t("Disabled"),
									readonly: !0
								}, null, 8, ["label", "model-value"])
							];
						}),
						_: 1
					}, a, o)), n(b(h(E), { class: "flex justify-end" }, {
						default: _((e, n, a, o) => {
							if (n) n(b(h(F), {
								description: t.$t("This action will restart the server and may take a while."),
								handler: K
							}, {
								default: _((e, n, a, o) => {
									if (n) n(b(h(I), { variant: V.value.enabled ? "destructive" : "default" }, {
										default: _((e, n, i, a) => {
											if (n) n(`${v(V.value.enabled ? t.$t("Disable") : t.$t("Enable"))}`);
											else return [r(m(V.value.enabled ? t.$t("Disable") : t.$t("Enable")), 1)];
										}),
										_: 1
									}, a, o));
									else return [i(h(I), { variant: V.value.enabled ? "destructive" : "default" }, {
										default: _(() => [r(m(V.value.enabled ? t.$t("Disable") : t.$t("Enable")), 1)]),
										_: 1
									}, 8, ["variant"])];
								}),
								_: 1
							}, a, o));
							else return [i(h(F), {
								description: t.$t("This action will restart the server and may take a while."),
								handler: K
							}, {
								default: _(() => [i(h(I), { variant: V.value.enabled ? "destructive" : "default" }, {
									default: _(() => [r(m(V.value.enabled ? t.$t("Disable") : t.$t("Enable")), 1)]),
									_: 1
								}, 8, ["variant"])]),
								_: 1
							}, 8, ["description"])];
						}),
						_: 1
					}, a, o));
					else return [i(h(T), { class: "space-y-4" }, {
						default: _(() => [
							i(h(P), {
								label: t.$t("ID"),
								"model-value": V.value.id,
								readonly: !0
							}, null, 8, ["label", "model-value"]),
							i(h(P), {
								label: t.$t("Name"),
								"model-value": V.value.name,
								readonly: !0
							}, null, 8, ["label", "model-value"]),
							i(h(P), {
								label: t.$t("Version"),
								"model-value": V.value.version || "-",
								readonly: !0
							}, null, 8, ["label", "model-value"]),
							i(h(P), {
								label: t.$t("Status"),
								"model-value": V.value.enabled ? t.$t("Enabled") : t.$t("Disabled"),
								readonly: !0
							}, null, 8, ["label", "model-value"])
						]),
						_: 1
					}), i(h(E), { class: "flex justify-end" }, {
						default: _(() => [i(h(F), {
							description: t.$t("This action will restart the server and may take a while."),
							handler: K
						}, {
							default: _(() => [i(h(I), { variant: V.value.enabled ? "destructive" : "default" }, {
								default: _(() => [r(m(V.value.enabled ? t.$t("Disable") : t.$t("Enable")), 1)]),
								_: 1
							}, 8, ["variant"])]),
							_: 1
						}, 8, ["description"])]),
						_: 1
					})];
				}),
				_: 1
			}, o)) : a("<!---->"), a("</div><div class=\"w-full xl:w-8/12 2xl:w-9/12 flex flex-col space-y-6\">"), V.value && W.length ? a(b(h(A), {
				modelValue: h(U),
				"onUpdate:modelValue": (e) => s(U) ? U.value = e : null,
				class: "w-full"
			}, {
				default: _((t, a, o, s) => {
					if (a) a(b(h(M), null, {
						default: _((t, a, o, s) => {
							if (a) a("<!--[-->"), x(W, (e) => {
								a(b(h(N), {
									key: e.id,
									value: e.id
								}, {
									default: _((t, n, i, a) => {
										if (n) n(`${v(e.label)}`);
										else return [r(m(e.label), 1)];
									}),
									_: 2
								}, o, s));
							}), a("<!--]-->");
							else return [(u(), n(e, null, f(W, (e) => i(h(N), {
								key: e.id,
								value: e.id
							}, {
								default: _(() => [r(m(e.label), 1)]),
								_: 2
							}, 1032, ["value"])), 64))];
						}),
						_: 1
					}, o, s)), a("<!--[-->"), x(W, (e) => {
						a(b(h(j), {
							key: e.id,
							value: e.id
						}, {
							default: _((t, r, a, o) => {
								if (r) S(r, i(p(e.component), {
									key: e.id,
									plugin: V.value
								}, null), a, o);
								else return [(u(), n(p(e.component), {
									key: e.id,
									plugin: V.value
								}, null, 8, ["plugin"]))];
							}),
							_: 2
						}, o, s));
					}), a("<!--]-->");
					else return [i(h(M), null, {
						default: _(() => [(u(), n(e, null, f(W, (e) => i(h(N), {
							key: e.id,
							value: e.id
						}, {
							default: _(() => [r(m(e.label), 1)]),
							_: 2
						}, 1032, ["value"])), 64))]),
						_: 1
					}), (u(), n(e, null, f(W, (e) => i(h(j), {
						key: e.id,
						value: e.id
					}, {
						default: _(() => [(u(), n(p(e.component), {
							key: e.id,
							plugin: V.value
						}, null, 8, ["plugin"]))]),
						_: 2
					}, 1032, ["value"])), 64))];
				}),
				_: 1
			}, o)) : a("<!---->"), a("</div></div>"));
		};
	}
}), V = B.setup;
B.setup = (e, t) => {
	let n = g();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/plugins/installed/[pluginId]/index.vue"), V ? V(e, t) : void 0;
};
var H = B;
export { H as default };

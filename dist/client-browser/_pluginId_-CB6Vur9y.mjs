import { Fragment as e, computed as t, createBlock as n, createCommentVNode as r, createElementBlock as i, createElementVNode as a, createTextVNode as o, createVNode as s, defineAsyncComponent as c, defineComponent as l, isRef as u, onMounted as d, openBlock as f, ref as p, renderList as m, resolveDynamicComponent as h, toDisplayString as g, unref as _, withCtx as v } from "vue";
import { useRoute as y } from "vue-router";
import { A as b, G as x, H as S, I as C, K as w, P as T, Q as E, T as D, U as O, et as k, f as A, r as j, w as M, x as N } from "./index.es-BNFkHDOn.mjs";
import { i as P, n as F } from "./index.es-BfV3zMXB.mjs";
// src/client/pages/plugins/installed/[pluginId]/index.vue?vue&type=script&setup=true&lang.ts
var I = {
	key: 0,
	class: "flex flex-col space-y-3"
}, L = { class: "space-y-2" }, R = {
	key: 1,
	class: "flex flex-wrap [&>*]:px-4 gap-y-4 -mx-4"
}, z = { class: "w-full flex items-center justify-between" }, B = { class: "w-full xl:w-4/12 2xl:w-3/12 flex flex-col space-y-6" }, V = { class: "w-full xl:w-8/12 2xl:w-9/12 flex flex-col space-y-6" }, H = /* @__PURE__ */ l({
	__name: "index",
	setup(l) {
		let H = y(), U = t(() => H.params.pluginId), W = p(null), G = p(!0), K = k("tab", "about"), q = [
			{
				id: "about",
				label: $t("About"),
				component: c(() => import("./PluginAbout-ajXdYUqC.mjs"))
			},
			{
				id: "versions",
				label: $t("Versions"),
				component: c(() => import("./PluginVersions-dgH0tip2.mjs"))
			},
			{
				id: "advanced",
				label: $t("Advanced"),
				component: c(() => import("./PluginAdvanced-DcFbYTtb.mjs"))
			}
		];
		async function J() {
			G.value = !0;
			let [e, t] = await P.try(`/api/plugins/${U.value}`);
			e || (W.value = t), G.value = !1;
		}
		async function Y() {
			let [e] = await P.try("/api/plugins/state", {
				method: "POST",
				data: {
					id: W.value.id,
					enable: !W.value.enabled
				}
			});
			e || F({ redirectTo: window.location.href });
		}
		return d(J), (t, c) => G.value ? (f(), i("div", I, [s(_(j), { class: "h-[125px] w-full rounded-xl" }), a("div", L, [s(_(j), { class: "h-4 w-[80%]" }), s(_(j), { class: "h-4 w-[60%]" })])])) : (f(), i("div", R, [
			a("div", z, [a("div", null, [s(_(M), null, {
				default: v(() => [o(g(W.value?.name || t.$t("Plugin")), 1)]),
				_: 1
			}), s(_(A), null, {
				default: v(() => [o(g(W.value?.description || t.$t("Plugin details and configuration")), 1)]),
				_: 1
			})])]),
			a("div", B, [W.value ? (f(), n(_(O), { key: 0 }, {
				default: v(() => [s(_(C), { class: "space-y-4" }, {
					default: v(() => [
						s(_(N), {
							label: t.$t("ID"),
							"model-value": W.value.id,
							readonly: !0
						}, null, 8, ["label", "model-value"]),
						s(_(N), {
							label: t.$t("Name"),
							"model-value": W.value.name,
							readonly: !0
						}, null, 8, ["label", "model-value"]),
						s(_(N), {
							label: t.$t("Version"),
							"model-value": W.value.version || "-",
							readonly: !0
						}, null, 8, ["label", "model-value"]),
						s(_(N), {
							label: t.$t("Status"),
							"model-value": W.value.enabled ? t.$t("Enabled") : t.$t("Disabled"),
							readonly: !0
						}, null, 8, ["label", "model-value"])
					]),
					_: 1
				}), s(_(x), { class: "flex justify-end" }, {
					default: v(() => [s(_(D), {
						description: t.$t("This action will restart the server and may take a while."),
						handler: Y
					}, {
						default: v(() => [s(_(E), { variant: W.value.enabled ? "destructive" : "default" }, {
							default: v(() => [o(g(W.value.enabled ? t.$t("Disable") : t.$t("Enable")), 1)]),
							_: 1
						}, 8, ["variant"])]),
						_: 1
					}, 8, ["description"])]),
					_: 1
				})]),
				_: 1
			})) : r("", !0)]),
			a("div", V, [W.value && q.length ? (f(), n(_(b), {
				key: 0,
				modelValue: _(K),
				"onUpdate:modelValue": c[0] ||= (e) => u(K) ? K.value = e : null,
				class: "w-full"
			}, {
				default: v(() => [s(_(w), null, {
					default: v(() => [(f(), i(e, null, m(q, (e) => s(_(S), {
						key: e.id,
						value: e.id
					}, {
						default: v(() => [o(g(e.label), 1)]),
						_: 2
					}, 1032, ["value"])), 64))]),
					_: 1
				}), (f(), i(e, null, m(q, (e) => s(_(T), {
					key: e.id,
					value: e.id
				}, {
					default: v(() => [(f(), n(h(e.component), {
						key: e.id,
						plugin: W.value
					}, null, 8, ["plugin"]))]),
					_: 2
				}, 1032, ["value"])), 64))]),
				_: 1
			}, 8, ["modelValue"])) : r("", !0)])
		]));
	}
});
export { H as default };

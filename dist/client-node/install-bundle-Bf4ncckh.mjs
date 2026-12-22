import { createTextVNode as e, createVNode as t, defineComponent as n, mergeProps as r, ref as i, toDisplayString as a, unref as o, useSSRContext as s, withCtx as c } from "vue";
import { ssrInterpolate as l, ssrRenderAttrs as u, ssrRenderComponent as d } from "vue/server-renderer";
import { fetcher as f, toast as p, useForm as m, waitForServer as h } from "@sidekick-coder/zenith-kit/client";
import { Card as g, CardContent as _, CardFooter as v, FormFilePicker as y, FormTextField as b, PageSubtitle as x, PageTitle as S, ZButton as C } from "@sidekick-coder/zenith-kit/components";
import { validator as w } from "@sidekick-coder/zenith-kit/shared";
// src/client/pages/plugins/install-bundle.vue?vue&type=script&setup=true&lang.ts
var T = /*@__PURE__*/ n({
	__name: "install-bundle",
	__ssrInlineRender: !0,
	setup(n) {
		let s = i(!1), T = i(!1), E = w.create((e) => e.object({
			file: e.any(),
			branch: e.string()
		})), { handleSubmit: D } = m(E);
		return D(async (e) => {
			T.value = !0;
			let [t] = await f.try("/api/plugins/installed/install-bundle", {
				method: "POST",
				body: e.file,
				query: { branch: e.branch }
			});
			t ? T.value = !1 : (p.success($t("Installed successfully")), await new Promise((e) => setTimeout(e, 800)), h({ redirectTo: "/admin/plugins" }));
		}), (n, i, f, p) => {
			i(`<form${u(r({ class: "space-y-4 py-2" }, p))}><div class="flex-1">`), i(d(o(S), null, {
				default: c((t, r, i, o) => {
					if (r) r(`${l(n.$t("Install plugin"))}`);
					else return [e(a(n.$t("Install plugin")), 1)];
				}),
				_: 1
			}, f)), i(d(o(x), null, {
				default: c((t, r, i, o) => {
					if (r) r(`${l(n.$t("Instlal a new plugin"))}`);
					else return [e(a(n.$t("Instlal a new plugin")), 1)];
				}),
				_: 1
			}, f)), i("</div>"), i(d(o(g), { loading: s.value }, {
				default: c((r, i, s, u) => {
					if (i) i(d(o(_), { class: "flex flex-col gap-4" }, {
						default: c((e, r, i, a) => {
							if (r) r(d(o(y), {
								name: "file",
								label: n.$t("Bundle file"),
								hint: n.$t("The plugin bundle file to install"),
								class: "max-w-md"
							}, null, i, a)), r(d(o(b), {
								name: "branch",
								label: n.$t("Branch"),
								hint: n.$t("The branch of the plugin repository, e.g. stable, beta, etc.")
							}, null, i, a));
							else return [t(o(y), {
								name: "file",
								label: n.$t("Bundle file"),
								hint: n.$t("The plugin bundle file to install"),
								class: "max-w-md"
							}, null, 8, ["label", "hint"]), t(o(b), {
								name: "branch",
								label: n.$t("Branch"),
								hint: n.$t("The branch of the plugin repository, e.g. stable, beta, etc.")
							}, null, 8, ["label", "hint"])];
						}),
						_: 1
					}, s, u)), i(d(o(v), { class: "justify-end" }, {
						default: c((r, i, s, u) => {
							if (i) i(d(o(C), {
								type: "submit",
								loading: T.value
							}, {
								default: c((t, r, i, o) => {
									if (r) r(`${l(n.$t("Install"))}`);
									else return [e(a(n.$t("Install")), 1)];
								}),
								_: 1
							}, s, u));
							else return [t(o(C), {
								type: "submit",
								loading: T.value
							}, {
								default: c(() => [e(a(n.$t("Install")), 1)]),
								_: 1
							}, 8, ["loading"])];
						}),
						_: 1
					}, s, u));
					else return [t(o(_), { class: "flex flex-col gap-4" }, {
						default: c(() => [t(o(y), {
							name: "file",
							label: n.$t("Bundle file"),
							hint: n.$t("The plugin bundle file to install"),
							class: "max-w-md"
						}, null, 8, ["label", "hint"]), t(o(b), {
							name: "branch",
							label: n.$t("Branch"),
							hint: n.$t("The branch of the plugin repository, e.g. stable, beta, etc.")
						}, null, 8, ["label", "hint"])]),
						_: 1
					}), t(o(v), { class: "justify-end" }, {
						default: c(() => [t(o(C), {
							type: "submit",
							loading: T.value
						}, {
							default: c(() => [e(a(n.$t("Install")), 1)]),
							_: 1
						}, 8, ["loading"])]),
						_: 1
					})];
				}),
				_: 1
			}, f)), i("</form>");
		};
	}
}), E = T.setup;
T.setup = (e, t) => {
	let n = s();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/plugins/install-bundle.vue"), E ? E(e, t) : void 0;
};
var D = T;
export { D as default };

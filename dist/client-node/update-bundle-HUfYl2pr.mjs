import { createTextVNode as e, createVNode as t, defineComponent as n, mergeProps as r, ref as i, toDisplayString as a, unref as o, useSSRContext as s, withCtx as c } from "vue";
import { ssrInterpolate as l, ssrRenderAttrs as u, ssrRenderComponent as d } from "vue/server-renderer";
import { fetcher as f, toast as p, useForm as m } from "@sidekick-coder/zenith-kit/client";
import { Card as h, CardContent as g, CardFooter as _, FormFilePicker as v, PageSubtitle as y, PageTitle as b, ZButton as x } from "@sidekick-coder/zenith-kit/components";
import { validator as S } from "@sidekick-coder/zenith-kit/shared";
import { useRoute as C, useRouter as w } from "vue-router";
// src/client/pages/plugins/installed/[pluginId]/update-bundle.vue?vue&type=script&setup=true&lang.ts
var T = /*@__PURE__*/ n({
	__name: "update-bundle",
	__ssrInlineRender: !0,
	setup(n) {
		let s = C(), T = w(), E = s.params.pluginId, D = i(!1), O = i(!1), k = S.create((e) => e.object({ file: e.any() })), { handleSubmit: A } = m(k);
		return A(async (e) => {
			O.value = !0;
			let [t] = await f.try(`/api/plugins/installed/${E}/update-bundle`, {
				method: "POST",
				body: e.file
			});
			t ? O.value = !1 : (p.success($t("Updated successfully")), await new Promise((e) => setTimeout(e, 800)), T.push(`/admin/plugins/installed/${E}?tab=versions`));
		}), (n, i, s, f) => {
			i(`<form${u(r({ class: "space-y-4 py-2" }, f))}><div class="flex-1">`), i(d(o(b), null, {
				default: c((t, r, i, o) => {
					if (r) r(`${l(n.$t("Update plugin"))}`);
					else return [e(a(n.$t("Update plugin")), 1)];
				}),
				_: 1
			}, s)), i(d(o(y), null, {
				default: c((t, r, i, o) => {
					if (r) r(`${l(n.$t("Update plugin via bundle file"))}`);
					else return [e(a(n.$t("Update plugin via bundle file")), 1)];
				}),
				_: 1
			}, s)), i("</div>"), i(d(o(h), { loading: D.value }, {
				default: c((r, i, s, u) => {
					if (i) i(d(o(g), { class: "flex flex-col gap-4" }, {
						default: c((e, r, i, a) => {
							if (r) r(d(o(v), {
								name: "file",
								class: "max-w-md",
								accept: ".bundle",
								label: n.$t("Bundle file")
							}, null, i, a));
							else return [t(o(v), {
								name: "file",
								class: "max-w-md",
								accept: ".bundle",
								label: n.$t("Bundle file")
							}, null, 8, ["label"])];
						}),
						_: 1
					}, s, u)), i(d(o(_), { class: "justify-end" }, {
						default: c((r, i, s, u) => {
							if (i) i(d(o(x), {
								type: "submit",
								loading: O.value
							}, {
								default: c((t, r, i, o) => {
									if (r) r(`${l(n.$t("Update"))}`);
									else return [e(a(n.$t("Update")), 1)];
								}),
								_: 1
							}, s, u));
							else return [t(o(x), {
								type: "submit",
								loading: O.value
							}, {
								default: c(() => [e(a(n.$t("Update")), 1)]),
								_: 1
							}, 8, ["loading"])];
						}),
						_: 1
					}, s, u));
					else return [t(o(g), { class: "flex flex-col gap-4" }, {
						default: c(() => [t(o(v), {
							name: "file",
							class: "max-w-md",
							accept: ".bundle",
							label: n.$t("Bundle file")
						}, null, 8, ["label"])]),
						_: 1
					}), t(o(_), { class: "justify-end" }, {
						default: c(() => [t(o(x), {
							type: "submit",
							loading: O.value
						}, {
							default: c(() => [e(a(n.$t("Update")), 1)]),
							_: 1
						}, 8, ["loading"])]),
						_: 1
					})];
				}),
				_: 1
			}, s)), i("</form>");
		};
	}
}), E = T.setup;
T.setup = (e, t) => {
	let n = s();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/plugins/installed/[pluginId]/update-bundle.vue"), E ? E(e, t) : void 0;
};
var D = T;
export { D as default };

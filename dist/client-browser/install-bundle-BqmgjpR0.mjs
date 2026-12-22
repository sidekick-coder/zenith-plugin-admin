import { createElementBlock as e, createElementVNode as t, createTextVNode as n, createVNode as r, defineComponent as i, openBlock as a, ref as o, toDisplayString as s, unref as c, withCtx as l, withModifiers as u } from "vue";
import { n as d, p as f, s as p, u as m } from "./index.es-Gq5Vs5Un.mjs";
import { $ as h, I as g, M as _, N as v, nt as y, rt as b, s as x, x as S } from "./index.es-B4ouj9tw.mjs";
import { t as C } from "./shared-DaItbAM8.mjs";
// src/client/pages/plugins/install-bundle.vue?vue&type=script&setup=true&lang.ts
var w = { class: "flex-1" }, T = /* @__PURE__ */ i({
	__name: "install-bundle",
	setup(i) {
		let T = o(!1), E = o(!1), D = C.create((e) => e.object({
			file: e.any(),
			branch: e.string()
		})), { handleSubmit: O } = p(D), k = O(async (e) => {
			E.value = !0;
			let [t] = await d.try("/api/plugins/installed/install-bundle", {
				method: "POST",
				body: e.file,
				query: { branch: e.branch }
			});
			t ? E.value = !1 : (m.success($t("Installed successfully")), await new Promise((e) => setTimeout(e, 800)), f({ redirectTo: "/admin/plugins" }));
		});
		return (i, o) => (a(), e("form", {
			class: "space-y-4 py-2",
			onSubmit: o[0] ||= u((...e) => c(k) && c(k)(...e), ["prevent"])
		}, [t("div", w, [r(c(_), null, {
			default: l(() => [n(s(i.$t("Install plugin")), 1)]),
			_: 1
		}), r(c(y), null, {
			default: l(() => [n(s(i.$t("Instlal a new plugin")), 1)]),
			_: 1
		})]), r(c(S), { loading: T.value }, {
			default: l(() => [r(c(h), { class: "flex flex-col gap-4" }, {
				default: l(() => [r(c(g), {
					name: "file",
					label: i.$t("Bundle file"),
					hint: i.$t("The plugin bundle file to install"),
					class: "max-w-md"
				}, null, 8, ["label", "hint"]), r(c(b), {
					name: "branch",
					label: i.$t("Branch"),
					hint: i.$t("The branch of the plugin repository, e.g. stable, beta, etc.")
				}, null, 8, ["label", "hint"])]),
				_: 1
			}), r(c(x), { class: "justify-end" }, {
				default: l(() => [r(c(v), {
					type: "submit",
					loading: E.value
				}, {
					default: l(() => [n(s(i.$t("Install")), 1)]),
					_: 1
				}, 8, ["loading"])]),
				_: 1
			})]),
			_: 1
		}, 8, ["loading"])], 32));
	}
});
export { T as default };

import { createElementBlock as e, createElementVNode as t, createTextVNode as n, createVNode as r, defineComponent as i, openBlock as a, ref as o, toDisplayString as s, unref as c, withCtx as l, withModifiers as u } from "vue";
import { c as d, d as f, i as p } from "./index.es-BfV3zMXB.mjs";
import { B as m, G as h, I as g, U as _, f as v, n as y, w as b } from "./index.es-BNFkHDOn.mjs";
import { t as x } from "./shared-CP0BvStV.mjs";
import { useRoute as S, useRouter as C } from "vue-router";
// src/client/pages/plugins/installed/[pluginId]/update-bundle.vue?vue&type=script&setup=true&lang.ts
var w = { class: "flex-1" }, T = /* @__PURE__ */ i({
	__name: "update-bundle",
	setup(i) {
		let T = S(), E = C(), D = T.params.pluginId, O = o(!1), k = o(!1), A = x.create((e) => e.object({ file: e.any() })), { handleSubmit: j } = d(A), M = j(async (e) => {
			k.value = !0;
			let [t] = await p.try(`/api/plugins/${D}/update-bundle`, {
				method: "POST",
				body: e.file
			});
			t ? k.value = !1 : (f.success($t("Updated successfully")), await new Promise((e) => setTimeout(e, 800)), E.push(`/admin/plugins/${D}?tab=versions`));
		});
		return (i, o) => (a(), e("form", {
			class: "space-y-4 py-2",
			onSubmit: o[0] ||= u((...e) => c(M) && c(M)(...e), ["prevent"])
		}, [t("div", w, [r(c(b), null, {
			default: l(() => [n(s(i.$t("Update plugin")), 1)]),
			_: 1
		}), r(c(v), null, {
			default: l(() => [n(s(i.$t("Update plugin via bundle file")), 1)]),
			_: 1
		})]), r(c(_), { loading: O.value }, {
			default: l(() => [r(c(g), { class: "flex flex-col gap-4" }, {
				default: l(() => [r(c(m), {
					name: "file",
					class: "max-w-md",
					accept: ".bundle",
					label: i.$t("Bundle file")
				}, null, 8, ["label"])]),
				_: 1
			}), r(c(h), { class: "justify-end" }, {
				default: l(() => [r(c(y), {
					type: "submit",
					loading: k.value
				}, {
					default: l(() => [n(s(i.$t("Update")), 1)]),
					_: 1
				}, 8, ["loading"])]),
				_: 1
			})]),
			_: 1
		}, 8, ["loading"])], 32));
	}
});
export { T as default };

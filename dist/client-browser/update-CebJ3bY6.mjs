import { createElementBlock as e, createElementVNode as t, createTextVNode as n, createVNode as r, defineComponent as i, openBlock as a, toDisplayString as o, unref as s, withCtx as c } from "vue";
import { D as l, G as u, J as d, O as f, U as p, f as m, n as h, w as g } from "./index.es-BNFkHDOn.mjs";
import { useRoute as _ } from "vue-router";
// src/client/pages/plugins/installed/[pluginId]/update.vue?vue&type=script&setup=true&lang.ts
var v = { class: "space-y-4 py-2" }, y = { class: "flex-1" }, b = { class: "flex flex-col gap-4" }, x = /* @__PURE__ */ i({
	__name: "update",
	setup(i) {
		let x = _().params.pluginId;
		return (i, _) => (a(), e("form", v, [t("div", y, [r(s(g), null, {
			default: c(() => [n(o(i.$t("Update plugin")), 1)]),
			_: 1
		}), r(s(m), null, {
			default: c(() => [n(o(i.$t("Update plugin")), 1)]),
			_: 1
		})]), t("div", b, [r(s(p), null, {
			default: c(() => [r(s(d), null, {
				default: c(() => [r(s(f), null, {
					default: c(() => [n(o(i.$t("Remote repository")), 1)]),
					_: 1
				}), r(s(l), null, {
					default: c(() => [n(o(i.$t("Update plugin from git remote repository")), 1)]),
					_: 1
				})]),
				_: 1
			}), r(s(u), null, {
				default: c(() => [r(s(h), {
					type: "submit",
					to: `/admin/plugins/${s(x)}/update-git`
				}, {
					default: c(() => [n(o(i.$t("Update")), 1)]),
					_: 1
				}, 8, ["to"])]),
				_: 1
			})]),
			_: 1
		}), r(s(p), null, {
			default: c(() => [r(s(d), null, {
				default: c(() => [r(s(f), null, {
					default: c(() => [n(o(i.$t("Bundle")), 1)]),
					_: 1
				}), r(s(l), null, {
					default: c(() => [n(o(i.$t("Update plugin from bundle file")), 1)]),
					_: 1
				})]),
				_: 1
			}), r(s(u), null, {
				default: c(() => [r(s(h), {
					type: "submit",
					to: `/admin/plugins/${s(x)}/update-bundle`
				}, {
					default: c(() => [n(o(i.$t("Update")), 1)]),
					_: 1
				}, 8, ["to"])]),
				_: 1
			})]),
			_: 1
		})])]));
	}
});
export { x as default };

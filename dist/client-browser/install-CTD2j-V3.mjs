import { createElementBlock as e, createElementVNode as t, createTextVNode as n, createVNode as r, defineComponent as i, openBlock as a, toDisplayString as o, unref as s, withCtx as c } from "vue";
import { D as l, G as u, J as d, O as f, U as p, f as m, n as h, w as g } from "./index.es-BNFkHDOn.mjs";
// src/client/pages/plugins/install.vue?vue&type=script&setup=true&lang.ts
var _ = { class: "space-y-4 py-2" }, v = { class: "flex-1" }, y = { class: "flex flex-col gap-4" }, b = /* @__PURE__ */ i({
	__name: "install",
	setup(i) {
		return (i, b) => (a(), e("form", _, [t("div", v, [r(s(g), null, {
			default: c(() => [n(o(i.$t("Install plugin")), 1)]),
			_: 1
		}), r(s(m), null, {
			default: c(() => [n(o(i.$t("Instlal new plugin")), 1)]),
			_: 1
		})]), t("div", y, [r(s(p), null, {
			default: c(() => [r(s(d), null, {
				default: c(() => [r(s(f), null, {
					default: c(() => [n(o(i.$t("Remote repository")), 1)]),
					_: 1
				}), r(s(l), null, {
					default: c(() => [n(o(i.$t("Install plugin from git remote repository")), 1)]),
					_: 1
				})]),
				_: 1
			}), r(s(u), null, {
				default: c(() => [r(s(h), {
					type: "submit",
					to: "/admin/plugins/install-git"
				}, {
					default: c(() => [n(o(i.$t("Install")), 1)]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		}), r(s(p), null, {
			default: c(() => [r(s(d), null, {
				default: c(() => [r(s(f), null, {
					default: c(() => [n(o(i.$t("Bundle")), 1)]),
					_: 1
				}), r(s(l), null, {
					default: c(() => [n(o(i.$t("Install plugin from bundle file")), 1)]),
					_: 1
				})]),
				_: 1
			}), r(s(u), null, {
				default: c(() => [r(s(h), {
					type: "submit",
					to: "/admin/plugins/install-bundle"
				}, {
					default: c(() => [n(o(i.$t("Install")), 1)]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		})])]));
	}
});
export { b as default };

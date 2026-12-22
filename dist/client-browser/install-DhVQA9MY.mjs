import { createElementBlock as e, createElementVNode as t, createTextVNode as n, createVNode as r, defineComponent as i, openBlock as a, toDisplayString as o, unref as s, withCtx as c } from "vue";
import { C as l, M as u, N as d, a as f, g as p, nt as m, s as h, x as g } from "./index.es-B4ouj9tw.mjs";
// src/client/pages/plugins/install.vue?vue&type=script&setup=true&lang.ts
var _ = { class: "space-y-4 py-2" }, v = { class: "flex-1" }, y = { class: "flex flex-col gap-4" }, b = /* @__PURE__ */ i({
	__name: "install",
	setup(i) {
		return (i, b) => (a(), e("form", _, [t("div", v, [r(s(u), null, {
			default: c(() => [n(o(i.$t("Install plugin")), 1)]),
			_: 1
		}), r(s(m), null, {
			default: c(() => [n(o(i.$t("Instlal new plugin")), 1)]),
			_: 1
		})]), t("div", y, [r(s(g), null, {
			default: c(() => [r(s(f), null, {
				default: c(() => [r(s(p), null, {
					default: c(() => [n(o(i.$t("Remote repository")), 1)]),
					_: 1
				}), r(s(l), null, {
					default: c(() => [n(o(i.$t("Install plugin from git remote repository")), 1)]),
					_: 1
				})]),
				_: 1
			}), r(s(h), null, {
				default: c(() => [r(s(d), {
					type: "submit",
					to: "/admin/plugins/install-git"
				}, {
					default: c(() => [n(o(i.$t("Install")), 1)]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		}), r(s(g), null, {
			default: c(() => [r(s(f), null, {
				default: c(() => [r(s(p), null, {
					default: c(() => [n(o(i.$t("Bundle")), 1)]),
					_: 1
				}), r(s(l), null, {
					default: c(() => [n(o(i.$t("Install plugin from bundle file")), 1)]),
					_: 1
				})]),
				_: 1
			}), r(s(h), null, {
				default: c(() => [r(s(d), {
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

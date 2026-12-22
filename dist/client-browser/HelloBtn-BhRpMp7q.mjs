import { createElementBlock as e, createElementVNode as t, createTextVNode as n, createVNode as r, defineComponent as i, openBlock as a, toDisplayString as o, unref as s, withCtx as c } from "vue";
import { D as l, y as u } from "./index.es-B4ouj9tw.mjs";
// src/client/components/HelloBtn.vue?vue&type=script&setup=true&lang.ts
var d = { class: "flex flex-wrap gap-3 justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700" }, f = { class: "group transform transition-all duration-300 hover:scale-105 hover:-translate-y-1" }, p = /* @__PURE__ */ i({
	__name: "HelloBtn",
	setup(i) {
		return (i, p) => (a(), e("div", d, [t("div", f, [r(s(u), {
			class: "shadow-lg hover:shadow-xl transition-all duration-300",
			to: "/admin"
		}, {
			default: c(() => [r(s(l), {
				class: "mr-2",
				name: "layout-dashboard"
			}), n(" " + o(i.$t("Dashboard")), 1)]),
			_: 1
		})])]));
	}
});
export { p as default };

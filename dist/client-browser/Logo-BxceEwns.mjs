import { createElementBlock as e, createElementVNode as t, createVNode as n, defineComponent as r, mergeProps as i, normalizeClass as a, openBlock as o, unref as s } from "vue";
import { o as c } from "./index.es-BfV3zMXB.mjs";
// src/client/components/LogoIcon.vue
var l = /* @__PURE__ */ r({
	inheritAttrs: !1,
	__name: "LogoIcon",
	props: { className: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(n) {
		return (r, a) => (o(), e("svg", i({
			xmlns: "http://www.w3.org/2000/svg",
			viewBox: "0 0 40 42",
			class: n.className
		}, r.$attrs), [...a[0] ||= [t("path", {
			d: "M8 9\n                                  L31 9\n                                  L8 33\n                                  L31 33",
			stroke: "currentColor",
			"stroke-width": "4",
			fill: "none",
			"stroke-linecap": "round",
			"stroke-linejoin": "round"
		}, null, -1)]], 16));
	}
}), u = /* @__PURE__ */ r({
	__name: "Logo",
	props: {
		class: {
			type: String,
			default: ""
		},
		classIcon: {
			type: String,
			default: ""
		}
	},
	setup(t) {
		let r = t;
		return (t, i) => (o(), e("div", { class: a(s(c)("flex shrink-0 aspect-square size-8 items-center justify-center rounded-md bg-primary text-primary-foreground", r.class)) }, [n(l, { class: a(s(c)("size-5", r.classIcon)) }, null, 8, ["class"])], 2));
	}
});
export { u as t };

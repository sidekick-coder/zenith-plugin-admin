import { createTextVNode as e, createVNode as t, defineComponent as n, mergeProps as r, toDisplayString as i, unref as a, useSSRContext as o, withCtx as s } from "vue";
import { ssrInterpolate as c, ssrRenderAttrs as l, ssrRenderComponent as u } from "vue/server-renderer";
import { ZBtn as d, ZIcon as f } from "@sidekick-coder/zenith-kit/components";
// src/client/components/HelloBtn.vue?vue&type=script&setup=true&lang.ts
var p = /*@__PURE__*/ n({
	__name: "HelloBtn",
	__ssrInlineRender: !0,
	setup(n) {
		return (n, o, p, m) => {
			o(`<div${l(r({ class: "flex flex-wrap gap-3 justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700" }, m))}><div class="group transform transition-all duration-300 hover:scale-105 hover:-translate-y-1">`), o(u(a(d), {
				class: "shadow-lg hover:shadow-xl transition-all duration-300",
				to: "/admin"
			}, {
				default: s((r, o, s, l) => {
					if (o) o(u(a(f), {
						class: "mr-2",
						name: "layout-dashboard"
					}, null, s, l)), o(` ${c(n.$t("Dashboard"))}`);
					else return [t(a(f), {
						class: "mr-2",
						name: "layout-dashboard"
					}), e(" " + i(n.$t("Dashboard")), 1)];
				}),
				_: 1
			}, p)), o("</div></div>");
		};
	}
}), m = p.setup;
p.setup = (e, t) => {
	let n = o();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/components/HelloBtn.vue"), m ? m(e, t) : void 0;
};
var h = p;
export { h as default };

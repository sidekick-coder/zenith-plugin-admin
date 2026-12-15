import { defineComponent as e, mergeProps as t, unref as n, useSSRContext as r } from "vue";
import { ssrRenderAttrs as i, ssrRenderComponent as a } from "vue/server-renderer";
import { cn as o } from "@sidekick-coder/zenith-kit/client";
// src/client/components/LogoIcon.vue?vue&type=script&setup=true&lang.ts
var s = /*@__PURE__*/ e({
	inheritAttrs: !1,
	__name: "LogoIcon",
	__ssrInlineRender: !0,
	props: { className: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(e) {
		return (n, r, a, o) => {
			r(`<svg${i(t({
				xmlns: "http://www.w3.org/2000/svg",
				viewBox: "0 0 40 42",
				class: e.className
			}, n.$attrs, o), "svg")}><path d="M8 9
                                  L31 9
                                  L8 33
                                  L31 33" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg>`);
		};
	}
}), c = s.setup;
s.setup = (e, t) => {
	let n = r();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/components/LogoIcon.vue"), c ? c(e, t) : void 0;
};
var l = s, u = /*@__PURE__*/ e({
	__name: "Logo",
	__ssrInlineRender: !0,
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
	setup(e) {
		let r = e;
		return (e, s, c, u) => {
			s(`<div${i(t({ class: n(o)("flex shrink-0 aspect-square size-8 items-center justify-center rounded-md bg-primary text-primary-foreground", r.class) }, u))}>`), s(a(l, { class: n(o)("size-5", r.classIcon) }, null, c)), s("</div>");
		};
	}
}), d = u.setup;
u.setup = (e, t) => {
	let n = r();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/components/Logo.vue"), d ? d(e, t) : void 0;
};
var f = u;
export { f as t };

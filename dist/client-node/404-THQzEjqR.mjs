import { defineComponent as e, mergeProps as t, unref as n, useSSRContext as r } from "vue";
import { ssrRenderAttrs as i, ssrRenderComponent as a } from "vue/server-renderer";
import { ZIcon as o } from "@sidekick-coder/zenith-kit/components";
// src/client/pages/errors/404.vue?vue&type=script&setup=true&lang.ts
var s = /*@__PURE__*/ e({
	__name: "404",
	__ssrInlineRender: !0,
	setup(e) {
		return (e, r, s, c) => {
			r(`<div${i(t({ class: "flex items-center justify-center h-screen text-2xl font-bold text-gray-500" }, c))}><div class="flex flex-col items-center gap-4">`), r(a(n(o), {
				name: "ShieldAlert",
				class: "size-20"
			}, null, s)), r("<div>404 error</div></div></div>");
		};
	}
}), c = s.setup;
s.setup = (e, t) => {
	let n = r();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/errors/404.vue"), c ? c(e, t) : void 0;
};
var l = s;
export { l as default };

import { defineComponent as e, mergeProps as t, useSSRContext as n } from "vue";
import { ssrRenderAttrs as r, ssrRenderComponent as i } from "vue/server-renderer";
import { t as a } from "./Logo-BdW5tp9a.mjs";
// src/client/pages/index.vue?vue&type=script&setup=true&lang.ts
var o = /*@__PURE__*/ e({
	__name: "index",
	__ssrInlineRender: !0,
	setup(e) {
		return (e, n, o, s) => {
			n(`<div${r(t({ class: "h-full flex items-center justify-center" }, s))}>`), n(i(a, {
				class: "size-[8rem] bg-muted/25 text-muted-foreground/25",
				"class-icon": "size-20"
			}, null, o)), n("</div>");
		};
	}
}), s = o.setup;
o.setup = (e, t) => {
	let r = n();
	return (r.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/index.vue"), s ? s(e, t) : void 0;
};
var c = o;
export { c as default };

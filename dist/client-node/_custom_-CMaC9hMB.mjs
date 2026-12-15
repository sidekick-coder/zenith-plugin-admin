import { computed as e, createTextVNode as t, defineComponent as n, mergeProps as r, toDisplayString as i, unref as a, useSSRContext as o, withCtx as s } from "vue";
import { ssrInterpolate as c, ssrRenderAttrs as l, ssrRenderComponent as u } from "vue/server-renderer";
import { useRoute as d } from "vue-router";
import { ZButton as f, ZIcon as p } from "@sidekick-coder/zenith-kit/components";
// src/client/pages/errors/[custom].vue?vue&type=script&setup=true&lang.ts
var m = /*@__PURE__*/ n({
	__name: "[custom]",
	__ssrInlineRender: !0,
	setup(n) {
		let o = d(), m = e(() => {
			let e = o.query.message;
			return Array.isArray(e) ? e[0] : e || "No message provided";
		}), h = e(() => {
			let e = o.query.title;
			return Array.isArray(e) ? e[0] : e || "Message";
		});
		return (e, n, o, d) => {
			n(`<div${l(r({ class: "flex items-center justify-center h-screen text-2xl font-bold text-gray-500" }, d))}><div class="flex flex-col items-center gap-4">`), n(u(a(p), {
				name: "ShieldAlert",
				class: "size-20"
			}, null, o)), n(`<div>${c(h.value)}</div><div>${c(m.value)}</div>`), n(u(a(f), {
				variant: "outline",
				size: "lg",
				to: "/"
			}, {
				default: s((n, r, a, o) => {
					if (r) r(`${c(e.$t("Go to Home"))}`);
					else return [t(i(e.$t("Go to Home")), 1)];
				}),
				_: 1
			}, o)), n("</div></div>");
		};
	}
}), h = m.setup;
m.setup = (e, t) => {
	let n = o();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/errors/[custom].vue"), h ? h(e, t) : void 0;
};
var g = m;
export { g as default };

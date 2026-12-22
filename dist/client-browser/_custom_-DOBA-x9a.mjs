import { computed as e, createElementBlock as t, createElementVNode as n, createTextVNode as r, createVNode as i, defineComponent as a, openBlock as o, toDisplayString as s, unref as c, withCtx as l } from "vue";
import { useRoute as u } from "vue-router";
import { D as d, N as f } from "./index.es-B4ouj9tw.mjs";
// src/client/pages/errors/[custom].vue?vue&type=script&setup=true&lang.ts
var p = { class: "flex items-center justify-center h-screen text-2xl font-bold text-gray-500" }, m = { class: "flex flex-col items-center gap-4" }, h = /* @__PURE__ */ a({
	__name: "[custom]",
	setup(a) {
		let h = u(), g = e(() => {
			let e = h.query.message;
			return Array.isArray(e) ? e[0] : e || "No message provided";
		}), _ = e(() => {
			let e = h.query.title;
			return Array.isArray(e) ? e[0] : e || "Message";
		});
		return (e, a) => (o(), t("div", p, [n("div", m, [
			i(c(d), {
				name: "ShieldAlert",
				class: "size-20"
			}),
			n("div", null, s(_.value), 1),
			n("div", null, s(g.value), 1),
			i(c(f), {
				variant: "outline",
				size: "lg",
				to: "/"
			}, {
				default: l(() => [r(s(e.$t("Go to Home")), 1)]),
				_: 1
			})
		])]));
	}
});
export { h as default };

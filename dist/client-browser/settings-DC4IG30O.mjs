import { createElementBlock as e, createElementVNode as t, createTextVNode as n, createVNode as r, defineComponent as i, openBlock as a, ref as o, toDisplayString as s, unref as c, withCtx as l } from "vue";
import { n as u, p as d } from "./index.es-Gq5Vs5Un.mjs";
import { C as f, M as p, S as m, a as h, g, nt as _, x as v } from "./index.es-B4ouj9tw.mjs";
// src/client/pages/system/settings.vue?vue&type=script&setup=true&lang.ts
var y = { class: "space-y-6" }, b = /* @__PURE__ */ i({
	__name: "settings",
	setup(i) {
		let b = o(!1);
		async function x() {
			b.value = !0;
			let [e] = await u.try("/api/server/restart", { method: "POST" });
			e ? b.value = !1 : d({ redirectTo: window.location.href });
		}
		return (i, o) => (a(), e("div", y, [t("div", null, [r(c(p), null, {
			default: l(() => [n(s(i.$t("Settings")), 1)]),
			_: 1
		}), r(c(_), null, {
			default: l(() => [n(s(i.$t("Manage system settings")), 1)]),
			_: 1
		})]), r(c(v), null, {
			default: l(() => [r(c(h), { class: "flex flex-row items-center justify-between gap-4" }, {
				default: l(() => [t("div", null, [r(c(g), null, {
					default: l(() => [n(s(i.$t("Restart server")), 1)]),
					_: 1
				}), r(c(f), null, {
					default: l(() => [n(s(i.$t("Restart the server to apply system changes.")), 1)]),
					_: 1
				})]), r(c(m), {
					loading: b.value,
					disabled: b.value,
					description: i.$t("The server will be temporarily unavailable while it restarts."),
					variant: "destructive",
					onConfirm: x
				}, {
					default: l(() => [n(s(i.$t("Restart")), 1)]),
					_: 1
				}, 8, [
					"loading",
					"disabled",
					"description"
				])]),
				_: 1
			})]),
			_: 1
		})]));
	}
});
export { b as default };

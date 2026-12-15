import { createTextVNode as e, createVNode as t, defineComponent as n, mergeProps as r, toDisplayString as i, unref as a, useSSRContext as o, withCtx as s } from "vue";
import { ssrInterpolate as c, ssrRenderAttrs as l, ssrRenderComponent as u } from "vue/server-renderer";
import { Card as d, CardContent as f, CardDescription as p, CardHeader as m, CardTitle as h, TextField as g } from "@sidekick-coder/zenith-kit/components";
// src/client/components/PluginAbout.vue?vue&type=script&setup=true&lang.ts
var _ = /*@__PURE__*/ n({
	inheritAttrs: !1,
	__name: "PluginAbout",
	__ssrInlineRender: !0,
	props: { plugin: {
		type: Object,
		required: !0
	} },
	setup(n) {
		return (o, _, v, y) => {
			_(`<div${l(r({ class: "space-y-4" }, y))}>`), _(u(a(d), null, {
				default: s((r, l, d, _) => {
					if (l) l(u(a(m), null, {
						default: s((n, r, l, d) => {
							if (r) r(u(a(h), null, {
								default: s((t, n, r, a) => {
									if (n) n(`${c(o.$t("Details"))}`);
									else return [e(i(o.$t("Details")), 1)];
								}),
								_: 1
							}, l, d)), r(u(a(p), null, {
								default: s((t, n, r, a) => {
									if (n) n(`${c(o.$t("Plugin general information"))}`);
									else return [e(i(o.$t("Plugin general information")), 1)];
								}),
								_: 1
							}, l, d));
							else return [t(a(h), null, {
								default: s(() => [e(i(o.$t("Details")), 1)]),
								_: 1
							}), t(a(p), null, {
								default: s(() => [e(i(o.$t("Plugin general information")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, d, _)), l(u(a(f), { class: "space-y-4" }, {
						default: s((e, r, i, s) => {
							if (r) r(u(a(g), {
								label: o.$t("ID"),
								"model-value": n.plugin.id,
								readonly: !0
							}, null, i, s)), r(u(a(g), {
								label: o.$t("Name"),
								"model-value": n.plugin.name,
								readonly: !0
							}, null, i, s)), r(u(a(g), {
								label: o.$t("Version"),
								"model-value": n.plugin.version || "-",
								readonly: !0
							}, null, i, s)), r(u(a(g), {
								label: o.$t("Directory"),
								"model-value": n.plugin.directory,
								readonly: !0
							}, null, i, s)), r(u(a(g), {
								label: o.$t("Status"),
								"model-value": n.plugin.enabled ? o.$t("Enabled") : o.$t("Disabled"),
								readonly: !0
							}, null, i, s));
							else return [
								t(a(g), {
									label: o.$t("ID"),
									"model-value": n.plugin.id,
									readonly: !0
								}, null, 8, ["label", "model-value"]),
								t(a(g), {
									label: o.$t("Name"),
									"model-value": n.plugin.name,
									readonly: !0
								}, null, 8, ["label", "model-value"]),
								t(a(g), {
									label: o.$t("Version"),
									"model-value": n.plugin.version || "-",
									readonly: !0
								}, null, 8, ["label", "model-value"]),
								t(a(g), {
									label: o.$t("Directory"),
									"model-value": n.plugin.directory,
									readonly: !0
								}, null, 8, ["label", "model-value"]),
								t(a(g), {
									label: o.$t("Status"),
									"model-value": n.plugin.enabled ? o.$t("Enabled") : o.$t("Disabled"),
									readonly: !0
								}, null, 8, ["label", "model-value"])
							];
						}),
						_: 1
					}, d, _));
					else return [t(a(m), null, {
						default: s(() => [t(a(h), null, {
							default: s(() => [e(i(o.$t("Details")), 1)]),
							_: 1
						}), t(a(p), null, {
							default: s(() => [e(i(o.$t("Plugin general information")), 1)]),
							_: 1
						})]),
						_: 1
					}), t(a(f), { class: "space-y-4" }, {
						default: s(() => [
							t(a(g), {
								label: o.$t("ID"),
								"model-value": n.plugin.id,
								readonly: !0
							}, null, 8, ["label", "model-value"]),
							t(a(g), {
								label: o.$t("Name"),
								"model-value": n.plugin.name,
								readonly: !0
							}, null, 8, ["label", "model-value"]),
							t(a(g), {
								label: o.$t("Version"),
								"model-value": n.plugin.version || "-",
								readonly: !0
							}, null, 8, ["label", "model-value"]),
							t(a(g), {
								label: o.$t("Directory"),
								"model-value": n.plugin.directory,
								readonly: !0
							}, null, 8, ["label", "model-value"]),
							t(a(g), {
								label: o.$t("Status"),
								"model-value": n.plugin.enabled ? o.$t("Enabled") : o.$t("Disabled"),
								readonly: !0
							}, null, 8, ["label", "model-value"])
						]),
						_: 1
					})];
				}),
				_: 1
			}, v)), _("</div>");
		};
	}
}), v = _.setup;
_.setup = (e, t) => {
	let n = o();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/components/PluginAbout.vue"), v ? v(e, t) : void 0;
};
var y = _;
export { y as default };

import { computed as e, createTextVNode as t, createVNode as n, defineComponent as r, onMounted as i, ref as a, resolveComponent as o, toDisplayString as s, unref as c, useSSRContext as l, withCtx as u } from "vue";
import { ssrInterpolate as d, ssrRenderComponent as f } from "vue/server-renderer";
import { defineColumns as p, fetcher as m, waitForServer as h } from "@sidekick-coder/zenith-kit/client";
import { PageSubtitle as g, PageTitle as _, Switch as v, ZBtn as y, ZDataTable as b, ZIcon as x } from "@sidekick-coder/zenith-kit/components";
// src/client/pages/plugins/installed/index.vue?vue&type=script&setup=true&lang.ts
var S = /*@__PURE__*/ r({
	__name: "index",
	__ssrInlineRender: !0,
	setup(r) {
		let l = a([]), S = a(!1), C = a({}), w = p([
			{
				id: "enabled",
				label: $t("Enabled"),
				field: "enabled",
				class: "w-22"
			},
			{
				id: "name",
				label: $t("Name"),
				field: "name"
			},
			{
				id: "version",
				label: $t("Version"),
				class: "w-20"
			},
			{ id: "actions" }
		]);
		async function T() {
			S.value = !0;
			let [e, t] = await m.try("/api/plugins/installed");
			e ? S.value = !1 : (l.value = t.items, l.value.sort((e, t) => Number(t.enabled) - Number(e.enabled)), C.value = Object.fromEntries(l.value.map((e) => [e.id, e.enabled])), setTimeout(() => {
				S.value = !1;
			}, 500));
		}
		i(T);
		let E = e(() => l.value.some((e) => C.value[e.id] !== e.enabled));
		function D(e, t) {
			C.value[e] = t;
		}
		async function O() {
			let [e] = await m.try("/api/plugins/installed/state", {
				method: "POST",
				data: l.value.map((e) => ({
					id: e.id,
					enable: C.value[e.id]
				}))
			});
			e || h({ redirectTo: window.location.href });
		}
		return (e, r, i, a) => {
			let p = o("router-link");
			r("<!--[--><div class=\"mb-6 flex items-center justify-between\"><div>"), r(f(c(_), null, {
				default: u((n, r, i, a) => {
					if (r) r(`${d(e.$t("Plugins"))}`);
					else return [t(s(e.$t("Plugins")), 1)];
				}),
				_: 1
			}, i)), r(f(c(g), null, {
				default: u((n, r, i, a) => {
					if (r) r(`${d(e.$t("View the plugins installed on your system."))}`);
					else return [t(s(e.$t("View the plugins installed on your system.")), 1)];
				}),
				_: 1
			}, i)), r("</div><div class=\"flex gap-x-2\">"), r(f(c(y), {
				variant: "outline",
				size: "icon",
				onClick: T
			}, {
				default: u((e, t, r, i) => {
					if (t) t(f(c(x), {
						name: "RotateCcw",
						class: { "animate-spin": S.value }
					}, null, r, i));
					else return [n(c(x), {
						name: "RotateCcw",
						class: { "animate-spin": S.value }
					}, null, 8, ["class"])];
				}),
				_: 1
			}, i)), r(f(c(y), {
				disabled: !E.value,
				handler: O
			}, {
				default: u((n, r, i, a) => {
					if (r) r(`${d(e.$t("Apply"))}`);
					else return [t(s(e.$t("Apply")), 1)];
				}),
				_: 1
			}, i)), r(f(c(y), { to: "/admin/plugins/install" }, {
				default: u((n, r, i, a) => {
					if (r) r(`${d(e.$t("Install"))}`);
					else return [t(s(e.$t("Install")), 1)];
				}),
				_: 1
			}, i)), r("</div></div>"), r(f(c(b), {
				loading: S.value,
				"onUpdate:loading": (e) => S.value = e,
				rows: l.value,
				columns: c(w)
			}, {
				"row-enabled": u(({ row: e }, t, r, i) => {
					if (t) t(f(c(v), {
						"model-value": C.value[e.id],
						"onUpdate:modelValue": (t) => D(e.id, t)
					}, null, r, i));
					else return [n(c(v), {
						"model-value": C.value[e.id],
						"onUpdate:modelValue": (t) => D(e.id, t)
					}, null, 8, ["model-value", "onUpdate:modelValue"])];
				}),
				"row-name": u(({ row: e }, t, r, i) => {
					if (t) t(`<div class="flex items-center gap-4"${i}><div class="bg-primary text-primary-foreground flex items-center justify-center size-10 rounded"${i}>`), t(f(c(x), {
						name: e.icon || "Puzzle",
						class: "size-5 inline-block"
					}, null, r, i)), t(`</div><div${i}><div class="font-medium"${i}>${d(e.name)}</div><div${i}>${d(e.description)}</div></div></div>`);
					else return [n("div", { class: "flex items-center gap-4" }, [n("div", { class: "bg-primary text-primary-foreground flex items-center justify-center size-10 rounded" }, [n(c(x), {
						name: e.icon || "Puzzle",
						class: "size-5 inline-block"
					}, null, 8, ["name"])]), n("div", null, [n("div", { class: "font-medium" }, s(e.name), 1), n("div", null, s(e.description), 1)])])];
				}),
				"row-version": u(({ row: e }, r, i, a) => {
					if (r) r(f(p, {
						to: `/admin/plugins/${e.id}?tab=versions`,
						class: "text-primary hover:underline"
					}, {
						default: u((n, r, i, a) => {
							if (r) r(`${d(e.version.slice(0, 4))}`);
							else return [t(s(e.version.slice(0, 4)), 1)];
						}),
						_: 2
					}, i, a));
					else return [n(p, {
						to: `/admin/plugins/${e.id}?tab=versions`,
						class: "text-primary hover:underline"
					}, {
						default: u(() => [t(s(e.version.slice(0, 4)), 1)]),
						_: 2
					}, 1032, ["to"])];
				}),
				"row-actions": u(({ row: e }, t, r, i) => {
					if (t) t(`<div class="flex justify-end gap-2"${i}>`), t(f(c(y), {
						to: `/admin/plugins/installed/${e.id}`,
						variant: "ghost",
						size: "icon"
					}, {
						default: u((e, t, r, i) => {
							if (t) t(f(c(x), { name: "Edit" }, null, r, i));
							else return [n(c(x), { name: "Edit" })];
						}),
						_: 2
					}, r, i)), t("</div>");
					else return [n("div", { class: "flex justify-end gap-2" }, [n(c(y), {
						to: `/admin/plugins/installed/${e.id}`,
						variant: "ghost",
						size: "icon"
					}, {
						default: u(() => [n(c(x), { name: "Edit" })]),
						_: 1
					}, 8, ["to"])])];
				}),
				_: 1
			}, i)), r("<!--]-->");
		};
	}
}), C = S.setup;
S.setup = (e, t) => {
	let n = l();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/plugins/installed/index.vue"), C ? C(e, t) : void 0;
};
var w = S;
export { w as default };

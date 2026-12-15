import { createTextVNode as e, createVNode as t, defineComponent as n, onMounted as r, ref as i, toDisplayString as a, unref as o, useSSRContext as s, withCtx as c } from "vue";
import { ssrInterpolate as l, ssrRenderComponent as u } from "vue/server-renderer";
import { defineColumns as d, fetcher as f, toast as p } from "@sidekick-coder/zenith-kit/client";
import { Input as m, PageSubtitle as h, PageTitle as g, ZAlertButton as _, ZButton as v, ZDataTable as y, ZIcon as b } from "@sidekick-coder/zenith-kit/components";
// src/client/pages/seeders/index.vue?vue&type=script&setup=true&lang.ts
var x = /*@__PURE__*/ n({
	__name: "index",
	__ssrInlineRender: !0,
	setup(n) {
		let s = i([]), x = i(!1), S = i(""), C = i(!1), w = i(null), T = d([
			{
				field: "name",
				label: $t("Name")
			},
			{
				field: "source",
				label: $t("Source"),
				width: 200
			},
			{
				field: "filename",
				label: $t("Filename")
			},
			{
				id: "actions",
				label: "",
				width: 80
			}
		]);
		async function E() {
			x.value = !0;
			let e = S.value ? `?source=${encodeURIComponent(S.value)}` : "", [, t] = await f.try(`/api/seeders${e}`);
			s.value = Array.isArray(t) ? t : [], x.value = !1;
		}
		r(E);
		async function D() {
			C.value = !0;
			let e = {};
			S.value && (e.source = S.value);
			let [t] = await f.try("/api/seeders/run", {
				method: "POST",
				body: e
			});
			C.value = !1, t || p.success($t("Seeders ran successfully"));
		}
		async function O(e) {
			w.value = e.name;
			let [t] = await f.try("/api/seeders/run", {
				method: "POST",
				body: {
					source: e.source,
					names: [e.name]
				}
			});
			w.value = null, t || p.success($t("Seeder ran successfully"));
		}
		return (n, r, i, d) => {
			r("<!--[--><div class=\"mb-6 flex items-center justify-between gap-4\"><div>"), r(u(o(g), null, {
				default: c((t, r, i, o) => {
					if (r) r(`${l(n.$t("Seeders"))}`);
					else return [e(a(n.$t("Seeders")), 1)];
				}),
				_: 1
			}, i)), r(u(o(h), null, {
				default: c((t, r, i, o) => {
					if (r) r(`${l(n.$t("View and run all database seeders"))}`);
					else return [e(a(n.$t("View and run all database seeders")), 1)];
				}),
				_: 1
			}, i)), r("</div><div class=\"flex items-center gap-2\">"), r(u(o(m), {
				modelValue: S.value,
				"onUpdate:modelValue": (e) => S.value = e,
				placeholder: n.$t("Filter by source"),
				class: "w-48",
				onKeyup: E
			}, null, i)), r(u(o(v), {
				variant: "outline",
				size: "icon",
				disabled: C.value || !!w.value,
				onClick: E
			}, {
				default: c((e, n, r, i) => {
					if (n) n(u(o(b), {
						name: "RefreshCw",
						class: ["size-4", { "animate-spin": x.value }]
					}, null, r, i));
					else return [t(o(b), {
						name: "RefreshCw",
						class: ["size-4", { "animate-spin": x.value }]
					}, null, 8, ["class"])];
				}),
				_: 1
			}, i)), r(u(o(_), {
				loading: C.value,
				disabled: C.value || !!w.value,
				description: n.$t("This will run all seeders"),
				variant: "outline",
				size: "sm",
				class: "bg-green-500 text-white hover:bg-green-600 border-0",
				onConfirm: D
			}, {
				default: c((t, r, i, o) => {
					if (r) r(`${l(n.$t("Run all"))}`);
					else return [e(a(n.$t("Run all")), 1)];
				}),
				_: 1
			}, i)), r("</div></div>"), r(u(o(y), {
				rows: s.value,
				columns: o(T),
				loading: x.value
			}, {
				"row-actions": c(({ row: e }, r, i, a) => {
					if (r) r(`<div class="flex justify-end"${a}>`), r(u(o(_), {
						size: "icon",
						variant: "ghost",
						tooltip: n.$t("Run"),
						disabled: C.value || !!w.value,
						loading: w.value === e.name,
						description: n.$t("This will run this seeder"),
						onConfirm: (t) => O(e)
					}, {
						default: c((e, n, r, i) => {
							if (n) n(u(o(b), {
								name: "Play",
								class: "size-4"
							}, null, r, i));
							else return [t(o(b), {
								name: "Play",
								class: "size-4"
							})];
						}),
						_: 2
					}, i, a)), r("</div>");
					else return [t("div", { class: "flex justify-end" }, [t(o(_), {
						size: "icon",
						variant: "ghost",
						tooltip: n.$t("Run"),
						disabled: C.value || !!w.value,
						loading: w.value === e.name,
						description: n.$t("This will run this seeder"),
						onConfirm: (t) => O(e)
					}, {
						default: c(() => [t(o(b), {
							name: "Play",
							class: "size-4"
						})]),
						_: 1
					}, 8, [
						"tooltip",
						"disabled",
						"loading",
						"description",
						"onConfirm"
					])])];
				}),
				_: 1
			}, i)), r("<!--]-->");
		};
	}
}), S = x.setup;
x.setup = (e, t) => {
	let n = s();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/seeders/index.vue"), S ? S(e, t) : void 0;
};
var C = x;
export { C as default };

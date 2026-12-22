import { Fragment as e, createElementBlock as t, createElementVNode as n, createTextVNode as r, createVNode as i, defineComponent as a, normalizeClass as o, onMounted as s, openBlock as c, ref as l, toDisplayString as u, unref as d, withCtx as f, withKeys as p } from "vue";
import { m, n as h, u as g } from "./index.es-tC0jsDCQ.mjs";
import { D as _, M as v, N as y, R as b, S as x, nt as S, r as C } from "./index.es-Dhz14QrF.mjs";
// src/client/pages/seeders/index.vue?vue&type=script&setup=true&lang.ts
var w = { class: "mb-6 flex items-center justify-between gap-4" }, T = { class: "flex items-center gap-2" }, E = { class: "flex justify-end" }, D = /* @__PURE__ */ a({
	__name: "index",
	setup(a) {
		let D = l([]), O = l(!1), k = l(""), A = l(!1), j = l(null), M = m([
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
		async function N() {
			O.value = !0;
			let e = k.value ? `?source=${encodeURIComponent(k.value)}` : "", [, t] = await h.try(`/api/seeders${e}`);
			D.value = Array.isArray(t) ? t : [], O.value = !1;
		}
		s(N);
		async function P() {
			A.value = !0;
			let e = {};
			k.value && (e.source = k.value);
			let [t] = await h.try("/api/seeders/run", {
				method: "POST",
				body: e
			});
			A.value = !1, t || g.success($t("Seeders ran successfully"));
		}
		async function F(e) {
			j.value = e.name;
			let [t] = await h.try("/api/seeders/run", {
				method: "POST",
				body: {
					source: e.source,
					names: [e.name]
				}
			});
			j.value = null, t || g.success($t("Seeder ran successfully"));
		}
		return (a, s) => (c(), t(e, null, [n("div", w, [n("div", null, [i(d(v), null, {
			default: f(() => [r(u(a.$t("Seeders")), 1)]),
			_: 1
		}), i(d(S), null, {
			default: f(() => [r(u(a.$t("View and run all database seeders")), 1)]),
			_: 1
		})]), n("div", T, [
			i(d(b), {
				modelValue: k.value,
				"onUpdate:modelValue": s[0] ||= (e) => k.value = e,
				placeholder: a.$t("Filter by source"),
				class: "w-48",
				onKeyup: p(N, ["enter"])
			}, null, 8, ["modelValue", "placeholder"]),
			i(d(y), {
				variant: "outline",
				size: "icon",
				disabled: A.value || !!j.value,
				onClick: N
			}, {
				default: f(() => [i(d(_), {
					name: "RefreshCw",
					class: o(["size-4", { "animate-spin": O.value }])
				}, null, 8, ["class"])]),
				_: 1
			}, 8, ["disabled"]),
			i(d(x), {
				loading: A.value,
				disabled: A.value || !!j.value,
				description: a.$t("This will run all seeders"),
				variant: "outline",
				size: "sm",
				class: "bg-green-500 text-white hover:bg-green-600 border-0",
				onConfirm: P
			}, {
				default: f(() => [r(u(a.$t("Run all")), 1)]),
				_: 1
			}, 8, [
				"loading",
				"disabled",
				"description"
			])
		])]), i(d(C), {
			rows: D.value,
			columns: d(M),
			loading: O.value
		}, {
			"row-actions": f(({ row: e }) => [n("div", E, [i(d(x), {
				size: "icon",
				variant: "ghost",
				tooltip: a.$t("Run"),
				disabled: A.value || !!j.value,
				loading: j.value === e.name,
				description: a.$t("This will run this seeder"),
				onConfirm: (t) => F(e)
			}, {
				default: f(() => [i(d(_), {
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
			])])]),
			_: 1
		}, 8, [
			"rows",
			"columns",
			"loading"
		])], 64));
	}
});
export { D as default };

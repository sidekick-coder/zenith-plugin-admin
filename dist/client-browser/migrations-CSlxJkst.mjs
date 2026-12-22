import { Fragment as e, createBlock as t, createCommentVNode as n, createElementBlock as r, createElementVNode as i, createTextVNode as a, createVNode as o, defineComponent as s, normalizeClass as c, onMounted as l, openBlock as u, ref as d, toDisplayString as f, unref as p, withCtx as m, withKeys as h } from "vue";
import { D as g, M as _, R as v, b as y, et as b, h as x, l as S, nt as C, p as w, r as T, t as E, u as D, y as O } from "./index.es-B4ouj9tw.mjs";
import { m as k, n as A, u as j } from "./index.es-Gq5Vs5Un.mjs";
// src/client/pages/migrations/index.vue?vue&type=script&setup=true&lang.ts
var M = { class: "mb-6 flex items-center justify-between gap-4" }, N = { class: "flex items-center gap-2" }, P = { class: "flex justify-end" }, F = /* @__PURE__ */ s({
	__name: "index",
	setup(s) {
		let F = d([]), I = d(!1), L = d(""), R = d(null), z = d({
			open: !1,
			title: "",
			description: "",
			handler: () => {}
		}), B = k([
			{
				field: "name",
				label: $t("Name")
			},
			{
				field: "source",
				label: $t("Source")
			},
			{
				id: "status",
				label: $t("Status")
			},
			{
				id: "executedAt",
				label: $t("Executed At"),
				field: (e) => e.executedAt ? $dt(e.executedAt) : $t("N/A")
			},
			{
				id: "actions",
				label: ""
			}
		]);
		async function V() {
			I.value = !0;
			let e = L.value ? `?source=${encodeURIComponent(L.value)}` : "", [t, n] = await A.try(`/api/migrations${e}`);
			if (t) {
				j.error($t("Failed to load migrations"));
				return;
			}
			let r = Array.isArray(n) ? n : [];
			r.sort((e, t) => {
				if (e.status === "pending" && t.status !== "pending") return -1;
				if (e.status !== "pending" && t.status === "pending") return 1;
				let n = e.executedAt ? new Date(e.executedAt).getTime() : 0, r = t.executedAt ? new Date(t.executedAt).getTime() : 0;
				return n === r ? t.name.localeCompare(e.name) : r - n;
			}), F.value = r, await new Promise((e) => setTimeout(e, 500)), I.value = !1;
		}
		async function H(e) {
			let [t] = await A.try("/api/migrations/migrate", {
				method: "POST",
				data: e
			});
			t || (await new Promise((e) => setTimeout(e, 500)), j.success($t("Migration applied successfully")), V());
		}
		async function U(e) {
			let [t] = await A.try("/api/migrations/rollback", {
				method: "POST",
				data: e
			});
			t || (await new Promise((e) => setTimeout(e, 500)), j.success($t("Migrations rolled back successfully")), V());
		}
		async function W(e) {
			let [t] = await A.try("/api/migrations/fresh", {
				method: "POST",
				data: e
			});
			t || (await new Promise((e) => setTimeout(e, 500)), j.success($t("Migrations refreshed successfully")), V());
		}
		function G(e, t, n) {
			z.value = {
				open: !0,
				title: e,
				description: t,
				handler: n
			};
		}
		return l(V), (s, l) => (u(), r(e, null, [i("div", M, [
			i("div", null, [o(p(_), null, {
				default: m(() => [a(f(s.$t("Migrations")), 1)]),
				_: 1
			}), o(p(C), null, {
				default: m(() => [a(f(s.$t("View and manage all database migrations")), 1)]),
				_: 1
			})]),
			o(p(b), {
				open: z.value.open,
				"onUpdate:open": l[0] ||= (e) => z.value.open = e,
				title: z.value.title,
				description: z.value.description,
				handler: z.value.handler
			}, null, 8, [
				"open",
				"title",
				"description",
				"handler"
			]),
			i("div", N, [
				o(p(v), {
					modelValue: L.value,
					"onUpdate:modelValue": l[1] ||= (e) => L.value = e,
					placeholder: s.$t("Filter by source"),
					class: "w-48",
					onKeyup: h(V, ["enter"])
				}, null, 8, ["modelValue", "placeholder"]),
				o(p(O), {
					variant: "outline",
					size: "icon",
					disabled: !!R.value,
					onClick: V
				}, {
					default: m(() => [o(p(g), {
						name: "RefreshCw",
						class: c(["size-4", { "animate-spin": I.value }])
					}, null, 8, ["class"])]),
					_: 1
				}, 8, ["disabled"]),
				o(p(b), {
					loading: R.value === "up",
					disabled: !!R.value,
					title: s.$t("Apply migration"),
					description: s.$t("This will apply the next pending migration to the database"),
					handler: () => H({ limit: 1 })
				}, {
					default: m(() => [o(p(O), {
						variant: "destructive",
						size: "sm"
					}, {
						default: m(() => [a(f(s.$t("up")), 1)]),
						_: 1
					})]),
					_: 1
				}, 8, [
					"loading",
					"disabled",
					"title",
					"description",
					"handler"
				]),
				o(p(b), {
					loading: R.value === "up",
					disabled: !!R.value,
					title: s.$t("Rollback"),
					description: s.$t("rollback one migration step down. This can potentially lead to data loss"),
					handler: () => U({ limit: 1 })
				}, {
					default: m(() => [o(p(O), {
						variant: "destructive",
						size: "sm"
					}, {
						default: m(() => [a(f(s.$t("down")), 1)]),
						_: 1
					})]),
					_: 1
				}, 8, [
					"loading",
					"disabled",
					"title",
					"description",
					"handler"
				]),
				o(p(x), null, {
					default: m(() => [o(p(D), { "as-child": "" }, {
						default: m(() => [o(p(O), {
							variant: "outline",
							size: "icon"
						}, {
							default: m(() => [o(p(g), {
								name: "EllipsisVertical",
								class: "size-4"
							})]),
							_: 1
						})]),
						_: 1
					}), o(p(S), {
						align: "end",
						class: "w-48"
					}, {
						default: m(() => [o(p(w), null, {
							default: m(() => [
								o(p(y), { onClick: l[2] ||= (e) => G(s.$t("Migrate all"), s.$t("This will run all pending migrations."), () => H()) }, {
									default: m(() => [a(f(s.$t("Migrate all")), 1)]),
									_: 1
								}),
								o(p(y), { onClick: l[3] ||= (e) => G(s.$t("Fresh"), s.$t("This will drop all tables and recreate them. This can potentially lead to data loss"), () => W()) }, {
									default: m(() => [a(f(s.$t("Fresh all")), 1)]),
									_: 1
								}),
								o(p(y), { onClick: l[4] ||= (e) => G(s.$t("Rollback"), s.$t("This will drop all tables. This can potentially lead to data loss"), () => U()) }, {
									default: m(() => [a(f(s.$t("Rollback all")), 1)]),
									_: 1
								})
							]),
							_: 1
						})]),
						_: 1
					})]),
					_: 1
				})
			])
		]), o(p(T), {
			rows: F.value,
			columns: p(B),
			loading: I.value,
			"hide-pagination": ""
		}, {
			"row-status": m(({ row: e }) => [e.status === "executed" ? (u(), t(p(E), { key: 0 }, {
				default: m(() => [a(f(e.status), 1)]),
				_: 2
			}, 1024)) : e.status === "skipped" ? (u(), t(p(E), {
				key: 1,
				variant: "outline"
			}, {
				default: m(() => [a(f(e.status), 1)]),
				_: 2
			}, 1024)) : (u(), t(p(E), {
				key: 2,
				variant: "secondary"
			}, {
				default: m(() => [a(f(e.status), 1)]),
				_: 2
			}, 1024))]),
			"row-actions": m(({ row: a }) => [i("div", P, [a.status === "pending" ? (u(), t(p(b), {
				key: 0,
				title: s.$t("Apply migration"),
				description: s.$t("This will apply this migration to the database"),
				handler: () => H({
					name: a.name,
					source: a.source,
					limit: 1
				})
			}, {
				default: m(() => [o(p(O), {
					size: "icon",
					variant: "ghost"
				}, {
					default: m(() => [o(p(g), {
						name: "ArrowUp",
						class: "size-4"
					})]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"title",
				"description",
				"handler"
			])) : n("", !0), a.status === "executed" || a.status === "skipped" ? (u(), r(e, { key: 1 }, [o(p(b), {
				size: "icon",
				variant: "ghost",
				title: s.$t("Refresh"),
				description: s.$t("This will rollback and re-apply this migration. This can potentially lead to data loss"),
				handler: () => W({
					name: a.name,
					source: a.source,
					limit: 1
				})
			}, {
				default: m(() => [o(p(O), {
					variant: "ghost",
					size: "icon"
				}, {
					default: m(() => [o(p(g), {
						name: "RefreshCw",
						class: "size-4"
					})]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"title",
				"description",
				"handler"
			]), o(p(b), {
				size: "icon",
				variant: "ghost",
				title: s.$t("Rollback migration"),
				description: s.$t("This will rollback this migration. This can potentially lead to data loss"),
				handler: () => U({
					name: a.name,
					source: a.source,
					limit: 1
				})
			}, {
				default: m(() => [o(p(O), {
					variant: "ghost",
					size: "icon"
				}, {
					default: m(() => [o(p(g), {
						name: "ArrowDown",
						class: "size-4"
					})]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"title",
				"description",
				"handler"
			])], 64)) : n("", !0)])]),
			_: 1
		}, 8, [
			"rows",
			"columns",
			"loading"
		])], 64));
	}
});
export { F as default };

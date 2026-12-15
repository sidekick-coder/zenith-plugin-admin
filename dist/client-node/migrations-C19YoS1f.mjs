import { Fragment as e, createBlock as t, createCommentVNode as n, createTextVNode as r, createVNode as i, defineComponent as a, onMounted as o, openBlock as s, ref as c, toDisplayString as l, unref as u, useSSRContext as d, withCtx as f } from "vue";
import { ssrInterpolate as p, ssrRenderComponent as m } from "vue/server-renderer";
import { Badge as h, DropdownMenu as g, DropdownMenuContent as _, DropdownMenuGroup as v, DropdownMenuItem as y, DropdownMenuTrigger as b, Input as x, PageSubtitle as S, PageTitle as C, ZAlert as w, ZBtn as T, ZDataTable as E, ZIcon as D } from "@sidekick-coder/zenith-kit/components";
import { defineColumns as O, fetcher as k, toast as A } from "@sidekick-coder/zenith-kit/client";
// src/client/pages/migrations/index.vue?vue&type=script&setup=true&lang.ts
var j = /*@__PURE__*/ a({
	__name: "index",
	__ssrInlineRender: !0,
	setup(a) {
		let d = c([]), j = c(!1), M = c(""), N = c(null), P = c({
			open: !1,
			title: "",
			description: "",
			handler: () => {}
		}), F = O([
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
		async function I() {
			j.value = !0;
			let e = M.value ? `?source=${encodeURIComponent(M.value)}` : "", [t, n] = await k.try(`/api/migrations${e}`);
			if (t) {
				A.error($t("Failed to load migrations"));
				return;
			}
			let r = Array.isArray(n) ? n : [];
			r.sort((e, t) => {
				if (e.status === "pending" && t.status !== "pending") return -1;
				if (e.status !== "pending" && t.status === "pending") return 1;
				let n = e.executedAt ? new Date(e.executedAt).getTime() : 0, r = t.executedAt ? new Date(t.executedAt).getTime() : 0;
				return n === r ? t.name.localeCompare(e.name) : r - n;
			}), d.value = r, await new Promise((e) => setTimeout(e, 500)), j.value = !1;
		}
		async function L(e) {
			let [t] = await k.try("/api/migrations/migrate", {
				method: "POST",
				data: e
			});
			t || (await new Promise((e) => setTimeout(e, 500)), A.success($t("Migration applied successfully")), I());
		}
		async function R(e) {
			let [t] = await k.try("/api/migrations/rollback", {
				method: "POST",
				data: e
			});
			t || (await new Promise((e) => setTimeout(e, 500)), A.success($t("Migrations rolled back successfully")), I());
		}
		async function z(e) {
			let [t] = await k.try("/api/migrations/fresh", {
				method: "POST",
				data: e
			});
			t || (await new Promise((e) => setTimeout(e, 500)), A.success($t("Migrations refreshed successfully")), I());
		}
		function B(e, t, n) {
			P.value = {
				open: !0,
				title: e,
				description: t,
				handler: n
			};
		}
		return o(I), (a, o, c, O) => {
			o("<!--[--><div class=\"mb-6 flex items-center justify-between gap-4\"><div>"), o(m(u(C), null, {
				default: f((e, t, n, i) => {
					if (t) t(`${p(a.$t("Migrations"))}`);
					else return [r(l(a.$t("Migrations")), 1)];
				}),
				_: 1
			}, c)), o(m(u(S), null, {
				default: f((e, t, n, i) => {
					if (t) t(`${p(a.$t("View and manage all database migrations"))}`);
					else return [r(l(a.$t("View and manage all database migrations")), 1)];
				}),
				_: 1
			}, c)), o("</div>"), o(m(u(w), {
				open: P.value.open,
				"onUpdate:open": (e) => P.value.open = e,
				title: P.value.title,
				description: P.value.description,
				handler: P.value.handler
			}, null, c)), o("<div class=\"flex items-center gap-2\">"), o(m(u(x), {
				modelValue: M.value,
				"onUpdate:modelValue": (e) => M.value = e,
				placeholder: a.$t("Filter by source"),
				class: "w-48",
				onKeyup: I
			}, null, c)), o(m(u(T), {
				variant: "outline",
				size: "icon",
				disabled: !!N.value,
				onClick: I
			}, {
				default: f((e, t, n, r) => {
					if (t) t(m(u(D), {
						name: "RefreshCw",
						class: ["size-4", { "animate-spin": j.value }]
					}, null, n, r));
					else return [i(u(D), {
						name: "RefreshCw",
						class: ["size-4", { "animate-spin": j.value }]
					}, null, 8, ["class"])];
				}),
				_: 1
			}, c)), o(m(u(w), {
				loading: N.value === "up",
				disabled: !!N.value,
				title: a.$t("Apply migration"),
				description: a.$t("This will apply the next pending migration to the database"),
				handler: () => L({ limit: 1 })
			}, {
				default: f((e, t, n, o) => {
					if (t) t(m(u(T), {
						variant: "destructive",
						size: "sm"
					}, {
						default: f((e, t, n, i) => {
							if (t) t(`${p(a.$t("up"))}`);
							else return [r(l(a.$t("up")), 1)];
						}),
						_: 1
					}, n, o));
					else return [i(u(T), {
						variant: "destructive",
						size: "sm"
					}, {
						default: f(() => [r(l(a.$t("up")), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, c)), o(m(u(w), {
				loading: N.value === "up",
				disabled: !!N.value,
				title: a.$t("Rollback"),
				description: a.$t("rollback one migration step down. This can potentially lead to data loss"),
				handler: () => R({ limit: 1 })
			}, {
				default: f((e, t, n, o) => {
					if (t) t(m(u(T), {
						variant: "destructive",
						size: "sm"
					}, {
						default: f((e, t, n, i) => {
							if (t) t(`${p(a.$t("down"))}`);
							else return [r(l(a.$t("down")), 1)];
						}),
						_: 1
					}, n, o));
					else return [i(u(T), {
						variant: "destructive",
						size: "sm"
					}, {
						default: f(() => [r(l(a.$t("down")), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, c)), o(m(u(g), null, {
				default: f((e, t, n, o) => {
					if (t) t(m(u(b), { "as-child": "" }, {
						default: f((e, t, n, r) => {
							if (t) t(m(u(T), {
								variant: "outline",
								size: "icon"
							}, {
								default: f((e, t, n, r) => {
									if (t) t(m(u(D), {
										name: "EllipsisVertical",
										class: "size-4"
									}, null, n, r));
									else return [i(u(D), {
										name: "EllipsisVertical",
										class: "size-4"
									})];
								}),
								_: 1
							}, n, r));
							else return [i(u(T), {
								variant: "outline",
								size: "icon"
							}, {
								default: f(() => [i(u(D), {
									name: "EllipsisVertical",
									class: "size-4"
								})]),
								_: 1
							})];
						}),
						_: 1
					}, n, o)), t(m(u(_), {
						align: "end",
						class: "w-48"
					}, {
						default: f((e, t, n, o) => {
							if (t) t(m(u(v), null, {
								default: f((e, t, n, o) => {
									if (t) t(m(u(y), { onClick: (e) => B(a.$t("Migrate all"), a.$t("This will run all pending migrations."), () => L()) }, {
										default: f((e, t, n, i) => {
											if (t) t(`${p(a.$t("Migrate all"))}`);
											else return [r(l(a.$t("Migrate all")), 1)];
										}),
										_: 1
									}, n, o)), t(m(u(y), { onClick: (e) => B(a.$t("Fresh"), a.$t("This will drop all tables and recreate them. This can potentially lead to data loss"), () => z()) }, {
										default: f((e, t, n, i) => {
											if (t) t(`${p(a.$t("Fresh all"))}`);
											else return [r(l(a.$t("Fresh all")), 1)];
										}),
										_: 1
									}, n, o)), t(m(u(y), { onClick: (e) => B(a.$t("Rollback"), a.$t("This will drop all tables. This can potentially lead to data loss"), () => R()) }, {
										default: f((e, t, n, i) => {
											if (t) t(`${p(a.$t("Rollback all"))}`);
											else return [r(l(a.$t("Rollback all")), 1)];
										}),
										_: 1
									}, n, o));
									else return [
										i(u(y), { onClick: (e) => B(a.$t("Migrate all"), a.$t("This will run all pending migrations."), () => L()) }, {
											default: f(() => [r(l(a.$t("Migrate all")), 1)]),
											_: 1
										}, 8, ["onClick"]),
										i(u(y), { onClick: (e) => B(a.$t("Fresh"), a.$t("This will drop all tables and recreate them. This can potentially lead to data loss"), () => z()) }, {
											default: f(() => [r(l(a.$t("Fresh all")), 1)]),
											_: 1
										}, 8, ["onClick"]),
										i(u(y), { onClick: (e) => B(a.$t("Rollback"), a.$t("This will drop all tables. This can potentially lead to data loss"), () => R()) }, {
											default: f(() => [r(l(a.$t("Rollback all")), 1)]),
											_: 1
										}, 8, ["onClick"])
									];
								}),
								_: 1
							}, n, o));
							else return [i(u(v), null, {
								default: f(() => [
									i(u(y), { onClick: (e) => B(a.$t("Migrate all"), a.$t("This will run all pending migrations."), () => L()) }, {
										default: f(() => [r(l(a.$t("Migrate all")), 1)]),
										_: 1
									}, 8, ["onClick"]),
									i(u(y), { onClick: (e) => B(a.$t("Fresh"), a.$t("This will drop all tables and recreate them. This can potentially lead to data loss"), () => z()) }, {
										default: f(() => [r(l(a.$t("Fresh all")), 1)]),
										_: 1
									}, 8, ["onClick"]),
									i(u(y), { onClick: (e) => B(a.$t("Rollback"), a.$t("This will drop all tables. This can potentially lead to data loss"), () => R()) }, {
										default: f(() => [r(l(a.$t("Rollback all")), 1)]),
										_: 1
									}, 8, ["onClick"])
								]),
								_: 1
							})];
						}),
						_: 1
					}, n, o));
					else return [i(u(b), { "as-child": "" }, {
						default: f(() => [i(u(T), {
							variant: "outline",
							size: "icon"
						}, {
							default: f(() => [i(u(D), {
								name: "EllipsisVertical",
								class: "size-4"
							})]),
							_: 1
						})]),
						_: 1
					}), i(u(_), {
						align: "end",
						class: "w-48"
					}, {
						default: f(() => [i(u(v), null, {
							default: f(() => [
								i(u(y), { onClick: (e) => B(a.$t("Migrate all"), a.$t("This will run all pending migrations."), () => L()) }, {
									default: f(() => [r(l(a.$t("Migrate all")), 1)]),
									_: 1
								}, 8, ["onClick"]),
								i(u(y), { onClick: (e) => B(a.$t("Fresh"), a.$t("This will drop all tables and recreate them. This can potentially lead to data loss"), () => z()) }, {
									default: f(() => [r(l(a.$t("Fresh all")), 1)]),
									_: 1
								}, 8, ["onClick"]),
								i(u(y), { onClick: (e) => B(a.$t("Rollback"), a.$t("This will drop all tables. This can potentially lead to data loss"), () => R()) }, {
									default: f(() => [r(l(a.$t("Rollback all")), 1)]),
									_: 1
								}, 8, ["onClick"])
							]),
							_: 1
						})]),
						_: 1
					})];
				}),
				_: 1
			}, c)), o("</div></div>"), o(m(u(E), {
				rows: d.value,
				columns: u(F),
				loading: j.value,
				"hide-pagination": ""
			}, {
				"row-status": f(({ row: e }, n, i, a) => {
					if (n) e.status === "executed" ? n(m(u(h), null, {
						default: f((t, n, i, a) => {
							if (n) n(`${p(e.status)}`);
							else return [r(l(e.status), 1)];
						}),
						_: 2
					}, i, a)) : e.status === "skipped" ? n(m(u(h), { variant: "outline" }, {
						default: f((t, n, i, a) => {
							if (n) n(`${p(e.status)}`);
							else return [r(l(e.status), 1)];
						}),
						_: 2
					}, i, a)) : n(m(u(h), { variant: "secondary" }, {
						default: f((t, n, i, a) => {
							if (n) n(`${p(e.status)}`);
							else return [r(l(e.status), 1)];
						}),
						_: 2
					}, i, a));
					else return [e.status === "executed" ? (s(), t(u(h), { key: 0 }, {
						default: f(() => [r(l(e.status), 1)]),
						_: 2
					}, 1024)) : e.status === "skipped" ? (s(), t(u(h), {
						key: 1,
						variant: "outline"
					}, {
						default: f(() => [r(l(e.status), 1)]),
						_: 2
					}, 1024)) : (s(), t(u(h), {
						key: 2,
						variant: "secondary"
					}, {
						default: f(() => [r(l(e.status), 1)]),
						_: 2
					}, 1024))];
				}),
				"row-actions": f(({ row: r }, o, c, l) => {
					if (o) o(`<div class="flex justify-end"${l}>`), r.status === "pending" ? o(m(u(w), {
						title: a.$t("Apply migration"),
						description: a.$t("This will apply this migration to the database"),
						handler: () => L({
							name: r.name,
							source: r.source,
							limit: 1
						})
					}, {
						default: f((e, t, n, r) => {
							if (t) t(m(u(T), {
								size: "icon",
								variant: "ghost"
							}, {
								default: f((e, t, n, r) => {
									if (t) t(m(u(D), {
										name: "ArrowUp",
										class: "size-4"
									}, null, n, r));
									else return [i(u(D), {
										name: "ArrowUp",
										class: "size-4"
									})];
								}),
								_: 2
							}, n, r));
							else return [i(u(T), {
								size: "icon",
								variant: "ghost"
							}, {
								default: f(() => [i(u(D), {
									name: "ArrowUp",
									class: "size-4"
								})]),
								_: 1
							})];
						}),
						_: 2
					}, c, l)) : o("<!---->"), r.status === "executed" || r.status === "skipped" ? (o("<!--[-->"), o(m(u(w), {
						size: "icon",
						variant: "ghost",
						title: a.$t("Refresh"),
						description: a.$t("This will rollback and re-apply this migration. This can potentially lead to data loss"),
						handler: () => z({
							name: r.name,
							source: r.source,
							limit: 1
						})
					}, {
						default: f((e, t, n, r) => {
							if (t) t(m(u(T), {
								variant: "ghost",
								size: "icon"
							}, {
								default: f((e, t, n, r) => {
									if (t) t(m(u(D), {
										name: "RefreshCw",
										class: "size-4"
									}, null, n, r));
									else return [i(u(D), {
										name: "RefreshCw",
										class: "size-4"
									})];
								}),
								_: 2
							}, n, r));
							else return [i(u(T), {
								variant: "ghost",
								size: "icon"
							}, {
								default: f(() => [i(u(D), {
									name: "RefreshCw",
									class: "size-4"
								})]),
								_: 1
							})];
						}),
						_: 2
					}, c, l)), o(m(u(w), {
						size: "icon",
						variant: "ghost",
						title: a.$t("Rollback migration"),
						description: a.$t("This will rollback this migration. This can potentially lead to data loss"),
						handler: () => R({
							name: r.name,
							source: r.source,
							limit: 1
						})
					}, {
						default: f((e, t, n, r) => {
							if (t) t(m(u(T), {
								variant: "ghost",
								size: "icon"
							}, {
								default: f((e, t, n, r) => {
									if (t) t(m(u(D), {
										name: "ArrowDown",
										class: "size-4"
									}, null, n, r));
									else return [i(u(D), {
										name: "ArrowDown",
										class: "size-4"
									})];
								}),
								_: 2
							}, n, r));
							else return [i(u(T), {
								variant: "ghost",
								size: "icon"
							}, {
								default: f(() => [i(u(D), {
									name: "ArrowDown",
									class: "size-4"
								})]),
								_: 1
							})];
						}),
						_: 2
					}, c, l)), o("<!--]-->")) : o("<!---->"), o("</div>");
					else return [i("div", { class: "flex justify-end" }, [r.status === "pending" ? (s(), t(u(w), {
						key: 0,
						title: a.$t("Apply migration"),
						description: a.$t("This will apply this migration to the database"),
						handler: () => L({
							name: r.name,
							source: r.source,
							limit: 1
						})
					}, {
						default: f(() => [i(u(T), {
							size: "icon",
							variant: "ghost"
						}, {
							default: f(() => [i(u(D), {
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
					])) : n("", !0), r.status === "executed" || r.status === "skipped" ? (s(), t(e, { key: 1 }, [i(u(w), {
						size: "icon",
						variant: "ghost",
						title: a.$t("Refresh"),
						description: a.$t("This will rollback and re-apply this migration. This can potentially lead to data loss"),
						handler: () => z({
							name: r.name,
							source: r.source,
							limit: 1
						})
					}, {
						default: f(() => [i(u(T), {
							variant: "ghost",
							size: "icon"
						}, {
							default: f(() => [i(u(D), {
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
					]), i(u(w), {
						size: "icon",
						variant: "ghost",
						title: a.$t("Rollback migration"),
						description: a.$t("This will rollback this migration. This can potentially lead to data loss"),
						handler: () => R({
							name: r.name,
							source: r.source,
							limit: 1
						})
					}, {
						default: f(() => [i(u(T), {
							variant: "ghost",
							size: "icon"
						}, {
							default: f(() => [i(u(D), {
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
					])], 64)) : n("", !0)])];
				}),
				_: 1
			}, c)), o("<!--]-->");
		};
	}
}), M = j.setup;
j.setup = (e, t) => {
	let n = d();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/migrations/index.vue"), M ? M(e, t) : void 0;
};
var N = j;
export { N as default };

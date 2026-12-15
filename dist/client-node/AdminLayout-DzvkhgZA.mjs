import { Fragment as e, createBlock as t, createTextVNode as n, createVNode as r, defineComponent as i, isRef as a, mergeProps as o, openBlock as s, ref as c, renderList as l, renderSlot as u, resolveComponent as d, toDisplayString as f, unref as p, useSSRContext as m, vShow as h, withCtx as g, withDirectives as _ } from "vue";
import { ssrInterpolate as v, ssrRenderClass as ee, ssrRenderComponent as y, ssrRenderList as b, ssrRenderSlot as te, ssrRenderStyle as ne } from "vue/server-renderer";
import { cn as x, container as re, parseTo as S, useCookie as C } from "@sidekick-coder/zenith-kit/client";
import { Breadcrumb as w, BreadcrumbItem as T, BreadcrumbList as E, BreadcrumbPage as D, Collapsible as ie, CollapsibleContent as O, CollapsibleTrigger as k, Sidebar as A, SidebarContent as j, SidebarGroup as M, SidebarGroupLabel as N, SidebarHeader as P, SidebarInset as F, SidebarMenu as I, SidebarMenuButton as L, SidebarMenuItem as R, SidebarProvider as ae, SidebarTrigger as z, Tooltip as B, TooltipContent as V, TooltipProvider as H, TooltipTrigger as U, ZComponent as W, ZIcon as G } from "@sidekick-coder/zenith-kit/components";
import { RouterLink as K } from "vue-router";
import { t as oe } from "./AdminService-BkqLVp-J.mjs";
import { t as q } from "./Logo-BdW5tp9a.mjs";
// src/client/facades/admin.ts
var J = re.proxy(oe), Y = /*@__PURE__*/ i({
	__name: "AdminLayoutMenu",
	__ssrInlineRender: !0,
	props: { open: {
		type: Boolean,
		default: !0
	} },
	setup(n) {
		let i = c([]), a = C("sidebar_groups_open", {
			default: () => J.menu.groups.map((e) => e.id),
			maxAge: 604800,
			parse: (e) => JSON.parse(e),
			serialize: (e) => JSON.stringify(Array.from(e))
		});
		function o() {
			i.value = J.menu.mount();
		}
		function u(e, t) {
			t ? (a.value.push(e), a.value = Array.from(new Set(a.value))) : a.value = a.value.filter((t) => t !== e);
		}
		return o(), (o, c, d, m) => {
			c("<!--[-->"), b(i.value, (i) => {
				c(y(p(ie), {
					key: i.id,
					open: p(a).includes(i.id),
					class: "group/collapsible",
					"onUpdate:open": (e) => u(i.id, e)
				}, {
					default: g((a, c, u, d) => {
						if (c) c(y(p(M), { class: (n.open, "py-0") }, {
							default: g((a, c, u, d) => {
								if (c) c(y(p(N), { class: ["p-0 h-auto", n.open && i.label !== "ungrouped" ? "" : "hidden"] }, {
									default: g((e, t, n, a) => {
										if (t) t(y(p(k), { "as-child": "" }, {
											default: g((e, t, n, a) => {
												if (t) t(`<div class="cursor-pointer hover:bg-muted px-2 rounded-md flex items-center gap-2 py-1"${a}>${v(i.label)}</div>`);
												else return [r("div", { class: "cursor-pointer hover:bg-muted px-2 rounded-md flex items-center gap-2 py-1" }, f(i.label), 1)];
											}),
											_: 2
										}, n, a));
										else return [r(p(k), { "as-child": "" }, {
											default: g(() => [r("div", { class: "cursor-pointer hover:bg-muted px-2 rounded-md flex items-center gap-2 py-1" }, f(i.label), 1)]),
											_: 2
										}, 1024)];
									}),
									_: 2
								}, u, d)), c(y(p(O), null, {
									default: g((a, c, u, d) => {
										if (c) c(y(p(I), { class: "gap-0" }, {
											default: g((a, c, u, d) => {
												if (c) c("<!--[-->"), b(i.items, (e, a) => {
													c(y(p(R), null, {
														default: g((a, c, l, u) => {
															if (c) n.open ? c(y(p(L), {
																as: p(K),
																"is-active": e.to === o.$route.path,
																tooltip: e.label,
																size: "sm",
																to: p(S)(e.to ?? "#"),
																target: e.target ?? "_self"
															}, {
																default: g((t, i, a, o) => {
																	if (i) i(y(p(G), {
																		icon: e.icon || "lucide:box",
																		class: p(x)(n.open ? "" : "mx-auto")
																	}, null, a, o)), i(`<span${o}>${v(e.label.toLowerCase())}</span>`);
																	else return [r(p(G), {
																		icon: e.icon || "lucide:box",
																		class: p(x)(n.open ? "" : "mx-auto")
																	}, null, 8, ["icon", "class"]), r("span", null, f(e.label.toLowerCase()), 1)];
																}),
																_: 2
															}, l, u)) : c(y(p(H), null, {
																default: g((t, a, s, c) => {
																	if (a) a(y(p(B), null, {
																		default: g((t, a, s, c) => {
																			if (a) a(y(p(U), null, {
																				default: g((t, i, a, s) => {
																					if (i) i(y(p(L), {
																						as: p(K),
																						"is-active": e.to === o.$route.path,
																						tooltip: e.label,
																						size: "sm",
																						to: p(S)(e.to ?? "#"),
																						target: e.target ?? "_self"
																					}, {
																						default: g((t, i, a, o) => {
																							if (i) i(y(p(G), {
																								icon: e.icon || "lucide:box",
																								class: p(x)(n.open ? "" : "mx-auto")
																							}, null, a, o));
																							else return [r(p(G), {
																								icon: e.icon || "lucide:box",
																								class: p(x)(n.open ? "" : "mx-auto")
																							}, null, 8, ["icon", "class"])];
																						}),
																						_: 2
																					}, a, s));
																					else return [r(p(L), {
																						as: p(K),
																						"is-active": e.to === o.$route.path,
																						tooltip: e.label,
																						size: "sm",
																						to: p(S)(e.to ?? "#"),
																						target: e.target ?? "_self"
																					}, {
																						default: g(() => [r(p(G), {
																							icon: e.icon || "lucide:box",
																							class: p(x)(n.open ? "" : "mx-auto")
																						}, null, 8, ["icon", "class"])]),
																						_: 2
																					}, 1032, [
																						"as",
																						"is-active",
																						"tooltip",
																						"to",
																						"target"
																					])];
																				}),
																				_: 2
																			}, s, c)), a(y(p(V), { side: "right" }, {
																				default: g((t, n, a, o) => {
																					if (n) n(`<span${o}>${v(i.label.toLowerCase())} - ${v(e.label)}</span>`);
																					else return [r("span", null, f(i.label.toLowerCase()) + " - " + f(e.label), 1)];
																				}),
																				_: 2
																			}, s, c));
																			else return [r(p(U), null, {
																				default: g(() => [r(p(L), {
																					as: p(K),
																					"is-active": e.to === o.$route.path,
																					tooltip: e.label,
																					size: "sm",
																					to: p(S)(e.to ?? "#"),
																					target: e.target ?? "_self"
																				}, {
																					default: g(() => [r(p(G), {
																						icon: e.icon || "lucide:box",
																						class: p(x)(n.open ? "" : "mx-auto")
																					}, null, 8, ["icon", "class"])]),
																					_: 2
																				}, 1032, [
																					"as",
																					"is-active",
																					"tooltip",
																					"to",
																					"target"
																				])]),
																				_: 2
																			}, 1024), r(p(V), { side: "right" }, {
																				default: g(() => [r("span", null, f(i.label.toLowerCase()) + " - " + f(e.label), 1)]),
																				_: 2
																			}, 1024)];
																		}),
																		_: 2
																	}, s, c));
																	else return [r(p(B), null, {
																		default: g(() => [r(p(U), null, {
																			default: g(() => [r(p(L), {
																				as: p(K),
																				"is-active": e.to === o.$route.path,
																				tooltip: e.label,
																				size: "sm",
																				to: p(S)(e.to ?? "#"),
																				target: e.target ?? "_self"
																			}, {
																				default: g(() => [r(p(G), {
																					icon: e.icon || "lucide:box",
																					class: p(x)(n.open ? "" : "mx-auto")
																				}, null, 8, ["icon", "class"])]),
																				_: 2
																			}, 1032, [
																				"as",
																				"is-active",
																				"tooltip",
																				"to",
																				"target"
																			])]),
																			_: 2
																		}, 1024), r(p(V), { side: "right" }, {
																			default: g(() => [r("span", null, f(i.label.toLowerCase()) + " - " + f(e.label), 1)]),
																			_: 2
																		}, 1024)]),
																		_: 2
																	}, 1024)];
																}),
																_: 2
															}, l, u));
															else return [n.open ? (s(), t(p(L), {
																key: 1,
																as: p(K),
																"is-active": e.to === o.$route.path,
																tooltip: e.label,
																size: "sm",
																to: p(S)(e.to ?? "#"),
																target: e.target ?? "_self"
															}, {
																default: g(() => [r(p(G), {
																	icon: e.icon || "lucide:box",
																	class: p(x)(n.open ? "" : "mx-auto")
																}, null, 8, ["icon", "class"]), r("span", null, f(e.label.toLowerCase()), 1)]),
																_: 2
															}, 1032, [
																"as",
																"is-active",
																"tooltip",
																"to",
																"target"
															])) : (s(), t(p(H), { key: 0 }, {
																default: g(() => [r(p(B), null, {
																	default: g(() => [r(p(U), null, {
																		default: g(() => [r(p(L), {
																			as: p(K),
																			"is-active": e.to === o.$route.path,
																			tooltip: e.label,
																			size: "sm",
																			to: p(S)(e.to ?? "#"),
																			target: e.target ?? "_self"
																		}, {
																			default: g(() => [r(p(G), {
																				icon: e.icon || "lucide:box",
																				class: p(x)(n.open ? "" : "mx-auto")
																			}, null, 8, ["icon", "class"])]),
																			_: 2
																		}, 1032, [
																			"as",
																			"is-active",
																			"tooltip",
																			"to",
																			"target"
																		])]),
																		_: 2
																	}, 1024), r(p(V), { side: "right" }, {
																		default: g(() => [r("span", null, f(i.label.toLowerCase()) + " - " + f(e.label), 1)]),
																		_: 2
																	}, 1024)]),
																	_: 2
																}, 1024)]),
																_: 2
															}, 1024))];
														}),
														_: 2
													}, u, d));
												}), c("<!--]-->");
												else return [(s(!0), t(e, null, l(i.items, (e, a) => (s(), t(p(R), { key: a }, {
													default: g(() => [n.open ? (s(), t(p(L), {
														key: 1,
														as: p(K),
														"is-active": e.to === o.$route.path,
														tooltip: e.label,
														size: "sm",
														to: p(S)(e.to ?? "#"),
														target: e.target ?? "_self"
													}, {
														default: g(() => [r(p(G), {
															icon: e.icon || "lucide:box",
															class: p(x)(n.open ? "" : "mx-auto")
														}, null, 8, ["icon", "class"]), r("span", null, f(e.label.toLowerCase()), 1)]),
														_: 2
													}, 1032, [
														"as",
														"is-active",
														"tooltip",
														"to",
														"target"
													])) : (s(), t(p(H), { key: 0 }, {
														default: g(() => [r(p(B), null, {
															default: g(() => [r(p(U), null, {
																default: g(() => [r(p(L), {
																	as: p(K),
																	"is-active": e.to === o.$route.path,
																	tooltip: e.label,
																	size: "sm",
																	to: p(S)(e.to ?? "#"),
																	target: e.target ?? "_self"
																}, {
																	default: g(() => [r(p(G), {
																		icon: e.icon || "lucide:box",
																		class: p(x)(n.open ? "" : "mx-auto")
																	}, null, 8, ["icon", "class"])]),
																	_: 2
																}, 1032, [
																	"as",
																	"is-active",
																	"tooltip",
																	"to",
																	"target"
																])]),
																_: 2
															}, 1024), r(p(V), { side: "right" }, {
																default: g(() => [r("span", null, f(i.label.toLowerCase()) + " - " + f(e.label), 1)]),
																_: 2
															}, 1024)]),
															_: 2
														}, 1024)]),
														_: 2
													}, 1024))]),
													_: 2
												}, 1024))), 128))];
											}),
											_: 2
										}, u, d));
										else return [r(p(I), { class: "gap-0" }, {
											default: g(() => [(s(!0), t(e, null, l(i.items, (e, a) => (s(), t(p(R), { key: a }, {
												default: g(() => [n.open ? (s(), t(p(L), {
													key: 1,
													as: p(K),
													"is-active": e.to === o.$route.path,
													tooltip: e.label,
													size: "sm",
													to: p(S)(e.to ?? "#"),
													target: e.target ?? "_self"
												}, {
													default: g(() => [r(p(G), {
														icon: e.icon || "lucide:box",
														class: p(x)(n.open ? "" : "mx-auto")
													}, null, 8, ["icon", "class"]), r("span", null, f(e.label.toLowerCase()), 1)]),
													_: 2
												}, 1032, [
													"as",
													"is-active",
													"tooltip",
													"to",
													"target"
												])) : (s(), t(p(H), { key: 0 }, {
													default: g(() => [r(p(B), null, {
														default: g(() => [r(p(U), null, {
															default: g(() => [r(p(L), {
																as: p(K),
																"is-active": e.to === o.$route.path,
																tooltip: e.label,
																size: "sm",
																to: p(S)(e.to ?? "#"),
																target: e.target ?? "_self"
															}, {
																default: g(() => [r(p(G), {
																	icon: e.icon || "lucide:box",
																	class: p(x)(n.open ? "" : "mx-auto")
																}, null, 8, ["icon", "class"])]),
																_: 2
															}, 1032, [
																"as",
																"is-active",
																"tooltip",
																"to",
																"target"
															])]),
															_: 2
														}, 1024), r(p(V), { side: "right" }, {
															default: g(() => [r("span", null, f(i.label.toLowerCase()) + " - " + f(e.label), 1)]),
															_: 2
														}, 1024)]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1024))]),
												_: 2
											}, 1024))), 128))]),
											_: 2
										}, 1024)];
									}),
									_: 2
								}, u, d));
								else return [r(p(N), { class: ["p-0 h-auto", n.open && i.label !== "ungrouped" ? "" : "hidden"] }, {
									default: g(() => [r(p(k), { "as-child": "" }, {
										default: g(() => [r("div", { class: "cursor-pointer hover:bg-muted px-2 rounded-md flex items-center gap-2 py-1" }, f(i.label), 1)]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1032, ["class"]), r(p(O), null, {
									default: g(() => [r(p(I), { class: "gap-0" }, {
										default: g(() => [(s(!0), t(e, null, l(i.items, (e, a) => (s(), t(p(R), { key: a }, {
											default: g(() => [n.open ? (s(), t(p(L), {
												key: 1,
												as: p(K),
												"is-active": e.to === o.$route.path,
												tooltip: e.label,
												size: "sm",
												to: p(S)(e.to ?? "#"),
												target: e.target ?? "_self"
											}, {
												default: g(() => [r(p(G), {
													icon: e.icon || "lucide:box",
													class: p(x)(n.open ? "" : "mx-auto")
												}, null, 8, ["icon", "class"]), r("span", null, f(e.label.toLowerCase()), 1)]),
												_: 2
											}, 1032, [
												"as",
												"is-active",
												"tooltip",
												"to",
												"target"
											])) : (s(), t(p(H), { key: 0 }, {
												default: g(() => [r(p(B), null, {
													default: g(() => [r(p(U), null, {
														default: g(() => [r(p(L), {
															as: p(K),
															"is-active": e.to === o.$route.path,
															tooltip: e.label,
															size: "sm",
															to: p(S)(e.to ?? "#"),
															target: e.target ?? "_self"
														}, {
															default: g(() => [r(p(G), {
																icon: e.icon || "lucide:box",
																class: p(x)(n.open ? "" : "mx-auto")
															}, null, 8, ["icon", "class"])]),
															_: 2
														}, 1032, [
															"as",
															"is-active",
															"tooltip",
															"to",
															"target"
														])]),
														_: 2
													}, 1024), r(p(V), { side: "right" }, {
														default: g(() => [r("span", null, f(i.label.toLowerCase()) + " - " + f(e.label), 1)]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1024))]),
											_: 2
										}, 1024))), 128))]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1024)];
							}),
							_: 2
						}, u, d));
						else return [r(p(M), { class: (n.open, "py-0") }, {
							default: g(() => [r(p(N), { class: ["p-0 h-auto", n.open && i.label !== "ungrouped" ? "" : "hidden"] }, {
								default: g(() => [r(p(k), { "as-child": "" }, {
									default: g(() => [r("div", { class: "cursor-pointer hover:bg-muted px-2 rounded-md flex items-center gap-2 py-1" }, f(i.label), 1)]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1032, ["class"]), r(p(O), null, {
								default: g(() => [r(p(I), { class: "gap-0" }, {
									default: g(() => [(s(!0), t(e, null, l(i.items, (e, a) => (s(), t(p(R), { key: a }, {
										default: g(() => [n.open ? (s(), t(p(L), {
											key: 1,
											as: p(K),
											"is-active": e.to === o.$route.path,
											tooltip: e.label,
											size: "sm",
											to: p(S)(e.to ?? "#"),
											target: e.target ?? "_self"
										}, {
											default: g(() => [r(p(G), {
												icon: e.icon || "lucide:box",
												class: p(x)(n.open ? "" : "mx-auto")
											}, null, 8, ["icon", "class"]), r("span", null, f(e.label.toLowerCase()), 1)]),
											_: 2
										}, 1032, [
											"as",
											"is-active",
											"tooltip",
											"to",
											"target"
										])) : (s(), t(p(H), { key: 0 }, {
											default: g(() => [r(p(B), null, {
												default: g(() => [r(p(U), null, {
													default: g(() => [r(p(L), {
														as: p(K),
														"is-active": e.to === o.$route.path,
														tooltip: e.label,
														size: "sm",
														to: p(S)(e.to ?? "#"),
														target: e.target ?? "_self"
													}, {
														default: g(() => [r(p(G), {
															icon: e.icon || "lucide:box",
															class: p(x)(n.open ? "" : "mx-auto")
														}, null, 8, ["icon", "class"])]),
														_: 2
													}, 1032, [
														"as",
														"is-active",
														"tooltip",
														"to",
														"target"
													])]),
													_: 2
												}, 1024), r(p(V), { side: "right" }, {
													default: g(() => [r("span", null, f(i.label.toLowerCase()) + " - " + f(e.label), 1)]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1024)]),
											_: 2
										}, 1024))]),
										_: 2
									}, 1024))), 128))]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1024)]),
							_: 2
						}, 1032, ["class"])];
					}),
					_: 2
				}, d));
			}), c("<!--]-->");
		};
	}
}), X = Y.setup;
Y.setup = (e, t) => {
	let n = m();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/components/AdminLayoutMenu.vue"), X ? X(e, t) : void 0;
};
var Z = Y, Q = /*@__PURE__*/ i({
	inheritAttrs: !1,
	__name: "AdminLayout",
	__ssrInlineRender: !0,
	props: { title: {
		type: String,
		default: "Dashboard"
	} },
	setup(e) {
		let t = C("sidebar_open", {
			default: () => !0,
			maxAge: 604800,
			parse: (e) => e === "true",
			serialize: String
		});
		return (i, s, c, l) => {
			let m = d("router-link");
			s(y(p(ae), o({
				open: p(t),
				"onUpdate:open": (e) => a(t) ? t.value = e : null
			}, l), {
				default: g((a, o, s, c) => {
					if (o) o(y(p(A), {
						collapsible: "icon",
						variant: "sidebar"
					}, {
						default: g((e, n, i, a) => {
							if (n) n(y(m, {
								to: "/admin",
								class: "hover:bg-sidebar-accent mb-4"
							}, {
								default: g((e, n, i, a) => {
									if (n) n(y(p(P), { class: "border-b h-14 shrink-0 justify-center py-0" }, {
										default: g((e, n, i, a) => {
											if (n) n(`<div class="flex items-center gap-2 px-1 py-1.5 text-left text-sm justify-start"${a}>`), n(y(q, {
												class: ["transition-all duration-300", p(x)("transition-all duration-300", p(t) ? "size-8" : "size-6 mx-auto")],
												"class-icon": p(x)("transition-all duration-300", p(t) ? "size-5" : "size-3")
											}, null, i, a)), n(`<span class="font-medium transition-all duration-300 line-clamp-1" style="${ne(p(t) ? null : { display: "none" })}"${a}> admin </span></div>`);
											else return [r("div", { class: "flex items-center gap-2 px-1 py-1.5 text-left text-sm justify-start" }, [r(q, {
												class: ["transition-all duration-300", p(x)("transition-all duration-300", p(t) ? "size-8" : "size-6 mx-auto")],
												"class-icon": p(x)("transition-all duration-300", p(t) ? "size-5" : "size-3")
											}, null, 8, ["class", "class-icon"]), _(r("span", { class: "font-medium transition-all duration-300 line-clamp-1" }, " admin ", 512), [[h, p(t)]])])];
										}),
										_: 1
									}, i, a));
									else return [r(p(P), { class: "border-b h-14 shrink-0 justify-center py-0" }, {
										default: g(() => [r("div", { class: "flex items-center gap-2 px-1 py-1.5 text-left text-sm justify-start" }, [r(q, {
											class: ["transition-all duration-300", p(x)("transition-all duration-300", p(t) ? "size-8" : "size-6 mx-auto")],
											"class-icon": p(x)("transition-all duration-300", p(t) ? "size-5" : "size-3")
										}, null, 8, ["class", "class-icon"]), _(r("span", { class: "font-medium transition-all duration-300 line-clamp-1" }, " admin ", 512), [[h, p(t)]])])]),
										_: 1
									})];
								}),
								_: 1
							}, i, a)), n(y(p(j), { class: p(x)(p(t) ? "gap-4" : "gap-0") }, {
								default: g((e, n, i, a) => {
									if (n) n(y(Z, { open: p(t) }, null, i, a));
									else return [r(Z, { open: p(t) }, null, 8, ["open"])];
								}),
								_: 1
							}, i, a));
							else return [r(m, {
								to: "/admin",
								class: "hover:bg-sidebar-accent mb-4"
							}, {
								default: g(() => [r(p(P), { class: "border-b h-14 shrink-0 justify-center py-0" }, {
									default: g(() => [r("div", { class: "flex items-center gap-2 px-1 py-1.5 text-left text-sm justify-start" }, [r(q, {
										class: ["transition-all duration-300", p(x)("transition-all duration-300", p(t) ? "size-8" : "size-6 mx-auto")],
										"class-icon": p(x)("transition-all duration-300", p(t) ? "size-5" : "size-3")
									}, null, 8, ["class", "class-icon"]), _(r("span", { class: "font-medium transition-all duration-300 line-clamp-1" }, " admin ", 512), [[h, p(t)]])])]),
									_: 1
								})]),
								_: 1
							}), r(p(j), { class: p(x)(p(t) ? "gap-4" : "gap-0") }, {
								default: g(() => [r(Z, { open: p(t) }, null, 8, ["open"])]),
								_: 1
							}, 8, ["class"])];
						}),
						_: 1
					}, s, c)), o(y(p(F), null, {
						default: g((t, a, o, s) => {
							if (a) a(`<header class="flex h-14 shrink-0 items-center gap-2 border-b w-full px-4"${s}>`), a(y(p(z), null, null, o, s)), a(`<div class="flex-1"${s}>`), a(y(p(w), null, {
								default: g((t, i, a, o) => {
									if (i) i(y(p(E), null, {
										default: g((t, i, a, o) => {
											if (i) i(y(p(T), null, {
												default: g((t, i, a, o) => {
													if (i) i(y(p(D), { class: "line-clamp-1" }, {
														default: g((t, r, i, a) => {
															if (r) r(`${v(e.title)}`);
															else return [n(f(e.title), 1)];
														}),
														_: 1
													}, a, o));
													else return [r(p(D), { class: "line-clamp-1" }, {
														default: g(() => [n(f(e.title), 1)]),
														_: 1
													})];
												}),
												_: 1
											}, a, o));
											else return [r(p(T), null, {
												default: g(() => [r(p(D), { class: "line-clamp-1" }, {
													default: g(() => [n(f(e.title), 1)]),
													_: 1
												})]),
												_: 1
											})];
										}),
										_: 1
									}, a, o));
									else return [r(p(E), null, {
										default: g(() => [r(p(T), null, {
											default: g(() => [r(p(D), { class: "line-clamp-1" }, {
												default: g(() => [n(f(e.title), 1)]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									})];
								}),
								_: 1
							}, o, s)), a("</div>"), a(y(p(W), { area: "AdminToolbar" }, null, o, s)), a(`</header><div class="${ee(p(x)("dashboard-layout-content overflow-auto", "h-[calc(100dvh-56px)]", "lg:max-w-[calc(100dvw-8px-var(--sidebar-width))]", "group-has-data-[collapsible=icon]/sidebar-wrapper:max-w-[calc(100dvw-var(--sidebar-width-icon))]", "p-5"))}"${s}>`), te(i.$slots, "default", {}, null, a, o, s), a("</div>");
							else return [r("header", { class: "flex h-14 shrink-0 items-center gap-2 border-b w-full px-4" }, [
								r(p(z)),
								r("div", { class: "flex-1" }, [r(p(w), null, {
									default: g(() => [r(p(E), null, {
										default: g(() => [r(p(T), null, {
											default: g(() => [r(p(D), { class: "line-clamp-1" }, {
												default: g(() => [n(f(e.title), 1)]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									})]),
									_: 1
								})]),
								r(p(W), { area: "AdminToolbar" })
							]), r("div", { class: p(x)("dashboard-layout-content overflow-auto", "h-[calc(100dvh-56px)]", "lg:max-w-[calc(100dvw-8px-var(--sidebar-width))]", "group-has-data-[collapsible=icon]/sidebar-wrapper:max-w-[calc(100dvw-var(--sidebar-width-icon))]", "p-5") }, [u(i.$slots, "default")], 2)];
						}),
						_: 3
					}, s, c));
					else return [r(p(A), {
						collapsible: "icon",
						variant: "sidebar"
					}, {
						default: g(() => [r(m, {
							to: "/admin",
							class: "hover:bg-sidebar-accent mb-4"
						}, {
							default: g(() => [r(p(P), { class: "border-b h-14 shrink-0 justify-center py-0" }, {
								default: g(() => [r("div", { class: "flex items-center gap-2 px-1 py-1.5 text-left text-sm justify-start" }, [r(q, {
									class: ["transition-all duration-300", p(x)("transition-all duration-300", p(t) ? "size-8" : "size-6 mx-auto")],
									"class-icon": p(x)("transition-all duration-300", p(t) ? "size-5" : "size-3")
								}, null, 8, ["class", "class-icon"]), _(r("span", { class: "font-medium transition-all duration-300 line-clamp-1" }, " admin ", 512), [[h, p(t)]])])]),
								_: 1
							})]),
							_: 1
						}), r(p(j), { class: p(x)(p(t) ? "gap-4" : "gap-0") }, {
							default: g(() => [r(Z, { open: p(t) }, null, 8, ["open"])]),
							_: 1
						}, 8, ["class"])]),
						_: 1
					}), r(p(F), null, {
						default: g(() => [r("header", { class: "flex h-14 shrink-0 items-center gap-2 border-b w-full px-4" }, [
							r(p(z)),
							r("div", { class: "flex-1" }, [r(p(w), null, {
								default: g(() => [r(p(E), null, {
									default: g(() => [r(p(T), null, {
										default: g(() => [r(p(D), { class: "line-clamp-1" }, {
											default: g(() => [n(f(e.title), 1)]),
											_: 1
										})]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							})]),
							r(p(W), { area: "AdminToolbar" })
						]), r("div", { class: p(x)("dashboard-layout-content overflow-auto", "h-[calc(100dvh-56px)]", "lg:max-w-[calc(100dvw-8px-var(--sidebar-width))]", "group-has-data-[collapsible=icon]/sidebar-wrapper:max-w-[calc(100dvw-var(--sidebar-width-icon))]", "p-5") }, [u(i.$slots, "default")], 2)]),
						_: 3
					})];
				}),
				_: 3
			}, c));
		};
	}
}), $ = Q.setup;
Q.setup = (e, t) => {
	let n = m();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/layouts/AdminLayout.vue"), $ ? $(e, t) : void 0;
};
var se = Q;
export { se as default };

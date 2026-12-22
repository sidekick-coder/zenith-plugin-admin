import { Fragment as e, createBlock as t, createTextVNode as n, createVNode as r, defineComponent as i, isRef as a, mergeProps as o, openBlock as s, ref as c, renderList as l, renderSlot as u, resolveComponent as d, toDisplayString as f, unref as p, useSSRContext as m, vShow as h, withCtx as g, withDirectives as _ } from "vue";
import { ssrInterpolate as v, ssrRenderClass as ee, ssrRenderComponent as y, ssrRenderList as b, ssrRenderSlot as te, ssrRenderStyle as ne } from "vue/server-renderer";
import { cn as x, container as re, defineLink as S, parseTo as C, useCookie as w } from "@sidekick-coder/zenith-kit/client";
import { Breadcrumb as T, BreadcrumbItem as E, BreadcrumbList as D, BreadcrumbPage as O, Collapsible as ie, CollapsibleContent as k, CollapsibleTrigger as A, Sidebar as j, SidebarContent as M, SidebarGroup as N, SidebarGroupLabel as P, SidebarHeader as F, SidebarInset as I, SidebarMenu as L, SidebarMenuButton as R, SidebarMenuItem as z, SidebarProvider as ae, SidebarTrigger as B, Tooltip as V, TooltipContent as H, TooltipProvider as U, TooltipTrigger as W, ZComponent as G, ZIcon as K } from "@sidekick-coder/zenith-kit/components";
import { defineFonts as oe, defineTokenLink as se } from "@sidekick-coder/zenith-plugin-design/client";
import { t as ce } from "./AdminService-BkqLVp-J.mjs";
import { t as q } from "./Logo-BdW5tp9a.mjs";
// src/client/assets/styles.css?url
var le = "/plugins/01M9XFSHPQJBD2T0NP1PZNN6M1/vendor/styles.css", J = re.proxy(ce), Y = /*@__PURE__*/ i({
	__name: "AdminLayoutMenu",
	__ssrInlineRender: !0,
	props: { open: {
		type: Boolean,
		default: !0
	} },
	setup(n) {
		let i = d("RouterLink"), a = c([]), o = w("sidebar_groups_open", {
			default: () => J.menu.groups.map((e) => e.id),
			maxAge: 604800,
			parse: (e) => JSON.parse(e),
			serialize: (e) => JSON.stringify(Array.from(e))
		});
		function u() {
			a.value = J.menu.mount();
		}
		function m(e, t) {
			t ? (o.value.push(e), o.value = Array.from(new Set(o.value))) : o.value = o.value.filter((t) => t !== e);
		}
		return u(), (c, u, d, h) => {
			u("<!--[-->"), b(a.value, (a) => {
				u(y(p(ie), {
					key: a.id,
					open: p(o).includes(a.id),
					class: "group/collapsible",
					"onUpdate:open": (e) => m(a.id, e)
				}, {
					default: g((o, u, d, m) => {
						if (u) u(y(p(N), { class: (n.open, "py-0") }, {
							default: g((o, u, d, m) => {
								if (u) u(y(p(P), { class: ["p-0 h-auto", n.open && a.label !== "ungrouped" ? "" : "hidden"] }, {
									default: g((e, t, n, i) => {
										if (t) t(y(p(A), { "as-child": "" }, {
											default: g((e, t, n, i) => {
												if (t) t(`<div class="cursor-pointer hover:bg-muted px-2 rounded-md flex items-center gap-2 py-1"${i}>${v(a.label)}</div>`);
												else return [r("div", { class: "cursor-pointer hover:bg-muted px-2 rounded-md flex items-center gap-2 py-1" }, f(a.label), 1)];
											}),
											_: 2
										}, n, i));
										else return [r(p(A), { "as-child": "" }, {
											default: g(() => [r("div", { class: "cursor-pointer hover:bg-muted px-2 rounded-md flex items-center gap-2 py-1" }, f(a.label), 1)]),
											_: 2
										}, 1024)];
									}),
									_: 2
								}, d, m)), u(y(p(k), null, {
									default: g((o, u, d, m) => {
										if (u) u(y(p(L), { class: "gap-0" }, {
											default: g((o, u, d, m) => {
												if (u) u("<!--[-->"), b(a.items, (e, o) => {
													u(y(p(z), null, {
														default: g((o, l, u, d) => {
															if (l) n.open ? l(y(p(R), {
																as: p(i),
																"is-active": e.to === c.$route.path,
																tooltip: e.label,
																size: "sm",
																to: p(C)(e.to ?? "#"),
																target: e.target ?? "_self"
															}, {
																default: g((t, i, a, o) => {
																	if (i) i(y(p(K), {
																		icon: e.icon || "lucide:box",
																		class: p(x)(n.open ? "" : "mx-auto")
																	}, null, a, o)), i(`<span${o}>${v(e.label.toLowerCase())}</span>`);
																	else return [r(p(K), {
																		icon: e.icon || "lucide:box",
																		class: p(x)(n.open ? "" : "mx-auto")
																	}, null, 8, ["icon", "class"]), r("span", null, f(e.label.toLowerCase()), 1)];
																}),
																_: 2
															}, u, d)) : l(y(p(U), null, {
																default: g((t, o, s, l) => {
																	if (o) o(y(p(V), null, {
																		default: g((t, o, s, l) => {
																			if (o) o(y(p(W), null, {
																				default: g((t, a, o, s) => {
																					if (a) a(y(p(R), {
																						as: p(i),
																						"is-active": e.to === c.$route.path,
																						tooltip: e.label,
																						size: "sm",
																						to: p(C)(e.to ?? "#"),
																						target: e.target ?? "_self"
																					}, {
																						default: g((t, i, a, o) => {
																							if (i) i(y(p(K), {
																								icon: e.icon || "lucide:box",
																								class: p(x)(n.open ? "" : "mx-auto")
																							}, null, a, o));
																							else return [r(p(K), {
																								icon: e.icon || "lucide:box",
																								class: p(x)(n.open ? "" : "mx-auto")
																							}, null, 8, ["icon", "class"])];
																						}),
																						_: 2
																					}, o, s));
																					else return [r(p(R), {
																						as: p(i),
																						"is-active": e.to === c.$route.path,
																						tooltip: e.label,
																						size: "sm",
																						to: p(C)(e.to ?? "#"),
																						target: e.target ?? "_self"
																					}, {
																						default: g(() => [r(p(K), {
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
																			}, s, l)), o(y(p(H), { side: "right" }, {
																				default: g((t, n, i, o) => {
																					if (n) n(`<span${o}>${v(a.label.toLowerCase())} - ${v(e.label)}</span>`);
																					else return [r("span", null, f(a.label.toLowerCase()) + " - " + f(e.label), 1)];
																				}),
																				_: 2
																			}, s, l));
																			else return [r(p(W), null, {
																				default: g(() => [r(p(R), {
																					as: p(i),
																					"is-active": e.to === c.$route.path,
																					tooltip: e.label,
																					size: "sm",
																					to: p(C)(e.to ?? "#"),
																					target: e.target ?? "_self"
																				}, {
																					default: g(() => [r(p(K), {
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
																			}, 1024), r(p(H), { side: "right" }, {
																				default: g(() => [r("span", null, f(a.label.toLowerCase()) + " - " + f(e.label), 1)]),
																				_: 2
																			}, 1024)];
																		}),
																		_: 2
																	}, s, l));
																	else return [r(p(V), null, {
																		default: g(() => [r(p(W), null, {
																			default: g(() => [r(p(R), {
																				as: p(i),
																				"is-active": e.to === c.$route.path,
																				tooltip: e.label,
																				size: "sm",
																				to: p(C)(e.to ?? "#"),
																				target: e.target ?? "_self"
																			}, {
																				default: g(() => [r(p(K), {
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
																		}, 1024), r(p(H), { side: "right" }, {
																			default: g(() => [r("span", null, f(a.label.toLowerCase()) + " - " + f(e.label), 1)]),
																			_: 2
																		}, 1024)]),
																		_: 2
																	}, 1024)];
																}),
																_: 2
															}, u, d));
															else return [n.open ? (s(), t(p(R), {
																key: 1,
																as: p(i),
																"is-active": e.to === c.$route.path,
																tooltip: e.label,
																size: "sm",
																to: p(C)(e.to ?? "#"),
																target: e.target ?? "_self"
															}, {
																default: g(() => [r(p(K), {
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
															])) : (s(), t(p(U), { key: 0 }, {
																default: g(() => [r(p(V), null, {
																	default: g(() => [r(p(W), null, {
																		default: g(() => [r(p(R), {
																			as: p(i),
																			"is-active": e.to === c.$route.path,
																			tooltip: e.label,
																			size: "sm",
																			to: p(C)(e.to ?? "#"),
																			target: e.target ?? "_self"
																		}, {
																			default: g(() => [r(p(K), {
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
																	}, 1024), r(p(H), { side: "right" }, {
																		default: g(() => [r("span", null, f(a.label.toLowerCase()) + " - " + f(e.label), 1)]),
																		_: 2
																	}, 1024)]),
																	_: 2
																}, 1024)]),
																_: 2
															}, 1024))];
														}),
														_: 2
													}, d, m));
												}), u("<!--]-->");
												else return [(s(!0), t(e, null, l(a.items, (e, o) => (s(), t(p(z), { key: o }, {
													default: g(() => [n.open ? (s(), t(p(R), {
														key: 1,
														as: p(i),
														"is-active": e.to === c.$route.path,
														tooltip: e.label,
														size: "sm",
														to: p(C)(e.to ?? "#"),
														target: e.target ?? "_self"
													}, {
														default: g(() => [r(p(K), {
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
													])) : (s(), t(p(U), { key: 0 }, {
														default: g(() => [r(p(V), null, {
															default: g(() => [r(p(W), null, {
																default: g(() => [r(p(R), {
																	as: p(i),
																	"is-active": e.to === c.$route.path,
																	tooltip: e.label,
																	size: "sm",
																	to: p(C)(e.to ?? "#"),
																	target: e.target ?? "_self"
																}, {
																	default: g(() => [r(p(K), {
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
															}, 1024), r(p(H), { side: "right" }, {
																default: g(() => [r("span", null, f(a.label.toLowerCase()) + " - " + f(e.label), 1)]),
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
										}, d, m));
										else return [r(p(L), { class: "gap-0" }, {
											default: g(() => [(s(!0), t(e, null, l(a.items, (e, o) => (s(), t(p(z), { key: o }, {
												default: g(() => [n.open ? (s(), t(p(R), {
													key: 1,
													as: p(i),
													"is-active": e.to === c.$route.path,
													tooltip: e.label,
													size: "sm",
													to: p(C)(e.to ?? "#"),
													target: e.target ?? "_self"
												}, {
													default: g(() => [r(p(K), {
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
												])) : (s(), t(p(U), { key: 0 }, {
													default: g(() => [r(p(V), null, {
														default: g(() => [r(p(W), null, {
															default: g(() => [r(p(R), {
																as: p(i),
																"is-active": e.to === c.$route.path,
																tooltip: e.label,
																size: "sm",
																to: p(C)(e.to ?? "#"),
																target: e.target ?? "_self"
															}, {
																default: g(() => [r(p(K), {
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
														}, 1024), r(p(H), { side: "right" }, {
															default: g(() => [r("span", null, f(a.label.toLowerCase()) + " - " + f(e.label), 1)]),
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
								}, d, m));
								else return [r(p(P), { class: ["p-0 h-auto", n.open && a.label !== "ungrouped" ? "" : "hidden"] }, {
									default: g(() => [r(p(A), { "as-child": "" }, {
										default: g(() => [r("div", { class: "cursor-pointer hover:bg-muted px-2 rounded-md flex items-center gap-2 py-1" }, f(a.label), 1)]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1032, ["class"]), r(p(k), null, {
									default: g(() => [r(p(L), { class: "gap-0" }, {
										default: g(() => [(s(!0), t(e, null, l(a.items, (e, o) => (s(), t(p(z), { key: o }, {
											default: g(() => [n.open ? (s(), t(p(R), {
												key: 1,
												as: p(i),
												"is-active": e.to === c.$route.path,
												tooltip: e.label,
												size: "sm",
												to: p(C)(e.to ?? "#"),
												target: e.target ?? "_self"
											}, {
												default: g(() => [r(p(K), {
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
											])) : (s(), t(p(U), { key: 0 }, {
												default: g(() => [r(p(V), null, {
													default: g(() => [r(p(W), null, {
														default: g(() => [r(p(R), {
															as: p(i),
															"is-active": e.to === c.$route.path,
															tooltip: e.label,
															size: "sm",
															to: p(C)(e.to ?? "#"),
															target: e.target ?? "_self"
														}, {
															default: g(() => [r(p(K), {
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
													}, 1024), r(p(H), { side: "right" }, {
														default: g(() => [r("span", null, f(a.label.toLowerCase()) + " - " + f(e.label), 1)]),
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
						}, d, m));
						else return [r(p(N), { class: (n.open, "py-0") }, {
							default: g(() => [r(p(P), { class: ["p-0 h-auto", n.open && a.label !== "ungrouped" ? "" : "hidden"] }, {
								default: g(() => [r(p(A), { "as-child": "" }, {
									default: g(() => [r("div", { class: "cursor-pointer hover:bg-muted px-2 rounded-md flex items-center gap-2 py-1" }, f(a.label), 1)]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1032, ["class"]), r(p(k), null, {
								default: g(() => [r(p(L), { class: "gap-0" }, {
									default: g(() => [(s(!0), t(e, null, l(a.items, (e, o) => (s(), t(p(z), { key: o }, {
										default: g(() => [n.open ? (s(), t(p(R), {
											key: 1,
											as: p(i),
											"is-active": e.to === c.$route.path,
											tooltip: e.label,
											size: "sm",
											to: p(C)(e.to ?? "#"),
											target: e.target ?? "_self"
										}, {
											default: g(() => [r(p(K), {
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
										])) : (s(), t(p(U), { key: 0 }, {
											default: g(() => [r(p(V), null, {
												default: g(() => [r(p(W), null, {
													default: g(() => [r(p(R), {
														as: p(i),
														"is-active": e.to === c.$route.path,
														tooltip: e.label,
														size: "sm",
														to: p(C)(e.to ?? "#"),
														target: e.target ?? "_self"
													}, {
														default: g(() => [r(p(K), {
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
												}, 1024), r(p(H), { side: "right" }, {
													default: g(() => [r("span", null, f(a.label.toLowerCase()) + " - " + f(e.label), 1)]),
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
			}), u("<!--]-->");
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
		se({
			id: "admin-tokens",
			source: ["system:admin", "custom"]
		}), oe({ context: ["system:admin", "admin"] }), S({
			id: "zenith-plugin-admin",
			href: le,
			rel: "stylesheet"
		});
		let t = w("sidebar_open", {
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
					if (o) o(y(p(j), {
						collapsible: "icon",
						variant: "sidebar"
					}, {
						default: g((e, n, i, a) => {
							if (n) n(y(m, {
								to: "/admin",
								class: "hover:bg-sidebar-accent mb-4"
							}, {
								default: g((e, n, i, a) => {
									if (n) n(y(p(F), { class: "border-b h-14 shrink-0 justify-center py-0" }, {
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
									else return [r(p(F), { class: "border-b h-14 shrink-0 justify-center py-0" }, {
										default: g(() => [r("div", { class: "flex items-center gap-2 px-1 py-1.5 text-left text-sm justify-start" }, [r(q, {
											class: ["transition-all duration-300", p(x)("transition-all duration-300", p(t) ? "size-8" : "size-6 mx-auto")],
											"class-icon": p(x)("transition-all duration-300", p(t) ? "size-5" : "size-3")
										}, null, 8, ["class", "class-icon"]), _(r("span", { class: "font-medium transition-all duration-300 line-clamp-1" }, " admin ", 512), [[h, p(t)]])])]),
										_: 1
									})];
								}),
								_: 1
							}, i, a)), n(y(p(M), { class: p(x)(p(t) ? "gap-4" : "gap-0") }, {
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
								default: g(() => [r(p(F), { class: "border-b h-14 shrink-0 justify-center py-0" }, {
									default: g(() => [r("div", { class: "flex items-center gap-2 px-1 py-1.5 text-left text-sm justify-start" }, [r(q, {
										class: ["transition-all duration-300", p(x)("transition-all duration-300", p(t) ? "size-8" : "size-6 mx-auto")],
										"class-icon": p(x)("transition-all duration-300", p(t) ? "size-5" : "size-3")
									}, null, 8, ["class", "class-icon"]), _(r("span", { class: "font-medium transition-all duration-300 line-clamp-1" }, " admin ", 512), [[h, p(t)]])])]),
									_: 1
								})]),
								_: 1
							}), r(p(M), { class: p(x)(p(t) ? "gap-4" : "gap-0") }, {
								default: g(() => [r(Z, { open: p(t) }, null, 8, ["open"])]),
								_: 1
							}, 8, ["class"])];
						}),
						_: 1
					}, s, c)), o(y(p(I), null, {
						default: g((t, a, o, s) => {
							if (a) a(`<header class="flex h-14 shrink-0 items-center gap-2 border-b w-full px-4"${s}>`), a(y(p(B), null, null, o, s)), a(`<div class="flex-1"${s}>`), a(y(p(T), null, {
								default: g((t, i, a, o) => {
									if (i) i(y(p(D), null, {
										default: g((t, i, a, o) => {
											if (i) i(y(p(E), null, {
												default: g((t, i, a, o) => {
													if (i) i(y(p(O), { class: "line-clamp-1" }, {
														default: g((t, r, i, a) => {
															if (r) r(`${v(e.title)}`);
															else return [n(f(e.title), 1)];
														}),
														_: 1
													}, a, o));
													else return [r(p(O), { class: "line-clamp-1" }, {
														default: g(() => [n(f(e.title), 1)]),
														_: 1
													})];
												}),
												_: 1
											}, a, o));
											else return [r(p(E), null, {
												default: g(() => [r(p(O), { class: "line-clamp-1" }, {
													default: g(() => [n(f(e.title), 1)]),
													_: 1
												})]),
												_: 1
											})];
										}),
										_: 1
									}, a, o));
									else return [r(p(D), null, {
										default: g(() => [r(p(E), null, {
											default: g(() => [r(p(O), { class: "line-clamp-1" }, {
												default: g(() => [n(f(e.title), 1)]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									})];
								}),
								_: 1
							}, o, s)), a("</div>"), a(y(p(G), { area: "AdminToolbar" }, null, o, s)), a(`</header><div class="${ee(p(x)("dashboard-layout-content overflow-auto", "h-[calc(100dvh-56px)]", "lg:max-w-[calc(100dvw-8px-var(--sidebar-width))]", "group-has-data-[collapsible=icon]/sidebar-wrapper:max-w-[calc(100dvw-var(--sidebar-width-icon))]", "p-5"))}"${s}>`), te(i.$slots, "default", {}, null, a, o, s), a("</div>");
							else return [r("header", { class: "flex h-14 shrink-0 items-center gap-2 border-b w-full px-4" }, [
								r(p(B)),
								r("div", { class: "flex-1" }, [r(p(T), null, {
									default: g(() => [r(p(D), null, {
										default: g(() => [r(p(E), null, {
											default: g(() => [r(p(O), { class: "line-clamp-1" }, {
												default: g(() => [n(f(e.title), 1)]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									})]),
									_: 1
								})]),
								r(p(G), { area: "AdminToolbar" })
							]), r("div", { class: p(x)("dashboard-layout-content overflow-auto", "h-[calc(100dvh-56px)]", "lg:max-w-[calc(100dvw-8px-var(--sidebar-width))]", "group-has-data-[collapsible=icon]/sidebar-wrapper:max-w-[calc(100dvw-var(--sidebar-width-icon))]", "p-5") }, [u(i.$slots, "default")], 2)];
						}),
						_: 3
					}, s, c));
					else return [r(p(j), {
						collapsible: "icon",
						variant: "sidebar"
					}, {
						default: g(() => [r(m, {
							to: "/admin",
							class: "hover:bg-sidebar-accent mb-4"
						}, {
							default: g(() => [r(p(F), { class: "border-b h-14 shrink-0 justify-center py-0" }, {
								default: g(() => [r("div", { class: "flex items-center gap-2 px-1 py-1.5 text-left text-sm justify-start" }, [r(q, {
									class: ["transition-all duration-300", p(x)("transition-all duration-300", p(t) ? "size-8" : "size-6 mx-auto")],
									"class-icon": p(x)("transition-all duration-300", p(t) ? "size-5" : "size-3")
								}, null, 8, ["class", "class-icon"]), _(r("span", { class: "font-medium transition-all duration-300 line-clamp-1" }, " admin ", 512), [[h, p(t)]])])]),
								_: 1
							})]),
							_: 1
						}), r(p(M), { class: p(x)(p(t) ? "gap-4" : "gap-0") }, {
							default: g(() => [r(Z, { open: p(t) }, null, 8, ["open"])]),
							_: 1
						}, 8, ["class"])]),
						_: 1
					}), r(p(I), null, {
						default: g(() => [r("header", { class: "flex h-14 shrink-0 items-center gap-2 border-b w-full px-4" }, [
							r(p(B)),
							r("div", { class: "flex-1" }, [r(p(T), null, {
								default: g(() => [r(p(D), null, {
									default: g(() => [r(p(E), null, {
										default: g(() => [r(p(O), { class: "line-clamp-1" }, {
											default: g(() => [n(f(e.title), 1)]),
											_: 1
										})]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							})]),
							r(p(G), { area: "AdminToolbar" })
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
var ue = Q;
export { ue as default };

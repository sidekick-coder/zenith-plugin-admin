import { createTextVNode as e, createVNode as t, defineComponent as n, mergeProps as r, ref as i, toDisplayString as a, unref as o, useSSRContext as s, withCtx as c } from "vue";
import { ssrInterpolate as l, ssrRenderAttrs as u, ssrRenderComponent as d } from "vue/server-renderer";
import { fetcher as f, toast as p, useForm as m } from "@sidekick-coder/zenith-kit/client";
import { Card as h, CardContent as g, CardFooter as _, FormTextField as v, FormTextarea as y, PageSubtitle as b, PageTitle as x, ZButton as S } from "@sidekick-coder/zenith-kit/components";
import { validator as C } from "@sidekick-coder/zenith-kit/shared";
import { useRoute as w, useRouter as T } from "vue-router";
// src/client/pages/plugins/installed/[pluginId]/update-git.vue?vue&type=script&setup=true&lang.ts
var E = /*@__PURE__*/ n({
	__name: "update-git",
	__ssrInlineRender: !0,
	setup(n) {
		let s = w(), E = T(), D = s.params.pluginId, O = i(!1), k = i(!1), A = C.create((e) => e.object({
			repository: e.string(),
			ssh_key_file: e.optional(e.string()),
			ssh_key: e.optional(e.string())
		})), { handleSubmit: j } = m(A);
		return j(async (e) => {
			k.value = !0;
			let [t] = await f.try(`/api/plugins/installed/${D}/update-git`, {
				method: "POST",
				data: e
			});
			t ? k.value = !1 : (await new Promise((e) => setTimeout(e, 800)), p.success($t("Plugin versions updated successfully")), E.push(`/admin/plugins/installed/${D}?tab=versions`));
		}), (n, i, s, f) => {
			i(`<form${u(r({ class: "space-y-4 py-2" }, f))}><div class="flex-1">`), i(d(o(x), null, {
				default: c((t, r, i, o) => {
					if (r) r(`${l(n.$t("Update plugin"))}`);
					else return [e(a(n.$t("Update plugin")), 1)];
				}),
				_: 1
			}, s)), i(d(o(b), null, {
				default: c((t, r, i, o) => {
					if (r) r(`${l(n.$t("Update plugin from git remote repository"))}`);
					else return [e(a(n.$t("Update plugin from git remote repository")), 1)];
				}),
				_: 1
			}, s)), i("</div>"), i(d(o(h), { loading: O.value }, {
				default: c((r, i, s, u) => {
					if (i) i(d(o(g), { class: "space-y-6" }, {
						default: c((e, r, i, a) => {
							if (r) r(d(o(v), {
								name: "repository",
								label: n.$t("Repository"),
								hint: n.$t("The git repository URL of the plugin")
							}, null, i, a)), r(d(o(v), {
								name: "ssh_key_file",
								hint: n.$t("Path to the SSH key file inside the machine"),
								label: n.$t("SSH Key File")
							}, null, i, a)), r(d(o(y), {
								name: "ssh_key",
								label: n.$t("SSH Key"),
								hint: n.$t("Paste the SSH key content here")
							}, null, i, a));
							else return [
								t(o(v), {
									name: "repository",
									label: n.$t("Repository"),
									hint: n.$t("The git repository URL of the plugin")
								}, null, 8, ["label", "hint"]),
								t(o(v), {
									name: "ssh_key_file",
									hint: n.$t("Path to the SSH key file inside the machine"),
									label: n.$t("SSH Key File")
								}, null, 8, ["hint", "label"]),
								t(o(y), {
									name: "ssh_key",
									label: n.$t("SSH Key"),
									hint: n.$t("Paste the SSH key content here")
								}, null, 8, ["label", "hint"])
							];
						}),
						_: 1
					}, s, u)), i(d(o(_), { class: "justify-end" }, {
						default: c((r, i, s, u) => {
							if (i) i(d(o(S), {
								type: "submit",
								loading: k.value
							}, {
								default: c((t, r, i, o) => {
									if (r) r(`${l(n.$t("Update"))}`);
									else return [e(a(n.$t("Update")), 1)];
								}),
								_: 1
							}, s, u));
							else return [t(o(S), {
								type: "submit",
								loading: k.value
							}, {
								default: c(() => [e(a(n.$t("Update")), 1)]),
								_: 1
							}, 8, ["loading"])];
						}),
						_: 1
					}, s, u));
					else return [t(o(g), { class: "space-y-6" }, {
						default: c(() => [
							t(o(v), {
								name: "repository",
								label: n.$t("Repository"),
								hint: n.$t("The git repository URL of the plugin")
							}, null, 8, ["label", "hint"]),
							t(o(v), {
								name: "ssh_key_file",
								hint: n.$t("Path to the SSH key file inside the machine"),
								label: n.$t("SSH Key File")
							}, null, 8, ["hint", "label"]),
							t(o(y), {
								name: "ssh_key",
								label: n.$t("SSH Key"),
								hint: n.$t("Paste the SSH key content here")
							}, null, 8, ["label", "hint"])
						]),
						_: 1
					}), t(o(_), { class: "justify-end" }, {
						default: c(() => [t(o(S), {
							type: "submit",
							loading: k.value
						}, {
							default: c(() => [e(a(n.$t("Update")), 1)]),
							_: 1
						}, 8, ["loading"])]),
						_: 1
					})];
				}),
				_: 1
			}, s)), i("</form>");
		};
	}
}), D = E.setup;
E.setup = (e, t) => {
	let n = s();
	return (n.modules ||= /* @__PURE__ */ new Set()).add("src/client/pages/plugins/installed/[pluginId]/update-git.vue"), D ? D(e, t) : void 0;
};
var O = E;
export { O as default };

import { createElementBlock as e, createElementVNode as t, createTextVNode as n, createVNode as r, defineComponent as i, openBlock as a, ref as o, toDisplayString as s, unref as c, withCtx as l, withModifiers as u } from "vue";
import { n as d, p as f, s as p, u as m } from "./index.es-tC0jsDCQ.mjs";
import { $ as h, M as g, N as _, W as v, nt as y, rt as b, s as x, x as S } from "./index.es-Dhz14QrF.mjs";
import { t as C } from "./shared-DIABEAiZ.mjs";
// src/client/pages/plugins/install-git.vue?vue&type=script&setup=true&lang.ts
var w = { class: "flex-1" }, T = /* @__PURE__ */ i({
	__name: "install-git",
	setup(i) {
		let T = o(!1), E = o(!1), D = C.create((e) => e.object({
			repository: e.string(),
			branch: e.string(),
			ssh_key_file: e.optional(e.string()),
			ssh_key: e.optional(e.string())
		})), { handleSubmit: O } = p(D), k = O(async (e) => {
			E.value = !0;
			let [t] = await d.try("/api/plugins/installed/install", {
				method: "POST",
				data: e
			});
			t ? E.value = !1 : (m.success($t("Installed successfully")), await new Promise((e) => setTimeout(e, 800)), f({ redirectTo: "/admin/plugins" }));
		});
		return (i, o) => (a(), e("form", {
			class: "space-y-4 py-2",
			onSubmit: o[0] ||= u((...e) => c(k) && c(k)(...e), ["prevent"])
		}, [t("div", w, [r(c(g), null, {
			default: l(() => [n(s(i.$t("Install plugin")), 1)]),
			_: 1
		}), r(c(y), null, {
			default: l(() => [n(s(i.$t("Instlal a new plugin")), 1)]),
			_: 1
		})]), r(c(S), { loading: T.value }, {
			default: l(() => [r(c(h), { class: "space-y-6" }, {
				default: l(() => [
					r(c(b), {
						name: "repository",
						label: i.$t("Repository"),
						hint: i.$t("The git repository URL of the plugin")
					}, null, 8, ["label", "hint"]),
					r(c(b), {
						name: "branch",
						label: i.$t("Branch"),
						hint: i.$t("The branch of the plugin repository, e.g. stable, beta, etc.")
					}, null, 8, ["label", "hint"]),
					r(c(b), {
						name: "ssh_key_file",
						hint: i.$t("Path to the SSH key file inside the machine"),
						label: i.$t("SSH Key File")
					}, null, 8, ["hint", "label"]),
					r(c(v), {
						name: "ssh_key",
						label: i.$t("SSH Key"),
						hint: i.$t("Paste the SSH key content here")
					}, null, 8, ["label", "hint"])
				]),
				_: 1
			}), r(c(x), { class: "justify-end" }, {
				default: l(() => [r(c(_), {
					type: "submit",
					loading: E.value
				}, {
					default: l(() => [n(s(i.$t("Install")), 1)]),
					_: 1
				}, 8, ["loading"])]),
				_: 1
			})]),
			_: 1
		}, 8, ["loading"])], 32));
	}
});
export { T as default };

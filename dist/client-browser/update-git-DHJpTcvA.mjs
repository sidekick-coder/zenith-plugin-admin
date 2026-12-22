import { createElementBlock as e, createElementVNode as t, createTextVNode as n, createVNode as r, defineComponent as i, openBlock as a, ref as o, toDisplayString as s, unref as c, withCtx as l, withModifiers as u } from "vue";
import { n as d, s as f, u as p } from "./index.es-Gq5Vs5Un.mjs";
import { $ as m, M as h, N as g, W as _, nt as v, rt as y, s as b, x } from "./index.es-B4ouj9tw.mjs";
import { t as S } from "./shared-DaItbAM8.mjs";
import { useRoute as C, useRouter as w } from "vue-router";
// src/client/pages/plugins/installed/[pluginId]/update-git.vue?vue&type=script&setup=true&lang.ts
var T = { class: "flex-1" }, E = /* @__PURE__ */ i({
	__name: "update-git",
	setup(i) {
		let E = C(), D = w(), O = E.params.pluginId, k = o(!1), A = o(!1), j = S.create((e) => e.object({
			repository: e.string(),
			ssh_key_file: e.optional(e.string()),
			ssh_key: e.optional(e.string())
		})), { handleSubmit: M } = f(j), N = M(async (e) => {
			A.value = !0;
			let [t] = await d.try(`/api/plugins/installed/${O}/update-git`, {
				method: "POST",
				data: e
			});
			t ? A.value = !1 : (await new Promise((e) => setTimeout(e, 800)), p.success($t("Plugin versions updated successfully")), D.push(`/admin/plugins/installed/${O}?tab=versions`));
		});
		return (i, o) => (a(), e("form", {
			class: "space-y-4 py-2",
			onSubmit: o[0] ||= u((...e) => c(N) && c(N)(...e), ["prevent"])
		}, [t("div", T, [r(c(h), null, {
			default: l(() => [n(s(i.$t("Update plugin")), 1)]),
			_: 1
		}), r(c(v), null, {
			default: l(() => [n(s(i.$t("Update plugin from git remote repository")), 1)]),
			_: 1
		})]), r(c(x), { loading: k.value }, {
			default: l(() => [r(c(m), { class: "space-y-6" }, {
				default: l(() => [
					r(c(y), {
						name: "repository",
						label: i.$t("Repository"),
						hint: i.$t("The git repository URL of the plugin")
					}, null, 8, ["label", "hint"]),
					r(c(y), {
						name: "ssh_key_file",
						hint: i.$t("Path to the SSH key file inside the machine"),
						label: i.$t("SSH Key File")
					}, null, 8, ["hint", "label"]),
					r(c(_), {
						name: "ssh_key",
						label: i.$t("SSH Key"),
						hint: i.$t("Paste the SSH key content here")
					}, null, 8, ["label", "hint"])
				]),
				_: 1
			}), r(c(b), { class: "justify-end" }, {
				default: l(() => [r(c(g), {
					type: "submit",
					loading: A.value
				}, {
					default: l(() => [n(s(i.$t("Update")), 1)]),
					_: 1
				}, 8, ["loading"])]),
				_: 1
			})]),
			_: 1
		}, 8, ["loading"])], 32));
	}
});
export { E as default };

import { f as e, g as t } from "./index.es-Gq5Vs5Un.mjs";
// src/client/events/routes.ts
var n = t("router:registered", ({ router: t }) => {
	t.addSource({
		files: /* #__PURE__ */ Object.assign({
			"../pages/errors/404.vue": () => import("./404-CqQdfTOT.mjs"),
			"../pages/errors/[custom].vue": () => import("./_custom_-DOBA-x9a.mjs"),
			"../pages/index.vue": () => import("./pages-rQbnNen9.mjs"),
			"../pages/marketplace/[pluginId].vue": () => import("./_pluginId_-D8vL1sw1.mjs"),
			"../pages/marketplace/index.vue": () => import("./marketplace-C378hXaS.mjs"),
			"../pages/migrations/index.vue": () => import("./migrations-CSlxJkst.mjs"),
			"../pages/plugins/install-bundle.vue": () => import("./install-bundle-BqmgjpR0.mjs"),
			"../pages/plugins/install-git.vue": () => import("./install-git-BUfmR07x.mjs"),
			"../pages/plugins/install.vue": () => import("./install-DhVQA9MY.mjs"),
			"../pages/plugins/installed/[pluginId]/index.vue": () => import("./_pluginId_-DG_Xk-pO.mjs"),
			"../pages/plugins/installed/[pluginId]/update-bundle.vue": () => import("./update-bundle-D5LrX_IB.mjs"),
			"../pages/plugins/installed/[pluginId]/update-git.vue": () => import("./update-git-CDIiUIq5.mjs"),
			"../pages/plugins/installed/[pluginId]/update.vue": () => import("./update-CJaLEL-s.mjs"),
			"../pages/plugins/installed/index.vue": () => import("./installed-PLcAUiNl.mjs"),
			"../pages/seeders/index.vue": () => import("./seeders-BY-yBYBp.mjs"),
			"../pages/system/settings.vue": () => import("./settings-DC4IG30O.mjs")
		}),
		strip: ["pages"],
		prefix: "/admin",
		layout: "admin",
		guard: [e("auth:required"), e("authorize", {
			action: "access",
			subject: "AdminDashboard"
		})]
	}), t.addRoute({
		path: "/admin/:pathMatch(.*)*",
		component: () => import("./404-CqQdfTOT.mjs"),
		meta: { layout: "admin" }
	});
});
export { n as default };

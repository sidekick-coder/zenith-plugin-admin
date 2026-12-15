import { m as e, r as t } from "./index.es-BfV3zMXB.mjs";
// src/client/events/routes.ts
var n = t("router:registered", ({ router: t }) => {
	t.addSource({
		files: /* #__PURE__ */ Object.assign({
			"../pages/errors/404.vue": () => import("./404-Bjcs1qLV.mjs"),
			"../pages/errors/[custom].vue": () => import("./_custom_-DV6o-3xh.mjs"),
			"../pages/index.vue": () => import("./pages-BU8lASuP.mjs"),
			"../pages/migrations/index.vue": () => import("./migrations-CpFCBk5c.mjs"),
			"../pages/plugins/install-bundle.vue": () => import("./install-bundle-BF0PXTfC.mjs"),
			"../pages/plugins/install-git.vue": () => import("./install-git-Dv8OQzk4.mjs"),
			"../pages/plugins/install.vue": () => import("./install-CTD2j-V3.mjs"),
			"../pages/plugins/installed/[pluginId]/index.vue": () => import("./_pluginId_-CB6Vur9y.mjs"),
			"../pages/plugins/installed/[pluginId]/update-bundle.vue": () => import("./update-bundle-D_woByVG.mjs"),
			"../pages/plugins/installed/[pluginId]/update-git.vue": () => import("./update-git-B1MkiC5E.mjs"),
			"../pages/plugins/installed/[pluginId]/update.vue": () => import("./update-CebJ3bY6.mjs"),
			"../pages/plugins/installed/index.vue": () => import("./installed-Bkc9tQaL.mjs"),
			"../pages/plugins/marketplace/[pluginId].vue": () => import("./_pluginId_-C-rnGSOw.mjs"),
			"../pages/plugins/marketplace.vue": () => import("./marketplace-G5Oudv5j.mjs"),
			"../pages/seeders/index.vue": () => import("./seeders-B_ScTbuE.mjs")
		}),
		strip: ["pages"],
		prefix: "/admin",
		layout: "admin",
		guard: [e("auth:required"), e("authorize", {
			action: "access",
			subject: "AdminDashboard"
		})]
	}), t.vueRouter.addRoute({
		path: "/admin/:pathMatch(.*)*",
		component: () => import("./404-Bjcs1qLV.mjs"),
		meta: { layout: "admin" }
	});
});
export { n as default };

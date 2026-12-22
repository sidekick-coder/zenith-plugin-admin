import { f as e, g as t } from "./index.es-tC0jsDCQ.mjs";
// src/client/events/routes.ts
var n = t("router:registered", ({ router: t }) => {
	t.addSource({
		files: /* #__PURE__ */ Object.assign({
			"../pages/errors/404.vue": () => import("./404-Djkf08oq.mjs"),
			"../pages/errors/[custom].vue": () => import("./_custom_-PvbxO0pq.mjs"),
			"../pages/index.vue": () => import("./pages-BRJP4U4Y.mjs"),
			"../pages/marketplace/[pluginId].vue": () => import("./_pluginId_-BjRzMZiM.mjs"),
			"../pages/marketplace/index.vue": () => import("./marketplace-JR5-gBF4.mjs"),
			"../pages/migrations/index.vue": () => import("./migrations-Bji4ZyDG.mjs"),
			"../pages/plugins/install-bundle.vue": () => import("./install-bundle-DW-ohchJ.mjs"),
			"../pages/plugins/install-git.vue": () => import("./install-git-BKU71uqn.mjs"),
			"../pages/plugins/install.vue": () => import("./install-REUYCTOi.mjs"),
			"../pages/plugins/installed/[pluginId]/index.vue": () => import("./_pluginId_-DDfk0-U6.mjs"),
			"../pages/plugins/installed/[pluginId]/update-bundle.vue": () => import("./update-bundle-PjLEhzw_.mjs"),
			"../pages/plugins/installed/[pluginId]/update-git.vue": () => import("./update-git-CPIyd9Hc.mjs"),
			"../pages/plugins/installed/[pluginId]/update.vue": () => import("./update-BAkz1ufX.mjs"),
			"../pages/plugins/installed/index.vue": () => import("./installed-CfzQyHke.mjs"),
			"../pages/seeders/index.vue": () => import("./seeders-Bn8izRvI.mjs"),
			"../pages/system/settings.vue": () => import("./settings-Da12tzlI.mjs")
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
		component: () => import("./404-Djkf08oq.mjs"),
		meta: { layout: "admin" }
	});
});
export { n as default };

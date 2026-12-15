import { defineListener as e, guard as t } from "@sidekick-coder/zenith-kit/client";
// src/client/events/routes.ts
var n = e("router:registered", ({ router: e }) => {
	e.addSource({
		files: /* #__PURE__ */ Object.assign({
			"../pages/errors/404.vue": () => import("./404-THQzEjqR.mjs"),
			"../pages/errors/[custom].vue": () => import("./_custom_-CMaC9hMB.mjs"),
			"../pages/index.vue": () => import("./pages-BuwPncS_.mjs"),
			"../pages/migrations/index.vue": () => import("./migrations-C19YoS1f.mjs"),
			"../pages/plugins/install-bundle.vue": () => import("./install-bundle-BNTjaFM4.mjs"),
			"../pages/plugins/install-git.vue": () => import("./install-git-B6H7iBC7.mjs"),
			"../pages/plugins/install.vue": () => import("./install-BE2jyC2O.mjs"),
			"../pages/plugins/installed/[pluginId]/index.vue": () => import("./_pluginId_-Bg1EH8LW.mjs"),
			"../pages/plugins/installed/[pluginId]/update-bundle.vue": () => import("./update-bundle-CvbN-Qjb.mjs"),
			"../pages/plugins/installed/[pluginId]/update-git.vue": () => import("./update-git-BxbIUb2u.mjs"),
			"../pages/plugins/installed/[pluginId]/update.vue": () => import("./update-CcmK6d1B.mjs"),
			"../pages/plugins/installed/index.vue": () => import("./installed-C1Hjw-NK.mjs"),
			"../pages/plugins/marketplace/[pluginId].vue": () => import("./_pluginId_-dD320faC.mjs"),
			"../pages/plugins/marketplace.vue": () => import("./marketplace-zPJ71Idd.mjs"),
			"../pages/seeders/index.vue": () => import("./seeders-BYhKdog6.mjs")
		}),
		strip: ["pages"],
		prefix: "/admin",
		layout: "admin",
		guard: [t("auth:required"), t("authorize", {
			action: "access",
			subject: "AdminDashboard"
		})]
	}), e.vueRouter.addRoute({
		path: "/admin/:pathMatch(.*)*",
		component: () => import("./404-THQzEjqR.mjs"),
		meta: { layout: "admin" }
	});
});
export { n as default };

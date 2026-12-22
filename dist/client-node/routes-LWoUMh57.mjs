import { defineListener as e, guard as t } from "@sidekick-coder/zenith-kit/client";
// src/client/events/routes.ts
var n = e("router:registered", ({ router: e }) => {
	e.addSource({
		files: /* #__PURE__ */ Object.assign({
			"../pages/errors/404.vue": () => import("./404-THQzEjqR.mjs"),
			"../pages/errors/[custom].vue": () => import("./_custom_-CMaC9hMB.mjs"),
			"../pages/index.vue": () => import("./pages-BuwPncS_.mjs"),
			"../pages/marketplace/[pluginId].vue": () => import("./_pluginId_-DR4BMvnI.mjs"),
			"../pages/marketplace/index.vue": () => import("./marketplace-yyKaJQ1k.mjs"),
			"../pages/migrations/index.vue": () => import("./migrations-C19YoS1f.mjs"),
			"../pages/plugins/install-bundle.vue": () => import("./install-bundle-Bf4ncckh.mjs"),
			"../pages/plugins/install-git.vue": () => import("./install-git-CrDNWWR9.mjs"),
			"../pages/plugins/install.vue": () => import("./install-BE2jyC2O.mjs"),
			"../pages/plugins/installed/[pluginId]/index.vue": () => import("./_pluginId_-DbBkW8mI.mjs"),
			"../pages/plugins/installed/[pluginId]/update-bundle.vue": () => import("./update-bundle-HUfYl2pr.mjs"),
			"../pages/plugins/installed/[pluginId]/update-git.vue": () => import("./update-git-SGuxONz7.mjs"),
			"../pages/plugins/installed/[pluginId]/update.vue": () => import("./update-BA9D1Jdj.mjs"),
			"../pages/plugins/installed/index.vue": () => import("./installed-DCyhuDOd.mjs"),
			"../pages/seeders/index.vue": () => import("./seeders-BYhKdog6.mjs"),
			"../pages/system/settings.vue": () => import("./settings-0qD-mnjB.mjs")
		}),
		strip: ["pages"],
		prefix: "/admin",
		layout: "admin",
		guard: [t("auth:required"), t("authorize", {
			action: "access",
			subject: "AdminDashboard"
		})]
	}), e.addRoute({
		path: "/admin/:pathMatch(.*)*",
		component: () => import("./404-THQzEjqR.mjs"),
		meta: { layout: "admin" }
	});
});
export { n as default };

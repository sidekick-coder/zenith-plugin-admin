import { defineListener as e } from "@sidekick-coder/zenith-kit/client";
// src/client/events/menuItems.ts
var t = e("admin:registered", ({ admin: e }) => {
	e.menu.addGroup({
		id: "plugins",
		label: "Plugins"
	}), e.menu.add({
		label: "Installed",
		icon: "Puzzle",
		to: "/admin/plugins/installed",
		group: "plugins"
	}), e.menu.add({
		label: "Marketplace",
		icon: "ShoppingCart",
		to: "/admin/marketplace",
		group: "plugins"
	}), e.menu.addGroup({
		id: "database",
		label: "Database"
	}), e.menu.add({
		label: "Migrations",
		icon: "Database",
		to: "/admin/migrations",
		group: "database"
	}), e.menu.add({
		label: "Seeds",
		icon: "sprout",
		to: "/admin/seeders",
		group: "database"
	}), e.menu.addGroup({
		id: "system",
		label: "System"
	}), e.menu.add({
		label: "Settings",
		icon: "Settings",
		to: "/admin/system/settings",
		group: "system"
	});
});
export { t as default };

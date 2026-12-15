import { r as e } from "./index.es-BfV3zMXB.mjs";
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
		to: "/admin/plugins/marketplace",
		group: "plugins"
	});
});
export { t as default };

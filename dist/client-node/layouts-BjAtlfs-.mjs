import { defineListener as e } from "@sidekick-coder/zenith-kit/client";
// src/client/events/layouts.ts
var t = e("layout:registered", ({ layout: e }) => {
	e.add({
		id: "admin",
		component: () => import("./AdminLayout-Dyc1GfC8.mjs")
	});
});
export { t as default };

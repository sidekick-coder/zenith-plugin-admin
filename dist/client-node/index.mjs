import { emmitter as e } from "@sidekick-coder/zenith-kit/client";
import { definePlugin as t } from "@sidekick-coder/zenith-kit/shared";
// src/client/index.ts
var n = t(async () => {
	await e.addSource({
		id: "starter",
		files: /* #__PURE__ */ Object.assign({
			"./events/layouts.ts": () => import("./layouts-DWTvin5r.mjs"),
			"./events/menuItems.ts": () => import("./menuItems-DCRvW1MX.mjs"),
			"./events/routes.ts": () => import("./routes-CvMVGw99.mjs"),
			"./events/service.ts": () => import("./service-BfqsMm-3.mjs")
		})
	});
});
export { n as default };

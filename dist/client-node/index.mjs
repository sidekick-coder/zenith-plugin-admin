import { emmitter as e } from "@sidekick-coder/zenith-kit/client";
import { definePlugin as t } from "@sidekick-coder/zenith-kit/shared";
// src/client/index.ts
var n = t(async () => {
	await e.addSource({
		id: "starter",
		files: /* #__PURE__ */ Object.assign({
			"./events/components.ts": () => import("./components-CoTTCzSX.mjs"),
			"./events/layouts.ts": () => import("./layouts-CLb9rkC_.mjs"),
			"./events/menuItems.ts": () => import("./menuItems-BEuGeVgM.mjs"),
			"./events/routes.ts": () => import("./routes-BthsOew7.mjs"),
			"./events/service.ts": () => import("./service-BfqsMm-3.mjs")
		})
	});
});
export { n as default };

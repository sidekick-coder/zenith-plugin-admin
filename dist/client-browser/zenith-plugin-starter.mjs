import { s as e } from "./index.es-BfV3zMXB.mjs";
import "./shared-CP0BvStV.mjs";
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/definePlugin.mjs
function t(e) {
	let t = null;
	if (typeof e == "function" && (t = { load: e }), typeof e == "object" && (t = e), !t) throw Error("Invalid plugin definition. Must be a function or an object with a load method.");
	return t;
}
// src/client/index.ts
var n = t(async () => {
	await e.addSource({
		id: "starter",
		files: /* #__PURE__ */ Object.assign({
			"./events/layouts.ts": () => import("./layouts-CdpfwciJ.mjs"),
			"./events/menuItems.ts": () => import("./menuItems-BcXqaI_c.mjs"),
			"./events/routes.ts": () => import("./routes-DTKCS_m0.mjs"),
			"./events/service.ts": () => import("./service-DvuP5dW-.mjs")
		})
	});
});
export { n as default };

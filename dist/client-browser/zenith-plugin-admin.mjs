import { r as e } from "./index.es-tC0jsDCQ.mjs";
import "./shared-DIABEAiZ.mjs";
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/definePlugin.js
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
			"./events/layouts.ts": () => import("./layouts-baYdD1jz.mjs"),
			"./events/menuItems.ts": () => import("./menuItems-Cab4NpH_.mjs"),
			"./events/routes.ts": () => import("./routes-BBTb31Tt.mjs"),
			"./events/service.ts": () => import("./service-DfX2FEJf.mjs")
		})
	});
});
export { n as default };

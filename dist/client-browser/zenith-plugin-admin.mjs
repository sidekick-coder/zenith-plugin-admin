import { r as e } from "./index.es-Gq5Vs5Un.mjs";
import "./shared-DaItbAM8.mjs";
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
			"./events/components.ts": () => import("./components-BmsBNaEx.mjs"),
			"./events/layouts.ts": () => import("./layouts-eNVry6kf.mjs"),
			"./events/menuItems.ts": () => import("./menuItems-Jk7u92mv.mjs"),
			"./events/routes.ts": () => import("./routes-DewKxJIx.mjs"),
			"./events/service.ts": () => import("./service-Bya1LqVR.mjs")
		})
	});
});
export { n as default };

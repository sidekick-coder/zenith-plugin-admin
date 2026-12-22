import { c as e, g as t, i as n, l as r, r as i } from "./index.es-Gq5Vs5Un.mjs";
import "./shared-DaItbAM8.mjs";
import { t as a } from "./AdminService-BnenS6db.mjs";
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/firstDefined.js
function o(...e) {
	for (let t of e) if (t !== void 0) return t;
}
// src/client/events/service.ts
var s = t("plugins:loaded", async () => {
	let t = new a({ logger: e.child({
		label: "admin",
		level: o(r.get("app.log_level"), r.get("admin.log_level"), "info")
	}) });
	n.set(a, t), await i.emitAndWait("admin:registered", { admin: t });
});
export { s as default };

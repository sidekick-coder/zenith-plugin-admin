import { l as e, p as t, r as n, s as r, t as i } from "./index.es-BfV3zMXB.mjs";
import "./shared-CP0BvStV.mjs";
import { t as a } from "./AdminService-CFj2wcyc.mjs";
// node_modules/@sidekick-coder/zenith-kit/dist/shared/utils/firstDefined.mjs
function o(...e) {
	for (let t of e) if (t !== void 0) return t;
}
// src/client/events/service.ts
var s = n("plugins:loaded", async () => {
	let n = new a({ logger: t.child({
		label: "admin",
		level: o(e.get("app.log_level"), e.get("admin.log_level"), "info")
	}) });
	i.set(a, n), await r.emitAndWait("admin:registered", { admin: n });
});
export { s as default };

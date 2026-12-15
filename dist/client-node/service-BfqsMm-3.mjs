import { config as e, container as t, defineListener as n, emmitter as r, logger as i } from "@sidekick-coder/zenith-kit/client";
import { firstDefined as a } from "@sidekick-coder/zenith-kit/shared";
import { t as o } from "./AdminService-BkqLVp-J.mjs";
// src/client/events/service.ts
var s = n("plugins:loaded", async () => {
	let n = new o({ logger: i.child({
		label: "admin",
		level: a(e.get("app.log_level"), e.get("admin.log_level"), "info")
	}) });
	t.set(o, n), await r.emitAndWait("admin:registered", { admin: n });
});
export { s as default };

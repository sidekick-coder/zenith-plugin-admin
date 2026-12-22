import { defineListener as e } from "@sidekick-coder/zenith-kit/client";
import { defineAsyncComponent as t } from "vue";
// src/client/events/components.ts
var n = e("services:registered", ({ services: e }) => {
	e.components.register({
		id: "HelloBtn",
		area: "hello.buttons",
		component: t(() => import("./HelloBtn-CJeE3Ro_.mjs"))
	});
});
export { n as default };

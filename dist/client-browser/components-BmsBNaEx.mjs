import { g as e } from "./index.es-Gq5Vs5Un.mjs";
import { defineAsyncComponent as t } from "vue";
// src/client/events/components.ts
var n = e("services:registered", ({ services: e }) => {
	e.components.register({
		id: "HelloBtn",
		area: "hello.buttons",
		component: t(() => import("./HelloBtn-BhRpMp7q.mjs"))
	});
});
export { n as default };

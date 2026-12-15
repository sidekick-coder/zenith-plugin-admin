import { LoggerService as e, createId as t } from "@sidekick-coder/zenith-kit/shared";
// src/client/services/MenuService.ts
var n = class {
	items = [];
	groups = [];
	add(e) {
		this.items.push({
			id: e.id || t(),
			label: e.label || "No Label",
			order: e.order || this.items.length + 1,
			icon: e.icon || "Box",
			to: e.to,
			target: e.target,
			group: e.group
		});
	}
	addGroup(e) {
		this.groups.push({
			id: e.id || t(),
			label: e.label || "No Label",
			order: e.order || this.groups.length + 1
		});
	}
	mount() {
		let e = [];
		for (let t of this.groups) {
			let n = this.items.filter((e) => e.group === t.id);
			n.sort((e, t) => (e.order || 0) - (t.order || 0)), e.push({
				id: t.id,
				label: t.label,
				order: t.order,
				items: n
			});
		}
		return e.sort((e, t) => (e.order || 0) - (t.order || 0)), e;
	}
}, r = class {
	static __container_key = "AdminService";
	menu;
	logger;
	constructor(t = {}) {
		this.menu = new n(), this.logger = t.logger || new e();
	}
};
export { r as t };

import { i as e, r as t } from "./shared-CP0BvStV.mjs";
// src/client/services/MenuService.ts
var n = class {
	items = [];
	groups = [];
	add(t) {
		this.items.push({
			id: t.id || e(),
			label: t.label || "No Label",
			order: t.order || this.items.length + 1,
			icon: t.icon || "Box",
			to: t.to,
			target: t.target,
			group: t.group
		});
	}
	addGroup(t) {
		this.groups.push({
			id: t.id || e(),
			label: t.label || "No Label",
			order: t.order || this.groups.length + 1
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
	constructor(e = {}) {
		this.menu = new n(), this.logger = e.logger || new t();
	}
};
export { r as t };

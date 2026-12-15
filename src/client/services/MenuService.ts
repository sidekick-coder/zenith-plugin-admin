import { createId } from '@sidekick-coder/zenith-kit/shared'

export interface MenuItem {
    id: string
    label: string
    order: number
    icon?: string
    to?: string
    target?: string
    group?: string
}

export interface MenuGroup {
    id: string
    label: string
    order: number
}

export interface MenuGroupMounted extends MenuGroup  {
  items: MenuItem[]
}

export default class MenuService {
    public items: MenuItem[] = []
    public groups: MenuGroup[] = []

    public add(item: Partial<MenuItem>) {
        this.items.push({
            id: item.id || createId(),
            label: item.label || 'No Label',
            order: item.order || this.items.length + 1,
            icon: item.icon || 'Box',
            to: item.to,
            target: item.target,
            group: item.group,
        })
    }

    public addGroup(group: Partial<MenuGroup>) {
        this.groups.push({
            id: group.id || createId(),
            label: group.label || 'No Label',
            order: group.order || this.groups.length + 1,
        })
    }

    public mount() {
        const groups: MenuGroupMounted[] = []

        for (const group of this.groups) {
            const items = this.items.filter(item => item.group === group.id)

            items.sort((a, b) => (a.order || 0) - (b.order || 0))

            groups.push({
                id: group.id,
                label: group.label,
                order: group.order,
                items,
            })
        }

        groups.sort((a, b) => (a.order || 0) - (b.order || 0))

        return groups
    }
}

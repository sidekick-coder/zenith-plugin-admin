import { defineListener } from '@sidekick-coder/zenith-kit/client'

export default defineListener('admin:registered', ({ admin }) => {
    admin.menu.addGroup({
        id: 'plugins',
        label: 'Plugins',
    })

    admin.menu.add({
        label: 'Installed',
        icon: 'Puzzle',
        to: '/admin/plugins/installed',
        group: 'plugins',
    })

    admin.menu.add({
        label: 'Marketplace',
        icon: 'ShoppingCart',
        to: '/admin/marketplace',
        group: 'plugins',
    })

    admin.menu.addGroup({
        id: 'database',
        label: 'Database',
    })

    admin.menu.add({
        label: 'Migrations',
        icon: 'Database',
        to: '/admin/migrations',
        group: 'database',
    })

    admin.menu.add({
        label: 'Seeds',
        icon: 'sprout',
        to: '/admin/seeders',
        group: 'database',
    })

    admin.menu.addGroup({
        id: 'system',
        label: 'System',
    })

    admin.menu.add({
        label: 'Settings',
        icon: 'Settings',
        to: '/admin/system/settings',
        group: 'system',
    })

})

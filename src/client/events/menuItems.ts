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
        to: '/admin/plugins/marketplace',
        group: 'plugins',
    })

})

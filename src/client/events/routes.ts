import { guard, defineListener } from '@sidekick-coder/zenith-kit/client'

export default defineListener('router:registered', ({ router }) => {
    router.addSource({
        files: import.meta.glob('../pages/**/*.vue'),
        strip: ['pages'],
        prefix: '/admin',
        layout: 'admin',
        guard: [
            guard('auth:required'),
            guard('authorize', {
                action: 'access',
                subject: 'AdminDashboard',
            })
        ],
    })

    router.vueRouter.addRoute({
        path: '/admin/:pathMatch(.*)*',
        component: () => import('../pages/errors/404.vue'),
        meta: { layout: 'admin', },
    })

})

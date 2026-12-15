import { config, container, defineListener, emmitter, logger } from '@sidekick-coder/zenith-kit/client'
import { firstDefined } from '@sidekick-coder/zenith-kit/shared'
import AdminService from '#client/services/AdminService.js'

export default defineListener('plugins:loaded', async () => {
    const admin = new AdminService({
        logger: logger.child({
            label: 'admin',
            level: firstDefined(
                config.get('app.log_level'),
                config.get('admin.log_level'),
                'info',
            )
        })
    })

    container.set(AdminService, admin)

    await emmitter.emitAndWait('admin:registered', { admin })
})

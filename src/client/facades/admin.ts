import { container } from '@sidekick-coder/zenith-kit/client'
import AdminService from '#client/services/AdminService.js'

const admin = container.proxy(AdminService)

export default admin

import { LoggerService } from '@sidekick-coder/zenith-kit/shared'
import MenuService from './MenuService'

export interface AdminServiceOptions {
    logger?: LoggerService
}

export default class AdminService {
    public static __container_key = 'AdminService'

    public menu: MenuService
    public logger: LoggerService

    constructor(options: AdminServiceOptions = {}) {
        this.menu = new MenuService()

        this.logger = options.logger || new LoggerService()
    }
}

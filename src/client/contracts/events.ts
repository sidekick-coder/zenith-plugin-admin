import AdminService from '#client/services/AdminService.js'

export interface AdminEvents {
    'admin:registered': {
        admin: AdminService
    }
}

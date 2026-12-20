import { defineSystem } from '@sidekick-coder/zenith-plugin-design/shared'

export default defineSystem({
    id: 'admin',
    name: 'Admin',
    tokens: { 
        'admin-font-sans': 'literal:Arial, sans-serif',

        'admin-background': 'ref:background',
        'admin-foreground': 'ref:foreground',

        'admin-card': 'ref:raised',
        'admin-card-foreground': 'ref:raised-foreground',

        'admin-popover': 'ref:sunken',
        'admin-popover-foreground': 'ref:sunken-foreground',

        'admin-primary': 'ref:primary',
        'admin-primary-foreground': 'ref:primary-foreground',

        'admin-secondary': 'ref:secondary',
        'admin-secondary-foreground': 'ref:secondary-foreground',

        'admin-muted': 'ref:muted',
        'admin-muted-foreground': 'ref:muted-foreground',

        'admin-accent': 'ref:accent',
        'admin-accent-foreground': 'ref:accent-foreground',

        'admin-destructive': 'ref:danger',
        'admin-destructive-foreground': 'ref:danger-foreground',

        'admin-border': 'ref:border',
        'admin-input': 'ref:input',
        'admin-ring': 'ref:ring',
        'admin-radius': 'literal:0.625rem',

        'admin-sidebar': 'ref:sunken',
        'admin-sidebar-foreground': 'ref:sunken-foreground',

        'admin-sidebar-primary': 'ref:primary',
        'admin-sidebar-primary-foreground': 'ref:primary-foreground',

        'admin-sidebar-accent': 'ref:accent',
        'admin-sidebar-accent-foreground': 'ref:accent-foreground',

        'admin-sidebar-border': 'ref:border',
        'admin-sidebar-ring': 'ref:ring',
    }
})

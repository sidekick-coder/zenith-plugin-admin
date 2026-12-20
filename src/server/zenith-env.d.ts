import type { DesignEvents } from '@sidekick/zenith-plugin-design/server'

declare module '@sidekick-coder/zenith-kit/server' {
    interface EventContract extends DesignEvents {

    }
}

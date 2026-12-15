import { AdminEvents } from './contracts/events'

export {}

declare module '@sidekick-coder/zenith-kit/client' {
    interface EventContract extends AdminEvents {

    }
}

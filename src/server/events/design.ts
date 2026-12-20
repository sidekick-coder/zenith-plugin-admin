import { defineListener } from '@sidekick-coder/zenith-kit/server'
import designSystem from '#server/misc/designSystem.ts'

export default defineListener('design:registered', ({ design }) => {
    design.systems.add(designSystem)
})

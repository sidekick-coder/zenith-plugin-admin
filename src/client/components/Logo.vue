<script setup lang="ts">
import { cn } from '@sidekick-coder/zenith-kit/client'
import LogoIcon from './LogoIcon.vue'

const props = defineProps({
    class: {
        type: String,
        default: '',
    },
    classIcon: {
        type: String,
        default: '',
    },
})
</script>

<template>
    <div
        :class="cn('flex shrink-0 aspect-square size-8 items-center justify-center rounded-md bg-primary text-primary-foreground', props.class)"
    >
        <LogoIcon
            :class="cn('size-5', props.classIcon)"
        />
    </div>
</template>

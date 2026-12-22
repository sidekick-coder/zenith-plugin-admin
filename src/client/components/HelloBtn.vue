<script setup lang="ts">
import { ZBtn, ZIcon } from '@sidekick-coder/zenith-kit/components'
</script>
<template>
    <div class="flex flex-wrap gap-3 justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
        <div class="group transform transition-all duration-300 hover:scale-105 hover:-translate-y-1">
            <z-btn
                class="shadow-lg hover:shadow-xl transition-all duration-300"
                to="/admin"
            >
                <z-icon
                    class="mr-2"
                    name="layout-dashboard"
                />
                {{ $t('Dashboard') }}
            </z-btn>
        </div>
    </div>
</template>

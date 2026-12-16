<script setup lang="ts">
import { ref } from 'vue'
import { fetcher, waitForServer } from '@sidekick-coder/zenith-kit/client'
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
    PageSubtitle,
    PageTitle,
    ZAlertButton as AlertButton,
} from '@sidekick-coder/zenith-kit/components'

const restarting = ref(false)

async function restart() {
    restarting.value = true

    const [error] = await fetcher.try('/api/server/restart', { method: 'POST', })

    if (error) {
        restarting.value = false
        return
    }

    waitForServer({ redirectTo: window.location.href })
}
</script>

<template>
    <div class="space-y-6">
        <div>
            <PageTitle>
                {{ $t('Settings') }}
            </PageTitle>
            <PageSubtitle>
                {{ $t('Manage system settings') }}
            </PageSubtitle>
        </div>

        <Card>
            <CardHeader class="flex flex-row items-center justify-between gap-4">
                <div>
                    <CardTitle>
                        {{ $t('Restart server') }}
                    </CardTitle>
                    <CardDescription>
                        {{ $t('Restart the server to apply system changes.') }}
                    </CardDescription>
                </div>
                <AlertButton
                    :loading="restarting"
                    :disabled="restarting"
                    :description="$t('The server will be temporarily unavailable while it restarts.')"
                    variant="destructive"
                    @confirm="restart"
                >
                    {{ $t('Restart') }}
                </AlertButton>
            </CardHeader>
        </Card>
    </div>
</template>

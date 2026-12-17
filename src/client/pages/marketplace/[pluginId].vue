<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { waitForServer } from '@sidekick-coder/zenith-kit/client'
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    PageSubtitle,
    PageTitle,
    Skeleton,
    ZButton,
    ZIcon as Icon,
} from '@sidekick-coder/zenith-kit/components'
import { fetcher, toast } from '@sidekick-coder/zenith-kit/client'

interface MarketplaceItem {
    repository: string
    branch: string
    hash?: string
    version?: string
    name?: string
    description?: string
    repository_name?: string
    readme_html?: string
    zenithConfig?: unknown
    error?: string
}

const route = useRoute()
const pluginId = computed(() => route.params.pluginId as string)
const item = ref<MarketplaceItem>()
const loading = ref(true)
const installing = ref(false)

async function load() {
    const [error, response] = await fetcher.try<MarketplaceItem>(
        `/api/plugins/marketplace/${encodeURIComponent(pluginId.value)}`
    )

    loading.value = false

    if (error) {
        return
    }

    item.value = response
}

async function install() {
    if (!item.value) {
        return
    }

    installing.value = true

    const [error] = await fetcher.try('/api/plugins/installed/install', {
        method: 'POST',
        data: {
            repository: item.value.repository,
            branch: item.value.branch,
        },
    })

    if (error) {
        installing.value = false
        return
    }

    toast.success($t('Installed successfully'))

    await new Promise(resolve => setTimeout(resolve, 800))

    waitForServer({ redirectTo: '/admin/plugins' })
}

onMounted(load)
</script>

<template>
    <div
        v-if="loading"
        class="space-y-4"
    >
        <Skeleton class="h-28 w-full" />
        <Skeleton class="h-96 w-full" />
    </div>

    <div
        v-else-if="item"
        class="space-y-6"
    >
        <div class="flex items-start justify-between gap-4">
            <div class="min-w-0">
                <PageTitle>{{ item.name || item.repository_name || item.repository }}</PageTitle>
                <PageSubtitle>{{ item.description || $t('No description available') }}</PageSubtitle>
            </div>
            <div class="flex shrink-0 gap-2">
                <ZButton
                    :loading="installing"
                    :disabled="Boolean(item.error)"
                    @click="install"
                >
                    <Icon name="Download" />
                    {{ $t('Install') }}
                </ZButton>
            </div>
        </div>

        <div class="grid gap-6 lg:grid-cols-[24rem_minmax(0,1fr)]">
            <Card>
                <CardHeader>
                    <CardTitle>{{ $t('Plugin details') }}</CardTitle>
                </CardHeader>
                <CardContent class="space-y-5 text-sm">
                    <a
                        :href="item.repository"
                        target="_blank"
                        rel="noreferrer"
                        class="flex items-center gap-2 rounded-md border px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                        <Icon
                            name="Github"
                            class="size-4 shrink-0"
                        />
                        <span class="truncate">{{ item.repository_name || item.repository }}</span>
                        <Icon
                            name="ExternalLink"
                            class="ml-auto size-3.5 shrink-0"
                        />
                    </a>
                    <dl class="space-y-4">
                        <div>
                            <dt class="text-xs text-muted-foreground">
                                {{ $t('Version') }}
                            </dt>
                            <dd class="mt-1">
                                <span
                                    v-if="item.version"
                                    :title="item.version"
                                    class="cursor-help font-mono text-xs font-medium"
                                >
                                    {{ item.version.slice(0, 7) }}
                                </span>
                                <span v-else>-</span>
                            </dd>
                        </div>
                    </dl>
                    <div
                        v-if="item.error"
                        class="rounded-md border border-destructive/20 bg-destructive/5 p-3 text-xs leading-relaxed text-destructive"
                    >
                        {{ item.error }}
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>{{ $t('README') }}</CardTitle>
                </CardHeader>
                <CardContent>
                    <div class="bg-muted rounded-md p-4 text-sm leading-relaxed">
                        <div
                            v-if="item.readme"
                            class="whitespace-pre-line"
                            v-html="item.readme"
                        />
                        <p
                            v-else
                            class="text-sm text-muted-foreground"
                        >
                            {{ $t('No README available') }}
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
</template>

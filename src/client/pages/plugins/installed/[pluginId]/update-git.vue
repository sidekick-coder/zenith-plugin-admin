<script lang="ts" setup>
import { useForm, toast, fetcher } from '@sidekick-coder/zenith-kit/client'
import { ref } from 'vue'

import {
    Card,
    CardContent,
    CardFooter,
    FormTextField,
    FormTextarea,
    PageSubtitle,
    PageTitle,
    ZButton,
} from '@sidekick-coder/zenith-kit/components'

import { validator } from '@sidekick-coder/zenith-kit/shared'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const pluginId = route.params.pluginId as string

const loading = ref(false)
const saving = ref(false)

const schema = validator.create(v => v.object({
    repository: v.string(),
    ssh_key_file: v.optional(v.string()),
    ssh_key: v.optional(v.string()),
}))

const { handleSubmit } = useForm(schema)

const onSubmit = handleSubmit(async (payload) => {
    saving.value = true

    const [error] = await fetcher.try(`/api/plugins/installed/${pluginId}/update-git`, {
        method: 'POST',
        data: payload,
    })

    if (error) {
        saving.value = false
        return
    }

    await new Promise(resolve => setTimeout(resolve, 800))

    toast.success($t('Plugin versions updated successfully'))

    router.push(`/admin/plugins/installed/${pluginId}?tab=versions`)
})
</script>
<template>
    <form
        class="space-y-4 py-2"
        @submit.prevent="onSubmit"
    >
        <div class="flex-1">
            <PageTitle>{{ $t('Update plugin') }}</PageTitle>
            <PageSubtitle>
                {{ $t('Update plugin from git remote repository') }}
            </PageSubtitle>
        </div>
        <Card :loading="loading">
            <CardContent class="space-y-6">
                <FormTextField
                    name="repository"
                    :label="$t('Repository')"
                    :hint="$t('The git repository URL of the plugin')"
                />

                <FormTextField
                    name="ssh_key_file"
                    :hint="$t('Path to the SSH key file inside the machine')"
                    :label="$t('SSH Key File')"
                />

                <FormTextarea
                    name="ssh_key"
                    :label="$t('SSH Key')"
                    :hint="$t('Paste the SSH key content here')"
                />
            </CardContent>

            <CardFooter class="justify-end">
                <ZButton
                    type="submit"
                    :loading="saving"
                >
                    {{ $t('Update') }}
                </ZButton>
            </CardFooter>
        </Card>
    </form>
</template>

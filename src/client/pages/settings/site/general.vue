<script lang="ts" setup>
import {
    onMounted,
    ref
} from 'vue'
import { fetcher, toast, useForm } from '@sidekick-coder/zenith-kit/client'
import {
    Card,
    CardContent,
    CardFooter,
    FormImageUploader,
    FormTextField,
    PageSubtitle,
    PageTitle,
    ZButton as Button,
} from '@sidekick-coder/zenith-kit/components'
import siteSchema from '#shared/schemas/siteSchema.ts'

const loading = ref(false)
const saving = ref(false)
const setting = ref<any>({})

const { handleSubmit, setValues } = useForm(siteSchema())

const onSubmit = handleSubmit(async (form) => {
    saving.value = true

    const [error] = await fetcher.try('/api/config/site', {
        method: 'PUT',
        data: form,
    })

    if (error) {
        saving.value = false
        return
    }

    setTimeout(() => {
        saving.value = false
        toast.success($t('Updated successfully'))
    }, 1000)
})

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try('/api/config/site')

    if (error) return

    setValues(response)

    setting.value = response

    await new Promise((resolve) => setTimeout(resolve, 800))

    loading.value = false
}

onMounted(load)
</script>
<template>
    <form
        class="space-y-4 py-2"
        @submit.prevent="onSubmit"
    >
        <div class="flex-1">
            <PageTitle>{{ $t('General') }}</PageTitle>
            <PageSubtitle>
                {{ $t('Configure your general settings') }}
            </PageSubtitle>
        </div>
        <Card :loading="loading">
            <CardContent class="space-y-6">
                <FormTextField
                    name="name"
                    :label="$t('Name')"
                />

                <FormTextField
                    name="support_email"
                    :label="$t('Support Email')"
                />

                <FormImageUploader
                    name="favicon_image_id"
                    :label="$t('Favicon')"
                    purpose="favicon"
                    :public="true"
                    :max-size="1024 * 1024"
                    :file-url="setting.favicon_url || '/api/favicon'"
                />

                <FormTextField
                    name="home_path"
                    clearable
                    :label="$t('Home path')"
                />

                <FormTextField
                    name="home_redirect_path"
                    clearable
                    :label="$t('Home redirect path')"
                />
            </CardContent>

            <CardFooter class="justify-end">
                <Button
                    type="submit"
                    :loading="saving"
                >
                    {{ $t('Save') }}
                </Button>
            </CardFooter>
        </Card>
    </form>
</template>

<script setup>
import { computed } from 'vue'
import Button from 'primevue/button'
import GeneralMenu from '@/components/GeneralMenu.vue'
import PageHeading from '@/components/PageHeading.vue'
import { managerMenuItems } from '@/data/managerMenu'

defineOptions({
  name: 'ManagerShell',
})

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  actionLabel: {
    type: String,
    default: '',
  },
  actionIcon: {
    type: String,
    default: '',
  },
})

const menuItems = managerMenuItems

const shouldShowAction = computed(() => Boolean(props.actionLabel))
</script>

<template>
  <aside
    class="fixed left-0 top-0 flex h-screen w-72 flex-col gap-6 border-r border-slate-200 bg-white px-6 py-8"
  >
    <div class="space-y-1">
      <div class="flex items-center gap-2">
        <img src="@/assets/logo.png" alt="Depyl Action" class="h-6" />
      </div>
    </div>
    <GeneralMenu class="h-full" :items="menuItems" />
    <div class="w-full rounded-xl border border-surface bg-white p-3">
      <div class="flex items-center gap-3">
        <div
          class="flex h-9 w-9 items-center justify-center rounded-full bg-pink-200 text-sm font-semibold text-pink-700"
        >
          F
        </div>
        <div class="min-w-0">
          <p class="text-sm font-semibold text-slate-900">user.name</p>
          <p class="text-xs text-slate-400">user@email.com</p>
        </div>
      </div>
    </div>
  </aside>

  <section class="ml-72 flex min-w-0 flex-col gap-6 px-6 py-8">
    <PageHeading :title="title" :description="description">
      <template #actions>
        <slot name="actions">
          <Button v-if="shouldShowAction" :label="actionLabel" :icon="actionIcon" />
        </slot>
      </template>
    </PageHeading>

    <div class="rounded-2xl">
      <slot />
    </div>
  </section>
</template>

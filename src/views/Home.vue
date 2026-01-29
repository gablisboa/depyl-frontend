<script setup>
import Avatar from 'primevue/avatar'
import Card from 'primevue/card'
import ManagerShell from '@/components/manager/ManagerShell.vue'
import { managerMenuItems } from '@/data/managerMenu'

defineOptions({
  name: 'HomeView',
})

const shortcuts = managerMenuItems.map((item) => ({
  id: item.id,
  title: item.label,
  description: item.description,
  icon: item.icon,
  to: item.to,
}))
</script>

<template>
  <ManagerShell title="Home" description="Acesso rápido às áreas do gestor">
    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <RouterLink v-for="item in shortcuts" :key="item.id" :to="item.to" class="block h-full">
        <Card class="h-full rounded-2xl border border-surface transition hover:shadow-sm">
          <template #content>
            <div class="flex h-full flex-col gap-3 p-5">
              <Avatar :icon="item.icon" class="h-11 w-11 rounded-xl" />
              <div class="flex flex-1 flex-col gap-1">
                <p class="text-base font-semibold text-color">{{ item.title }}</p>
                <p class="text-sm text-muted-color">{{ item.description }}</p>
              </div>
            </div>
          </template>
        </Card>
      </RouterLink>
    </div>
  </ManagerShell>
</template>

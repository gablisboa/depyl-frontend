<script setup>
import DataView from 'primevue/dataview'

defineOptions({
  name: 'ManagerRulesDataView',
})

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
  selectedId: {
    type: [String, Number, null],
    default: null,
  },
})

const emit = defineEmits(['select', 'edit', 'settings'])

const formatPercent = (value) => {
  if (typeof value !== 'number') {
    return value ?? ''
  }

  return new Intl.NumberFormat('pt-BR', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value / 100)
}

const handleSelect = (item) => {
  emit('select', item)
}

const handleEdit = (item) => {
  emit('edit', item)
}

const handleSettings = (item) => {
  emit('settings', item)
}
</script>

<template>
  <div class="rounded-2xl">
    <DataView :value="props.items">
      <template #list="slotProps">
        <div class="flex w-full flex-col">
          <div
            v-for="item in slotProps.items"
            :key="item.id"
            class="flex w-full items-center justify-between gap-6 border-b border-slate-100 px-4 py-5 last:border-b-0"
            :class="props.selectedId === item.id ? 'bg-slate-50' : 'bg-white'"
            role="button"
            tabindex="0"
            @click="handleSelect(item)"
          >
            <div class="flex min-w-0 items-center gap-4">
              <div
                class="flex h-10 w-10 items-center justify-center rounded-xl border border-pink-300 bg-pink-50 text-pink-700"
              >
                <i class="pi pi-bookmark" />
              </div>
              <div class="min-w-0">
                <p class="truncate text-sm font-semibold text-slate-900">
                  {{ item.name }}
                </p>
              </div>
            </div>

            <div class="flex items-center gap-6 text-sm">
              <p class="text-lg font-semibold text-slate-900">
                {{ formatPercent(item.percent) }}
              </p>
              <div class="flex items-center gap-3">
                <button
                  type="button"
                  class="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-white"
                  @click.stop="handleEdit(item)"
                >
                  <i class="pi pi-pencil" />
                </button>
                <button
                  type="button"
                  class="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-white"
                  @click.stop="handleSettings(item)"
                >
                  <i class="pi pi-cog" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </template>
    </DataView>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Button from 'primevue/button'
import DataView from 'primevue/dataview'
import Drawer from 'primevue/drawer'
import Fieldset from 'primevue/fieldset'
import InputText from 'primevue/inputtext'
import Skeleton from 'primevue/skeleton'
import Tag from 'primevue/tag'
import { useToast } from 'primevue/usetoast'
import EmptyState from '@/components/EmptyState.vue'
import ManagerShell from '@/components/manager/ManagerShell.vue'

defineOptions({
  name: 'ManagerStoresView',
})

const storesList = ref([
  {
    id: 'store-br',
    name: 'Depyl Brasil',
    goals: ['Ouro', 'Prata', 'Bronze'],
  },
  {
    id: 'store-usa',
    name: 'Depyl USA',
    goals: ['Platina', 'Ouro', 'Prata'],
  },
  {
    id: 'store-eu',
    name: 'Depyl Europe',
    goals: ['Diamante', 'Ouro', 'Prata'],
  },
  {
    id: 'store-asia',
    name: 'Depyl Asia',
    goals: ['Carbonio', 'Ouro', 'Prata'],
  },
  {
    id: 'store-africa',
    name: 'Depyl Africa',
    goals: ['Zircon', 'Ouro', 'Prata'],
  },
  {
    id: 'store-au',
    name: 'Depyl Australia',
    goals: ['Titanio', 'Ouro', 'Prata'],
  },
])

const selectedStoreId = ref(null)
const drawerVisible = ref(false)
const activeStore = ref(null)
const isLoading = ref(true)
const isSaving = ref(false)
const skeletonItems = Array.from({ length: 4 }, (_, index) => index)
const toast = useToast()

const drawerForm = ref({
  storeName: '',
  goals: '',
})

const parseGoalsInput = (value) =>
  String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

const isCreatingNew = () => activeStore.value?.id === 'new-store'

const handleItemClick = (item) => {
  selectedStoreId.value = item.id
}

const resetDrawerForm = () => {
  drawerForm.value = {
    storeName: '',
    goals: '',
  }
}

const openStoreDrawer = (item) => {
  selectedStoreId.value = item.id
  activeStore.value = item
  if (item.id === 'new-store') {
    resetDrawerForm()
  }
  drawerForm.value.storeName = item.name || ''
  drawerForm.value.goals = item.goals?.join(', ') || ''
  drawerVisible.value = true
}

const buildStorePayload = () => ({
  name: drawerForm.value.storeName || activeStore.value?.name || 'Nova Loja',
  goals: parseGoalsInput(drawerForm.value.goals),
})

const buildStoreId = (name) => {
  const sanitized = String(name || '')
    .toLowerCase()
    .replace(/[^\w]+/g, '-')
    .replace(/(^-|-$)/g, '')
  return `store-${sanitized || Date.now()}`
}

const buildNewStore = () => ({
  ...buildStorePayload(),
  id: buildStoreId(drawerForm.value.storeName || 'nova-loja'),
})

const handleSave = () => {
  if (isSaving.value) return
  isSaving.value = true

  setTimeout(() => {
    if (isCreatingNew()) {
      const newStore = buildNewStore()
      storesList.value = [newStore, ...storesList.value]
      selectedStoreId.value = newStore.id
    } else if (activeStore.value) {
      const payload = buildStorePayload()
      storesList.value = storesList.value.map((store) =>
        store.id === activeStore.value.id ? { ...store, ...payload } : store,
      )
    }

    drawerVisible.value = false
    activeStore.value = null
    isSaving.value = false
    toast.add({
      severity: 'success',
      summary: 'Loja salva',
      detail: 'As regras da loja foram salvas com sucesso.',
      life: 3000,
    })
  }, 1200)
}

onMounted(() => {
  setTimeout(() => {
    isLoading.value = false
  }, 1200)
})
</script>

<template>
  <ManagerShell
    title="Lojas"
    description="Gerencie regras de premiação por lojas"
    action-label="Loja"
    action-icon="pi pi-plus"
  >
    <template #actions>
      <Button
        label="Criar"
        icon="pi pi-plus"
        @click.stop="openStoreDrawer({ id: 'new-store', name: 'Nova Loja', goals: [] })"
      />
    </template>

    <div v-if="isLoading" class="flex w-full flex-col gap-3">
      <div
        v-for="index in skeletonItems"
        :key="index"
        class="flex w-full flex-wrap items-center justify-between gap-4 rounded-2xl border border-surface p-4"
      >
        <div class="flex min-w-0 items-center gap-3">
          <Skeleton shape="circle" size="2.25rem" />
          <div class="flex flex-col gap-2">
            <Skeleton width="12rem" height="1rem" />
            <Skeleton width="6rem" height="0.75rem" />
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-2 text-sm">
          <Skeleton width="4rem" height="1rem" />
          <Skeleton width="3rem" height="1rem" />
          <Skeleton width="3rem" height="1rem" />
        </div>
      </div>
    </div>

    <EmptyState
      v-else-if="storesList.length === 0"
      icon="pi-shop"
      title="Nenhuma loja cadastrada"
      description="Crie sua primeira loja para configurar as metas relacionadas."
      action-label="Criar loja"
      action-icon="pi pi-plus"
      @action="openStoreDrawer({ id: 'new-store', name: 'Nova Loja', goals: [] })"
    />

    <DataView v-else :value="storesList">
      <template #list="slotProps">
        <div class="flex w-full flex-col gap-3">
          <div
            v-for="item in slotProps.items"
            :key="item.id"
            class="flex w-full flex-wrap items-center justify-between gap-4 rounded-2xl border border-surface p-4 transition"
            :class="
              selectedStoreId === item.id ? 'border border-surface' : 'hover:border-primary-500'
            "
            role="button"
            tabindex="0"
            @click="handleItemClick(item)"
          >
            <div class="min-w-0">
              <p class="text-sm font-semibold text-color">{{ item.name }}</p>
            </div>

            <div class="flex flex-1 flex-wrap items-center gap-2 text-xs text-muted-color">
              <span class="text-xs font-semibold text-muted-color">Metas</span>
              <Tag
                v-for="goal in item.goals"
                :key="`${item.id}-${goal}`"
                :value="goal"
                severity="info"
              />
              <span v-if="!item.goals?.length" class="text-xs text-muted-color">Sem metas</span>
            </div>

            <Button
              icon="pi pi-cog"
              text
              rounded
              aria-label="Configurar loja"
              @click.stop="openStoreDrawer(item)"
            />
          </div>
        </div>
      </template>
    </DataView>

    <Drawer
      v-model:visible="drawerVisible"
      header="Configurar loja"
      position="right"
      class="w-full sm:w-md"
    >
      <div class="flex flex-col gap-6">
        <Fieldset
          legend="Nome da Loja"
          :toggleable="true"
          class="rounded-2xl border border-surface"
        >
          <div class="flex flex-col gap-2 p-4">
            <label class="text-sm font-medium text-color" for="store-name">Nome</label>
            <InputText
              id="store-name"
              v-model="drawerForm.storeName"
              autocomplete="organization"
              placeholder="ex: Depyl São Paulo"
              class="w-full"
            />
            <small class="text-xs text-muted-color">
              Este nome será exibido nas metas e relatórios.
            </small>
          </div>
        </Fieldset>

        <Fieldset
          legend="Metas associadas"
          :toggleable="true"
          class="rounded-2xl border border-surface"
        >
          <div class="flex flex-col gap-2 p-4">
            <label class="text-sm font-medium text-color" for="store-goals">Metas</label>
            <InputText
              id="store-goals"
              v-model="drawerForm.goals"
              autocomplete="off"
              placeholder="Separe as metas com vírgula"
              class="w-full"
            />
            <small class="text-xs text-muted-color">
              Exemplo: Ouro, Prata, Bronze.
            </small>
            <div class="flex flex-wrap gap-2">
              <Tag v-for="goal in parseGoalsInput(drawerForm.goals)" :key="goal" :value="goal" />
              <span v-if="!parseGoalsInput(drawerForm.goals).length" class="text-xs text-muted-color">
                Nenhuma meta informada.
              </span>
            </div>
          </div>
        </Fieldset>
      </div>

      <template #footer>
        <div class="flex flex-col gap-3 border-t border-surface pt-4">
          <div class="flex flex-wrap items-center justify-end gap-2">
            <Button label="Cancelar" severity="secondary" @click="drawerVisible = false" />
            <Button label="Salvar" :loading="isSaving" @click="handleSave" />
          </div>
        </div>
      </template>
    </Drawer>
  </ManagerShell>
</template>

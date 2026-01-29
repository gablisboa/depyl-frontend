<script setup>
import { computed, ref, onMounted } from 'vue'
import Avatar from 'primevue/avatar'
import Button from 'primevue/button'
import DataView from 'primevue/dataview'
import Drawer from 'primevue/drawer'
import Dropdown from 'primevue/dropdown'
import InputText from 'primevue/inputtext'
import SelectButton from 'primevue/selectbutton'
import Skeleton from 'primevue/skeleton'
import Tag from 'primevue/tag'
import { useToast } from 'primevue/usetoast'
import EmptyState from '@/components/EmptyState.vue'
import ManagerShell from '@/components/manager/ManagerShell.vue'

defineOptions({
  name: 'ManagerGoalsView',
})

const individualGoals = ref([
  {
    id: 'individual-1',
    title: 'Desafio individual',
    bonusPercent: 3,
    stores: ['Depyl Brasília', 'Depyl Salvador', 'Depyl Recife'],
  },
  {
    id: 'individual-2',
    title: 'Desafio Ticket Médio',
    bonusPercent: 3,
    stores: ['Depyl Brasília', 'Depyl Salvador', 'Depyl Recife'],
  },
  {
    id: 'individual-3',
    title: 'Desafio Ticket Médio',
    bonusPercent: 4.5,
    stores: ['Depyl São Paulo', 'Depyl Belo Horizonte', 'Depyl Porto Alegre'],
  },
  {
    id: 'individual-4',
    title: 'Desafio Ticket Médio',
    bonusPercent: 5.25,
    stores: ['Depyl Curitiba', 'Depyl Goiânia'],
  },
])

const storeGoals = ref([
  {
    id: 'store-1',
    name: 'Diamante',
    bonusPercent: 6,
    baseRevenue: 1000,
    stores: ['Depyl São Paulo', 'Depyl Rio de Janeiro', 'Depyl Bahia'],
  },
  {
    id: 'store-2',
    name: 'Ouro',
    bonusPercent: 8.5,
    baseRevenue: 1500,
    stores: ['Depyl Brasília', 'Depyl Salvador', 'Depyl Recife'],
  },
  {
    id: 'store-3',
    name: 'Prata',
    bonusPercent: 10,
    baseRevenue: 2000,
    stores: ['Depyl Belo Horizonte', 'Depyl Curitiba', 'Depyl Fortaleza', 'Depyl Porto Alegre'],
  },
  {
    id: 'store-4',
    name: 'Bronze',
    bonusPercent: 10,
    baseRevenue: 2000,
    stores: ['Depyl Belo Horizonte', 'Depyl Curitiba', 'Depyl Fortaleza', 'Depyl Porto Alegre'],
  },
])

const selectedItemId = ref(null)
const isLoading = ref(true)
const isSaving = ref(false)
const skeletonItems = Array.from({ length: 4 }, (_, index) => index)
const toast = useToast()

const goalFilters = [
  { label: 'Individuais', value: 'individual' },
  { label: 'Loja', value: 'store' },
]
const selectedGoalFilter = ref(goalFilters[0].value)

const isDrawerOpen = ref(false)
const drawerMode = ref('create')
const editingGoalId = ref(null)

const emptyForm = () => ({
  title: '',
  cycle: '',
  targetTotal: null,
  achievedTotal: null,
  status: 'Em andamento',
})

const form = ref(emptyForm())

const statusOptions = [
  { label: 'Em andamento', value: 'Em andamento' },
  { label: 'Concluida', value: 'Concluida' },
]

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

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

const activeGoals = computed(() =>
  selectedGoalFilter.value === 'individual' ? individualGoals.value : storeGoals.value,
)

const getActiveGoalsRef = () =>
  selectedGoalFilter.value === 'individual' ? individualGoals : storeGoals

const handleItemClick = (item) => {
  selectedItemId.value = item.id
}

const openCreateDrawer = () => {
  drawerMode.value = 'create'
  editingGoalId.value = null
  form.value = emptyForm()
  isDrawerOpen.value = true
}

const openEditDrawer = (item) => {
  drawerMode.value = 'edit'
  editingGoalId.value = item.id
  form.value = {
    title: item.title ?? item.name ?? '',
    cycle: item.cycle ?? '',
    targetTotal: item.targetTotal ?? item.baseRevenue ?? null,
    achievedTotal: item.achievedTotal ?? null,
    status: item.status ?? 'Em andamento',
  }
  isDrawerOpen.value = true
}

const handleSubmit = () => {
  if (isSaving.value) return
  isSaving.value = true
  const payload = {
    title: form.value.title.trim(),
    cycle: form.value.cycle.trim(),
    targetTotal: Number(form.value.targetTotal || 0),
    achievedTotal: Number(form.value.achievedTotal || 0),
    status: form.value.status,
  }

  const bonusPercent = payload.targetTotal ? (payload.achievedTotal / payload.targetTotal) * 100 : 0

  const targetGoals = getActiveGoalsRef()

  setTimeout(() => {
    if (drawerMode.value === 'create') {
      if (selectedGoalFilter.value === 'individual') {
        targetGoals.value.unshift({
          id: `goal-${Date.now()}`,
          title: payload.title || 'Nova meta',
          bonusPercent,
          stores: [],
        })
      } else {
        targetGoals.value.unshift({
          id: `goal-${Date.now()}`,
          name: payload.title || 'Nova meta',
          bonusPercent,
          baseRevenue: payload.targetTotal,
          stores: [],
        })
      }
    } else {
      targetGoals.value = targetGoals.value.map((goal) =>
        goal.id === editingGoalId.value
          ? {
              ...goal,
              title: goal.title ?? payload.title,
              name: goal.name ?? payload.title,
              bonusPercent,
              baseRevenue: goal.baseRevenue ?? payload.targetTotal,
            }
          : goal,
      )
    }

    isDrawerOpen.value = false
    isSaving.value = false
    toast.add({
      severity: 'success',
      summary: 'Meta salva',
      detail: 'A meta foi salva com sucesso.',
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
    title="Metas"
    description="Metas e resultados por ciclo"
    action-label="Criar Meta"
    action-icon="pi pi-plus"
  >
    <template #actions>
      <Button label="Criar Meta" icon="pi pi-plus" @click="openCreateDrawer" />
    </template>
    <SelectButton
      v-model="selectedGoalFilter"
      :options="goalFilters"
      optionLabel="label"
      optionValue="value"
      class="w-fit"
    />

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
      v-else-if="activeGoals.length === 0"
      :icon="selectedGoalFilter === 'individual' ? 'pi-user' : 'pi-shop'"
      :title="
        selectedGoalFilter === 'individual'
          ? 'Nenhuma meta individual cadastrada'
          : 'Nenhuma meta de loja cadastrada'
      "
      :description="
        selectedGoalFilter === 'individual'
          ? 'Crie uma meta para acompanhar o desempenho individual.'
          : 'Crie uma meta para acompanhar o desempenho das lojas.'
      "
      action-label="Criar meta"
      action-icon="pi pi-plus"
      @action="openCreateDrawer"
    />

    <DataView v-else-if="selectedGoalFilter === 'individual'" :value="activeGoals">
      <template #list="slotProps">
        <div class="flex w-full flex-col gap-3">
          <div
            class="grid w-full grid-cols-[minmax(0,1.8fr)_minmax(0,0.6fr)_minmax(0,1.6fr)_minmax(0,0.4fr)] items-center gap-4 px-4 text-xs font-medium text-muted-color"
          >
            <span>Meta</span>

            <span class="text-right">Ações</span>
          </div>
          <div
            v-for="item in slotProps.items"
            :key="item.id"
            class="grid w-full grid-cols-[minmax(0,1.8fr)_minmax(0,0.6fr)_minmax(0,1.6fr)_minmax(0,0.4fr)] items-center gap-4 rounded-2xl border border-surface p-4 transition"
            :class="
              selectedItemId === item.id ? 'border border-surface' : 'hover:border-primary-500'
            "
            role="button"
            tabindex="0"
            @click="handleItemClick(item)"
          >
            <div class="flex min-w-0 items-center gap-4 w-full">
              <Avatar icon="pi pi-flag" shape="square" class="h-10 w-10 rounded-xl" />
              <div class="min-w-0">
                <p class="truncate w-full text-sm font-semibold text-color">{{ item.title }}</p>
              </div>
            </div>

            <div class="flex justify-end">
              <Button
                icon="pi pi-pencil"
                text
                rounded
                aria-label="Editar meta"
                @click.stop="openEditDrawer(item)"
              />
            </div>
          </div>
        </div>
      </template>
    </DataView>

    <DataView v-else :value="activeGoals">
      <template #list="slotProps">
        <div class="flex w-full flex-col gap-3">
          <div
            class="grid w-full grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)_minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,0.4fr)] items-center gap-4 px-4 text-xs font-medium text-muted-color"
          >
            <span>Nome</span>
            <span>Percentual</span>
            <span>Faturamento Base</span>
            <span>Lojas</span>
            <span class="text-right">Ações</span>
          </div>
          <div
            v-for="item in slotProps.items"
            :key="item.id"
            class="grid w-full grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)_minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,0.4fr)] items-center gap-4 rounded-2xl border border-surface p-4 transition"
            :class="
              selectedItemId === item.id ? 'border border-surface' : 'hover:border-primary-500'
            "
            role="button"
            tabindex="0"
            @click="handleItemClick(item)"
          >
            <div class="flex min-w-0 items-center gap-4">
              <Avatar icon="pi pi-flag" shape="square" class="h-10 w-10 rounded-xl" />
              <div class="min-w-0">
                <p class="truncate text-sm font-semibold text-color">{{ item.name }}</p>
              </div>
            </div>
            <p class="text-sm font-semibold text-color">{{ formatPercent(item.bonusPercent) }}</p>
            <p class="text-sm font-semibold text-color">
              {{ currency.format(item.baseRevenue || 0) }}
            </p>
            <div class="flex flex-wrap gap-2">
              <Tag
                v-for="store in item.stores"
                :key="store"
                :value="store"
                severity="info"
                class="text-xs"
              />
              <span v-if="!item.stores?.length" class="text-xs text-muted-color">Sem lojas</span>
            </div>
            <div class="flex justify-end">
              <Button
                icon="pi pi-pencil"
                text
                rounded
                aria-label="Editar meta"
                @click.stop="openEditDrawer(item)"
              />
            </div>
          </div>
        </div>
      </template>
    </DataView>

    <Drawer v-model:visible="isDrawerOpen" position="right" class="w-full sm:w-md">
      <template #header>
        <div>
          <h2 class="text-lg font-semibold text-color">
            {{ drawerMode === 'create' ? 'Nova Meta' : 'Editar Meta' }}
          </h2>
          <p class="text-sm text-muted-color">
            {{
              drawerMode === 'create'
                ? 'Defina a meta e o ciclo aplicado.'
                : 'Atualize os dados da meta.'
            }}
          </p>
        </div>
      </template>

      <form class="flex flex-col gap-5" @submit.prevent="handleSubmit">
        <div class="flex flex-col gap-2">
          <label class="text-sm font-medium text-color" for="goal-title">Meta</label>
          <InputText
            id="goal-title"
            v-model="form.title"
            name="goal-title"
            placeholder="Nome da meta"
            autocomplete="off"
          />
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-medium text-color" for="goal-cycle">Ciclo</label>
          <InputText
            id="goal-cycle"
            v-model="form.cycle"
            name="goal-cycle"
            placeholder="Ex: Março 2026"
            autocomplete="off"
          />
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="flex flex-col gap-2">
            <label class="text-sm font-medium text-color" for="goal-target-total">Meta total</label>
            <InputText
              id="goal-target-total"
              v-model.number="form.targetTotal"
              name="goal-target-total"
              type="number"
              inputmode="decimal"
              placeholder="0,00"
              autocomplete="off"
            />
          </div>
          <div class="flex flex-col gap-2">
            <label class="text-sm font-medium text-color" for="goal-achieved-total"
              >Realizado</label
            >
            <InputText
              id="goal-achieved-total"
              v-model.number="form.achievedTotal"
              name="goal-achieved-total"
              type="number"
              inputmode="decimal"
              placeholder="0,00"
              autocomplete="off"
            />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-medium text-color" for="goal-status">Status</label>
          <Dropdown
            inputId="goal-status"
            v-model="form.status"
            :options="statusOptions"
            optionLabel="label"
            optionValue="value"
            placeholder="Selecione o status"
          />
        </div>
      </form>

      <template #footer>
        <div class="flex flex-col gap-3 border-t border-surface pt-4">
          <div class="flex justify-end gap-2">
            <Button
              label="Cancelar"
              severity="secondary"
              type="button"
              @click="isDrawerOpen = false"
            />
            <Button label="Salvar" type="submit" :loading="isSaving" @click="handleSubmit" />
          </div>
        </div>
      </template>
    </Drawer>
  </ManagerShell>
</template>

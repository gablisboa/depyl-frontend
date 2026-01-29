<script setup>
import { ref, computed, onMounted } from 'vue'
import Avatar from 'primevue/avatar'
import Button from 'primevue/button'
import DataView from 'primevue/dataview'
import Drawer from 'primevue/drawer'
import Fieldset from 'primevue/fieldset'
import Tag from 'primevue/tag'
import InputText from 'primevue/inputtext'
import SelectButton from 'primevue/selectbutton'
import Skeleton from 'primevue/skeleton'
import { useToast } from 'primevue/usetoast'
import EmptyState from '@/components/EmptyState.vue'
import ManagerShell from '@/components/manager/ManagerShell.vue'

defineOptions({
  name: 'ManagerRolesView',
})

const rolesList = ref([])

const toast = useToast()

const selectedRoleId = ref(null)
const drawerVisible = ref(false)
const activeRole = ref(null)
const drawerForm = ref({
  roleName: '',
  baseRevenue: '',
})
const createBandCards = () => [
  {
    id: 'band-01',
    label: 'Faixa 01',
    increment: '10.000',
    percent: '2',
  },
]
const bandCards = ref(createBandCards())
const isLoading = ref(true)
const isSaving = ref(false)
const skeletonItems = Array.from({ length: 4 }, (_, index) => index)
const roleFilters = [
  { label: 'Minha Equipe', value: 'team' },
  { label: 'Administradores', value: 'admins' },
]
const selectedRoleFilter = ref(roleFilters[0].value)

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
})
const compactNumber = new Intl.NumberFormat('pt-BR', {
  maximumFractionDigits: 0,
})

const parseNumberInput = (value) => {
  if (!value) return 0
  const sanitized = String(value)
    .replace(/[^\d,]/g, '')
    .replace(',', '.')
  const parsed = Number(sanitized)
  return Number.isNaN(parsed) ? 0 : parsed
}

const buildBandLabel = (index) => `Faixa ${String(index + 1).padStart(2, '0')}`

const baseRevenueValue = computed(() => parseNumberInput(drawerForm.value.baseRevenue))
const isCreatingNew = computed(() => activeRole.value?.id === 'new-role')

const formatNumberInput = (value) =>
  typeof value === 'number' && value > 0 ? compactNumber.format(value) : ''
const formatPercentInput = (value) =>
  typeof value === 'number' && value > 0 ? compactNumber.format(value) : ''

const getRoleBandThreshold = (role, index) => {
  const incrementsTotal = role?.bands
    ?.slice(0, index + 1)
    .reduce((total, band) => total + (band.increment || 0), 0)
  return (role?.minRange || 0) + (incrementsTotal || 0)
}

const getBandThreshold = (index) => {
  const incrementsTotal = bandCards.value
    .slice(0, index + 1)
    .reduce((total, band) => total + parseNumberInput(band.increment), 0)
  return baseRevenueValue.value + incrementsTotal
}

const getBandPreview = (band, index) => {
  const threshold = getBandThreshold(index)
  const percent = parseNumberInput(band.percent)
  return `Ao atingir ${currency.format(threshold)}, será aplicado +${percent}% de comissão.`
}

const addBand = () => {
  const lastBand = bandCards.value[bandCards.value.length - 1]
  const nextIndex = bandCards.value.length
  bandCards.value.push({
    id: `band-${String(nextIndex + 1).padStart(2, '0')}`,
    label: buildBandLabel(nextIndex),
    increment: lastBand?.increment ?? '',
    percent: lastBand?.percent ?? '',
  })
}

const resetDrawerForm = () => {
  drawerForm.value = {
    roleName: '',
    baseRevenue: '',
  }
  bandCards.value = createBandCards()
}

const buildRoleId = (name) => {
  const sanitized = String(name || '')
    .toLowerCase()
    .replace(/[^\w]+/g, '-')
    .replace(/(^-|-$)/g, '')
  return `role-${sanitized || Date.now()}`
}

const buildNewRole = () => {
  const payload = buildRolePayload()
  return {
    ...payload,
    id: buildRoleId(drawerForm.value.roleName || 'novo-cargo'),
  }
}

const buildRolePayload = () => {
  const minRange = baseRevenueValue.value
  const maxRange = getBandThreshold(bandCards.value.length - 1)
  const bands = bandCards.value.map((band, index) => {
    const increment = parseNumberInput(band.increment)
    return {
      id: `band-${String(index + 1).padStart(2, '0')}`,
      label: buildBandLabel(index),
      percent: parseNumberInput(band.percent),
      increment,
      threshold:
        minRange +
        bandCards.value
          .slice(0, index + 1)
          .reduce((total, item) => total + parseNumberInput(item.increment), 0),
    }
  })
  return {
    name: drawerForm.value.roleName || activeRole.value?.name || 'Novo Cargo',
    minRange,
    maxRange: Math.max(minRange, maxRange),
    bands,
  }
}

const removeBand = (index) => {
  if (bandCards.value.length <= 1) return
  bandCards.value.splice(index, 1)
  bandCards.value.forEach((band, bandIndex) => {
    band.id = `band-${String(bandIndex + 1).padStart(2, '0')}`
    band.label = buildBandLabel(bandIndex)
  })
}

const handleItemClick = (item) => {
  selectedRoleId.value = item.id
}

const openRoleDrawer = (item) => {
  selectedRoleId.value = item.id
  activeRole.value = item
  if (item.id === 'new-role') {
    resetDrawerForm()
  }
  drawerForm.value.roleName = item.name
  drawerForm.value.baseRevenue = formatNumberInput(item.minRange)
  if (item.bands?.length) {
    bandCards.value = item.bands.map((band, index) => ({
      id: `band-${String(index + 1).padStart(2, '0')}`,
      label: buildBandLabel(index),
      percent: formatPercentInput(band.percent),
      increment: formatNumberInput(band.increment),
    }))
  } else {
    bandCards.value = createBandCards()
  }
  drawerVisible.value = true
}

const handleSave = () => {
  if (isSaving.value) return
  isSaving.value = true

  setTimeout(() => {
    if (isCreatingNew.value) {
      const newRole = buildNewRole()
      rolesList.value = [newRole, ...rolesList.value]
      selectedRoleId.value = newRole.id
    } else if (activeRole.value) {
      const payload = buildRolePayload()
      rolesList.value = rolesList.value.map((role) =>
        role.id === activeRole.value.id ? { ...role, ...payload } : role,
      )
    }

    drawerVisible.value = false
    activeRole.value = null
    isSaving.value = false
    toast.add({
      severity: 'success',
      summary: 'Cargo salvo',
      detail: 'As faixas foram salvas com sucesso.',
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
    title="Cargos"
    description="Gerencie regras de premiação por cargos"
    action-label="Criar"
    action-icon="pi pi-plus"
  >
    <template #actions>
      <Button
        @click.stop="
          openRoleDrawer({ id: 'new-role', name: 'Novo Cargo', minRange: 40000, maxRange: 50000 })
        "
        label="Criar"
        icon="pi pi-plus"
      />
    </template>

    <SelectButton
      v-model="selectedRoleFilter"
      :options="roleFilters"
      optionLabel="label"
      optionValue="value"
      class="w-fit mb-4"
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

        <div class="flex flex-wrap items-center gap-6 text-sm">
          <div class="flex flex-col items-end gap-2">
            <Skeleton width="6rem" height="1rem" />
            <Skeleton width="4rem" height="0.75rem" />
          </div>
          <div class="flex flex-col items-end gap-2">
            <Skeleton width="6rem" height="1rem" />
            <Skeleton width="4rem" height="0.75rem" />
          </div>
          <Skeleton shape="circle" size="2.5rem" />
        </div>
      </div>
    </div>

    <EmptyState
      v-else-if="rolesList.length === 0"
      icon="pi-briefcase"
      title="Nenhum cargo criado ainda"
      description="Comece criando um cargo para definir as regras de premiação."
      action-label="Criar cargo"
      action-icon="pi pi-plus"
      @action="
        openRoleDrawer({ id: 'new-role', name: 'Novo Cargo', minRange: 40000, maxRange: 50000 })
      "
    />

    <DataView v-else :value="rolesList">
      <template #list="slotProps">
        <div class="flex w-full flex-col gap-3">
          <div
            v-for="item in slotProps.items"
            :key="item.id"
            class="flex w-full flex-wrap items-center justify-between gap-4 rounded-2xl border border-surface p-4 transition"
            :class="
              selectedRoleId === item.id ? ' border border-surface ' : 'hover:border-primary-500'
            "
            role="button"
            tabindex="0"
            @click="handleItemClick(item)"
          >
            <div class="flex min-w-0 items-center gap-3">
              <Avatar :label="item.name[0]" shape="circle" class="h-9 w-9" />
              <p class="text-sm font-semibold text-color">{{ item.name }}</p>
            </div>

            <div class="flex flex-wrap items-center gap-6 text-sm">
              <div class="flex flex-col items-end gap-2 text-right">
                <p class="text-xs text-muted-color">Bônus por faixa</p>
                <div v-if="item.bands?.length" class="flex flex-wrap justify-end gap-2">
                  <Tag v-for="(band, bandIndex) in item.bands" :key="band.id" severity="info">
                    {{ band.label }} ·
                    {{ currency.format(band.threshold ?? getRoleBandThreshold(item, bandIndex)) }} ·
                    +{{ band.percent || 0 }}%
                  </Tag>
                </div>
                <p v-else class="text-xs text-muted-color">Sem faixas definidas</p>
              </div>
              <Button
                icon="pi pi-cog"
                severity="secondary"
                v-tooltip.top="'Configurar cargo'"
                aria-label="Configurar cargo"
                @click.stop="openRoleDrawer(item)"
              />
            </div>
          </div>
        </div>
      </template>
    </DataView>

    <Drawer
      header="Faixas de Premiação"
      v-model:visible="drawerVisible"
      position="right"
      class="w-2xl!"
    >
      <div class="flex flex-col gap-6">
        <p class="text-sm text-muted-color">
          Defina como a comissão aumenta conforme o faturamento do cargo cresce.
        </p>

        <Fieldset
          legend="Nome do Cargo"
          :toggleable="true"
          class="rounded-2xl border border-surface"
        >
          <div class="flex flex-col gap-2 p-4">
            <label class="text-sm font-medium text-color" for="role-name">Nome do cargo</label>
            <InputText
              id="role-name"
              v-model="drawerForm.roleName"
              autocomplete="organization-title"
              placeholder="ex: Depiladora, Sales Assistant"
              class="w-full"
            />
            <small class="text-xs text-muted-color">
              Este nome será exibido em tabelas e relatórios.
            </small>
          </div>
        </Fieldset>

        <Fieldset
          legend="Receita Base"
          :toggleable="true"
          class="rounded-2xl border border-surface"
        >
          <div class="flex flex-col gap-2 p-4">
            <label class="text-sm font-medium text-color" for="base-revenue">
              Valor base de faturamento (R$)
            </label>
            <InputText
              id="base-revenue"
              v-model="drawerForm.baseRevenue"
              autocomplete="off"
              placeholder="ex: 50.000"
              class="w-full"
            />
            <small class="text-xs text-muted-color">
              Este é o faturamento mínimo para ativar a premiação. Abaixo desse valor, nenhum bônus
              é aplicado.
            </small>
          </div>
        </Fieldset>

        <Fieldset
          legend="Faixas de bonificação progressiva"
          :toggleable="true"
          class="rounded-2xl border border-surface"
        >
          <div class="flex flex-col gap-2 p-4">
            <p class="text-sm text-muted-color">
              Cada faixa libera um bônus adicional ao atingir o faturamento definido.
            </p>
            <Button
              label="Adicionar faixa"
              icon="pi pi-plus"
              severity="secondary"
              class="w-fit"
              @click="addBand"
            />
          </div>

          <div class="grid gap-4 px-4 pb-4">
            <Fieldset
              :legend="`Faixa de premiação ${index + 1}`"
              :toggleable="true"
              v-for="(band, index) in bandCards"
              :key="band.id"
              class="rounded-2xl border border-surface"
            >
              <div class="flex flex-col gap-3 p-4">
                <div class="grid gap-3 sm:grid-cols-2">
                  <div class="flex flex-col gap-2">
                    <label class="text-sm font-medium text-color" :for="`band-${index}-percent`">
                      Bônus adicional (%)
                    </label>
                    <InputText
                      :id="`band-${index}-percent`"
                      v-model="band.percent"
                      autocomplete="off"
                      placeholder="ex: +2%"
                      class="w-full"
                    />
                    <small class="text-xs text-muted-color">
                      Percentual extra aplicado quando esta faixa for atingida.
                    </small>
                  </div>
                  <div class="flex flex-col gap-2">
                    <label class="text-sm font-medium text-color" :for="`band-${index}-increment`">
                      Incremento de faturamento (R$)
                    </label>
                    <InputText
                      :id="`band-${index}-increment`"
                      v-model="band.increment"
                      autocomplete="off"
                      placeholder="ex: +10.000"
                      class="w-full"
                    />
                    <small class="text-xs text-muted-color">
                      Valor adicional necessário para liberar este bônus.
                    </small>
                  </div>
                  <Button
                    icon="pi pi-trash"
                    label="Remover faixa"
                    severity="secondary"
                    :disabled="bandCards.length === 1"
                    aria-label="Remover faixa"
                    class="w-fit"
                    @click.stop="removeBand(index)"
                  />
                </div>
                <div class="rounded-xl border border-surface bg-primary-100 p-3">
                  <p class="text-xs text-color">Faixa estimada</p>
                  <p class="text-sm font-semibold text-color">
                    {{ getBandPreview(band, index) }}
                  </p>
                </div>
              </div>
            </Fieldset>
          </div>
        </Fieldset>

        <Fieldset
          legend="Simulação de aplicação"
          :toggleable="true"
          class="rounded-2xl border border-surface"
        >
          <div class="flex flex-col gap-3 p-4">
            <div class="grid gap-3 sm:grid-cols-2">
              <div class="rounded-xl border border-surface p-3">
                <p class="text-xs text-muted-color">Faturamento base</p>
                <p class="text-sm font-semibold text-color">R$ 50.000</p>
              </div>
              <div class="rounded-xl border border-surface p-3">
                <p class="text-xs text-muted-color">Faturamento simulado</p>
                <p class="text-sm font-semibold text-color">R$ 60.000</p>
              </div>
              <div class="rounded-xl border border-surface p-3">
                <p class="text-xs text-muted-color">Faixas ativadas</p>
                <p class="text-sm font-semibold text-color">Faixa 1</p>
              </div>
              <div class="rounded-xl border border-surface p-3">
                <p class="text-xs text-muted-color">Bônus total aplicado</p>
                <p class="text-sm font-semibold text-color">+2%</p>
              </div>
            </div>
            <p class="text-sm text-muted-color">
              Os bônus são ativados progressivamente conforme o faturamento aumenta.
            </p>
          </div>
        </Fieldset>

        <Fieldset
          legend="Como funciona a premiação"
          :toggleable="true"
          class="rounded-2xl border border-surface"
        >
          <div class="flex flex-col gap-2 p-4 text-sm text-color">
            <p>Você define um faturamento base para o cargo.</p>
            <p>
              Cada faixa adiciona um percentual de bônus quando o faturamento atinge aquele valor.
            </p>
            <p>
              Os bônus não são acumulados automaticamente - eles são ativados somente ao alcançar a
              faixa correspondente.
            </p>
          </div>
        </Fieldset>
      </div>

      <template #footer>
        <div class="flex flex-col gap-3 border-t border-surface pt-4">
          <!-- <Message size="small" icon="pi pi-info-circle" severity="info">
            Os valores exibidos são apenas uma simulação. O cálculo final ocorre no fechamento do
            ciclo de comissão.
          </Message> -->
          <div class="flex flex-wrap items-center justify-end gap-2">
            <Button label="Cancelar" severity="secondary" @click="drawerVisible = false" />
            <Button label="Salvar" :loading="isSaving" @click="handleSave" />
          </div>
        </div>
      </template>
    </Drawer>
  </ManagerShell>
</template>

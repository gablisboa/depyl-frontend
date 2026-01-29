<script setup>
import { ref } from 'vue'
import Avatar from 'primevue/avatar'
import Button from 'primevue/button'
import Card from 'primevue/card'
import DataView from 'primevue/dataview'
import Drawer from 'primevue/drawer'
import FileUpload from 'primevue/fileupload'
import InputSwitch from 'primevue/inputswitch'
import InputText from 'primevue/inputtext'
import Message from 'primevue/message'
import MultiSelect from 'primevue/multiselect'
import Stepper from 'primevue/stepper'
import Step from 'primevue/step'
import StepList from 'primevue/steplist'
import StepPanel from 'primevue/steppanel'
import StepPanels from 'primevue/steppanels'
import Tag from 'primevue/tag'
import ManagerShell from '@/components/manager/ManagerShell.vue'

defineOptions({
  name: 'ManagerProductionView',
})

const productionCycles = ref([
  {
    id: 'cycle-2026-03',
    title: 'Março 2026',
    period: '01 de Janeiro → 31 de Janeiro',
    importer: 'user.name',
    billingTotal: 157890,
    bonusTotal: 98500,
    status: 'Concluido',
  },
  {
    id: 'cycle-2026-02',
    title: 'Fevereiro 2026',
    period: '01 de Janeiro → 31 de Janeiro',
    importer: 'user.name',
    billingTotal: 142750,
    bonusTotal: 85200,
    status: 'Concluido',
  },
  {
    id: 'cycle-2026-01',
    title: 'Janeiro 2026',
    period: '01 de Janeiro → 31 de Janeiro',
    importer: 'user.name',
    billingTotal: 110400,
    bonusTotal: 165900,
    status: 'Concluido',
  },
  {
    id: 'cycle-2025-12a',
    title: 'Dezembro 2025',
    period: '01 de Janeiro → 31 de Janeiro',
    importer: 'user.name',
    billingTotal: 78120,
    bonusTotal: 130600,
    status: 'Concluido',
  },
  {
    id: 'cycle-2025-12b',
    title: 'Dezembro 2025',
    period: '01 de Janeiro → 31 de Janeiro',
    importer: 'user.name',
    billingTotal: 78120,
    bonusTotal: 130600,
    status: 'Concluido',
  },
])

const selectedItemId = ref(null)

const isDrawerOpen = ref(false)
const activeStep = ref('1')
const form = ref({
  name: 'Março 2026',
  baseBilling: '',
  basePercent: '',
  stores: [],
})
const individualGoals = ref([
  {
    id: 'goal-individual',
    label: 'Meta Individual',
    percent: '2%',
    description:
      'Se habilitado, o sistema irá criar automaticamente Metas Individuais com base nos dados de importação.',
    enabled: true,
  },
  {
    id: 'goal-ticket',
    label: 'Ticket Médio',
    percent: '1%',
    description:
      'Se habilitado, o sistema irá criar automaticamente Metas de Ticket Médio com base nos dados de importação.',
    enabled: true,
  },
])
const storeGoals = ref([
  {
    id: 'goal-gold',
    label: 'Ouro',
    percent: '5%',
    description:
      'Se habilitado, o sistema irá criar automaticamente Metas de Ouro com base nos dados de importação.',
    enabled: true,
  },
  {
    id: 'goal-silver',
    label: 'Prata',
    percent: '5%',
    description:
      'Se habilitado, o sistema irá criar automaticamente Metas de Prata com base nos dados de importação.',
    enabled: true,
  },
  {
    id: 'goal-bronze',
    label: 'Bronze',
    percent: '5%',
    description:
      'Se habilitado, o sistema irá criar automaticamente Metas de Bronze com base nos dados de importação.',
    enabled: true,
  },
])
const storeOptions = ref([
  { label: 'Depyl Brasil', value: 'depyl-br' },
  { label: 'Depyl São Paulo', value: 'depyl-sp' },
  { label: 'Depyl São Luís', value: 'depyl-sl' },
  { label: 'Depyl Rio de Janeiro', value: 'depyl-rj' },
])

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

const handleItemClick = (item) => {
  selectedItemId.value = item.id
}

const handleStepperAction = () => {
  const steps = ['1', '2', '3']
  const currentIndex = steps.indexOf(activeStep.value)
  if (currentIndex === steps.length - 1) {
    isDrawerOpen.value = false
    activeStep.value = steps[0]
    return
  }
  activeStep.value = steps[currentIndex + 1]
}
</script>

<template>
  <ManagerShell
    title="Produção"
    description="Produções dos seus colaboradores"
    action-label="Importar Produção"
    action-icon="pi pi-plus"
  >
    <template #actions>
      <Button label="Importar Produção" icon="pi pi-plus" @click="isDrawerOpen = true" />
    </template>
    <DataView :value="productionCycles">
      <template #list="slotProps">
        <div class="flex w-full flex-col gap-4">
          <div
            v-for="item in slotProps.items"
            :key="item.id"
            class="flex w-full flex-wrap items-center justify-between gap-4 rounded-2xl border border-surface p-4 transition"
            :class="selectedItemId === item.id ? 'shadow-sm' : 'hover:shadow-sm'"
            role="button"
            tabindex="0"
            @click="handleItemClick(item)"
          >
            <div class="flex min-w-0 items-center gap-4">
              <Avatar icon="pi pi-file" shape="square" class="h-10 w-10 rounded-xl" />
              <div class="min-w-0">
                <p class="text-sm font-semibold text-color">{{ item.title }}</p>
                <p class="text-xs text-muted-color">Período: {{ item.period }}</p>
                <div class="mt-2 flex items-center gap-3 text-xs text-muted-color">
                  <Avatar label="UN" shape="circle" class="h-7 w-7 text-[10px]" />
                  <span
                    >Importado por:
                    <span class="font-semibold text-color">{{ item.importer }}</span></span
                  >
                </div>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-6 text-sm">
              <div class="text-right">
                <p class="text-lg font-semibold text-color">
                  {{ currency.format(item.billingTotal) }}
                </p>
                <p class="text-xs text-muted-color">Faturamento</p>
              </div>
              <div class="text-right">
                <p class="text-lg font-semibold text-color">
                  {{ currency.format(item.bonusTotal) }}
                </p>
                <p class="text-xs text-muted-color">Premiação</p>
              </div>
              <Tag :value="item.status" severity="success" />
            </div>
          </div>
        </div>
      </template>
    </DataView>

    <Drawer v-model:visible="isDrawerOpen" position="full" class="w-full">
      <div class="flex flex-col gap-6">
        <div class="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 class="text-xl font-semibold text-color">Nova Produção</h2>
            <p class="text-sm text-muted-color">Configure regras e importe o arquivo</p>
          </div>
          <div class="flex items-center gap-2">
            <Button label="Cancelar" severity="secondary" @click="isDrawerOpen = false" />
            <Button
              :label="activeStep === '3' ? 'Concluir' : 'Avançar'"
              icon="pi pi-arrow-right"
              iconPos="right"
              @click="handleStepperAction"
            />
          </div>
        </div>

        <Stepper v-model:value="activeStep">
          <StepList>
            <Step value="1">Configurações</Step>
            <Step value="2">Importar</Step>
            <Step value="3">Confirmar</Step>
          </StepList>
          <StepPanels>
            <StepPanel value="1">
              <div class="flex flex-col gap-6 pt-6">
                <div class="grid gap-6 lg:grid-cols-2">
                  <Card class="rounded-2xl border border-surface">
                    <template #content>
                      <h3 class="text-base font-semibold text-color">Sobre esta importação</h3>
                      <p class="text-sm text-muted-color">
                        Para ajudar você a reconhecer essa importação no sistema
                      </p>
                      <div class="mt-4 flex flex-col gap-2">
                        <label class="text-sm font-medium text-color" for="production-name"
                          >Nome</label
                        >
                        <InputText
                          id="production-name"
                          v-model="form.name"
                          placeholder="Nome da produção"
                        />
                      </div>
                    </template>
                  </Card>
                  <Card class="rounded-2xl border border-surface">
                    <template #content>
                      <h3 class="text-base font-semibold text-color">Regras Base</h3>
                      <p class="text-sm text-muted-color">Parâmetros Globais do ciclo</p>
                      <div class="mt-4 flex flex-col gap-4">
                        <div class="flex flex-col gap-2">
                          <label class="text-sm font-medium text-color" for="production-billing">
                            Quanto seu time precisa produzir?
                          </label>
                          <p class="text-xs text-muted-color">
                            Este é o valor gatilho para que seus colaboradores atinjam a meta no
                            ciclo
                          </p>
                          <InputText
                            id="production-billing"
                            v-model="form.baseBilling"
                            placeholder="Faturamento mínimo"
                            inputmode="decimal"
                          />
                        </div>
                        <div class="flex flex-col gap-2">
                          <label class="text-sm font-medium text-color" for="production-percent"
                            >Percentual Base (%)</label
                          >
                          <InputText
                            id="production-percent"
                            v-model="form.basePercent"
                            placeholder="Value"
                            inputmode="decimal"
                          />
                        </div>
                      </div>
                    </template>
                  </Card>
                </div>

                <div class="grid gap-6 lg:grid-cols-2">
                  <Card class="rounded-2xl border border-surface">
                    <template #content>
                      <h3 class="text-base font-semibold text-color">Metas Individuais</h3>
                      <p class="text-sm text-muted-color">
                        Bonus adicionais por gatilhos individuais
                      </p>
                      <div class="mt-4 flex flex-col gap-3">
                        <div
                          v-for="goal in individualGoals"
                          :key="goal.id"
                          class="flex items-center justify-between gap-4 rounded-xl border border-surface p-4"
                        >
                          <div class="flex items-start gap-3">
                            <Tag :value="goal.percent" severity="success" />
                            <div>
                              <p class="text-sm font-semibold text-color">{{ goal.label }}</p>
                              <p class="text-xs text-muted-color">{{ goal.description }}</p>
                            </div>
                          </div>
                          <InputSwitch v-model="goal.enabled" />
                        </div>
                      </div>
                      <div class="mt-4 flex justify-end">
                        <Button label="Adicionar nova meta" severity="secondary" />
                      </div>
                    </template>
                  </Card>
                  <Card class="rounded-2xl border border-surface">
                    <template #content>
                      <h3 class="text-base font-semibold text-color">Metas de Loja</h3>
                      <p class="text-sm text-muted-color">
                        Bonus adicionais por gatilhos de faturamento e produção geral
                      </p>
                      <div class="mt-4 flex flex-col gap-3">
                        <div
                          v-for="goal in storeGoals"
                          :key="goal.id"
                          class="flex items-center justify-between gap-4 rounded-xl border border-surface p-4"
                        >
                          <div class="flex items-start gap-3">
                            <Tag :value="goal.percent" severity="success" />
                            <div>
                              <p class="text-sm font-semibold text-color">{{ goal.label }}</p>
                              <p class="text-xs text-muted-color">{{ goal.description }}</p>
                            </div>
                          </div>
                          <InputSwitch v-model="goal.enabled" />
                        </div>
                      </div>
                      <div class="mt-4 flex justify-end">
                        <Button label="Adicionar nova meta" severity="secondary" />
                      </div>
                    </template>
                  </Card>
                </div>
              </div>
            </StepPanel>
            <StepPanel value="2">
              <div class="flex flex-col gap-6 pt-6">
                <Card class="rounded-2xl border border-surface">
                  <template #content>
                    <h3 class="text-base font-semibold text-color">Importar arquivo</h3>
                    <p class="text-sm text-muted-color">
                      Escolha o arquivo com as metas e colaboradores para este ciclo.
                    </p>
                    <div class="mt-4 flex flex-col gap-3">
                      <FileUpload
                        mode="basic"
                        name="production-import"
                        chooseLabel="Selecionar arquivo"
                        :auto="false"
                        :customUpload="true"
                      />
                      <p class="text-xs text-muted-color">Formatos aceitos: .csv, .xlsx</p>
                    </div>
                  </template>
                </Card>
                <Card class="rounded-2xl border border-surface">
                  <template #content>
                    <h3 class="text-base font-semibold text-color">Lojas selecionadas</h3>
                    <p class="text-sm text-muted-color">
                      Defina em quais lojas a produção será aplicada.
                    </p>
                    <div class="mt-4">
                      <MultiSelect
                        v-model="form.stores"
                        :options="storeOptions"
                        optionLabel="label"
                        optionValue="value"
                        display="chip"
                        placeholder="Selecione as lojas"
                        class="w-full"
                      />
                    </div>
                  </template>
                </Card>
              </div>
            </StepPanel>
            <StepPanel value="3">
              <div class="flex flex-col gap-6 pt-6">
                <div class="grid gap-6 lg:grid-cols-2">
                  <Card class="rounded-2xl border border-surface">
                    <template #content>
                      <h3 class="text-base font-semibold text-color">Resumo da importação</h3>
                      <div class="mt-4 flex flex-col gap-3 text-sm text-muted-color">
                        <div class="flex items-center justify-between gap-2">
                          <span>Nome</span>
                          <span class="font-semibold text-color">{{
                            form.name || 'Sem nome'
                          }}</span>
                        </div>
                        <div class="flex items-center justify-between gap-2">
                          <span>Faturamento mínimo</span>
                          <span class="font-semibold text-color">{{
                            form.baseBilling || '--'
                          }}</span>
                        </div>
                        <div class="flex items-center justify-between gap-2">
                          <span>Percentual Base</span>
                          <span class="font-semibold text-color">
                            {{ form.basePercent ? `${form.basePercent}%` : '--' }}
                          </span>
                        </div>
                      </div>
                    </template>
                  </Card>
                  <Card class="rounded-2xl border border-surface">
                    <template #content>
                      <h3 class="text-base font-semibold text-color">Metas aplicadas</h3>
                      <div class="mt-4 flex flex-col gap-3 text-sm text-muted-color">
                        <div class="flex items-center justify-between gap-2">
                          <span>Metas Individuais</span>
                          <span class="font-semibold text-color">
                            {{ individualGoals.filter((goal) => goal.enabled).length }}
                          </span>
                        </div>
                        <div class="flex items-center justify-between gap-2">
                          <span>Metas de Loja</span>
                          <span class="font-semibold text-color">
                            {{ storeGoals.filter((goal) => goal.enabled).length }}
                          </span>
                        </div>
                        <div class="flex items-center justify-between gap-2">
                          <span>Lojas selecionadas</span>
                          <span class="font-semibold text-color">{{ form.stores.length }}</span>
                        </div>
                      </div>
                    </template>
                  </Card>
                </div>
                <Message severity="success" :closable="false">
                  Revise as informações antes de concluir. Você poderá ajustar metas individuais
                  depois da importação.
                </Message>
              </div>
            </StepPanel>
          </StepPanels>
        </Stepper>
      </div>
    </Drawer>
  </ManagerShell>
</template>

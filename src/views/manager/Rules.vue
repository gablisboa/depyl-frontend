<script setup>
import { ref } from 'vue'
import Button from 'primevue/button'
import Card from 'primevue/card'
import SelectButton from 'primevue/selectbutton'
import ManagerDrawerForm from '@/components/manager/ManagerDrawerForm.vue'
import ManagerRulesDataView from '../../components/manager/ManagerRulesDataView.vue'

defineOptions({
  name: 'ManagerRulesView',
})

const rules = ref([
  { id: 'rule-1', name: 'Nome da Regra 1', percent: 3.0 },
  { id: 'rule-2', name: 'Nome da Regra 2', percent: 5.5 },
  { id: 'rule-3', name: 'Nome da Regra 3', percent: 4.2 },
  { id: 'rule-4', name: 'Nome da Regra 4', percent: 7.8 },
  { id: 'rule-5', name: 'Nome da Regra 5', percent: 6.1 },
  { id: 'rule-6', name: 'Nome da Regra 6', percent: 2.9 },
  { id: 'rule-7', name: 'Nome da Regra 7', percent: 8.4 },
])

const selectedRuleId = ref(null)
const ruleFilters = [
  { label: 'Individuais', value: 'individual' },
  { label: 'Loja', value: 'store' },
]
const selectedRuleFilter = ref(ruleFilters[0].value)

const isDrawerOpen = ref(false)

const handleSelect = (item) => {
  selectedRuleId.value = item.id
}

const handleEdit = (item) => {
  selectedRuleId.value = item.id
}

const handleSettings = (item) => {
  selectedRuleId.value = item.id
}
</script>

<template>
  <div class="min-h-[calc(100vh-80px)] w-full text-color">
    <section class="mx-auto flex min-w-0 max-w-6xl flex-col gap-6 px-6 py-8">
      <Card class="rounded-2xl border border-surface">
        <template #content>
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 class="text-2xl font-semibold text-color">Metas</h1>
              <p class="text-sm text-muted-color">Configure metas para seus colaboradores</p>
            </div>
            <Button label="Nova Meta" icon="pi pi-plus" @click="isDrawerOpen = true" />
          </div>
        </template>
      </Card>

      <SelectButton
        v-model="selectedRuleFilter"
        :options="ruleFilters"
        optionLabel="label"
        optionValue="value"
        class="w-fit"
      />

      <ManagerRulesDataView
        :items="rules"
        :selected-id="selectedRuleId"
        @select="handleSelect"
        @edit="handleEdit"
        @settings="handleSettings"
      />

      <ManagerDrawerForm
        v-model:visible="isDrawerOpen"
        title="Nova Regra"
        description="Defina a meta e as lojas aplicadas."
        name-placeholder="Nome da regra"
        id-prefix="rule"
      />
    </section>
  </div>
</template>

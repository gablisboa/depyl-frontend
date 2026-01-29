<script setup>
import { computed, ref } from 'vue'
import Button from 'primevue/button'
import Drawer from 'primevue/drawer'
import InputText from 'primevue/inputtext'
import MultiSelect from 'primevue/multiselect'

defineOptions({
  name: 'ManagerDrawerForm',
})

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  namePlaceholder: {
    type: String,
    default: 'Nome',
  },
  idPrefix: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:visible'])

const drawerVisible = computed({
  get: () => props.visible,
  set: (value) => emit('update:visible', value),
})

const form = ref({
  name: '',
  percent: '',
  stores: [],
})
const storeOptions = ref([
  { label: 'Depyl Brasil', value: 'depyl-br' },
  { label: 'Depyl São Paulo', value: 'depyl-sp' },
  { label: 'Depyl São Luís', value: 'depyl-sl' },
  { label: 'Depyl Rio de Janeiro', value: 'depyl-rj' },
])
</script>

<template>
  <Drawer v-model:visible="drawerVisible" position="right" class="w-full sm:w-md">
    <template #header>
      <div>
        <h2 class="text-lg font-semibold text-slate-900">{{ title }}</h2>
        <p class="text-sm text-slate-500">{{ description }}</p>
      </div>
    </template>

    <div class="flex flex-col gap-5">
      <div class="flex flex-col gap-2">
        <label class="text-sm font-medium text-slate-700" :for="`${idPrefix}-name`">Nome</label>
        <InputText :id="`${idPrefix}-name`" v-model="form.name" :placeholder="namePlaceholder" />
      </div>
      <div class="flex flex-col gap-2">
        <label class="text-sm font-medium text-slate-700" :for="`${idPrefix}-percent`">Percentual</label>
        <InputText
          :id="`${idPrefix}-percent`"
          v-model="form.percent"
          type="number"
          placeholder="Percentual base"
        />
      </div>
      <div class="flex flex-col gap-2">
        <label class="text-sm font-medium text-slate-700" :for="`${idPrefix}-stores`">Lojas</label>
        <MultiSelect
          :id="`${idPrefix}-stores`"
          v-model="form.stores"
          :options="storeOptions"
          optionLabel="label"
          optionValue="value"
          display="chip"
          placeholder="Selecione as lojas"
        />
      </div>
    </div>

    <template #footer>
      <div class="flex justify-end gap-2">
        <Button label="Cancelar" severity="secondary" @click="drawerVisible = false" />
        <Button label="Salvar" />
      </div>
    </template>
  </Drawer>
</template>

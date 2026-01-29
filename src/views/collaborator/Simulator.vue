<script setup>
import { computed, ref } from 'vue'
import Button from 'primevue/button'
import Card from 'primevue/card'
import Divider from 'primevue/divider'
import Message from 'primevue/message'
import SelectButton from 'primevue/selectbutton'
import Tag from 'primevue/tag'

defineOptions({
  name: 'CollaboratorSimulator',
})

const presets = [
  { label: 'R$ 10.000', value: 10000 },
  { label: 'R$ 120.000', value: 120000 },
  { label: 'R$ 150.000', value: 150000 },
  { label: 'R$ 180.000', value: 180000 },
]

const selectedPreset = ref(presets[0].value)
const activationThreshold = 4000

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

const billingTotal = computed(() => currency.format(selectedPreset.value))
const goalTotal = computed(() => currency.format(activationThreshold))
const isActivated = computed(() => selectedPreset.value >= activationThreshold)
const activationLabel = computed(() => (isActivated.value ? 'Ativada' : 'Inativa'))
const activationSeverity = computed(() => (isActivated.value ? 'success' : 'danger'))
</script>

<template>
  <div class="min-h-screen text-color">
    <section class="mx-auto flex w-full max-w-md flex-col gap-6 px-6 py-8 sm:hidden">
      <header class="space-y-2">
        <p class="text-xs uppercase tracking-[0.3em] text-muted-color">Simulador</p>
        <h1 class="text-2xl font-semibold">Simule sua produção</h1>
        <p class="text-sm text-muted-color">
          Acompanhe seus resultados e entenda quando sua premiação é ativada.
        </p>
      </header>

      <Message severity="info">
        <div class="space-y-1">
          <p class="text-base font-semibold text-color">Entenda como funciona</p>
          <p class="text-sm text-muted-color">
            O ciclo e os bônus serão aplicados ao atingir a meta mínima de produção.
          </p>
        </div>
      </Message>

      <div class="space-y-4">
        <Card class="rounded-3xl border border-surface">
          <template #title>
            <p class="text-xs uppercase tracking-[0.2em] text-muted-color">Faturamento</p>
          </template>
          <template #content>
            <p class="text-3xl font-semibold text-color">{{ billingTotal }}</p>
          </template>
        </Card>

        <Card class="rounded-3xl border border-surface">
          <template #title>
            <p class="text-base font-semibold text-color">Ativação de Premiação</p>
          </template>
          <template #content>
            <div class="flex gap-3">
              <Card class="flex-1 rounded-3xl border border-surface">
                <template #title>
                  <p class="text-xs uppercase tracking-[0.2em] text-muted-color">Meta Individual</p>
                </template>
                <template #content>
                  <p class="text-2xl font-semibold text-color">{{ goalTotal }}</p>
                </template>
              </Card>
              <Card
                class="flex min-w-[120px] flex-1 items-center justify-center rounded-3xl border border-surface"
              >
                <template #content>
                  <div class="space-y-2 text-center">
                    <p class="text-xs uppercase tracking-[0.2em] text-muted-color">Status</p>
                    <Tag :value="activationLabel" :severity="activationSeverity" />
                  </div>
                </template>
              </Card>
            </div>
          </template>
        </Card>
      </div>

      <Card class="rounded-3xl border border-surface">
        <template #title>
          <p class="text-center text-base font-semibold text-color">Simule sua produção</p>
        </template>
        <template #content>
          <SelectButton
            v-model="selectedPreset"
            :options="presets"
            option-label="label"
            option-value="value"
            class="w-full"
          />
          <Divider class="my-4" />
          <div class="text-center text-sm text-muted-color">
            Produção selecionada: <span class="font-semibold text-color">{{ billingTotal }}</span>
          </div>
        </template>
      </Card>

      <Button
        class="mt-2 w-full rounded-3xl"
        label="Próximo"
        icon="pi pi-arrow-right"
        icon-pos="right"
      />
    </section>

    <section class="hidden min-h-screen items-center justify-center px-6 py-16 text-center sm:flex">
      <Card class="max-w-md rounded-3xl border border-surface">
        <template #title>
          <p class="text-lg font-semibold text-color">Disponível apenas no mobile.</p>
        </template>
        <template #content>
          <p class="text-sm text-muted-color">
            Acesse pelo celular para utilizar o simulador de produção.
          </p>
        </template>
      </Card>
    </section>
  </div>
</template>

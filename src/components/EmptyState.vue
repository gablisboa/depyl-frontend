<script setup>
import Button from 'primevue/button'

defineProps({
  icon: {
    type: String,
    default: null,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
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

const emit = defineEmits(['action'])
</script>

<template>
  <div class="rounded-2xl border border-surface p-8">
    <div class="flex flex-col items-center gap-4 text-center">
      <i v-if="icon" :class="['pi', icon, 'text-3xl', 'text-muted-color']" aria-hidden="true"></i>
      <div class="space-y-2">
        <p class="text-base font-semibold text-color">{{ title }}</p>
        <p v-if="description" class="text-sm text-muted-color">
          {{ description }}
        </p>
      </div>
      <Button
        v-if="actionLabel"
        :label="actionLabel"
        :icon="actionIcon || undefined"
        @click="emit('action')"
      />
    </div>
  </div>
</template>

<script setup>
defineOptions({
  name: 'CollaboratorStat',
})

defineProps({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
})
</script>

<template>
  <div class="text-right">
    <p class="text-lg font-semibold text-color">{{ value }}</p>
    <p class="text-xs text-muted-color">{{ label }}</p>
  </div>
</template>

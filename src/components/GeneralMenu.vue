<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

defineOptions({
  name: 'GeneralMenu',
})

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
})

const route = useRoute()
const activeRoute = computed(() => route.path)
</script>

<template>
  <nav class="w-full space-y-2">
    <RouterLink
      v-for="item in props.items"
      :key="item.id"
      :to="item.to"
      class="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition"
      :class="
        activeRoute === item.to
          ? 'bg-pink-100 text-pink-700'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      "
    >
      <i :class="item.icon" />
      <span>{{ item.label }}</span>
    </RouterLink>
  </nav>
</template>

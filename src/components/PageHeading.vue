<template>
  <header class="flex w-full flex-wrap gap-4 lg:gap-8">
    <div class="mr-auto flex min-w-fit items-center gap-4">
      <div class="size-16 overflow-clip rounded-xl border border-surface" v-if="showAvatar">
        <Avatar :label="avatarLabel" :image="avatarImage" size="xlarge" />
      </div>
      <div class="flex w-full flex-col">
        <h1 class="text-xl font-medium leading-relaxed">{{ title }}</h1>
        <p class="text-muted-color">{{ description }}</p>
      </div>
    </div>
    <div class="flex h-fit justify-end gap-3">
      <slot name="actions"></slot>
    </div>
  </header>
</template>

<script setup>
defineOptions({ name: 'PageHeadingComponent' })

defineProps({
  title: {
    type: String,
  },
  description: {
    type: String,
  },
  showAvatar: {
    type: Boolean,
  },
  avatarLabel: {
    type: String,
  },
  avatarImage: {
    type: String,
  },
})
</script>

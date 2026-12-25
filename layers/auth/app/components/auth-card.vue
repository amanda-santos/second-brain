<script setup lang="ts">
const { error = "", success = "" } = defineProps<{ error?: string; success?: string }>();
</script>

<template>
  <UContainer class="flex justify-center py-10">
    <UPageCard class="w-full max-w-md">
      <UAlert v-if="error" role="alert" color="error" variant="subtle" :title="error" />
      <UAlert v-if="success" role="status" color="success" variant="subtle" :title="success" />
      <slot />
    </UPageCard>
  </UContainer>
</template>

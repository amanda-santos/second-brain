<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
  <UAlert
    role="note"
    color="info"
    variant="subtle"
    icon="i-lucide-info"
    :title="t('disclaimer.title')"
  >
    <template #description>
      <p>{{ t("disclaimer.description") }}</p>
      <p class="mt-2 font-medium">{{ t("disclaimer.redFlags") }}</p>
    </template>
  </UAlert>
</template>

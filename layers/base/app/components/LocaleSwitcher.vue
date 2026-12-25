<script setup lang="ts">
import { en, pt_br } from "@nuxt/ui/locale";

const { locale, t } = useI18n();
const switchLocalePath = useSwitchLocalePath();

const selected = computed(() => (locale.value === "pt" ? pt_br.code : en.code));

async function changeLocale(code: string | undefined) {
  if (code === en.code) await navigateTo(switchLocalePath("en"));
  if (code === pt_br.code) await navigateTo(switchLocalePath("pt"));
}
</script>

<template>
  <ULocaleSelect
    :model-value="selected"
    :locales="[en, pt_br]"
    :aria-label="t('language.label')"
    class="w-52"
    @update:model-value="changeLocale"
  />
</template>

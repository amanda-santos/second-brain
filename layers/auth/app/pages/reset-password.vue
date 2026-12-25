<script setup lang="ts">
import type { AuthFormField, FormSubmitEvent } from "@nuxt/ui";

const { t } = useI18n();
const localePath = useLocalePath();
const route = useRoute();

const token = typeof route.query.token === "string" ? route.query.token : "";
const error = ref(token ? "" : t("auth.error.invalidLink"));
const success = ref("");
const loading = ref(false);

const fields = computed<AuthFormField[]>(() => [
  {
    name: "password",
    type: "password",
    label: t("auth.newPassword"),
    description: t("auth.passwordHint"),
    autocomplete: "new-password",
    required: true,
  },
]);

async function submit(event: FormSubmitEvent<{ password: string }>) {
  loading.value = true;
  const result = await authClient.resetPassword({ newPassword: event.data.password, token });
  loading.value = false;
  error.value = result.error ? t(authErrorKey(result.error)) : "";
  success.value = result.error ? "" : t("auth.passwordChanged");
}
</script>

<template>
  <AuthCard :error="error" :success="success">
    <UAuthForm
      v-if="token && !success"
      :title="t('auth.newPassword')"
      :fields="fields"
      :submit="{ label: t('auth.savePassword') }"
      :loading="loading"
      @submit="submit"
    />
    <ULink :to="localePath(token ? '/login' : '/forgot-password')">
      {{ token ? t("auth.signIn") : t("auth.forgot") }}
    </ULink>
  </AuthCard>
</template>

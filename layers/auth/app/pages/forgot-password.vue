<script setup lang="ts">
import type { AuthFormField, FormSubmitEvent } from "@nuxt/ui";

const { t } = useI18n();
const localePath = useLocalePath();

const error = ref("");
const success = ref("");
const loading = ref(false);

const fields = computed<AuthFormField[]>(() => [
  { name: "email", type: "email", label: t("auth.email"), autocomplete: "email", required: true },
]);

async function submit(event: FormSubmitEvent<{ email: string }>) {
  loading.value = true;
  const result = await authClient.requestPasswordReset({
    email: event.data.email,
    redirectTo: localePath("/reset-password"),
  });
  loading.value = false;
  error.value = result.error ? t(authErrorKey(result.error)) : "";
  success.value = result.error ? "" : t("auth.resetSent");
}
</script>

<template>
  <AuthCard :error="error" :success="success">
    <UAuthForm
      :title="t('auth.forgot')"
      :fields="fields"
      :submit="{ label: t('auth.sendLink') }"
      :loading="loading"
      @submit="submit"
    >
      <template #footer>
        <ULink :to="localePath('/login')">{{ t("auth.signIn") }}</ULink>
      </template>
    </UAuthForm>
  </AuthCard>
</template>

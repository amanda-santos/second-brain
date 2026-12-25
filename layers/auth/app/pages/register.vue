<script setup lang="ts">
import type { AuthFormField, FormSubmitEvent } from "@nuxt/ui";

const { t } = useI18n();
const localePath = useLocalePath();

const error = ref("");
const success = ref("");
const loading = ref(false);

const fields = computed<AuthFormField[]>(() => [
  { name: "name", type: "text", label: t("auth.name"), autocomplete: "name", required: true },
  { name: "email", type: "email", label: t("auth.email"), autocomplete: "email", required: true },
  {
    name: "password",
    type: "password",
    label: t("auth.password"),
    description: t("auth.passwordHint"),
    autocomplete: "new-password",
    required: true,
  },
]);

async function submit(event: FormSubmitEvent<{ name: string; email: string; password: string }>) {
  loading.value = true;
  const result = await authClient.signUp.email({
    ...event.data,
    callbackURL: localePath("/account"),
  });
  loading.value = false;
  error.value = result.error ? t(authErrorKey(result.error)) : "";
  success.value = result.error ? "" : t("auth.checkEmail");
}
</script>

<template>
  <AuthCard :error="error" :success="success">
    <UAuthForm
      :title="t('auth.createAccount')"
      :fields="fields"
      :submit="{ label: t('auth.createAccount') }"
      :loading="loading"
      @submit="submit"
    >
      <template #footer>
        <ULink :to="localePath('/login')">{{ t("auth.haveAccount") }}</ULink>
      </template>
    </UAuthForm>
  </AuthCard>
</template>

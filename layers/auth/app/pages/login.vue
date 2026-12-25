<script setup lang="ts">
import type { AuthFormField, FormSubmitEvent } from "@nuxt/ui";

const { t } = useI18n();
const localePath = useLocalePath();
const route = useRoute();

const error = ref(route.query.error ? t("auth.error.invalidLink") : "");
const loading = ref(false);

const fields = computed<AuthFormField[]>(() => [
  { name: "email", type: "email", label: t("auth.email"), autocomplete: "email", required: true },
  {
    name: "password",
    type: "password",
    label: t("auth.password"),
    autocomplete: "current-password",
    required: true,
  },
]);

async function submit(event: FormSubmitEvent<{ email: string; password: string }>) {
  loading.value = true;
  const result = await authClient.signIn.email({
    ...event.data,
    callbackURL: localePath("/account"),
  });
  loading.value = false;
  error.value = result.error ? t(authErrorKey(result.error)) : "";
}
</script>

<template>
  <AuthCard :error="error">
    <UAuthForm
      :title="t('auth.signIn')"
      :fields="fields"
      :submit="{ label: t('auth.signIn') }"
      :loading="loading"
      @submit="submit"
    >
      <template #footer>
        <ULink :to="localePath('/forgot-password')">{{ t("auth.forgot") }}</ULink>
        ·
        <ULink :to="localePath('/register')">{{ t("auth.createAccount") }}</ULink>
      </template>
    </UAuthForm>
  </AuthCard>
</template>

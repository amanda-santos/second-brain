<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();
const route = useRoute();

const { data: session } = await authClient.useSession(useFetch);

if (!session.value) {
  await navigateTo(localePath({ path: "/login", query: route.query }));
}

async function signOut() {
  await authClient.signOut();
  await navigateTo(localePath("/login"));
}
</script>

<template>
  <AuthCard>
    <h1 class="text-xl font-semibold text-highlighted">{{ t("auth.account") }}</h1>
    <p>{{ session?.user.name }} · {{ session?.user.email }}</p>
    <UButton :label="t('auth.signOut')" color="neutral" variant="subtle" @click="signOut" />
  </AuthCard>
</template>

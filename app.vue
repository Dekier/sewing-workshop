<template>
  <NuxtLayout>
    <NuxtPage />
    <Cookies v-if="visibleCookies && route.path !== '/panel'" @choose="choose" />
  </NuxtLayout>
</template>
<style>
html,
body {
  margin: 0;
  padding: 0;
  height: 100%;
  width: 100%;
}
#app {
  height: 100%;
  width: 100%;
}
html {
  scroll-behavior: smooth;
}
</style>

<script setup lang="ts">
const visibleCookies = ref(false);
const route = useRoute();
const { $cookieConsent } = useNuxtApp();

const choose = (granted: boolean) => {
  visibleCookies.value = false;
  localStorage.setItem("cookie-consent", granted ? "granted" : "denied");
  if (granted) $cookieConsent.accept();
};

onMounted(() => {
  visibleCookies.value = !localStorage.getItem("cookie-consent");
});
</script>

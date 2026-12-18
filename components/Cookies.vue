<template>
  <div class="Cookies__main-container" role="dialog" aria-label="Zgoda na pliki cookies">
    <p class="Cookies__text">
      Za Twoją zgodą używam plików cookies Google Analytics, żeby sprawdzać, jak
      korzystasz ze strony. Bez zgody strona działa tak samo.
    </p>
    <div class="Cookies__actions">
      <button type="button" class="Cookies__btn Cookies__btn--secondary" @click="emit('choose', false)">
        Odrzucam
      </button>
      <button type="button" class="Cookies__btn" @click="emit('choose', true)">Akceptuję</button>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ choose: [granted: boolean] }>();
</script>

<style src="./Cookies.scss" lang="scss" scoped></style>

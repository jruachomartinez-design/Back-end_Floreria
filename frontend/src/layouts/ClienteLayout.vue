<script setup>
import ClientNavigationBar from './ClientNavigationBar.vue'
import FooterClient from './FooterClient.vue'
</script>

<template>
  <ClientNavigationBar />

  <main class="contenido">
    <RouterView />
  </main>

  <FooterClient />
</template>

<style scoped>
.contenido {
  min-height: 70vh;
}
</style>
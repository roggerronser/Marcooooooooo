<template>
  <div>
    <h1>Error 404 - Página no encontrada</h1>
    <p>La ruta "{{ route.fullPath }}" no existe</p>
    <RouterLink :to="{name:'/alumno/'}">
      Ir a alumnos
    </RouterLink>
    <br>
    <RouterLink :to="{name:'/'}">
      Ir al dashboard
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute()
</script>

<style scoped>
</style>
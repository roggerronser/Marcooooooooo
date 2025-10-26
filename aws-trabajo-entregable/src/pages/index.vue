<template>
    <div>
      <h1>Dashboard</h1>
      <RouterLink :to="{name:'/alumno/'}">Ir a alumnos</RouterLink>
      <RouterLink :to="{name:'/alumno/[id]',params:{id:5}}">Ir al alumno 5</RouterLink>
    </div>
  </template>
  
  <script setup lang="ts">
  </script>
  
  <style scoped>
  </style>
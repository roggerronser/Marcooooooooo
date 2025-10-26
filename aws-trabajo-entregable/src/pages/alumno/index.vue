<template>
  <div>
    <h1>Alumnos</h1>
    <RouterLink :to="{name:'/'}">
      Ir al dashboard
    </RouterLink>
    <ul>
      <li v-for="alu in alumnos" :key="alu.id">
        {{ alu.id }} - {{ alu.name }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { supabase } from '@/lib/supabaseClient';
import { ref } from 'vue';

const alumnos = ref();

(async()=>{
  const {data,error}= await supabase.from ('alumno').select()
  if (error) console.log(error)
  alumnos.value= data
  console.log(data)
})()
</script>

<style scoped>
</style>
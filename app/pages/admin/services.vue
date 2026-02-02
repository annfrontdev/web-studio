<script setup lang='ts'>
import { useServices } from '~/composables/useServices';

const { status, execute } = useServices()

execute()
</script>

<template>
  <div v-if="status === 'pending'">Загрузка...</div>
  <NuxtPage v-else />
</template>

<script setup lang='ts'>
import { useServices } from '~/composables/useServices';

// const { data: services, status, error, refresh, clear } = useFetch('/api/services')
// provide('services', services)
const { status, execute } = useServices()

execute()
</script>

<template>
  <div v-if="status === 'pending'">Загрузка...</div>
  <NuxtPage v-else />
</template>

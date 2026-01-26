<script setup lang='ts'>
import DialogPopup from '~/components/DialogPopup.vue';
import { useDialopPopupStore } from '~/stores/dialog-modal'

const store = useDialopPopupStore()


</script>

<template>
  <div class="app">
    <NuxtPage />
    <DialogPopup v-if="store.isOpen" :question="store.question" @closePopup="store.closePopup"
      @approve="store.approve" />

    <ul>
      <li v-for="s in services" :key="s.id">{{ s.title }}</li>
    </ul>
  </div>
</template>

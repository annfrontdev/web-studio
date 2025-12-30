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
  </div>
</template>

<style lang='scss'></style>

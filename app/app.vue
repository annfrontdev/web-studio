<script setup lang='ts'>
import DialogPopup from '~/components/DialogPopup.vue';
import { useDialopPopupStore } from '~/stores/dialog-modal'
import { usePopupStore } from '~/stores/popup'

const dialogPopupStore = useDialopPopupStore()
const popupStore = usePopupStore()

const { isOpen, question } = storeToRefs(dialogPopupStore)
const { closeDialogModal, approve } = dialogPopupStore

const { closePopup } = popupStore
const { isPopupOpen, text } = storeToRefs(popupStore)


</script>

<template>
  <NuxtLayout>
    <div class="app">
      <NuxtPage />
      <DialogPopup v-if="isOpen" :question="question" @closePopup="closeDialogModal" @approve="approve" />
    </div>
    <BasePopup v-if="isPopupOpen" @closePopup="closePopup">{{ text }}</BasePopup>
  </NuxtLayout>
</template>

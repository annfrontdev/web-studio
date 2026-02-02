import { defineStore } from "pinia"

export const usePopupStore = defineStore('popup', () => {
    const isPopupOpen = ref(false)
    const text = ref('')

    function openPopup(q: string) {
        console.log('2 openPopup')

        isPopupOpen.value = true
        text.value = q


    }

    function closePopup() {
        isPopupOpen.value = false
        text.value = ''
    }

    return { isPopupOpen, openPopup, text, closePopup }
})
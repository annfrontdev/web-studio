import { defineStore } from "pinia"

export const useDialopPopupStore = defineStore('dialog-popup', () => {
    const isOpen = ref(false)
    const question = ref('')

    let resolver: ((value: boolean) => void) | null = null

    function openPopup(q: string) {
        console.log('2 openPopup')

        isOpen.value = true
        question.value = q

        return new Promise((resolve) => {
            console.log('3 promise executor')

            resolver = resolve
        })
    }

    function closePopup() {
        isOpen.value = false
        question.value = ''
        resolver?.(false)
        resolver = null
    }

    function approve() {
        console.log('4 approve click')

        resolver?.(true)
        resolver = null
    }

    return { isOpen, openPopup, question, closePopup, approve }
})
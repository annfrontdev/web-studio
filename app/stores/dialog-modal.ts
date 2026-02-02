import { defineStore } from "pinia"

export const useDialopPopupStore = defineStore('dialog-popup', () => {
    const isOpen = ref(false)
    const question = ref('')

    let resolver: ((value: boolean) => void) | null = null

    function openDialogModal(q: string) {
        console.log('2 openDialogModal')

        isOpen.value = true
        question.value = q

        return new Promise((resolve) => {
            console.log('3 promise executor')

            resolver = resolve
        })
    }

    function closeDialogModal() {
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

    return { isOpen, openDialogModal, question, closeDialogModal, approve }
})
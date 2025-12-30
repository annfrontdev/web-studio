<script setup lang='ts'>
import MainButton from '~/elements/MainButton.vue';
type Props = {
    question: string
}
defineProps<Props>()
defineEmits(['closePopup', 'approve'])
</script>

<template>
    <div class="dialog-popup">
        <div class="overlay"></div>
        <div class="dialog-popup__content">
            <p>{{ question }}</p>

            <div class="dialog-popup__controls">
                <MainButton @click="$emit('approve')" class="dialog-popup__button">Принять</MainButton>
                <MainButton @click="$emit('closePopup')" class="dialog-popup__button dialog-popup__button--cancel">
                    Отмена
                </MainButton>
            </div>

        </div>

    </div>
</template>

<style lang='scss'>
.dialog-popup {
    @include wrapper-with-overlay;
    align-items: flex-start;
    padding-top: 16px;

    &__content {
        background-color: #fff;
        border-radius: 8px;
        padding: 16px;
        animation: slide-bottom 0.2s ease-out;
        z-index: 101;

        p {
            font-weight: 600;
            text-align: center;
            margin: 0;
            margin-bottom: 16px;
        }
    }

    &__button {
        @include accent-button;
        border: 1px solid $primary;
        border-radius: 4px;
        padding: 8px;
        width: 100px;

        &--cancel {
            color: red;
            background-color: #fff;
            border-color: red;
        }
    }

    &__controls {
        display: flex;
        gap: 8px;
    }
}

@keyframes slide-bottom {
    0% {
        transform: translateY(-100%);
    }

    100% {
        transform: translateY(0);
    }
}
</style>
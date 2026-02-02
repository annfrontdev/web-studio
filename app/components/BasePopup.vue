<script setup lang='ts'>
defineEmits(['closePopup'])</script>

<template>
    <div class="base-popup">
        <div class="overlay" @click="$emit('closePopup')"></div>
        <div class="base-popup__content">
            <slot></slot>
        </div>
    </div>
</template>

<style lang='scss'>
.base-popup {
    @include wrapper-with-overlay;

    &__content {
        background-color: #fff;
        position: relative;
        z-index: 1;
        border-radius: 8px;
        overflow: hidden;
    }
}
</style>
<script setup lang='ts'></script>

<template>
    <button type="button" class="main-button">
        <slot></slot>
    </button>
</template>

<style lang='scss'>
.main-button {
    background-color: transparent;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    cursor: pointer;
}
</style>
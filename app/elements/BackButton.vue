<script setup lang='ts'>
type Props = {
    link: string
}
defineProps<Props>()
</script>

<template>
    <RouterLink :to="link" class="back-button">
        <Icon name="codicon:chevron-left" />
        <span>Назад</span>
    </RouterLink>
</template>

<style lang='scss'>
.back-button {
    @include accent-button;
    max-width: 80px;
    justify-content: space-between;
}
</style>
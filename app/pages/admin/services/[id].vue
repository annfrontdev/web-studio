<script setup lang='ts'>
import ServiceForm from '~/components/admin/ServiceForm.vue';
import BackButton from '~/elements/BackButton.vue';
import type { Service } from '~/types/services';

const storaged = ref<Service | null>(null)
const route = useRoute()
</script>

<template>
    <div class="service-page">
        <div class="wrapper">
            <BackButton link="/admin/services" />
            <h2>Редактирование услуги</h2>
            <ServiceForm />
        </div>
    </div>
</template>

<style lang='scss'>
.service-page {
    @include page;

    form {
        margin-top: 16px;
    }

    &__back {
        @include accent-button;
    }
}
</style>
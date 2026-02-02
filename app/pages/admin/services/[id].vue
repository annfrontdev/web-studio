<script setup lang='ts'>
import { useSingleService } from '~/composables/useSingleService';
import ServiceForm from '~/components/admin/ServiceForm.vue';
import BackButton from '~/elements/BackButton.vue';
import type { Service } from '~/types/services';
import { getParam } from '~/utils';


const storaged = ref<Service | null>(null)
const route = useRoute()
const id = getParam(route.params.id)

const { service } = useSingleService(id)
</script>

<template>
    <div class="service-page">
        <div class="wrapper">
            <BackButton link="/admin/services" />
            <h2>Редактирование услуги</h2>
            <ServiceForm v-if="service" :service="service"  />
            <div v-else>Услуга не найдена</div>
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
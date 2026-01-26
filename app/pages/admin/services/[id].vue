<script setup lang='ts'>
import { useServices } from '~/composables/useServices';
import { getService } from '~/api/session';
import ServiceForm from '~/components/admin/ServiceForm.vue';
import BackButton from '~/elements/BackButton.vue';
import type { Service } from '~/types/services';
import { getParam } from '~/utils';

const storaged = ref<Service | null>(null)
const route = useRoute()
const id = getParam(route.params.id)

const { services } = useServices()

onMounted(async () => {
    if (!route.params.id) return;
    console.log(route.params.id);

    storaged.value = await getService(id)
})
</script>

<template>
    <div class="service-page">
        <div class="wrapper">
            <BackButton link="/admin/services" />
            <h2>Редактирование услуги</h2>
            {{ services }}
            <!-- <ServiceForm /> -->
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
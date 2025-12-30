<script setup lang='ts'>
import ServiceForm from '~/components/admin/ServiceForm.vue';
import BackButton from '~/elements/BackButton.vue';
import { addService } from '~/api/session'
import type { Service } from '~/types/services';

const router = useRouter()

async function create(service: Service) {
    console.log(service);
    
    try {
        addService(service)
        router.push('/admin/services')
    } catch (error) {
        console.log('Sorry we have bug');
    }
}
</script>

<template>
    <div class="create-service-page">
        <div class="wrapper">
            <BackButton link="/admin/services" />
            <h2>Создание новой услуги</h2>
            <ServiceForm @submit="create" />
        </div>
    </div>
</template>

<style lang='scss'>
.create-service-page {
    @include page;
}
</style>
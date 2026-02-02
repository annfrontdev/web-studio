<script setup lang='ts'>
import ServiceForm from '~/components/admin/ServiceForm.vue';
import BackButton from '~/elements/BackButton.vue';
import type { Service } from '~/types/services';
import { usePopupStore } from '~/stores/popup'
const popupStore = usePopupStore()
const { openPopup } = popupStore

const router = useRouter()
const { create } = useSingleServiceActions()

async function createService(data: Service) {
    try {
        await create(data)
        openPopup('Услуга успешно добавлена')
    } catch (error) {
        console.log(error);
    }
}
</script>

<template>
    <div class="create-service-page">
        <div class="wrapper">
            <BackButton link="/admin/services" />
            <h2>Создание новой услуги</h2>
            <ServiceForm @create="createService" />
        </div>
    </div>
</template>

<style lang='scss'>
.create-service-page {
    @include page;
}
</style>
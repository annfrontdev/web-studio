<script setup lang='ts'>
definePageMeta({
     layout: 'admin'
})

import ServiceTable from '~/components/admin/ServiceTable.vue';
import { useDialopPopupStore } from '~/stores/dialog-modal';
import ServiceTableMenu from '~/components/admin/ServiceTableMenu.vue';
import type { Service } from '~/types/services';
import { useServices } from '~/composables/useServices';
import { useSingleServiceActions } from '~/composables/useSingleServiceActions';

const { openPopup, closePopup } = useDialopPopupStore()

const store = useDialopPopupStore()

const { data: services, status } = useServices()
const { remove } = useSingleServiceActions()

const currentService = ref<null | Service>(null)

function openMenu(service: Service) {
     currentService.value = service
}

function closeMenu() {
     currentService.value = null
}

const VISABILITY_KEY = 'isVisible'

async function changeVisability(service: Service) {
}

const route = useRoute()

async function removeService(id: number) {
     try {
          const r = await openPopup('Точно хотите УДАЛИТЬ?')
          console.log(r);
          if (r) {
               remove(id)
          }
     } catch (error) {
          console.log(error);
     } finally {
          closeMenu()
          closePopup()
     }
}
</script>

<template>

     <div class="services">
          <div class="services__top">
               <h2>Услуги</h2>
               <NuxtLink to="/admin/services/create" class="services__editing-opener">
                    <Icon name="codicon:add" />
                    <span>Добавить услугу</span>
               </NuxtLink>
          </div>

          <div v-if="status === 'pending'">Загрузка...</div>

          <div v-else-if="status === 'success' && services && services.length">
               <ServiceTable :services="services" @remove="remove" @openMenu="openMenu" @open-page="" />
               <ServiceTableMenu v-if="currentService" :currentService="currentService" @remove="removeService"
                    @closeMenu="closeMenu" @change-visability="changeVisability" />
          </div>

          <EmptyStatus v-else />
     </div>

</template>

<style lang='scss'>
.services {
     height: 100%;

     h2 {
          font-size: 30px;
     }

     &__top {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          align-items: center;
          border-bottom: 1px solid rgba($primary, 0.1);
     }

     &__editing-opener {
          @include accent-button;
     }
}
</style>
<script setup lang='ts'>
import { editServiceField, getServices } from '~/api/session';
import ServiceTable from '~/components/admin/ServiceTable.vue';
import { removeService } from '~/api/session';
import { useDialopPopupStore } from '~/stores/dialog-modal';
import ServiceTableMenu from '~/components/admin/ServiceTableMenu.vue';
import type { Service } from '~/types/services';
import { useServices } from '~/composables/useServices';

const store = useDialopPopupStore()

const { services, status } = useServices()

// onMounted(updateServices)

// async function updateServices() {
//      try {
//           services.value = await getServices()
//      } catch (error) {
//           console.log(error);
//      }
// }

async function remove(id: string) {

     //      try {
     //           const approved = await store.openPopup('Удалить услугу?')


     //           if (approved) {
     //                await removeService(id)
     //           }

     //      } catch (error) {
     //           console.log(error);
     //      } finally {
     //           await updateServices()
     //           store.closePopup()
     //           close()
     //      }
}

const currentService = ref<null | Service>(null)

function openMenu(service: Service) {
     currentService.value = service
}

function close() {
     currentService.value = null
}

const VISABILITY_KEY = 'isVisible'

async function changeVisability(service: Service) {
     //      try {
     //           await editServiceField(service.id, { [VISABILITY_KEY]: !service.isVisible })
     //      } catch (error) {
     //           console.log('Sorry, we cant change visibility');
     //      }
}

const route = useRoute()
</script>

<template>
     <NuxtLayout name="admin">
          <div class="services">
               <div class="services__top">
                    <h2>Услуги</h2>
                    <NuxtLink to="/admin/services/create" class="services__editing-opener">
                         <Icon name="codicon:add" />
                         <span>Добавить услугу</span>
                    </NuxtLink>
               </div>

               <div v-if="status === 'pending'">Загрузка...</div>

               <div v-else-if="status === 'success' && services.length">
                    <ServiceTable :services="services" @remove="remove" @openMenu="openMenu" />
                    <ServiceTableMenu v-if="currentService" :currentService="currentService" @remove="remove"
                         @close="close" @change-visability="changeVisability" />
               </div>

               <EmptyStatus v-else />


          </div>
     </NuxtLayout>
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
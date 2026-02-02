<script setup lang='ts'>
import MainButton from '~/elements/MainButton.vue';
import type { Service } from '~/types/services';

type Props = {
    currentService: Service
}
defineProps<Props>()
defineEmits(['remove', 'changeVisability', 'closeMenu'])
</script>

<template>
    <BasePopup v-if="currentService" class="service-table-menu">
        <div class="service-table-menu__content">
            <div class="service-table-menu__top">
                <span>Landing по выгодной цене</span>

                <div class="service-table-menu__main-controls">
                    <NuxtLink :to="`/admin/services/${currentService.id}`">
                        <Icon name="codicon:share" />
                    </NuxtLink>
                    <MainButton @click="$emit('closeMenu')">
                        <Icon name="codicon:chrome-close" />
                    </MainButton>
                </div>

            </div>

            <div class="service-table-menu__controls">

                <MainButton @click="$emit('remove', currentService.id)">Удалить</MainButton>
                <MainButton
                    @click="$emit('changeVisability', currentService)">
                    {{ currentService.isVisible ? 'Скрыть' : 'Сделать видимым' }}
                </MainButton>
            </div>

        </div>
    </BasePopup>
</template>

<style lang='scss'>
.service-table-menu {
    &__content {
        a {
            @include link-reset;
            display: flex;
            align-items: center;
            flex-shrink: none;
        }

        button {
            justify-content: flex-start;
        }
    }

    &__top {
        padding: 8px;
        background-color: $primary;
        color: #fff;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 32px;

        &>span {
            font-size: 16px;
        }

        button {
            color: inherit;
        }
    }

    &__controls {
        display: grid;
        gap: 8px;
        padding: 16px;
    }

    &__main-controls {
        display: flex;
        align-items: center;
        gap: 8px;
    }
}
</style>
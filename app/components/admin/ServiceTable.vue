<script setup lang='ts'>
import MainButton from '~/elements/MainButton.vue';
import type { Service } from '~/types/services';

type Props = {
    services: Service[]
}

defineProps<Props>()
defineEmits(['remove', 'openMenu'])
</script>

<template>
    <div class="service-table">
        <table v-if="services.length">
            <thead>
                <tr>
                    <th>Название</th>
                    <th>Категория</th>
                    <th>Цена</th>
                    <th>Видимость</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="v in services" :key="v.id">
                    <td>{{ v.title }}</td>
                    <td>{{ v.category }}</td>
                    <td>{{ v.price }}</td>
                    <td>
                        <div class="service-table__visability"
                            :class="`service-table__visability--${v.isVisible ? 'visible' : 'hidden'}`">
                            <Icon :name="`codicon:${v.isVisible ? 'eye' : 'eye-closed'}`" />
                            {{ v.isVisible ? 'Видно' : ' Скрыто' }}
                        </div>
                    </td>
                    <td>
                        <MainButton @click="$emit('openMenu', v)">
                            <Icon name="codicon:ellipsis" size="24" />
                        </MainButton>
                    </td>
                </tr>
            </tbody>
        </table>
        <div v-else>
            Загрузка…
        </div>
    </div>
</template>

<style lang='scss'>
.service-table {
    th {
        color: #ccc;
        text-align: left;
    }

    th,
    td {
        padding: 8px 24px;
    }

    &__visability {
        display: flex;
        align-items: center;
        gap: 8px;

        &--hidden {
            color: red;
        }

        &--visible {
            color: green;
        }
    }

}
</style>
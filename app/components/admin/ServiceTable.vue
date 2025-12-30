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
        <table>
            <thead>
                <tr>
                    <th>Название</th>
                    <th>Категория</th>
                    <th>Цена</th>
                    <th>Видимость</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="v in services">
                    <td>{{ v.title }}</td>
                    <td>{{ v.category }}</td>
                    <td>{{ v.price }}</td>
                    <td>
                        <div v-if="v.isVisible" class="service-table__visability service-table__visability--visible">
                            <Icon name="codicon:eye" />
                            Видно
                        </div>
                        <div v-else class="service-table__visability service-table__visability--hidden">
                            <Icon name="codicon:eye-closed" />
                            Скрыто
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
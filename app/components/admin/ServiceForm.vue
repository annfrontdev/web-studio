<script setup lang='ts'>
import MainButton from '~/elements/MainButton.vue'
import CCheckbox from '../CCheckbox.vue'
import type { Category, Interval, Service } from '~/types/services';

const props = defineProps<{ service?: Service }>()

const categories = [
    { id: 1, title: 'Лендинг', value: 'landing' },
    { id: 2, title: 'Tilda', value: 'tilda' },
] as const

const intervals = [
    { id: 1, title: 'В днях', value: 'days' },
    { id: 2, title: 'В месяцах', value: 'months' },
] as const

const title = ref(props.service?.title || '')
const description = ref(props.service?.description || '')
const price = ref(props.service?.price || 0)
const term = ref(props.service?.term || 0)
const category = ref<Category>(props.service?.category || categories[0].value)
const interval = ref<Interval>(props.service?.interval || intervals[0].value)
const isVisible = ref(true)
const route = useRoute()
const id = computed(() => route.params.id)

const updatedService = computed(() => ({
    title: title.value,
    description: description.value,
    price: price.value,
    term: term.value,
    interval: interval.value,
    category: category.value,
    isVisible: isVisible.value,
}))

const emit = defineEmits(['update', 'create'])

function submitForm() {
    if (id.value) {
        emit('update', updatedService.value)
        return
    }

    emit('create', updatedService.value)
}
</script>

<template>
    <form @submit.prevent="submitForm" class="service-form">
        <label>
            Название
            <input type="text" v-model="title">
        </label>

        <label>
            Описание
            <textarea v-model="description"></textarea>
        </label>

        <label>
            Цена - от
            <input type="number" v-model="price">
        </label>

        <label>
            Сроки - от

            <input type="text" v-model="term">

            <select v-model="interval">
                <option v-for="o in intervals" :key="o.id" :value="o.value">{{ o.title }}</option>
            </select>
        </label>

        <label>
            Категория
            <select v-model="category">
                <option v-for="o in categories" :key="o.id" :value="o.value">{{ o.title }}</option>
            </select>
        </label>

        <CCheckbox v-model="isVisible">Отображать на сайте</CCheckbox>

        <MainButton type="submit">{{ id ? 'Сохранить' : 'Создать' }}</MainButton>
    </form>
</template>

<style lang='scss'>
.service-form {
    display: grid;
    gap: 16px;
    width: 800px;

    button[type='submit'] {
        @include accent-button;
    }

    label {
        display: grid;
        gap: 4px;
    }

    select {
        width: 200px;
    }

    input,
    textarea {
        font-size: 20px;
        border: 1px solid rgba($primary, 0.1);
        border-radius: 8px;
        padding: 8px;

        &:focus {
            outline: 1px solid rgba($primary, 1);
        }
    }
}
</style>
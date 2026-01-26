<script setup lang='ts'>
import MainButton from '~/elements/MainButton.vue'
import CCheckbox from '../CCheckbox.vue'

const categories = [
    { id: 1, title: 'Лендинг', value: 'landing' },
    { id: 2, title: 'Tilda', value: 'tilda' },
]

const intervals = [
    { id: 1, title: 'В днях', value: 'days' },
    { id: 2, title: 'В месяцах', value: 'months' },
]

type Interval = 'days' | 'months'
type Category = 'landing' | 'tilda'

const title = ref('Landing по выгодной цене')
const description = ref('Офигенное предложение')
const price = ref(15000)
const term = ref(7)
const category = ref<Category>(categories[0]?.value as Category)
const interval = ref<Interval>(intervals[0]?.value as Interval)
const isVisible = ref(true)
const route = useRoute()
const id = computed(() => route.params.id)

const service = computed(() => ({
    title: title.value,
    description: description.value,
    price: price.value,
    term: term.value,
    interval: interval.value,
    category: category.value,
    isVisible: isVisible.value,
    id: id.value,
}))

defineEmits(['submit'])
</script>

<template>
    <form @submit.prevent="$emit('submit', service)" class="service-form">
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
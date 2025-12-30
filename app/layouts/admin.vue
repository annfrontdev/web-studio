<script setup lang='ts'>
type menuLink = {
    id: number,
    title: string,
    link: string,
    icon: string
}

const baseURL = '/admin/'

const menuLinks: menuLink[] = [
    { id: 1, title: 'Услуги', link: baseURL + 'services', icon: 'codicon:briefcase' },
    { id: 2, title: 'Заявки', link: baseURL + 'leads', icon: 'codicon:file-text' },
]
</script>

<template>
    <div class="admin-layout">
        <div class="admin-layout__menu">
            <ul>
                <li v-for="v in menuLinks" :key="v.id">
                    <NuxtLink :to="v.link">
                        <Icon :name="v.icon" />
                        <span>{{ v.title }}</span>
                    </NuxtLink>
                </li>
            </ul>
        </div>
        <div class="admin-layout__content">
            <slot></slot>
        </div>
    </div>
</template>

<style lang='scss'>
.admin-layout {
    display: grid;
    grid-template-columns: 200px 1fr;
    min-height: 100%;

    &__menu {
        color: #fff;
        padding-top: 16px;

        a {
            color: inherit;
            text-decoration: none;
            padding: 8px 24px;
            display: flex;
            gap: 8px;

            &.router-link-active {
                background-color: rgba(#fff, 0.1);

            }

            &:hover {
                background-color: rgba(#fff, 0.3);
            }
        }

        // to-do вынести
        ul {
            list-style: none;
            padding: 0;
            margin: 0;
        }
    }

    &__content {
        background-color: #fff;
        margin: 4px;
        border-radius: 8px;
        padding: 16px 24px;
    }
}
</style>
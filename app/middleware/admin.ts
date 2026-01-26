export default defineNuxtRouteMiddleware((to, from) => {
    if (from.fullPath === '/admin/services') {
        console.log('Пришел из сервисов!');
    }
})
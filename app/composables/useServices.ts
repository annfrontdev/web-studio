import type { Service } from "~/types/services"

export function useServices2() {
    const { data: services, status, execute, error, refresh, clear } = useFetch<Service[]>('/api/services', {
        immediate: false,
    })

    return {
        services,
        status,
        error,
        refresh,
        clear,
        execute
    }
}

export function useServices() {
    return {
        services: [{
            "id": 1,
            "created_at": "2026-01-22T11:44:55+00:00",
            "title": "Сайт визитка",
            "description": "Дизайнерский лендинг. Без форм заявок. Только рассказывает о вас и дает контакты.",
            "price": 15000,
            "category": "landing",
            "isVisible": false,
            "term": 14,
            "interval": "days"
        }],
        status: 'success',
        error: undefined,
        refresh: () => {},
        clear: () => {},
        execute: () => {}
    }
}

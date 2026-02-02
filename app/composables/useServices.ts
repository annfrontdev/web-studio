import type { Service } from "~/types/services"

export function useServices() {
    const { data, execute, status } = useFetch<Service[]>('/api/services', {
        immediate: false,
    })

    return {
        data,
        execute,
        status
    }
}

// export function useServices() {
//     return {
//         data: [{
//             "id": 1,
//             "created_at": "2026-01-22T11:44:55+00:00",
//             "title": "Сайт визитка",
//             "description": "Дизайнерский лендинг. Без форм заявок. Только рассказывает о вас и дает контакты.",
//             "price": 15000,
//             "category": "landing",
//             "isVisible": false,
//             "term": 14,
//             "interval": "days"
//         }],
//         status: 'success',
//         error: undefined,
//         refresh: () => {},
//         clear: () => {},
//         execute: () => {}
//     }
// }

import type { Service } from "~/types/services"

export function useSingleService(id: string) {
    const { data: service, status, execute } = useFetch<Service>(`/api/services/${id}`)

    return {
        service,
        status,
        execute
    }
}

// export function useSingleService(id: string) {
//     return {
//         service: {
//             "id": 1,
//             "created_at": "2026-01-22T11:44:55+00:00",
//             "title": "Сайт визитка",
//             "description": "Дизайнерский лендинг. Без форм заявок. Только рассказывает о вас и дает контакты.",
//             "price": 15000,
//             "category": "tilda",
//             "isVisible": false,
//             "term": 14,
//             "interval": "months"
//         } as Service,
//         status: 'success',
//     }
// }

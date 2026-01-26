export interface Service {
    title: string,
    description: string,
    price: number,
    term: number,
    interval: string,
    category: string,
    id: number,
    isVisible: boolean,
    created_at: string
}

export type CreateService = Omit<Service, 'id'>
export type UpdateService = Partial<Omit<Service, 'id'>>
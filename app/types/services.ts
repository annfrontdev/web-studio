export interface Service {
    title: string,
    description: string,
    price: number,
    term: number,
    interval: Interval,
    category: Category,
    id: number,
    isVisible: boolean,
    created_at: string
}

export type CreateService = Omit<Service, 'id'>
export type UpdateService = Partial<Omit<Service, 'id'>>

export type Interval = 'days' | 'months'
export type Category = 'landing' | 'tilda'
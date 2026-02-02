import type { Service } from "~/types/services";
import { generateID } from "~/utils";

export function useSingleServiceActions() {
    async function update(data: Service) {
        await $fetch(`/api/services/${data.id}`, {
            method: 'PUT',
            body: data
        })
    }

    async function remove(id: number) {
        await $fetch(`/api/services/${id}`, {
            method: 'DELETE'
        })
    }

    async function create(data: Service) {
        await $fetch(`/api/services`, {
            method: 'POST',
            body: data
        })
    }

    return { update, remove, create }
}
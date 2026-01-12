import { generateID } from "~/utils";
import { storage } from "./storage";
import type { CreateService, Service, UpdateService } from "~/types/services";

const SERVICES_KEY = 'services'

async function getServices(): Promise<Service[]> {
    const storagedServices = await storage.get(SERVICES_KEY)
    return storagedServices ?? []
}

async function addService(item: CreateService) {
    const storagedServices = await getServices()
    storagedServices.push({ ...item, id: generateID() })
    await storage.set(SERVICES_KEY, storagedServices)
}

async function removeService(id: string) {
    const storagedServices = await storage.get(SERVICES_KEY)
    const result = storagedServices.filter((v: Service) => v.id !== id)
    await storage.set(SERVICES_KEY, result)
}

async function getService(id: string): Promise<Service | null> {
    const storagedServices = await getServices()
    return storagedServices.find((v: Service) => v.id === id) ?? null
}

async function editServiceField(id: string, updatedField: UpdateService) {
    const storagedServices = await getServices()
    const index = storagedServices.findIndex((v: Service) => v.id === id)
    if (index === -1) {
        throw new Error(`Service ${id} not found`)
    };

    storagedServices[index] = {
        ...storagedServices[index], ...updatedField,
    } as Service
    
    await storage.set(SERVICES_KEY, storagedServices)
}

export { addService, getServices, removeService, editServiceField, getService }
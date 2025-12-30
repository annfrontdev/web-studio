import { generateID } from "~/utils";
import { storage } from "./storage";
import type { Service } from "~/types/services";

const SERVICES_KEY = 'services'

async function getServices() {
    try {
        const storagedServices = await storage.get(SERVICES_KEY)
        const services = storagedServices ? storagedServices : [];
        return services
    } catch (error) {
        throw new Error('Failed to get services')
    }
}

async function addService(item: Service) {
    try {
        const services = await getServices()
        services.push({ ...item, id: generateID() })
        storage.set(SERVICES_KEY, services)
    } catch (error) {
        throw new Error('Failed to add service');
    }
}



async function removeService(id: string) {
    try {
        const storagedServices = await storage.get(SERVICES_KEY)
        const result = storagedServices.filter((v: Service) => v.id !== id)
        storage.set(SERVICES_KEY, result)
    } catch (error) {
        throw new Error('Failed to remove service');
    }
}

async function getService(id: string): Promise<Service | null> {
    try {
        const storagedServices = await getServices()
        const service = storagedServices.find((v: Service) => v.id === id)
        return service ? service : null
    } catch (error) {
        throw new Error('Failed to get service');
    }
}

async function editServiceField(id: string, updatedField: Partial<Service>) {
    try {
        const storagedServices = await getServices()
        const index = storagedServices.findIndex((v: Service) => v.id === id)
        if (index === -1) return;

        storagedServices[index] = {
            ...storagedServices[index], ...updatedField,
        }
        storage.set(SERVICES_KEY, storagedServices)
    } catch (error) {
         throw new Error('Failed to change visability');
    }
}

export { addService, getServices, removeService, editServiceField }
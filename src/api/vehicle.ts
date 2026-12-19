import type {Vehicle} from "../types/vehicle.ts";
import type {Page} from "../types/page.ts";

export async function fetchVehicles(): Promise<Page<Vehicle>> {
    const response = await fetch('/api/vehicles?size=100')
    if (!response.ok){
        throw new Error(`Erreur ${response.status} en chargeant les véhicules`)
    }
    return response.json()
}

export async function fetchVehicle(id: string): Promise<Vehicle> {
    const response = await fetch(`/api/vehicles/${id}`)
    if (response.status === 404) {
        throw new Error("Ce véhicule n'existe pas")
    }
    if (!response.ok) {
        throw new Error(`Erreur ${response.status} en chargeant le véhicule`)
    }
    return response.json()
}
import type {VehicleStatus} from "../types/vehicle.ts";

export const statusLabels: Record<VehicleStatus, string> = {
    AVAILABLE: '✅ Disponible',
    RENTED: '🚗 En location',
    MAINTENANCE: '🔧 En maintenance',
}

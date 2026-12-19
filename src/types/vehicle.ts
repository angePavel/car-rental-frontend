export type VehicleStatus = 'AVAILABLE' | 'RENTED' | 'MAINTENANCE'

export type Vehicle = {
    id: string
    ownerId: string
    brand: string
    model: string
    year: number
    licensePlate: string
    dailyPrice: number
    city: string
    latitude: number
    longitude: number
    status: VehicleStatus
}
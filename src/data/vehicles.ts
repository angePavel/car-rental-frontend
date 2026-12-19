import type {Vehicle} from '../types/vehicle'

export const vehicles: Vehicle[] = [
    {
        id: 'v2',
        ownerId: 'u2',
        brand: 'Renault',
        model: 'Clio',
        year: 2019,
        licensePlate: 'EF-456-GH',
        dailyPrice: 28,
        city: 'Lyon',
        latitude: 45.76,
        longitude: 4.83,
        status: 'RENTED',
    }, {
        id: 'v1',
        ownerId: 'u1',
        brand: 'Peugeot',
        model: '208',
        year: 2021,
        licensePlate: 'AB-123-CD',
        dailyPrice: 35,
        city: 'Paris',
        latitude: 48.85,
        longitude: 2.35,
        status: 'AVAILABLE',
    },

    {
        id: 'v3',
        ownerId: 'u3',
        brand: 'Renault',
        model: '208',
        year: 2021,
        licensePlate: 'AB-1235-CD',
        dailyPrice: 35,
        city: 'Nantes',
        latitude: 48.85,
        longitude: 2.35,
        status: 'MAINTENANCE',
    },

    {
        id: 'v4',
        ownerId: 'u4',
        brand: 'Kia',
        model: 'Picanto',
        year: 2021,
        licensePlate: 'AB-1234-CD',
        dailyPrice: 35,
        city: 'Marseille',
        latitude: 48.85,
        longitude: 2.35,
        status: 'MAINTENANCE',
    },

]
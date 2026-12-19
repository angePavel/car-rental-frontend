import {useEffect, useState} from "react";
import {useSearchParams} from "react-router";
import type {Vehicle} from "../types/vehicle.ts";
import {fetchVehicles} from "../api/vehicle.ts";
import VehicleCard from "../components/VehicleCard.tsx";

function VehicleListePage() {
    // Les filtres vivent dans l'URL (/?city=Paris&available=true) : ils survivent à la navigation
    const [searchParams, setSearchParams] = useSearchParams()
    const city = searchParams.get('city') ?? ''
    const onlyAvailable = searchParams.get('available') === 'true'

    // Change un seul paramètre en gardant les autres ; une valeur vide le retire de l'URL
    function updateSearchParam(name: string, value: string) {
        setSearchParams((current) => {
            const next = new URLSearchParams(current)
            if (value === '') next.delete(name)
            else next.set(name, value)
            return next
        }, {replace: true})
    }

    const setCity = (value: string) => updateSearchParam('city', value)
    const setOnlyAvailable = (checked: boolean) => updateSearchParam('available', checked ? 'true' : '')

    const [vehicles, setVehicles] = useState<Vehicle[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        let ignore = false
        fetchVehicles().then((page) => {
            if (!ignore) setVehicles(page.content)
        })
            .catch((e: Error) => {
                if (!ignore) setError(e.message)
            })
            .finally(() => {
                setLoading(false)
            })
        return () => {
            ignore = true
        }
    }, [])

    if (loading) return <p> Chargement ...</p>
    if (error) return <p> ❌ {error}</p>

    const filteredVehicles = vehicles
        .filter((vehicle) => vehicle.city.toLowerCase().includes(city.toLowerCase()))
        .filter((vehicle) => !onlyAvailable || vehicle.status === 'AVAILABLE')

    return (
        <>
            <h1>Autopartage</h1>
            <p>Louez la voiture de vos voisins</p>


            <input
                type="search"
                placeholder="Rechercher une ville…"
                value={city}
                onChange={(event) => setCity(event.target.value)}
            />
            {city !== '' && (
                <button type="button" onClick={() => setCity('')}>
                    Effacer
                </button>
            )}
            <label>
                <input
                    type="checkbox"
                    checked={onlyAvailable}
                    onChange={(event) => setOnlyAvailable(event.target.checked)}
                />
                Disponibles uniquement
            </label>

            <p>{filteredVehicles.length} véhicule(s) trouvé(s)</p>

            {filteredVehicles.length === 0 && <p>Aucun véhicule ne correspond à votre recherche</p>}

            <section>
                {filteredVehicles.map((vehicle) => (
                    <VehicleCard key={vehicle.id} vehicle={vehicle} jours={3}/>
                ))}
            </section>
        </>
    )
}
export default VehicleListePage
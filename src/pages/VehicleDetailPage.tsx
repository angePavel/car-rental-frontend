import {Link, useNavigate, useParams} from "react-router";
import {useEffect, useState} from "react";
import type {Vehicle} from "../types/vehicle.ts";
import {fetchVehicle} from "../api/vehicle.ts";
import {statusLabels} from "../components/statusLabels.ts";

function VehicleDetailPage() {
    const {id} = useParams()
    const navigate = useNavigate()
    const [vehicle, setVehicle] = useState<Vehicle|null>(null)
    const [error, setError] = useState<string|null>(null)

    useEffect(() => {
        if (!id) return
        let ignore = false
        fetchVehicle(id).then((data) => {
            if (!ignore) setVehicle(data)
        })
            .catch((e: Error) =>{
                if (!ignore) setError(e.message)
            })
        return ()=>{
            ignore = true
        }
    }, [id]);

    if (error) return <p>❌ {error}. <Link to="/">Retour à la liste</Link></p>
    if (!vehicle) return <p>Chargement…</p>

    return (
        <article>
            <button type="button" onClick={() => navigate(-1)}>← Retour à la liste</button>
            <h1>{vehicle.brand} {vehicle.model}</h1>
            <ul>
                <li>Année : {vehicle.year}</li>
                <li>Ville : {vehicle.city}</li>
                <li>Immatriculation : {vehicle.licensePlate}</li>
                <li>Prix : {vehicle.dailyPrice} € / jour</li>
                <li>{statusLabels[vehicle.status]}</li>
            </ul>
        </article>
    )

}

export default VehicleDetailPage
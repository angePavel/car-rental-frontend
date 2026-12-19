import type {Vehicle} from '../types/vehicle'
import {Link} from "react-router";
import {statusLabels} from "./statusLabels.ts";

type VehicleCardProps = {
    vehicle: Vehicle,
    jours: number
}

function VehicleCard({vehicle, jours}: Readonly<VehicleCardProps>) {
    return (
        <article>
            <h2>
                <Link to={`/vehicles/${vehicle.id}`}>{vehicle.brand} {vehicle.model}</Link>
            </h2>
            <p>{vehicle.year} · {vehicle.city}</p>
            <p><strong>{vehicle.dailyPrice} €</strong> / jour</p>
            <p>{vehicle.dailyPrice * jours} € pour {jours} {jours > 1 ? 'jours' : 'jour'}</p>
            <p>{statusLabels[vehicle.status]}</p>
        </article>
    )
}

export default VehicleCard
# Remplit le backend local avec un proprietaire et quelques vehicules, pour developper le front.
# Prerequis : backend demarre (port 8081 par defaut, -Port pour un autre) et conteneur carrental-postgres lance.
# Rejouable : ce qui existe deja (meme username, meme plaque) est reutilise ou ignore.
param([int]$Port = 8081)
$ErrorActionPreference = 'Stop'
$api = "http://localhost:$Port/api"

function Invoke-Psql([string]$sql) {
    docker exec carrental-postgres psql -U carrental -d carrental -c $sql | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "Echec SQL : $sql" }
}

# 1. Proprietaire (reutilise s'il existe deja)
$owner = (Invoke-RestMethod "$api/users?size=100").content | Where-Object { $_.username -eq 'proprio-demo' }
if (-not $owner) {
    $owner = Invoke-RestMethod "$api/users" -Method Post -ContentType 'application/json' -Body (@{
        username  = 'proprio-demo'
        firstname = 'Paul'
        lastname  = 'Proprio'
        email     = 'proprio-demo@example.com'
        password  = 'demo-password'
        role      = 'OWNER'
    } | ConvertTo-Json)
    Write-Host "Proprietaire cree : $($owner.id)"
}

# 2. Tout nouvel utilisateur est en KYC PENDING, et seul un proprietaire VERIFIED peut publier.
#    Aucun endpoint ne valide le KYC pour l'instant : on le fait donc directement en base.
Invoke-Psql "UPDATE users SET kyc_status = 'VERIFIED' WHERE id = '$($owner.id)';"

# 3. Vehicules (l'API les cree tous AVAILABLE ; une plaque deja prise renvoie 409 et est ignoree)
$vehicles = @(
    @{ brand = 'Renault'; model = 'Clio';    year = 2019; licensePlate = 'EF-456-GH'; dailyPrice = 28; city = 'Lyon';      latitude = 45.76; longitude = 4.83 },
    @{ brand = 'Peugeot'; model = '208';     year = 2021; licensePlate = 'AB-123-CD'; dailyPrice = 35; city = 'Paris';     latitude = 48.85; longitude = 2.35 },
    @{ brand = 'Renault'; model = 'Megane';  year = 2020; licensePlate = 'GH-789-IJ'; dailyPrice = 40; city = 'Nantes';    latitude = 47.22; longitude = -1.55 },
    @{ brand = 'Kia';     model = 'Picanto'; year = 2021; licensePlate = 'KL-012-MN'; dailyPrice = 25; city = 'Marseille'; latitude = 43.30; longitude = 5.37 }
)
foreach ($vehicle in $vehicles) {
    $vehicle.ownerId = $owner.id
    try {
        $created = Invoke-RestMethod "$api/vehicles" -Method Post -ContentType 'application/json' -Body ($vehicle | ConvertTo-Json)
        Write-Host "Vehicule cree : $($created.brand) $($created.model) ($($created.city))"
    } catch {
        Write-Host "Vehicule ignore : $($vehicle.licensePlate) ($($_.Exception.Message))"
    }
}

# 4. Des statuts varies, pour que le filtre "Disponibles uniquement" ait du sens
Invoke-Psql "UPDATE vehicles SET status = 'RENTED' WHERE license_plate = 'EF-456-GH';"
Invoke-Psql "UPDATE vehicles SET status = 'MAINTENANCE' WHERE license_plate IN ('GH-789-IJ', 'KL-012-MN');"

Write-Host "Termine : ouvre $api/vehicles pour verifier."

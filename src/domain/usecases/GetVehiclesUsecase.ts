import type { VehicleRepository } from "../repositories/VehicleRepository"



export class GetVehicles {
    private repo: VehicleRepository

    constructor(repo: VehicleRepository) {
        this.repo = repo
    }

    execute(params: Record<string, string>) {
        return this.repo.getVehicles(params)
    }
}
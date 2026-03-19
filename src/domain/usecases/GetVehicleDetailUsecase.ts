import type { VehicleRepository } from "../repositories/VehicleRepository"


export class GetVehicleDetailUsecase {
    private repo: VehicleRepository

    constructor(repo: VehicleRepository) {
        this.repo = repo
    }

    execute(id: string) {
        return this.repo.getVehicleDetail(id)
    }
}
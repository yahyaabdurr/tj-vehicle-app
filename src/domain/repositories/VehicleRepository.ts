// src/domain/repositories/VehicleRepository.ts
import type { Vehicle } from "../entities/Vehicle"

export interface VehicleRepository {
    getVehicles(params: Record<string, string>): Promise<{ data: Vehicle[]; links: { next?: string; prev?: string } }>

    getVehicleDetail(id: string): Promise<Vehicle>
}
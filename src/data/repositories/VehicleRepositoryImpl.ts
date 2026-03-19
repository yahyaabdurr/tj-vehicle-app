// src/data/repositories/VehicleRepositoryImpl.ts
import { apiClient } from "../api/apiClient"
import { mapIncluded } from "../mapper/includedMapper";
import { mapVehicle } from "../mapper/vehicleMapper";

export class VehicleRepositoryImpl {

    async getVehicles(params: Record<string, string>) {
        const res = await apiClient.get("/vehicles", {
            params: {
                ...params,
                include: "trip,route,stop",
            },
        });

        const raw = res.data;

        const includedMap = mapIncluded(raw.included);

        return {
            data: raw.data.map((item: any) =>
                mapVehicle(item, includedMap)
            ),
            links: raw.links,
        };
    }

    async getVehicleDetail(id: string) {
        const res = await apiClient.get(`/vehicles/${id}`, {
            params: {
                include: "trip,route,stop",
            },
        })
        const raw = res.data;

        return mapVehicle(raw.data, mapIncluded(raw.included))
    }
}
import type { TripRepository } from "../../domain/repositories/TripRepository";
import { apiClient } from "../api/apiClient";

export class TripRepositoryImpl implements TripRepository {
    async getTrips(params: Record<string, string>) {
        const res = await apiClient.get("/trips", { params });

        return {
            data: res.data.data.map((t: any) => ({
                id: t.id,
                headsign: t.attributes.headsign,
            })),
            hasNext: !!res.data.links?.next,
        };
    }
    async getDetailTrip(id: string) {
        const res = await apiClient.get(`/trips/${id}`, { params: { include: "stops,service" } });

        return res.data;
    }
}
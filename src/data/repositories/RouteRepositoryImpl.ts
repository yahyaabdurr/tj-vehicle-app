import type { RouteRepository } from "../../domain/repositories/RouteRepository";
import { apiClient } from "../api/apiClient";

export class RouteRepositoryImpl implements RouteRepository {
    async getRoutes(params: Record<string, string>) {
        const res = await apiClient.get("/routes", { params });

        return {
            data: res.data.data.map((r: any) => ({
                id: r.id,
                name: r.attributes.long_name,
            })),
            hasNext: !!res.data.links?.next,
        };
    }
}
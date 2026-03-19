import { useEffect, useState } from "react";
import type { Vehicle } from "../../domain/entities/Vehicle";
import { getVehiclesUseCase } from "../../di/container";
import type { SelectOption } from "../../shared/types/SelectOption";

interface UseVehiclesParams {
    page: number;
    limit: number;
    routes?: SelectOption[];
    trips?: SelectOption[];
    vehicleTypes?: SelectOption[];
}

interface UseVehiclesState {
    vehicles: Vehicle[];
    loading: boolean;
    error: string | null;
    hasNext: boolean;
    hasPrev: boolean;
}

export default function useVehicles({
    page,
    limit,
    routes = [],
    trips = [],
    vehicleTypes = [],
}: UseVehiclesParams): UseVehiclesState {
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [hasNext, setHasNext] = useState(false);
    const [hasPrev, setHasPrev] = useState(false);

    useEffect(() => {
        const fetchVehicles = async () => {
            try {
                setLoading(true);
                setError(null);

                const params: Record<string, string> = {
                    "page[limit]": String(limit),
                    "page[offset]": String((page - 1) * limit),
                };

                const routeIds = routes.map((r) => r.value);
                const tripIds = trips.map((t) => t.value);
                const vehicleTypeIds = vehicleTypes.map((v) => v.value);

                if (routeIds.length) {
                    params["filter[route]"] = routeIds.join(",");
                }

                if (tripIds.length) {
                    params["filter[trip]"] = tripIds.join(",");
                }

                if (vehicleTypeIds.length) {
                    params["filter[route_type]"] = vehicleTypeIds.join(",");
                }


                const res = await getVehiclesUseCase.execute(params);

                setVehicles(res.data);

                // Pagination from API links
                setHasNext(!!res.links?.next);
                setHasPrev(!!res.links?.prev);
            } catch (err) {
                console.error(err);
                setError("Failed to fetch vehicles");
            } finally {
                setLoading(false);
            }
        };

        fetchVehicles();
    }, [page, limit, routes, trips, vehicleTypes]);

    return {
        vehicles,
        loading,
        error,
        hasNext,
        hasPrev,
    };
}
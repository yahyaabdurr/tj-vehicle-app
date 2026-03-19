import type { TripRepository } from "../repositories/TripRepository";

export class GetTripsUseCase {
    private repo: TripRepository
    constructor(repo: TripRepository) {
        this.repo = repo;
    }

    async execute(search: string, page: number, routeIds: string[] = []) {
        const limit = 10;

        const params: Record<string, string> = {
            "page[limit]": String(limit),
            "page[offset]": String(page * limit),
        };

        if (search) {
            params["filter[id]"] = search;
        }


        if (routeIds.length) {
            params["filter[route]"] = routeIds.join(",");
        }

        return this.repo.getTrips(params);
    }
}
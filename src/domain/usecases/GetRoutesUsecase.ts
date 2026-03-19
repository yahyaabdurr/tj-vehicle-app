import type { RouteRepository } from "../repositories/RouteRepository";

export class GetRoutesUseCase {
    private repo: RouteRepository
    constructor(repo: RouteRepository) {
        this.repo = repo;
    }

    async execute(search: string, page: number) {
        const limit = 10;

        const params: Record<string, string> = {
            "page[limit]": String(limit),
            "page[offset]": String(page * limit),
        };

        if (search) {
            params["filter[name]"] = search;
        }

        return this.repo.getRoutes(params);
    }
}
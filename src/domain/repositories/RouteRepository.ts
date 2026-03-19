export interface RouteRepository {
    getRoutes(params: Record<string, string>): Promise<{
        data: { id: string; name: string }[];
        hasNext: boolean;
    }>;
}
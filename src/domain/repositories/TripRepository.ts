export interface TripRepository {
    getTrips(params: Record<string, string>): Promise<{
        data: { id: string; headsign: string }[];
        hasNext: boolean;
    }>;


    getDetailTrip(id: string): Promise<{
        data: Record<string, any>;
    }>;
}
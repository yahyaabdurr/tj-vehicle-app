import type { TripTimelineItem } from "../entities/TripTimelineItem";

export interface ScheduleRepository {
    getSchedulesByTripId(tripId: string): Promise<{ data: TripTimelineItem[]; }>;
}
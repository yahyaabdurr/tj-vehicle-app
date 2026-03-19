import type { ScheduleRepository } from "../../domain/repositories/ScheduleRepository";

import { apiClient } from "../api/apiClient";
import { mapScheduleToTimeline } from "../mapper/tripTimelineMapper";

export class ScheduleRepositoryImpl implements ScheduleRepository {

    async getSchedulesByTripId(id: string) {
        const res = await apiClient.get("/schedules", {
            params: {
                "filter[trip]": id,
                include: "stop",
            },
        });

        return { data: mapScheduleToTimeline(res.data) };
    }
}
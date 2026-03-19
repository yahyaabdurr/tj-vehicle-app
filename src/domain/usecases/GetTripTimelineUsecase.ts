import type { ScheduleRepository } from "../repositories/ScheduleRepository";


export class GetTripTimelineUseCase {
    private repo: ScheduleRepository
    constructor(repo: ScheduleRepository) {
        this.repo = repo;
    }

    async execute(tripId: string) {

        return this.repo.getSchedulesByTripId(tripId);
    }
}
import type { TripTimelineItem } from "../../domain/entities/TripTimelineItem";


export const mapScheduleToTimeline = (json: any): TripTimelineItem[] => {
    // map stops
    const stopsMap = new Map<string, any>();

    json.included
        ?.filter((i: any) => i.type === "stop")
        .forEach((stop: any) => {
            stopsMap.set(stop.id, stop.attributes);
        });
    return json.data
        .map((s: any) => {
            const stopId = s.relationships.stop.data.id;
            const stop = stopsMap.get(stopId);

            return {
                id: stopId,
                name: stop?.name || "Unknown Stop",
                arrivalTime: s.attributes.arrival_time,
                departureTime: s.attributes.departure_time,
                sequence: s.attributes.stop_sequence,
            };
        })
        .sort((a: TripTimelineItem, b: TripTimelineItem) => a.sequence - b.sequence);
};
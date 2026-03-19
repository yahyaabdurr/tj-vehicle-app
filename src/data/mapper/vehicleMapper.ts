import type { Vehicle } from "../../domain/entities/Vehicle";

export const mapVehicle = (
    item: any,
    includedMap: {
        routes: Record<string, any>;
        trips: Record<string, any>;
        stops?: Record<string, any>;
    }
): Vehicle => {
    const routeId = item.relationships.route?.data?.id;
    const tripId = item.relationships.trip?.data?.id;
    const stopId = item.relationships.stop?.data?.id;
    const routeData = includedMap.routes[routeId];
    const tripData = includedMap.trips[tripId];
    const stopData = includedMap.stops?.[stopId];

    return {
        id: item.id,
        label: item.attributes.label,
        status: item.attributes.current_status,
        latitude: item.attributes.latitude,
        longitude: item.attributes.longitude,
        updatedAt: item.attributes.updated_at,
        speed: item.attributes?.speed,
        currentStopSequence: item.attributes.current_stop_sequence,
        route: routeId
            ? {
                id: routeId,
                name: `${routeData?.attributes?.direction_destinations?.[0] || ''} -  ${routeData?.attributes?.direction_destinations?.[1] || ''} (${routeData?.attributes?.long_name})`,
                attributes: routeData?.attributes,
            }
            : undefined,

        trip: tripId
            ? {
                id: tripId,
                headsign: tripData?.attributes?.headsign,
                attributes: tripData?.attributes,
            }
            : undefined,
        stop: stopId
            ? {
                id: stopId,
                name: stopData?.attributes?.platform_name,
                attributes: stopData?.attributes,
            }
            : undefined,
    };
};
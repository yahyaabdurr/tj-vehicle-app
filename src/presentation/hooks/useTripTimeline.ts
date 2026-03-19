import { useEffect, useState } from "react";
import { getTripTimelineUseCase } from "../../di/container";

type TripTimelineItem = {
    id: string;
    name: string;
    arrivalTime: string | null;
    departureTime: string | null;
    sequence: number;
};

export const useTripTimeline = (tripId?: string) => {
    const [timelineData, setData] = useState<TripTimelineItem[]>([]);
    const [timelineLoading, setLoading] = useState(false);
    const [timelineError, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!tripId) return;

        const fetchData = async () => {
            setLoading(true);

            try {
                const res = await getTripTimelineUseCase.execute(tripId);
                setData(res.data);
            } catch (err) {
                setError("Failed to fetch trip timeline");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [tripId]);

    return { timelineData, timelineLoading, timelineError };
};
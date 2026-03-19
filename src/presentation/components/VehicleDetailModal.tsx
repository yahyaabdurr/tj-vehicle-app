import { useEffect, useState } from "react";
import type { Vehicle } from "../../domain/entities/Vehicle";
import VehicleMap from "./VehicleMap";
import TripTimeline from "./TripTimeline";
import { useTripTimeline } from "../hooks/useTripTimeline";
import { getVehicleDetailUseCase } from "../../di/container";
import { InfoCard } from "./InfoCard";
import { timeAgo } from "../../shared/helper/FormatTimeAgo";

type Props = {
    vehicleId: string | null;
    onClose: () => void;
};

export default function VehicleDetailModal({ vehicleId, onClose }: Props) {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [detail, setDetail] = useState<Vehicle | null>(null);


    const {
        timelineData,
        timelineLoading,
        timelineError,
    } = useTripTimeline(detail?.trip?.id);

    useEffect(() => {
        if (!vehicleId) return;

        let isMounted = true;

        const fetchDetail = async () => {
            try {
                setLoading(true);

                console.log("Fetching detail for vehicle ID:", vehicleId);

                const res = await getVehicleDetailUseCase.execute(vehicleId);

                if (!isMounted) return;

                console.log("Fetched vehicle detail:", res);

                setDetail(res);
                setError(null);
            } catch {
                if (!isMounted) return;
                setError("Failed to load vehicle detail");
            } finally {
                if (!isMounted) return;
                setLoading(false);
            }
        };

        fetchDetail();

        const interval = setInterval(fetchDetail, 30000);

        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, [vehicleId]);

    // ⛔ render NOTHING kalau belum ada data dan masih loading
    if (loading) {
        return (
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[9999]">
                <div className="bg-white rounded-2xl p-6 w-full max-w-2xl">
                    <Skeleton />
                </div>
            </div>
        );
    }


    if (error || !detail) {
        return (
            <div className="fixed inset-0 flex items-center justify-center bg-black/40">
                <div className="bg-white p-6 rounded-xl">
                    <p className="text-red-500">{error}</p>
                    <button onClick={onClose}>Close</button>
                </div>
            </div>
        );
    }


    return (
        <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[9999]"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-6 relative"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-black"
                >
                    ✕
                </button>

                <div className="space-y-6">
                    {/* HEADER */}
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-semibold">
                                🚍 Vehicle {detail.label}
                            </h2>
                            <p className="text-sm text-gray-500">
                                Updated {timeAgo(detail.updatedAt)}
                            </p>
                        </div>

                        <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-600 font-medium">
                            {detail.status}
                        </span>
                    </div>


                    <div className="grid grid-cols-2 md:grid-cols-2 gap-3 text-sm">
                        <InfoCard label="Route" value={detail.route?.name} />
                        <InfoCard label="Trip" value={detail.trip?.headsign} />
                        <InfoCard label="Latitude" value={detail.latitude.toFixed(5)} />
                        <InfoCard label="Longitude" value={detail.longitude.toFixed(5)} />
                    </div>


                    <div className="rounded-xl overflow-hidden border h-64">
                        <VehicleMap
                            lat={detail.latitude}
                            lng={detail.longitude}
                            label={detail.label}
                        />
                    </div>


                    <TripTimeline
                        data={timelineData}
                        loading={timelineLoading}
                        error={timelineError}
                        currentSequence={detail.currentStopSequence}
                    />
                </div>
            </div>
        </div>
    );
}




function Skeleton() {
    return (
        <div className="space-y-3">
            <div className="h-6 w-40 bg-gray-200 rounded animate-pulse" />
            <div className="h-4 w-60 bg-gray-200 rounded animate-pulse" />
            <div className="grid grid-cols-2 gap-3">
                <div className="h-16 bg-gray-200 rounded animate-pulse" />
                <div className="h-16 bg-gray-200 rounded animate-pulse" />
            </div>
            <div className="h-64 bg-gray-200 rounded animate-pulse" />
        </div>
    );
}




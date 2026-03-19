import { useState } from "react";
import type { Vehicle } from "../../domain/entities/Vehicle";
import VehicleMap from "./VehicleMap";
import TripTimeline from "./TripTimeline";
import { useTripTimeline } from "../hooks/useTripTimeline";

type Props = {
    vehicle?: Vehicle | null;
    onClose: () => void;
};

export default function VehicleDetailModal({ vehicle, onClose }: Props) {



    const { timelineData, timelineLoading, timelineError } =
        useTripTimeline(vehicle?.trip?.id);



    if (!vehicle) return null;

    return (
        <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[9999]"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-6 relative"
                onClick={(e) => e.stopPropagation()}
            >
                {/* CLOSE */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-black"
                >
                    ✕
                </button>

                <div className="space-y-6">
                    {/* 🧾 HEADER */}
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-semibold">
                                🚍 Vehicle {vehicle.label}
                            </h2>
                            <p className="text-sm text-gray-500">
                                Updated {timeAgo(vehicle.updatedAt)}
                            </p>
                        </div>

                        <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-600 font-medium">
                            {vehicle.status}
                        </span>
                    </div>

                    {/* 📊 INFO GRID */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                        <InfoCard label="Route" value={vehicle.route?.name} />
                        <InfoCard label="Trip" value={vehicle.trip?.headsign} />
                        <InfoCard
                            label="Latitude"
                            value={vehicle.latitude.toFixed(5)}
                        />
                        <InfoCard
                            label="Longitude"
                            value={vehicle.longitude.toFixed(5)}
                        />
                    </div>

                    {/* 🗺️ MAP */}
                    <div className="rounded-xl overflow-hidden border h-64">
                        <VehicleMap
                            lat={vehicle.latitude}
                            lng={vehicle.longitude}
                            label={vehicle.label}
                        />
                    </div>

                    {/* 🛑 TIMELINE */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-2">
                            Stop Timeline
                        </h3>

                        <TripTimeline
                            data={timelineData}
                            loading={timelineLoading}
                            error={timelineError}
                            currentSequence={vehicle.currentStopSequence}
                        />
                    </div>
                </div>



            </div>
        </div>
    );
}

/* 🔹 Small Components */

function InfoCard({ label, value }: { label: string; value?: any }) {
    return (
        <div className="bg-gray-50 p-3 rounded-xl">
            <p className="text-gray-400 text-xs">{label}</p>
            <p className="font-medium text-gray-800">
                {value || "-"}
            </p>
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

/* 🔥 Time Ago Helper */

function timeAgo(dateString: string) {
    const now = new Date();
    const past = new Date(dateString);

    const diffMs = now.getTime() - past.getTime();
    const diffMin = Math.floor(diffMs / 60000);

    if (diffMin < 1) return "just now";
    if (diffMin < 60) return `${diffMin} min ago`;

    const diffHour = Math.floor(diffMin / 60);
    if (diffHour < 24) return `${diffHour} hr ago`;

    const diffDay = Math.floor(diffHour / 24);
    return `${diffDay} day ago`;
}
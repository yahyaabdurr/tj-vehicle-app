import { memo } from "react";
import VehicleCard from "./VehicleCard";
import type { Vehicle } from "../../domain/entities/Vehicle";

interface VehicleListProps {
    vehicles: Vehicle[];
    loading?: boolean;
    onSelectVehicle?: (vehicle: Vehicle) => void;
}

function VehicleList({
    vehicles,
    loading = false,
    onSelectVehicle,
}: VehicleListProps) {
    // 1. IMPROVED SKELETON (Matches the actual card shape)
    if (loading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-6">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div
                        key={i}
                        className="h-[320px] w-full rounded-[2.5rem] bg-slate-100 animate-pulse border border-slate-200 shadow-sm"
                    />
                ))}
            </div>
        );
    }

    // 2. STYLISH EMPTY STATE
    if (!vehicles.length) {
        return (
            <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-50 text-4xl">
                    🛰️
                </div>
                <h3 className="text-xl font-bold text-slate-800">No Vehicles in Orbit</h3>
                <p className="max-w-xs text-slate-400 mt-2 font-medium">
                    We couldn't find any active transit units at the moment. Try adjusting your filters.
                </p>
            </div>
        );
    }

    // 3. CLEAN DATA STATE
    return (
        /* Increased gap to -8 or -10 for more breathing room */
        <div className="w-full max-w-7xl mx-auto px-6 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {vehicles.map((vehicle) => (
                    <div key={vehicle.id} onClick={() => onSelectVehicle?.(vehicle)}>
                        <VehicleCard vehicle={vehicle} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default memo(VehicleList);
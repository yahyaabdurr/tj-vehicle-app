import { useEffect, useState } from "react";
import type { Vehicle } from "../../domain/entities/Vehicle";
import {
    MapPin,
    Clock,
    TrainFront,
    Train,
    Bus,
    Ship,
    TramFront,
    Accessibility,
    XCircle,
    Info,
} from "lucide-react";

interface Props {
    vehicle: Vehicle;
    onClick?: (vehicle: Vehicle) => void;
}

const VehicleCard = ({ vehicle, onClick }: Props) => {
    const [timeAgo, setTimeAgo] = useState("");

    const routeColor = `#${vehicle.route?.attributes?.color || "3b82f6"}`;
    const textColor = `#${vehicle.route?.attributes?.text_color || "FFFFFF"}`;


    const getVehicleIcon = (type?: number) => {
        const iconProps = { size: 22, strokeWidth: 2 };
        switch (type) {
            case 0: return <TramFront {...iconProps} />;
            case 1: return <TrainFront {...iconProps} />;
            case 2: return <Train {...iconProps} />;
            case 3: return <Bus {...iconProps} />;
            case 4: return <Ship {...iconProps} />;
            default: return <Bus {...iconProps} />;
        }
    };


    const calculateTimeAgo = () => {
        const diffInSeconds = Math.floor(
            (Date.now() - new Date(vehicle.updatedAt).getTime()) / 1000
        );

        if (diffInSeconds < 60) return "Just now";

        const mins = Math.floor(diffInSeconds / 60);
        return `${mins}m ago`;
    };

    useEffect(() => {
        setTimeAgo(calculateTimeAgo());
        const interval = setInterval(
            () => setTimeAgo(calculateTimeAgo()),
            30000
        );
        return () => clearInterval(interval);
    }, [vehicle.updatedAt]);


    const getSpeedColor = (speed?: number) => {
        if (!speed) return "text-slate-400";
        if (speed < 10) return "text-red-500";
        if (speed < 30) return "text-yellow-500";
        return "text-emerald-600";
    };

    const getAccesibleStatus = (val: number | undefined, type: string) => {


        if (val === 1)
            return {
                label: type === "wheelchair" ? "Wheelchair Accessible" : "Bikes Allowed",
                color: "text-emerald-600",
                icon: type === "wheelchair" ? <Accessibility size={12} /> : <Info size={12} />,
            };

        if (val === 2)
            return {
                label: type === "wheelchair" ? "Wheelchair Not Accessible" : "Bikes Not Allowed",
                color: "text-red-500",
                icon: <XCircle size={12} />,
            };

        return {
            label: "Unknown",
            color: "text-slate-400",
            icon: <Info size={12} />,
        };
    };

    const wheelchair = getAccesibleStatus(vehicle.trip?.attributes?.wheelchair_accessible, "wheelchair");
    const bikes = getAccesibleStatus(vehicle.trip?.attributes?.bikes_allowed, "bikes");


    return (
        <div
            onClick={() => onClick?.(vehicle)}
            className="group w-full max-w-md rounded-3xl border border-slate-200 bg-white p-1.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer"
        >
            <div className="rounded-3xl bg-slate-50 p-5 flex flex-col gap-5">

                {/* ========================= TOP ========================= */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div
                            className="flex h-11 w-11 items-center justify-center rounded-xl shadow-sm transition group-hover:scale-105"
                            style={{ backgroundColor: routeColor, color: textColor }}
                        >
                            {getVehicleIcon(vehicle.route?.attributes?.type)}
                        </div>

                        <div className="leading-tight">
                            <h3 className="text-sm font-extrabold text-slate-900">
                                {vehicle.label}
                            </h3>
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                                {vehicle.route?.attributes?.long_name || "Transit Line"}
                            </p>
                        </div>
                    </div>

                    <div
                        className="rounded-full px-3 py-1 text-[10px] font-bold"
                        style={{
                            backgroundColor: `${routeColor}20`,
                            color: routeColor,
                            border: `1px solid ${routeColor}40`,
                        }}
                    >
                        {vehicle.route?.attributes?.short_name || vehicle.route?.id}
                    </div>
                </div>

                {/* ========================= ROUTE LINE ========================= */}
                <div className="relative pl-2 flex flex-col gap-4">

                    <div
                        className="absolute left-4 top-2 bottom-2 w-[2px]"
                        style={{
                            backgroundImage: `linear-gradient(to bottom, ${routeColor} 50%, transparent 50%)`,
                            backgroundSize: "2px 8px",
                        }}
                    />

                    {/* CURRENT */}
                    <div className="flex gap-3">
                        <div
                            className="relative z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 bg-white"
                            style={{ borderColor: routeColor }}
                        >
                            <div
                                className="h-2 w-2 rounded-full animate-pulse"
                                style={{ backgroundColor: routeColor }}
                            />
                        </div>
                        {/* ✅ MODIFIED: telemetry layout */}
                        <div className="flex gap-6">

                            {/* STOP */}
                            <div>
                                <p className="text-[9px] font-bold uppercase text-slate-400">
                                    Current Stop
                                </p>
                                <p className="text-xs font-mono font-semibold text-slate-700">
                                    {vehicle.stop?.attributes?.name || "N/A"} ({vehicle.currentStopSequence})
                                </p>
                            </div>

                            {/* POSITION */}
                            <div>
                                <p className="text-[9px] font-bold uppercase text-slate-400">
                                    Position
                                </p>
                                <p className="text-xs font-mono font-semibold text-slate-700">
                                    {vehicle.latitude.toFixed(4)}, {vehicle.longitude.toFixed(4)}
                                </p>
                            </div>

                            {/* ✅ NEW: SPEED */}
                            <div>
                                <p className="text-[9px] font-bold uppercase text-slate-400">
                                    Speed
                                </p>
                                <p className={`text-xs font-mono font-semibold ${getSpeedColor(vehicle.speed)}`}>
                                    {vehicle.speed
                                        ? `${vehicle.speed} km/h`
                                        : "N/A"}
                                </p>
                            </div>

                        </div>


                    </div>

                    {/* DESTINATION */}
                    <div className="flex gap-3">
                        <div className="z-10 flex h-5 w-5 items-center justify-center rounded-full bg-slate-200">
                            <MapPin size={12} className="text-slate-500" />
                        </div>

                        <div>
                            <p className="text-[9px] font-bold uppercase text-slate-400">
                                Destination
                            </p>
                            <p className="text-sm font-bold text-slate-800">
                                {vehicle.trip?.headsign || "End of Line"} ({vehicle.trip?.id})
                            </p>
                        </div>
                    </div>
                </div>

                {/* ========================= FOOTER ========================= */}
                <div className="flex flex-col gap-3 border-t border-slate-200 pt-4">

                    {/* ACCESSIBILITY + SERVICE */}
                    <div className="flex items-center  text-[10px] font-semibold">

                        {/* Wheelchair */}
                        <div className="flex items-center gap-1" title="Wheelchair accessibility">
                            <span className={wheelchair.color}>
                                {wheelchair.icon}
                            </span>

                            <span className={`px-2 py-[2px] rounded-full bg-slate-100 ${wheelchair.color}`}>
                                {wheelchair.label}
                            </span>
                        </div>


                        {/* Bikes */}
                        <div className="flex items-center gap-1" title="Bike allowed">
                            <span className={bikes.color}>
                                {bikes.icon}
                            </span>

                            <span className={`px-2 py-[2px] rounded-full bg-slate-100 ${bikes.color}`}>
                                {bikes.label}
                            </span>
                        </div>

                    </div>

                    {/* STATUS + TIME */}
                    <div className="flex items-center justify-between">

                        <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-600">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative h-2 w-2 rounded-full bg-emerald-500"></span>
                            </span>
                            {vehicle.status.replace("_", " ")}
                        </div>

                        <div className="flex items-center gap-1 text-slate-400">
                            <Clock size={12} />
                            <span className="text-[10px] font-semibold italic">
                                {timeAgo}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VehicleCard;
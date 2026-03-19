import { Info } from "lucide-react";
import type { TripTimelineItem } from "../../domain/entities/TripTimelineItem";

type Props = {
    data: TripTimelineItem[];
    loading: boolean;
    error: string | null;
    currentSequence?: number;
};

export default function TripTimeline({
    data,
    loading,
    error,
    currentSequence,
}: Props) {
    if (loading)
        return <div className="text-sm text-gray-500">Loading timeline...</div>;

    if (error)
        return <div className="text-sm text-red-500">{error}</div>;

    if (!data || data.length === 0) {
        return <EmptyState />;
    }


    return (
        <div className="relative max-h-[420px] overflow-y-auto pr-2">
            {data.map((item, index) => {
                const isLast = index === data.length - 1;

                const isPast = currentSequence
                    ? item.sequence < currentSequence
                    : false;

                const isCurrent = currentSequence === item.sequence;

                return (
                    <div key={item.id} className="flex gap-4 relative">
                        {/* 🔗 Line */}
                        {!isLast && (
                            <div
                                className={`absolute left-[7px] top-5 bottom-0 w-[2px]
                                ${isPast ? "bg-gray-300" : "bg-blue-200"}
                            `}
                            />
                        )}

                        {/* 🔵 Dot */}
                        <div className="relative z-10 mt-1">
                            <div
                                className={`w-4 h-4 rounded-full border-2
                                ${isPast
                                        ? "bg-gray-300 border-gray-300"
                                        : isCurrent
                                            ? "bg-blue-500 border-blue-500"
                                            : "bg-white border-blue-400"
                                    }
                            `}
                            />

                            {isCurrent && (
                                <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-50" />
                            )}
                        </div>

                        {/* 🧱 Card */}
                        <div
                            className={`flex-1 mb-4 p-3 rounded-xl border
                            ${isPast
                                    ? "bg-gray-50 border-gray-100"
                                    : isCurrent
                                        ? "bg-blue-50 border-blue-200 shadow-sm"
                                        : "bg-white border-gray-100 hover:shadow-sm"
                                }
                        `}
                        >
                            {/* Title */}
                            <div className="flex items-center justify-between mb-2">
                                <span
                                    className={`text-sm font-medium ${isPast ? "text-gray-400" : "text-gray-800"
                                        }`}
                                >
                                    {item.name}
                                </span>

                                {isCurrent && (
                                    <span className="text-xs text-blue-500 font-medium">
                                        ● Current
                                    </span>
                                )}
                            </div>

                            {/* ⏱️ Time Section */}
                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <div>
                                    <div className="text-gray-400">
                                        Arrival
                                    </div>
                                    <div
                                        className={`font-medium ${isPast
                                            ? "text-gray-400"
                                            : "text-gray-700"
                                            }`}
                                    >
                                        {formatTime(item.arrivalTime)}
                                    </div>
                                </div>

                                <div>
                                    <div className="text-gray-400">
                                        Departure
                                    </div>
                                    <div
                                        className={`font-medium ${isPast
                                            ? "text-gray-400"
                                            : "text-gray-700"
                                            }`}
                                    >
                                        {formatTime(item.departureTime)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

// helper
function formatTime(dateStr: string | null) {
    if (!dateStr) return "-";

    return new Date(dateStr).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    });
}

function EmptyState() {
    return (
        <div className="flex flex-col items-center justify-center py-12 text-center text-slate-500">
            <Info size={20} className="mb-2 text-slate-400" />

            <p className="text-sm font-medium">
                No timeline available
            </p>

            <p className="text-xs text-slate-400 mt-1">
                This trip does not have stop data
            </p>
        </div>
    );
}
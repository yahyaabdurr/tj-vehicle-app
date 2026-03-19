interface Props {
    page: number;
    limit: number;
    totalShown: number;
    hasNext: boolean;
    hasPrev: boolean;
    onPageChange: (page: number) => void;
    onLimitChange: (limit: number) => void;
}

export default function Pagination({
    page,
    limit,
    totalShown,
    hasNext,
    hasPrev,
    onPageChange,
    onLimitChange,
}: Props) {
    const start = (page - 1) * limit + 1;
    const end = start + totalShown - 1;

    return (
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-6 bg-white p-4 rounded-2xl shadow-sm border">

            {/* 🧾 Range Info */}
            <div className="text-sm text-gray-600">
                Showing{" "}
                <span className="font-semibold">
                    {totalShown ? `${start}-${end}` : 0}
                </span>
            </div>

            {/* 🔢 Page Controls */}
            <div className="flex items-center gap-2">
                <button
                    disabled={!hasPrev}
                    onClick={() => onPageChange(page - 1)}
                    className="px-3 py-1 rounded-lg border hover:bg-gray-100 disabled:opacity-30"
                >
                    Prev
                </button>

                {/* Current Page */}
                <span className="px-3 py-1 rounded-lg bg-blue-500 text-white font-medium">
                    {page}
                </span>

                <button
                    disabled={!hasNext}
                    onClick={() => onPageChange(page + 1)}
                    className="px-3 py-1 rounded-lg border hover:bg-gray-100 disabled:opacity-30"
                >
                    Next
                </button>
            </div>

            {/* 📊 Limit Selector */}
            <div className="flex items-center gap-2 text-sm">
                <span>Rows:</span>
                <select
                    value={limit}
                    onChange={(e) => onLimitChange(Number(e.target.value))}
                    className="border rounded-lg px-2 py-1"
                >
                    {[5, 10, 20].map((l) => (
                        <option key={l} value={l}>
                            {l}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}
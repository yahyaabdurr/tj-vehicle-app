export function InfoCard({ label, value }: { label: string; value?: any }) {
    return (
        <div className="bg-gray-50 p-3 rounded-xl">
            <p className="text-gray-400 text-xs">{label}</p>
            <p className="font-medium text-gray-800">
                {value || "-"}
            </p>
        </div>
    );
}
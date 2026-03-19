import { AsyncPaginate } from "react-select-async-paginate";
import type { SelectOption } from "../../shared/types/SelectOption";
import {
    createTripLoader,
    loadRouteOptions,
} from "../../presentation/adapters/selectFetchers";
import { useMemo } from "react";
import { VEHICLE_TYPE_OPTIONS } from "../../shared/types/VehicleTypeOption";
import Select from "react-select";
import type { MultiValue } from "react-select";



interface Props {
    selectedRoutes: SelectOption[];
    selectedTrips: SelectOption[];
    selectedVehicleTypes: SelectOption[];
    setSelectedRoutes: (value: SelectOption[]) => void;
    setSelectedTrips: (value: SelectOption[]) => void;
    setSelectedVehicleTypes: (value: SelectOption[]) => void;
    setPage: (page: number) => void; // 🔥 untuk reset pagination
}

export default function FilterSection({
    selectedRoutes,
    selectedTrips,
    selectedVehicleTypes,
    setSelectedRoutes,
    setSelectedTrips,
    setSelectedVehicleTypes,
    setPage,
}: Props) {

    const routeIds = selectedRoutes.map((r) => r.value);
    const tripLoader = useMemo(() => {
        return createTripLoader(routeIds);
    }, [routeIds]);



    const handleRoutesChange = (value: any) => {
        setPage(1);
        setSelectedRoutes(value || []);
        setSelectedTrips([]);
    };

    const handleTripsChange = (value: any) => {
        setPage(1);
        setSelectedTrips(value || []);
    };

    const handleVehicleTypesChange = (opts: MultiValue<SelectOption>) => {
        setPage(1);
        setSelectedVehicleTypes(opts as SelectOption[]);
    };

    return (
        <div className="bg-white p-4 rounded-2xl shadow-sm border mb-6">
            <div className="grid md:grid-cols-3 gap-4">

                {/* VehicleType */}
                <div>
                    <label className="text-sm font-medium text-gray-600 mb-1 block">
                        Filter by Vehicle Type
                    </label>

                    <Select
                        isMulti
                        className="text-sm"
                        value={selectedVehicleTypes}
                        placeholder="Select Vehicle Types..."
                        options={VEHICLE_TYPE_OPTIONS}
                        isClearable
                        isSearchable={false}
                        onChange={handleVehicleTypesChange}
                    />
                </div>

                {/* 🚍 ROUTES */}
                <div>
                    <label className="text-sm font-medium text-gray-600 mb-1 block">
                        Filter by Routes
                    </label>

                    <AsyncPaginate
                        isMulti
                        value={selectedRoutes}
                        loadOptions={loadRouteOptions}
                        onChange={handleRoutesChange}
                        additional={{ page: 0 }}
                        placeholder="Select Routes..."
                        isSearchable={false}
                        className="text-sm"
                        styles={{
                            control: (base) => ({
                                ...base,
                                borderRadius: "0.75rem",
                                borderColor: "#e5e7eb",
                                boxShadow: "none",
                                minHeight: "42px",
                            }),
                        }}
                    />
                </div>

                <div>
                    <label className="text-sm font-medium text-gray-600 mb-1 block">
                        Filter by Trips
                    </label>

                    <AsyncPaginate
                        key={routeIds.join(",")}
                        isMulti
                        value={selectedTrips}
                        loadOptions={tripLoader}
                        onChange={handleTripsChange}
                        additional={{ page: 0 }}
                        isSearchable={false}
                        className="text-sm"
                        styles={{
                            control: (base) => ({
                                ...base,
                                borderRadius: "0.75rem",
                                borderColor: "#e5e7eb",
                                boxShadow: "none",
                                minHeight: "42px",
                            }),
                        }}

                        placeholder={
                            routeIds.length
                                ? "Select Trips..."
                                : "Select route first"
                        }
                        isDisabled={!routeIds.length}
                    />
                </div>
            </div>
        </div>
    );
}
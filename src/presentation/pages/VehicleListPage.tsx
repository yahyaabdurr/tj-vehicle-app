import { useState } from "react"
import useVehicles from "../hooks/useVehicles"
import Pagination from "../components/Pagination"
import RenderState from "../components/common/RenderState"
import VehicleList from "../components/VehicleList"
// import FilterBar from "../components/FilterBar"
import VehicleDetailModal from "../components/VehicleDetailModal"
import type { Vehicle } from "../../domain/entities/Vehicle"
import FilterBar from "../components/FilterBar"
import type { SelectOption } from "../../shared/types/SelectOption"


export default function VehicleListPage() {

    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(5)
    const [selectedId, setSelectedId] = useState<string | null>(null)
    const [selectedRoutes, setSelectedRoutes] = useState<SelectOption[]>([])
    const [selectedTrips, setSelectedTrips] = useState<SelectOption[]>([])
    const [selectedVehicleTypes, setSelectedVehicleTypes] = useState<SelectOption[]>([])

    const { vehicles, loading, error, hasNext, hasPrev } = useVehicles({ page, limit: pageSize, routes: selectedRoutes, trips: selectedTrips, vehicleTypes: selectedVehicleTypes })


    return (

        <div className="p-6">

            <FilterBar
                selectedRoutes={selectedRoutes}
                selectedTrips={selectedTrips}
                selectedVehicleTypes={selectedVehicleTypes}
                setSelectedRoutes={setSelectedRoutes}
                setSelectedTrips={setSelectedTrips}
                setSelectedVehicleTypes={setSelectedVehicleTypes}
                setPage={setPage}
            />

            <VehicleList vehicles={vehicles} onSelectVehicle={(v: Vehicle) => setSelectedId(v.id)} loading={loading} />


            <Pagination
                page={page}
                limit={pageSize}
                totalShown={vehicles.length}
                hasNext={hasNext}
                hasPrev={hasPrev}
                onPageChange={setPage}
                onLimitChange={(l) => {
                    setPage(1); // reset page
                    setPageSize(l);
                }}
            />



            <VehicleDetailModal
                vehicle={vehicles.find((v) => v.id === selectedId) || undefined}
                onClose={() => setSelectedId(null)}
            />

        </div>

    )
}
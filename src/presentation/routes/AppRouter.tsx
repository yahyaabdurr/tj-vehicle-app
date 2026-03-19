import { BrowserRouter, Routes, Route } from "react-router-dom"
import VehicleListPage from "../pages/VehicleListPage"

export default function AppRouter() {

    return (
        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<VehicleListPage />}
                />

            </Routes>

        </BrowserRouter>
    )
}
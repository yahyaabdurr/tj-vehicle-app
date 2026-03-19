# 🚍 Vehicle Tracker App

A React-based public transportation tracker that allows users to view active vehicles, filter by route, trip, and vehicle type, and see detailed vehicle information on a map.

---

## 🔹 Features

- **Vehicle List**: Display active public transportation vehicles.
- **Filters**:
  - Multi-select **Route**
  - Multi-select **Trip** (dependent on selected routes)
  - **Vehicle Type** (Light Rail, Heavy Rail, Commuter Rail, Bus, Ferry)
- **Pagination**: Infinite scroll / page navigation.
- **Vehicle Detail Modal**:
  - Vehicle status, route, trip, coordinates
  - Map view using **Leaflet**
- **Responsive UI** using **Tailwind CSS**

---

## 🏗 Architecture Overview

This project follows **Clean Architecture** principles to separate concerns clearly.
src/
├─ domain/ # Entities & business rules
│ └─ entities/ # Vehicle, Trip, Route
├─ data/ # Data layer (repositories, API clients, mappers)
│ ├─ api/
│ ├─ repositories/
│ └─ mapper/
├─ usecases/ # Application layer, orchestrates operations
├─ presentation/ # UI layer (React components & hooks)
│ ├─ components/
│ ├─ hooks/
│ └─ routes/
├─ shared/ # Shared types, constants, utilities


### 🔹 Layer Responsibilities

1. **Domain Layer**  
   - Core entities: `Vehicle`, `Trip`, `Route`.  
   - Pure business logic, independent of UI or frameworks.

2. **Data Layer**  
   - Fetches data from APIs via Axios (`apiClient`).  
   - Maps raw API response → domain entities.  
   - Implements **Repository Pattern** for decoupling data sources.

3. **UseCase / Application Layer**  
   - Connects data layer with UI.  
   - Example: `getVehiclesUseCase.execute(params)`.

4. **Presentation Layer**  
   - React components & hooks handle rendering, state, and user interactions.  
   - Filters & modals communicate with use cases via hooks (`useVehicles`).

5. **Shared Layer**  
   - Common types like `SelectOption`.  
   - Constants like `VEHICLE_TYPE_OPTIONS`.

---

## 🔹 Data Flow Diagram

[UI / Components]
|
v
[Hooks / Presentation Logic] <--- Filter changes
|
v
[UseCases] ----> Executes business rules
|
v
[Repositories] ----> Fetch data from API / transform
|
v
[API Server]
|
v
Response (JSON)
|
v
[Entities / Domain Models] --> Rendered in UI



**Example**:

- User selects route → trips dropdown updates (dependent)
- User selects filters → `useVehicles` hook calls `getVehiclesUseCase.execute(params)`  
- Repository fetches data → mapped to `Vehicle` entity → UI renders cards  
- Click vehicle → `VehicleDetailModal` opens via **React Portal** → map + details

---

## 🛠 Tech Stack

- **Frontend**: React 18 + TypeScript  
- **UI**: Tailwind CSS + React Select + react-select-async-paginate  
- **Maps**: Leaflet (`react-leaflet`)  
- **State Management**: React Hooks  
- **API**: Axios  
- **Architecture**: Clean Architecture / Hexagonal Architecture  

---

## ⚡ Installation

```bash
# Clone the repository
git clone https://github.com/username/tj-vehicle-app.git
cd tj-vehicle-app

# Install dependencies
npm install

# Run the app
npm run dev
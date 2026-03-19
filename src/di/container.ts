import { RouteRepositoryImpl } from "../data/repositories/RouteRepositoryImpl";
import { ScheduleRepositoryImpl } from "../data/repositories/ScheduleRepositoryImpl";
import { TripRepositoryImpl } from "../data/repositories/TripRepositoryImpl";
import { VehicleRepositoryImpl } from "../data/repositories/VehicleRepositoryImpl";
import { GetRoutesUseCase } from "../domain/usecases/GetRoutesUsecase";
import { GetTripsUseCase } from "../domain/usecases/GetTripsUsecase";
import { GetTripTimelineUseCase } from "../domain/usecases/GetTripTimelineUsecase";
import { GetVehicleDetailUsecase } from "../domain/usecases/GetVehicleDetailUsecase";
import { GetVehicles } from "../domain/usecases/GetVehiclesUsecase";

const vehicleRepo = new VehicleRepositoryImpl();
const routeRepo = new RouteRepositoryImpl();
const tripRepo = new TripRepositoryImpl();
const scheduleRepo = new ScheduleRepositoryImpl();

const getVehiclesUseCase = new GetVehicles(vehicleRepo);
const getVehicleDetailUseCase = new GetVehicleDetailUsecase(vehicleRepo);
const getRoutesUseCase = new GetRoutesUseCase(routeRepo);
const getTripsUseCase = new GetTripsUseCase(tripRepo);
const getTripTimelineUseCase = new GetTripTimelineUseCase(scheduleRepo);


export {
    getVehiclesUseCase,
    getRoutesUseCase,
    getTripsUseCase,
    getVehicleDetailUseCase,
    getTripTimelineUseCase,
};
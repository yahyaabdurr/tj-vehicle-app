// src/domain/entities/Vehicle.ts
export interface Vehicle {
    id: string
    label: string
    status: string
    latitude: number
    longitude: number,
    speed: number,
    updatedAt: string
    currentStopSequence?: number;
    route?: {
        id: string;
        name?: string;
        attributes?: Record<string, any>;
    };

    trip?: {
        id: string;
        headsign?: string;
        attributes?: Record<string, any>;
    };
    stop?: {
        id: string;
        name?: string;
        attributes?: Record<string, any>;
    };
}
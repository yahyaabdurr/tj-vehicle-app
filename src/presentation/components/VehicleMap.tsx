import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

interface Props {
    lat: number;
    lng: number;
    label?: string;
}

export default function VehicleMap({ lat, lng, label }: Props) {
    return (

        <MapContainer
            center={[lat, lng]}
            zoom={15}
            scrollWheelZoom={false}
            className="h-full w-full"
        >
            <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={[lat, lng]}>
                <Popup>
                    🚍 {label || "Vehicle"} <br />
                    {lat}, {lng}
                </Popup>
            </Marker>
        </MapContainer>
    );
}
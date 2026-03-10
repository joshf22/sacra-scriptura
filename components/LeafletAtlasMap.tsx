"use client";

import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Polyline,
  Tooltip,
  Popup,
  useMap,
  Polygon,
} from "react-leaflet";
import L from "leaflet";
import { bookMapData } from "../data/bookMapData";
import { eraMapData } from "../data/eraMapData";
import { mapPlaces } from "../data/mapPlaces";
import { mapRoutes } from "../data/mapRoutes";
import { mapRegions } from "../data/mapRegions";

type Props = {
  selectedBookTitle: string | null;
  eraId: string;
};

function FitMapToContent({ points }: { points: [number, number][] }) {
  const map = useMap();

  useEffect(() => {
    if (points.length === 0) {
      map.setView([34.5, 33], 4);
      return;
    }

    if (points.length === 1) {
      map.setView(points[0], 6);
      return;
    }

    const bounds = L.latLngBounds(points);
    map.fitBounds(bounds, { padding: [50, 50] });
  }, [points, map]);

  return null;
}

export default function LeafletAtlasMap({
  selectedBookTitle,
  eraId,
}: Props) {
  const activeData = selectedBookTitle
    ? bookMapData[selectedBookTitle]
    : eraMapData[eraId];

  const primaryPlaces =
  selectedBookTitle && activeData && "primaryPlaces" in activeData
    ? activeData.primaryPlaces ?? []
    : !selectedBookTitle && activeData && "places" in activeData
    ? activeData.places ?? []
    : [];

    const secondaryPlaces =
    selectedBookTitle && activeData && "secondaryPlaces" in activeData
        ? activeData.secondaryPlaces ?? []
        : [];

    const primary = new Set(primaryPlaces);
    const secondary = new Set(secondaryPlaces);
    const routes = new Set(activeData?.routes ?? []);
    const regions = new Set(activeData?.regions ?? []);

  const visiblePlaces = mapPlaces.filter(
    (p) => primary.has(p.id) || secondary.has(p.id)
  );

  const visibleRoutes = mapRoutes.filter((r) => routes.has(r.id));
  const visibleRegions = mapRegions.filter((r) => regions.has(r.id));

  const fitPoints: [number, number][] = [
    ...visiblePlaces.map((p) => [p.lat, p.lng] as [number, number]),
    ...visibleRoutes.flatMap((r) => r.points),
    ...visibleRegions.flatMap((r) => r.points),
  ];

  return (
    <MapContainer
      center={[34.5, 33]}
      zoom={4}
      style={{ height: "540px", width: "100%" }}
      scrollWheelZoom={true}
    >
      <FitMapToContent points={fitPoints} />

      <TileLayer
        attribution="© OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {visibleRegions.map((region) => (
        <Polygon
          key={region.id}
          positions={region.points as [number, number][]}
          pathOptions={{
            color: "#8c6a42",
            weight: 2,
            fillColor: "#c9a66b",
            fillOpacity: 0.18,
          }}
        >
          <Tooltip sticky>{region.label}</Tooltip>
        </Polygon>
      ))}

      {visibleRoutes.map((route) => (
        <Polyline
          key={route.id}
          positions={route.points as [number, number][]}
          pathOptions={{
            color: "#8b1e1e",
            weight: 4,
            dashArray: "6 8",
          }}
        >
          <Tooltip sticky>{route.label}</Tooltip>
        </Polyline>
      ))}

      {visiblePlaces.map((place) => {
        const isPrimary = primary.has(place.id);
        const isSecondary = secondary.has(place.id);

        return (
          <CircleMarker
            key={place.id}
            center={[place.lat, place.lng]}
            radius={isPrimary ? 9 : isSecondary ? 7 : 8}
            pathOptions={{
              color: "#ffffff",
              weight: 2,
              fillColor: isPrimary ? "#8b1e1e" : "#6f5136",
              fillOpacity: 0.95,
            }}
          >
            <Tooltip direction="top" offset={[0, -8]} opacity={1}>
              {place.label}
            </Tooltip>

            <Popup>
              <div className="text-sm">
                <div className="font-semibold">{place.label}</div>
                <div>
                  {selectedBookTitle
                    ? isPrimary
                      ? "Primary book location"
                      : "Secondary book location"
                    : "Era location"}
                </div>
                {selectedBookTitle ? (
                  <div className="mt-1">{selectedBookTitle}</div>
                ) : (
                  <div className="mt-1">{eraId}</div>
                )}
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
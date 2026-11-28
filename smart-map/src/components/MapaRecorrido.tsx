import {
  useEffect,
} from "react";

import {
  MapContainer,
  Marker,
  Polyline,
  TileLayer,
  useMap,
} from "react-leaflet";

import type {
  Coordenada,
} from "../types/Recorrido";

type PuntoMapa = [
  number,
  number
];

type PropiedadesMapa = {
  posicion: Coordenada;
  recorrido: Coordenada[];
  hayPosicion: boolean;
  tieneWifi: boolean;
};

function RecentrarMapa({
  posicion,
}: {
  posicion: Coordenada;
}) {
  const mapa =
    useMap();

  useEffect(() => {
    mapa.setView(
      [
        posicion.latitud,
        posicion.longitud,
      ],
      18
    );
  }, [
    posicion.latitud,
    posicion.longitud,
    mapa,
  ]);

  return null;
}

function MapaRecorrido({
  posicion,
  recorrido,
  hayPosicion,
  tieneWifi,
}: PropiedadesMapa) {
  if (!tieneWifi) {
    return (
      <p>
        Conéctate a Wi-Fi
        para mostrar el mapa.
      </p>
    );
  }

  if (!hayPosicion) {
    return (
      <p>
        Obtén tu ubicación
        para mostrar el mapa.
      </p>
    );
  }

  const centro:
    PuntoMapa = [
    posicion.latitud,
    posicion.longitud,
  ];

  const ruta:
    PuntoMapa[] =
    recorrido.map(
      (punto) => [
        punto.latitud,
        punto.longitud,
      ]
    );

  return (
    <MapContainer
      center={centro}
      zoom={18}
      className="map-container"
    >
      <TileLayer
        attribution="© OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker
        position={centro}
      />

      {ruta.length > 1 && (
        <Polyline
          positions={ruta}
        />
      )}

      <RecentrarMapa
        posicion={posicion}
      />
    </MapContainer>
  );
}

export default MapaRecorrido;
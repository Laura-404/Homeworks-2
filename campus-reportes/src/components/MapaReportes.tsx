import {
  useEffect,
} from "react";

import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";

import L from "leaflet";

import iconoUrl
  from "leaflet/dist/images/marker-icon.png";

import iconoRetinaUrl
  from "leaflet/dist/images/marker-icon-2x.png";

import sombraUrl
  from "leaflet/dist/images/marker-shadow.png";

import type {
  Reporte,
} from "../types/Reporte";

const icono =
  L.icon({
    iconUrl: iconoUrl,

    iconRetinaUrl:
      iconoRetinaUrl,

    shadowUrl:
      sombraUrl,

    iconSize:
      [25, 41],

    iconAnchor:
      [12, 41],

    popupAnchor:
      [1, -34],
  });

type PropiedadesMapa = {
  reportes: Reporte[];

  hayUbicacion: boolean;

  latitud: number;

  longitud: number;
};

function RecentrarMapa({
  latitud,
  longitud,
  hayUbicacion,
}: {
  latitud: number;
  longitud: number;
  hayUbicacion: boolean;
}) {
  const mapa =
    useMap();

  useEffect(() => {
    if (!hayUbicacion) {
      return;
    }

    mapa.setView(
      {
        lat: latitud,
        lng: longitud,
      },
      18
    );
  }, [
    latitud,
    longitud,
    hayUbicacion,
    mapa,
  ]);

  return null;
}

function MapaReportes({
  reportes,
  hayUbicacion,
  latitud,
  longitud,
}: PropiedadesMapa) {
  return (
    <MapContainer
      center={{
        lat: 3.4516,
        lng: -76.532,
      }}
      zoom={15}
      className="mapa-campus"
    >
      <TileLayer
        attribution="© OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {reportes.map(
        (reporte) => (
          <Marker
            key={reporte.id}
            icon={icono}
            position={{
              lat:
                reporte.latitud,

              lng:
                reporte.longitud,
            }}
          >
            <Popup>
              <strong>
                {
                  reporte.categoria
                }
              </strong>

              <br />

              {
                reporte.descripcion
              }

              <br />

              Fecha:
              {" "}
              {
                new Date(
                  reporte.created_at
                )
                  .toLocaleString()
              }

              <br />

              Temperatura:
              {" "}
              {
                reporte
                  .temperatura_c
              }
              °C

              <br />

              Humedad:
              {" "}
              {
                reporte
                  .humedad_pct
              }
              %

              <br />

              Elevación:
              {" "}
              {
                reporte.elevation
              }
              {" "}
              m
            </Popup>
          </Marker>
        )
      )}

      {hayUbicacion && (
        <Marker
          icon={icono}
          position={{
            lat: latitud,
            lng: longitud,
          }}
        >
          <Popup>
            Ubicación actual
          </Popup>
        </Marker>
      )}

      <RecentrarMapa
        latitud={latitud}
        longitud={longitud}
        hayUbicacion={
          hayUbicacion
        }
      />
    </MapContainer>
  );
}

export default MapaReportes;
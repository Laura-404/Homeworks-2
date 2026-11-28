import {
  useEffect,
  useState,
} from "react";

import {
  Geolocation,
} from "@capacitor/geolocation";

import {
  Capacitor,
} from "@capacitor/core";

import type {
  Coordenada,
} from "../types/Recorrido";

const posicionInicial:
  Coordenada = {
  latitud: 0,
  longitud: 0,
  fecha: "",
  velocidad: 0,
};

const recorridoInicial:
  Coordenada[] = [];

export function useGeolocalizacion() {
  const [
    posicion,
    setPosicion,
  ] = useState(
    posicionInicial
  );

  const [
    recorrido,
    setRecorrido,
  ] = useState(
    recorridoInicial
  );

  const [
    seguimientoId,
    setSeguimientoId,
  ] = useState("");

  const [
    activo,
    setActivo,
  ] = useState(false);

  const [
    hayPosicion,
    setHayPosicion,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState("");

  useEffect(() => {
    return () => {
      if (
        seguimientoId !== ""
      ) {
        Geolocation.clearWatch({
          id: seguimientoId,
        });
      }
    };
  }, [seguimientoId]);

    async function obtenerUbicacion() {
    try {
        if (
        Capacitor.isNativePlatform()
        ) {
        await Geolocation
            .requestPermissions();
        }

        const resultado =
        await Geolocation
            .getCurrentPosition({
            enableHighAccuracy:
                true,
            });

      const nuevaPosicion = {
        latitud:
          resultado.coords
            .latitude,

        longitud:
          resultado.coords
            .longitude,

        fecha:
          new Date()
            .toISOString(),

        velocidad:
          resultado.coords
            .speed ?? 0,
      };

      setPosicion(
        nuevaPosicion
      );

      setHayPosicion(true);

      return nuevaPosicion;
    } catch (err) {
      console.error(err);

      setError(
        "No fue posible obtener la ubicación"
      );

      return posicionInicial;
    }
  }

    async function iniciarSeguimiento() {
    if (activo) {
        return;
    }

    try {
        if (
        Capacitor.isNativePlatform()
        ) {
        await Geolocation
            .requestPermissions();
        }

        setRecorrido([]);
        setActivo(true);
        setError("");

      const id =
        await Geolocation
          .watchPosition(
            {
              enableHighAccuracy:
                true,
            },
            (resultado, err) => {
              if (err) {
                console.error(err);

                setError(
                  "Error durante el seguimiento"
                );

                return;
              }

              if (!resultado) {
                return;
              }

              const punto = {
                latitud:
                  resultado.coords
                    .latitude,

                longitud:
                  resultado.coords
                    .longitude,

                fecha:
                  new Date()
                    .toISOString(),

                velocidad:
                  resultado.coords
                    .speed ?? 0,
              };

              setPosicion(punto);

              setHayPosicion(true);

              setRecorrido(
                (anterior) => [
                  ...anterior,
                  punto,
                ]
              );
            }
          );

      setSeguimientoId(id);
    } catch (err) {
      console.error(err);

      setActivo(false);

      setError(
        "No fue posible iniciar el seguimiento"
      );
    }
  }

  async function detenerSeguimiento() {
    if (
      seguimientoId !== ""
    ) {
      await Geolocation
        .clearWatch({
          id: seguimientoId,
        });
    }

    setSeguimientoId("");
    setActivo(false);
  }

  return {
    posicion,
    recorrido,
    activo,
    hayPosicion,
    error,
    obtenerUbicacion,
    iniciarSeguimiento,
    detenerSeguimiento,
  };
}
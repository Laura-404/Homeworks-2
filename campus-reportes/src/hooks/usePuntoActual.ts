import {
  useState,
} from "react";

import {
  Capacitor,
} from "@capacitor/core";

import {
  Geolocation,
} from "@capacitor/geolocation";

import {
  obtenerDatosPunto,
} from "../services/openMeteo";

const puntoInicial = {
  latitud: 0,
  longitud: 0,
  temperatura: 0,
  humedad: 0,
  elevation: 0,
};

export function usePuntoActual() {
  const [
    punto,
    setPunto,
  ] = useState(
    puntoInicial
  );

  const [
    hayUbicacion,
    setHayUbicacion,
  ] = useState(false);

  const [
    datosCompletos,
    setDatosCompletos,
  ] = useState(false);

  const [
    cargandoPunto,
    setCargandoPunto,
  ] = useState(false);

  const [
    errorPunto,
    setErrorPunto,
  ] = useState("");

  async function ubicarme() {
    setCargandoPunto(true);

    setErrorPunto("");

    setHayUbicacion(false);

    setDatosCompletos(false);

    let latitud = 0;
    let longitud = 0;

    try {
      if (
        Capacitor.isNativePlatform()
      ) {
        await Geolocation
          .requestPermissions();
      }

      const posicion =
        await Geolocation
          .getCurrentPosition({
            enableHighAccuracy:
              true,
          });

      latitud =
        posicion.coords.latitude;

      longitud =
        posicion.coords.longitude;

      setPunto({
        latitud,
        longitud,
        temperatura: 0,
        humedad: 0,
        elevation: 0,
      });

      setHayUbicacion(true);
    } catch (error) {
      console.error(error);

      setErrorPunto(
        "No fue posible obtener la ubicación. Revisa el permiso y vuelve a intentar."
      );

      setCargandoPunto(false);

      return;
    }

    try {
      const datos =
        await obtenerDatosPunto(
          latitud,
          longitud
        );

      setPunto({
        latitud,
        longitud,

        temperatura:
          datos.temperatura,

        humedad:
          datos.humedad,

        elevation:
          datos.elevation,
      });

      setDatosCompletos(true);
    } catch (error) {
      console.error(error);

      setErrorPunto(
        "Se obtuvo la ubicación, pero falló la consulta del clima o elevación. Toca Ubicarme para reintentar."
      );
    }

    setCargandoPunto(false);
  }

  function reiniciarPunto() {
    setPunto(
      puntoInicial
    );

    setHayUbicacion(false);
    setDatosCompletos(false);
    setErrorPunto("");
  }

  return {
    punto,
    hayUbicacion,
    datosCompletos,
    cargandoPunto,
    errorPunto,
    ubicarme,
    reiniciarPunto,
  };
}
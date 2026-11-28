import {
  useEffect,
  useState,
} from "react";

import {
  Motion,
} from "@capacitor/motion";

const UMBRAL_MOVIMIENTO =
  0.7;

const TIEMPO_QUIETO =
  12000;

export function useMovimiento() {
  const [
    enMovimiento,
    setEnMovimiento,
  ] = useState(false);

  const [
    sensorActivo,
    setSensorActivo,
  ] = useState(false);

  const [
    ultimoMovimiento,
    setUltimoMovimiento,
  ] = useState(0);

  useEffect(() => {
    if (!sensorActivo) {
      return;
    }

    const intervalo =
      window.setInterval(
        () => {
          if (
            ultimoMovimiento !== 0 &&
            Date.now() -
              ultimoMovimiento >
              TIEMPO_QUIETO
          ) {
            setEnMovimiento(
              false
            );
          }
        },
        1000
      );

    return () => {
      window.clearInterval(
        intervalo
      );
    };
  }, [
    sensorActivo,
    ultimoMovimiento,
  ]);

  async function iniciarSensor() {
    if (sensorActivo) {
      return;
    }

    setSensorActivo(true);

    await Motion.addListener(
      "accel",
      (evento) => {
        const x =
          evento.acceleration
            ?.x ?? 0;

        const y =
          evento.acceleration
            ?.y ?? 0;

        const z =
          evento.acceleration
            ?.z ?? 0;

        const movimiento =
          Math.sqrt(
            x * x +
            y * y +
            z * z
          );

        if (
          movimiento >
          UMBRAL_MOVIMIENTO
        ) {
          setEnMovimiento(
            true
          );

          setUltimoMovimiento(
            Date.now()
          );
        }
      }
    );
  }

  async function detenerSensor() {
    await Motion
      .removeAllListeners();

    setSensorActivo(false);
    setEnMovimiento(false);
    setUltimoMovimiento(0);
  }

  useEffect(() => {
    return () => {
      Motion.removeAllListeners();
    };
  }, []);

  return {
    enMovimiento,
    sensorActivo,
    iniciarSensor,
    detenerSensor,
  };
}
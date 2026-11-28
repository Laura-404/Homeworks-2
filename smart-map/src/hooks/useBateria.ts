import {
  useEffect,
  useState,
} from "react";

import {
  Device,
} from "@capacitor/device";

export function useBateria() {
  const [
    bateria,
    setBateria,
  ] = useState(100);

  const [
    cargando,
    setCargando,
  ] = useState(false);

  useEffect(() => {
    revisarBateria();

    const intervalo =
      window.setInterval(
        revisarBateria,
        10000
      );

    return () => {
      window.clearInterval(
        intervalo
      );
    };
  }, []);

  async function revisarBateria() {
    const info =
      await Device
        .getBatteryInfo();

    const nivel =
      info.batteryLevel ??
      1;

    setBateria(
      Math.round(
        nivel * 100
      )
    );

    setCargando(
      info.isCharging ??
      false
    );
  }

  return {
    bateria,
    cargando,
    revisarBateria,
  };
}
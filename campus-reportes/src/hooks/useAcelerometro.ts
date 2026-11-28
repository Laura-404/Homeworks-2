import {
  useEffect,
  useState,
} from "react";

import {
  Motion,
} from "@capacitor/motion";

export function useAcelerometro() {
  const [
    x,
    setX,
  ] = useState(0);

  const [
    y,
    setY,
  ] = useState(0);

  const [
    z,
    setZ,
  ] = useState(0);

  const [
    capturando,
    setCapturando,
  ] = useState(false);

  const [
    capturaLista,
    setCapturaLista,
  ] = useState(false);

  const [
    errorMovimiento,
    setErrorMovimiento,
  ] = useState("");

  async function capturarMovimiento() {
    if (capturando) {
      return;
    }

    try {
      setErrorMovimiento("");
      setCapturaLista(false);
      setCapturando(true);

      let recibioMuestra = false;

      const listener =
        await Motion.addListener(
          "accel",
          (evento) => {
            recibioMuestra = true;

            setX(
              evento.acceleration.x
            );

            setY(
              evento.acceleration.y
            );

            setZ(
              evento.acceleration.z
            );
          }
        );

      window.setTimeout(
        async () => {
          await listener.remove();

          setCapturando(false);

          if (
            recibioMuestra
          ) {
            setCapturaLista(
              true
            );
          } else {
            setErrorMovimiento(
              "No se recibió una lectura del acelerómetro."
            );
          }
        },
        3000
      );
    } catch (error) {
      console.error(error);

      setCapturando(false);

      setErrorMovimiento(
        "No fue posible acceder al acelerómetro."
      );
    }
  }

  function reiniciarMovimiento() {
    setX(0);
    setY(0);
    setZ(0);

    setCapturaLista(false);
    setErrorMovimiento("");
  }

  useEffect(() => {
    return () => {
      Motion.removeAllListeners();
    };
  }, []);

  return {
    x,
    y,
    z,
    capturando,
    capturaLista,
    errorMovimiento,
    capturarMovimiento,
    reiniciarMovimiento,
  };
}
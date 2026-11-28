import {
  useEffect,
  useState,
} from "react";

import {
  Network,
} from "@capacitor/network";

export function useRed() {
  const [
    conectado,
    setConectado,
  ] = useState(false);

  const [
    tipoConexion,
    setTipoConexion,
  ] = useState("");

  const [
    cargandoRed,
    setCargandoRed,
  ] = useState(true);

  useEffect(() => {
    revisarRed();

    let cancelar = false;

    const crearListener =
      async () => {
        const listener =
          await Network.addListener(
            "networkStatusChange",
            (estado) => {
              if (cancelar) {
                return;
              }

              setConectado(
                estado.connected
              );

              setTipoConexion(
                estado.connectionType
              );

              setCargandoRed(
                false
              );
            }
          );

        if (cancelar) {
          listener.remove();
        }
      };

    crearListener();

    return () => {
      cancelar = true;

      Network
        .removeAllListeners();
    };
  }, []);

  async function revisarRed() {
    const estado =
      await Network.getStatus();

    setConectado(
      estado.connected
    );

    setTipoConexion(
      estado.connectionType
    );

    setCargandoRed(false);
  }

  const tieneWifi =
    conectado &&
    tipoConexion === "wifi";

  return {
    conectado,
    tieneWifi,
    tipoConexion,
    cargandoRed,
  };
}
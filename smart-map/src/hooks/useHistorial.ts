import {
  Directory,
  Encoding,
  Filesystem,
} from "@capacitor/filesystem";

import type {
  Coordenada,
  Recorrido,
} from "../types/Recorrido";

const historialInicial:
  Recorrido[] = [];

const ARCHIVO =
  "recorridos.json";

export function useHistorial() {
  async function leerHistorial() {
    try {
      const resultado =
        await Filesystem
          .readFile({
            path: ARCHIVO,
            directory:
              Directory.Data,
            encoding:
              Encoding.UTF8,
          });

      if (
        typeof resultado.data !==
        "string"
      ) {
        return historialInicial;
      }

      const historial =
        JSON.parse(
          resultado.data
        );

      return historial;
    } catch (error) {
      console.log(
        "Aún no existe historial"
      );

      return historialInicial;
    }
  }

  async function guardarRecorrido(
    puntos: Coordenada[]
  ) {
    if (
      puntos.length === 0
    ) {
      return;
    }

    const historial =
      await leerHistorial();

    const nuevoRecorrido = {
      id: Date.now(),

      fecha:
        new Date()
          .toISOString(),

      puntos: puntos,
    };

    const nuevoHistorial = [
      ...historial,
      nuevoRecorrido,
    ];

    await Filesystem
      .writeFile({
        path: ARCHIVO,

        directory:
          Directory.Data,

        encoding:
          Encoding.UTF8,

        data:
          JSON.stringify(
            nuevoHistorial
          ),
      });
  }

  return {
    leerHistorial,
    guardarRecorrido,
  };
}
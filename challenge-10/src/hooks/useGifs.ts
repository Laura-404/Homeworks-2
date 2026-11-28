import {
  useState,
} from "react";

import {
  buscarGifs,
} from "../services/giphy";

import type {
  Gif,
} from "../types/Gif";

const gifsIniciales:
  Gif[] = [];

export function useGifs() {
  const [
    gifs,
    setGifs,
  ] = useState(
    gifsIniciales
  );

  const [
    cargando,
    setCargando,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState("");

  async function buscar(
    texto: string
  ) {
    if (
      texto.trim() === ""
    ) {
      setGifs([]);

      setError(
        "Escribe algo para buscar"
      );

      return;
    }

    try {
      setCargando(true);
      setError("");

      const resultados =
        await buscarGifs(
          texto
        );

      setGifs(
        resultados
      );
    } catch (error) {
      console.error(error);

      setError(
        "No fue posible buscar los GIFs"
      );
    } finally {
      setCargando(false);
    }
  }

  return {
    gifs,
    cargando,
    error,
    buscar,
  };
}
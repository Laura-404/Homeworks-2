import type {
  Gif,
  RespuestaGiphy,
} from "../types/Gif";

const API_KEY =
  import.meta.env
    .VITE_GIPHY_API_KEY;

const URL =
  "https://api.giphy.com/v1/gifs/search";

export async function buscarGifs(
  busqueda: string
) {
  const params =
    new URLSearchParams({
      api_key: API_KEY,
      q: busqueda,
      limit: "12",
      offset: "0",
      rating: "g",
      lang: "es",
    });

  const respuesta =
    await fetch(
      `${URL}?${params}`
    );

  if (!respuesta.ok) {
    throw new Error(
      `HTTP ${respuesta.status}`
    );
  }

  const datos:
    RespuestaGiphy =
    await respuesta.json();

  const gifs: Gif[] =
    datos.data;

  return gifs;
}
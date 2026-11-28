const API_KEY =
  import.meta.env
    .VITE_OPENCAGE_KEY;

export async function obtenerDireccion(
  latitud: number,
  longitud: number
) {
  try {
    const respuesta =
      await fetch(
        "https://api.opencagedata.com/geocode/v1/json" +
        `?q=${latitud},${longitud}` +
        `&key=${API_KEY}` +
        "&limit=1"
      );

    const datos =
      await respuesta.json();

    if (
      datos.results.length === 0
    ) {
      return "Dirección no encontrada";
    }

    return (
      datos.results[0]
        .formatted
    );
  } catch (error) {
    console.error(error);

    return "No fue posible obtener la dirección";
  }
}
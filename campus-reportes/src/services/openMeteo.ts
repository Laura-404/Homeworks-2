export async function consultarClima(
  latitud: number,
  longitud: number
) {
  const params =
    new URLSearchParams({
      latitude:
        latitud.toString(),

      longitude:
        longitud.toString(),

      current:
        "temperature_2m,relative_humidity_2m",
    });

  const respuesta =
    await fetch(
      `https://api.open-meteo.com/v1/forecast?${params}`
    );

  if (!respuesta.ok) {
    throw new Error(
      `HTTP ${respuesta.status}`
    );
  }

  const datos =
    await respuesta.json();

  return {
    temperatura:
      datos.current
        .temperature_2m,

    humedad:
      datos.current
        .relative_humidity_2m,
  };
}

export async function consultarElevacion(
  latitud: number,
  longitud: number
) {
  const params =
    new URLSearchParams({
      latitude:
        latitud.toString(),

      longitude:
        longitud.toString(),
    });

  const respuesta =
    await fetch(
      `https://api.open-meteo.com/v1/elevation?${params}`
    );

  if (!respuesta.ok) {
    throw new Error(
      `HTTP ${respuesta.status}`
    );
  }

  const datos =
    await respuesta.json();

  return datos.elevation[0];
}

export async function obtenerDatosPunto(
  latitud: number,
  longitud: number
) {
  const [
    clima,
    elevation,
  ] =
    await Promise.all([
      consultarClima(
        latitud,
        longitud
      ),

      consultarElevacion(
        latitud,
        longitud
      ),
    ]);

  return {
    temperatura:
      clima.temperatura,

    humedad:
      clima.humedad,

    elevation:
      elevation,
  };
}
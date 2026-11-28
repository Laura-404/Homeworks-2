import {
  IonButton,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToggle,
  IonToolbar,
} from "@ionic/react";

import {
  useEffect,
  useState,
} from "react";

import {
  useGeolocalizacion,
} from "../hooks/useGeolocalizacion";

import {
  useRed,
} from "../hooks/useRed";

import {
  useMovimiento,
} from "../hooks/useMovimiento";

import {
  useBateria,
} from "../hooks/useBateria";

import {
  useVibracion,
} from "../hooks/useVibracion";

import {
  useNotificaciones,
} from "../hooks/useNotificaciones";

import {
  useHistorial,
} from "../hooks/useHistorial";

import {
  obtenerDireccion,
} from "../services/opencage";

import MapaRecorrido
  from "../components/MapaRecorrido";

import "./Mapas.css";

function Home() {
  const [
    direccion,
    setDireccion,
  ] = useState("");

  const [
    automatico,
    setAutomatico,
  ] = useState(false);

  const [
    notificoRapido,
    setNotificoRapido,
  ] = useState(false);

  const {
    posicion,
    recorrido,
    activo,
    hayPosicion,
    error,
    obtenerUbicacion,
    iniciarSeguimiento,
    detenerSeguimiento,
  } =
    useGeolocalizacion();

  const {
    conectado,
    tieneWifi,
    tipoConexion,
    cargandoRed,
  } =
    useRed();

  const {
    enMovimiento,
    sensorActivo,
    iniciarSensor,
    detenerSensor,
  } =
    useMovimiento();

  const {
    bateria,
    cargando,
  } =
    useBateria();

  const {
    vibrarInicio,
  } =
    useVibracion();

  const {
    notificar,
  } =
    useNotificaciones();

  const {
    guardarRecorrido,
  } =
    useHistorial();

  async function iniciar() {
    if (activo) {
      return;
    }

    await vibrarInicio();

    await iniciarSeguimiento();
  }

  async function detener() {
    if (!activo) {
      return;
    }

    await detenerSeguimiento();

    await guardarRecorrido(
      recorrido
    );
  }

  async function consultarDireccion() {
    if (!tieneWifi) {
      setDireccion(
        "Necesitas Wi-Fi para consultar la dirección"
      );

      return;
    }

    if (!hayPosicion) {
      setDireccion(
        "Primero obtén tu ubicación"
      );

      return;
    }

    const resultado =
      await obtenerDireccion(
        posicion.latitud,
        posicion.longitud
      );

    setDireccion(
      resultado
    );
  }

  async function cambiarAutomatico(
    activado: boolean
  ) {
    setAutomatico(
      activado
    );

    if (activado) {
      await iniciarSensor();
    } else {
      await detenerSensor();
    }
  }

  useEffect(() => {
    if (!automatico) {
      return;
    }

    if (
      enMovimiento &&
      !activo
    ) {
      iniciar();
    }

    if (
      !enMovimiento &&
      activo
    ) {
      detener();
    }
  }, [
    enMovimiento,
    automatico,
  ]);

  useEffect(() => {
    if (
      activo &&
      bateria <= 15 &&
      !cargando
    ) {
      detener();

      notificar(
        "Batería baja",
        "El seguimiento se detuvo para ahorrar batería"
      );
    }
  }, [
    bateria,
    activo,
    cargando,
  ]);

  useEffect(() => {
    if (
      cargandoRed
    ) {
      return;
    }

    if (!conectado) {
      notificar(
        "Sin conexión",
        "No tienes conexión a Internet"
      );
    }
  }, [
    conectado,
    cargandoRed,
  ]);

  useEffect(() => {
    if (
      !activo ||
      enMovimiento
    ) {
      return;
    }

    const temporizador =
      window.setTimeout(
        () => {
          notificar(
            "Sin movimiento",
            "Llevas varios segundos sin moverte"
          );
        },
        8000
      );

    return () => {
      window.clearTimeout(
        temporizador
      );
    };
  }, [
    activo,
    enMovimiento,
  ]);

  useEffect(() => {
    if (
      activo &&
      posicion.velocidad >
        3 &&
      !notificoRapido
    ) {
      notificar(
        "Movimiento rápido",
        "Te estás moviendo rápidamente"
      );

      setNotificoRapido(
        true
      );
    }

    if (
      posicion.velocidad <=
      3
    ) {
      setNotificoRapido(
        false
      );
    }
  }, [
    posicion.velocidad,
    activo,
  ]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>
            Smart Tracking
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h2>
          Estado
        </h2>

        <p>
          Red:
          {" "}
          {conectado
            ? tipoConexion
            : "Sin conexión"}
        </p>

        <p>
          Batería:
          {" "}
          {bateria}%
        </p>

        <p>
          Cargando:
          {" "}
          {cargando
            ? "Sí"
            : "No"}
        </p>

        <p>
          Movimiento:
          {" "}
          {enMovimiento
            ? "Moviéndose"
            : "Quieto"}
        </p>

        <p>
          Seguimiento:
          {" "}
          {activo
            ? "Activo"
            : "Detenido"}
        </p>

        <IonButton
          expand="block"
          onClick={
            obtenerUbicacion
          }
        >
          Obtener ubicación
        </IonButton>

        <IonButton
          expand="block"
          disabled={activo}
          onClick={iniciar}
        >
          Iniciar seguimiento
        </IonButton>

        <IonButton
          expand="block"
          color="danger"
          disabled={!activo}
          onClick={detener}
        >
          Detener seguimiento
        </IonButton>

        <IonToggle
          checked={automatico}
          onIonChange={(evento) =>
            cambiarAutomatico(
              evento.detail.checked
            )
          }
        >
          Seguimiento automático
        </IonToggle>

        <IonButton
          expand="block"
          disabled={
            !tieneWifi ||
            !hayPosicion
          }
          onClick={
            consultarDireccion
          }
        >
          Obtener dirección
        </IonButton>

        {direccion !== "" && (
          <p>
            Dirección:
            {" "}
            {direccion}
          </p>
        )}

        {hayPosicion && (
          <>
            <p>
              Latitud:
              {" "}
              {posicion.latitud}
            </p>

            <p>
              Longitud:
              {" "}
              {posicion.longitud}
            </p>

            <p>
              Velocidad:
              {" "}
              {posicion.velocidad
                .toFixed(2)}
              {" "}
              m/s
            </p>
          </>
        )}

        {error !== "" && (
          <p>
            {error}
          </p>
        )}

        <MapaRecorrido
          posicion={posicion}
          recorrido={recorrido}
          hayPosicion={
            hayPosicion
          }
          tieneWifi={
            tieneWifi
          }
        />

        <IonButton
          expand="block"
          fill="outline"
          routerLink="/history"
        >
          Ver historial
        </IonButton>
      </IonContent>
    </IonPage>
  );
}

export default Home;
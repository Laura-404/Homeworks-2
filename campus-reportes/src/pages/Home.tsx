import {
  IonButton,
  IonContent,
  IonHeader,
  IonLoading,
  IonPage,
  IonTitle,
  IonToast,
  IonToolbar,
} from "@ionic/react";

import {
  useContext,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  AuthContext,
} from "../context/AuthContext";

import {
  useAcelerometro,
} from "../hooks/useAcelerometro";

import {
  usePuntoActual,
} from "../hooks/usePuntoActual";

import {
  useReportes,
} from "../hooks/useReportes";

import MapaReportes
  from "../components/MapaReportes";

import FormularioReporte
  from "../components/FormularioReporte";

import "./Home.css";

function Home() {
  const [
    categoria,
    setCategoria,
  ] = useState("");

  const [
    descripcion,
    setDescripcion,
  ] = useState("");

  const [
    guardando,
    setGuardando,
  ] = useState(false);

  const [
    mostrarConfirmacion,
    setMostrarConfirmacion,
  ] = useState(false);

  const {
    correoUsuario,
    logout,
  } =
    useContext(
      AuthContext
    );

  const {
    punto,
    hayUbicacion,
    datosCompletos,
    cargandoPunto,
    errorPunto,
    ubicarme,
    reiniciarPunto,
  } =
    usePuntoActual();

  const {
    x,
    y,
    z,
    capturando,
    capturaLista,
    errorMovimiento,
    capturarMovimiento,
    reiniciarMovimiento,
  } =
    useAcelerometro();

  const {
    reportes,
    cargandoReportes,
    errorReportes,
    guardarReporte,
  } =
    useReportes();

  const navigate =
    useNavigate();

  async function guardar() {
    if (
      !datosCompletos ||
      !capturaLista ||
      categoria === "" ||
      descripcion.trim() === ""
    ) {
      return;
    }

    setGuardando(true);

    const correcto =
      await guardarReporte({
        categoria,

        descripcion:
          descripcion.trim(),

        latitud:
          punto.latitud,

        longitud:
          punto.longitud,

        accel_x: x,

        accel_y: y,

        accel_z: z,

        elevation:
          punto.elevation,

        temperatura_c:
          punto.temperatura,

        humedad_pct:
          punto.humedad,
      });

    setGuardando(false);

    if (correcto) {
      setMostrarConfirmacion(
        true
      );

      setCategoria("");
      setDescripcion("");

      reiniciarPunto();

      reiniciarMovimiento();
    }
  }

  async function cerrarSesion() {
    await logout();

    navigate(
      "/login",
      {
        replace: true,
      }
    );
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>
            Campus Reportes
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="fondo-campus">
        <div className="contenedor-campus">
          <section className="encabezado-campus">
            <div>
              <p className="subtitulo">
                Reportes del campus
              </p>

              <h1>
                Mapa de atención
              </h1>

              <p>
                {correoUsuario}
              </p>
            </div>

            <IonButton
              fill="outline"
              onClick={
                cerrarSesion
              }
            >
              Salir
            </IonButton>
          </section>

          <section className="panel-mapa">
            <MapaReportes
              reportes={reportes}
              hayUbicacion={
                hayUbicacion
              }
              latitud={
                punto.latitud
              }
              longitud={
                punto.longitud
              }
            />
          </section>

          {errorReportes !==
            "" && (
            <div className="mensaje-error">
              <p>
                {errorReportes}
              </p>
            </div>
          )}

          <section className="nuevo-reporte">
            <h2>
              Nuevo reporte
            </h2>

            <p>
              Completa los tres
              pasos antes de guardar.
            </p>

            <FormularioReporte
              punto={punto}
              datosCompletos={
                datosCompletos
              }
              x={x}
              y={y}
              z={z}
              capturando={
                capturando
              }
              capturaLista={
                capturaLista
              }
              categoria={
                categoria
              }
              descripcion={
                descripcion
              }
              setCategoria={
                setCategoria
              }
              setDescripcion={
                setDescripcion
              }
              ubicarme={
                ubicarme
              }
              capturarMovimiento={
                capturarMovimiento
              }
              guardar={
                guardar
              }
              errorPunto={
                errorPunto
              }
              errorMovimiento={
                errorMovimiento
              }
              guardando={
                guardando
              }
            />
          </section>
        </div>

        <IonLoading
          isOpen={
            cargandoPunto ||
            cargandoReportes
          }
          message="Cargando..."
        />

        <IonToast
          isOpen={
            mostrarConfirmacion
          }
          message="Reporte guardado correctamente"
          duration={2500}
          onDidDismiss={() =>
            setMostrarConfirmacion(
              false
            )
          }
        />
      </IonContent>
    </IonPage>
  );
}

export default Home;
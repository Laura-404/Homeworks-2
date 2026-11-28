import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonItem,
  IonSelect,
  IonSelectOption,
  IonTextarea,
} from "@ionic/react";

import type {
  NuevoReporte,
} from "../types/Reporte";

type PropiedadesFormulario = {
  punto: {
    latitud: number;
    longitud: number;
    temperatura: number;
    humedad: number;
    elevation: number;
  };

  datosCompletos: boolean;

  x: number;
  y: number;
  z: number;

  capturando: boolean;
  capturaLista: boolean;

  categoria: string;

  descripcion: string;

  setCategoria:
    (valor: string) => void;

  setDescripcion:
    (valor: string) => void;

  ubicarme:
    () => void;

  capturarMovimiento:
    () => void;

  guardar:
    () => void;

  errorPunto: string;

  errorMovimiento: string;

  guardando: boolean;
};

function FormularioReporte({
  punto,
  datosCompletos,
  x,
  y,
  z,
  capturando,
  capturaLista,
  categoria,
  descripcion,
  setCategoria,
  setDescripcion,
  ubicarme,
  capturarMovimiento,
  guardar,
  errorPunto,
  errorMovimiento,
  guardando,
}: PropiedadesFormulario) {
  const formularioCompleto =
    datosCompletos &&
    capturaLista &&
    categoria !== "" &&
    descripcion.trim() !== "";

  return (
    <div>
      <IonCard className="panel-reporte">
        <IonCardHeader>
          <IonCardTitle>
            1. Capturar ubicación
          </IonCardTitle>
        </IonCardHeader>

        <IonCardContent>
          <IonButton
            expand="block"
            onClick={ubicarme}
          >
            Ubicarme
          </IonButton>

          {datosCompletos && (
            <div className="datos-grid">
              <div className="dato">
                <span>
                  Temperatura
                </span>

                <strong>
                  {
                    punto.temperatura
                  }
                  °C
                </strong>
              </div>

              <div className="dato">
                <span>
                  Humedad
                </span>

                <strong>
                  {
                    punto.humedad
                  }
                  %
                </strong>
              </div>

              <div className="dato">
                <span>
                  Elevación
                </span>

                <strong>
                  {
                    punto.elevation
                  }
                  {" "}
                  m
                </strong>
              </div>
            </div>
          )}

          {errorPunto !== "" && (
            <p className="error">
              {errorPunto}
            </p>
          )}
        </IonCardContent>
      </IonCard>

      <IonCard className="panel-reporte">
        <IonCardHeader>
          <IonCardTitle>
            2. Medir movimiento
          </IonCardTitle>
        </IonCardHeader>

        <IonCardContent>
          <IonButton
            expand="block"
            disabled={capturando}
            onClick={
              capturarMovimiento
            }
          >
            {capturando
              ? "Capturando 3 segundos..."
              : "Capturar movimiento"}
          </IonButton>

          {(capturando ||
            capturaLista) && (
            <div className="datos-grid">
              <div className="dato">
                <span>X</span>

                <strong>
                  {x.toFixed(2)}
                </strong>
              </div>

              <div className="dato">
                <span>Y</span>

                <strong>
                  {y.toFixed(2)}
                </strong>
              </div>

              <div className="dato">
                <span>Z</span>

                <strong>
                  {z.toFixed(2)}
                </strong>
              </div>
            </div>
          )}

          {errorMovimiento !==
            "" && (
            <p className="error">
              {errorMovimiento}
            </p>
          )}
        </IonCardContent>
      </IonCard>

      <IonCard className="panel-reporte">
        <IonCardHeader>
          <IonCardTitle>
            3. Describir hallazgo
          </IonCardTitle>
        </IonCardHeader>

        <IonCardContent>
          <IonItem>
            <IonSelect
              label="Categoría"
              labelPlacement="stacked"
              value={categoria}
              onIonChange={(
                evento
              ) =>
                setCategoria(
                  evento.detail
                    .value
                )
              }
            >
              <IonSelectOption
                value="Obstáculo"
              >
                Obstáculo
              </IonSelectOption>

              <IonSelectOption
                value="Infraestructura"
              >
                Infraestructura
              </IonSelectOption>

              <IonSelectOption
                value="Otro"
              >
                Otro
              </IonSelectOption>
            </IonSelect>
          </IonItem>

          <IonItem>
            <IonTextarea
              label="Descripción"
              labelPlacement="stacked"
              value={descripcion}
              maxlength={150}
              onIonInput={(
                evento
              ) =>
                setDescripcion(
                  evento.detail
                    .value ?? ""
                )
              }
            />
          </IonItem>

          <IonButton
            expand="block"
            className="boton-guardar"
            disabled={
              !formularioCompleto ||
              guardando
            }
            onClick={guardar}
          >
            Guardar reporte
          </IonButton>

          {!formularioCompleto && (
            <p className="ayuda">
              Completa los tres
              pasos para habilitar
              el guardado.
            </p>
          )}
        </IonCardContent>
      </IonCard>
    </div>
  );
}

export default FormularioReporte;
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonTitle,
  IonToolbar,
} from "@ionic/react";

import {
  useEffect,
  useState,
} from "react";

import {
  useHistorial,
} from "../hooks/useHistorial";

import type {
  Recorrido,
} from "../types/Recorrido";

const historialInicial:
  Recorrido[] = [];

function Historial() {
  const [
    recorridos,
    setRecorridos,
  ] = useState(
    historialInicial
  );

  const {
    leerHistorial,
  } =
    useHistorial();

  async function cargar() {
    const datos =
      await leerHistorial();

    setRecorridos(
      datos
    );
  }

  useEffect(() => {
    cargar();
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton
              defaultHref="/home"
            />
          </IonButtons>

          <IonTitle>
            Historial
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonButton
          expand="block"
          onClick={cargar}
        >
          Actualizar
        </IonButton>

        {recorridos.length === 0 && (
          <p>
            Todavía no hay recorridos guardados.
          </p>
        )}

        <IonList>
          {recorridos.map(
            (recorrido) => (
              <IonItem
                key={
                  recorrido.id
                }
              >
                <IonLabel>
                  <h2>
                    {
                      new Date(
                        recorrido.fecha
                      )
                        .toLocaleDateString()
                    }
                  </h2>

                  <p>
                    Hora:
                    {" "}
                    {
                      new Date(
                        recorrido.fecha
                      )
                        .toLocaleTimeString()
                    }
                  </p>

                  <p>
                    Puntos GPS:
                    {" "}
                    {
                      recorrido
                        .puntos
                        .length
                    }
                  </p>
                </IonLabel>
              </IonItem>
            )
          )}
        </IonList>
      </IonContent>
    </IonPage>
  );
}

export default Historial;
import {
  IonButton,
  IonCheckbox,
  IonItem,
  IonLabel,
} from "@ionic/react";

import type {
  Tarea,
} from "../types/Tarea";

type PropiedadesTarea = {
  tarea: Tarea;

  cambiarEstado: (
    tarea: Tarea
  ) => void;

  eliminarTarea: (
    id: number
  ) => void;
};

function TareaItem({
  tarea,
  cambiarEstado,
  eliminarTarea,
}: PropiedadesTarea) {
  return (
    <IonItem>
      <IonCheckbox
        checked={
          tarea.completada
        }
        onIonChange={() =>
          cambiarEstado(
            tarea
          )
        }
      />

      <IonLabel
        className="ion-margin-start"
      >
        {tarea.titulo}

        <p>
          {tarea.completada
            ? "Completada"
            : "Pendiente"}
        </p>
      </IonLabel>

      <IonButton
        color="danger"
        slot="end"
        onClick={() =>
          eliminarTarea(
            tarea.id
          )
        }
      >
        Eliminar
      </IonButton>
    </IonItem>
  );
}

export default TareaItem;
import {
  IonList,
} from "@ionic/react";

import type {
  Tarea,
} from "../types/Tarea";

import TareaItem
  from "./TareaItem";

type PropiedadesLista = {
  tareas: Tarea[];

  cambiarEstado: (
    tarea: Tarea
  ) => void;

  eliminarTarea: (
    id: number
  ) => void;
};

function ListaTareas({
  tareas,
  cambiarEstado,
  eliminarTarea,
}: PropiedadesLista) {
  return (
    <IonList>
      {tareas.map(
        (tarea) => (
          <TareaItem
            key={tarea.id}
            tarea={tarea}
            cambiarEstado={
              cambiarEstado
            }
            eliminarTarea={
              eliminarTarea
            }
          />
        )
      )}
    </IonList>
  );
}

export default ListaTareas;
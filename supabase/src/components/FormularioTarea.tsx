import {
  IonButton,
  IonInput,
  IonItem,
} from "@ionic/react";

import {
  useState,
} from "react";

type PropiedadesFormulario = {
  agregarTarea: (
    titulo: string
  ) => Promise<boolean>;
};

function FormularioTarea({
  agregarTarea,
}: PropiedadesFormulario) {
  const [
    titulo,
    setTitulo,
  ] = useState("");

  async function guardar() {
    if (
      titulo.trim() === ""
    ) {
      return;
    }

    const correcto =
      await agregarTarea(
        titulo
      );

    if (correcto) {
      setTitulo("");
    }
  }

  return (
    <>
      <IonItem>
        <IonInput
          label="Nueva tarea"
          labelPlacement="stacked"
          value={titulo}
          onIonChange={(evento) =>
            setTitulo(
              evento.detail
                .value ?? ""
            )
          }
        />
      </IonItem>

      <IonButton
        expand="block"
        onClick={guardar}
      >
        Agregar tarea
      </IonButton>
    </>
  );
}

export default FormularioTarea;
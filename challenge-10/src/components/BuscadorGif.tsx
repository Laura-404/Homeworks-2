import {
  IonButton,
  IonInput,
  IonItem,
} from "@ionic/react";

import {
  useState,
} from "react";

type PropiedadesBuscador = {
  buscar: (
    texto: string
  ) => void;
};

function BuscadorGif({
  buscar,
}: PropiedadesBuscador) {
  const [
    texto,
    setTexto,
  ] = useState("");

  function realizarBusqueda() {
    buscar(texto);
  }

  return (
    <>
      <IonItem>
        <IonInput
          label="Buscar GIF"
          labelPlacement="stacked"
          placeholder="Ejemplo: cats"
          value={texto}
          onIonChange={(evento) =>
            setTexto(
              evento.detail
                .value ?? ""
            )
          }
        />
      </IonItem>

      <IonButton
        expand="block"
        onClick={
          realizarBusqueda
        }
      >
        Buscar
      </IonButton>
    </>
  );
}

export default BuscadorGif;
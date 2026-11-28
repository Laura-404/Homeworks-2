import {
  IonGrid,
  IonCol,
  IonRow,
} from "@ionic/react";

import type {
  Gif,
} from "../types/Gif";

import GifItem
  from "./GifItem";

type PropiedadesLista = {
  gifs: Gif[];
};

function ListaGifs({
  gifs,
}: PropiedadesLista) {
  return (
    <IonGrid>
      <IonRow>
        {gifs.map(
          (gif) => (
            <IonCol
              key={gif.id}
              size="12"
              sizeMd="6"
              sizeLg="4"
            >
              <GifItem
                gif={gif}
              />
            </IonCol>
          )
        )}
      </IonRow>
    </IonGrid>
  );
}

export default ListaGifs;
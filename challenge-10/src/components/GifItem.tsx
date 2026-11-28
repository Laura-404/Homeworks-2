import {
  IonCard,
  IonCardContent,
  IonCardTitle,
} from "@ionic/react";

import type {
  Gif,
} from "../types/Gif";

type PropiedadesGif = {
  gif: Gif;
};

function GifItem({
  gif,
}: PropiedadesGif) {
  return (
    <IonCard>
      <img
        src={
          gif.images
            .fixed_height.url
        }
        alt={gif.title}
        style={{
          width: "100%",
        }}
      />

      <IonCardContent>
        <IonCardTitle>
          {gif.title ||
            "GIF sin título"}
        </IonCardTitle>
      </IonCardContent>
    </IonCard>
  );
}

export default GifItem;
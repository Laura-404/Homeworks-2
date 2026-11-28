import {
  IonContent,
  IonHeader,
  IonLoading,
  IonPage,
  IonTitle,
  IonToolbar,
} from "@ionic/react";

import BuscadorGif
  from "../components/BuscadorGif";

import ListaGifs
  from "../components/ListaGifs";

import {
  useGifs,
} from "../hooks/useGifs";

function Home() {
  const {
    gifs,
    cargando,
    error,
    buscar,
  } = useGifs();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>
            GIPHY Search
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h2>
          Buscar GIFs
        </h2>

        <BuscadorGif
          buscar={buscar}
        />

        <IonLoading
          isOpen={cargando}
          message="Buscando GIFs..."
        />

        {error !== "" && (
          <p>
            {error}
          </p>
        )}

        {!cargando &&
          gifs.length === 0 &&
          error === "" && (
            <p>
              Realiza una búsqueda
              para mostrar GIFs.
            </p>
          )}

        <ListaGifs
          gifs={gifs}
        />

        <p
          style={{
            textAlign:
              "center",
          }}
        >
          Powered By GIPHY
        </p>
      </IonContent>
    </IonPage>
  );
}

export default Home;
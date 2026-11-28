import {
  IonButton,
  IonContent,
  IonHeader,
  IonLoading,
  IonPage,
  IonTitle,
  IonToolbar,
} from "@ionic/react";

import {
  useContext,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  AuthContext,
} from "../context/AuthContext";

import {
  useTareas,
} from "../hooks/useTareas";

import AvatarUsuario
  from "../components/AvatarUsuario";

import FormularioTarea
  from "../components/FormularioTarea";

import ListaTareas
  from "../components/ListaTareas";

function Home() {
  const {
    correoUsuario,
    logout,
  } = useContext(
    AuthContext
  );

  const {
    tareas,
    cargando,
    agregarTarea,
    cambiarEstado,
    eliminarTarea,
  } = useTareas();

  const navigate =
    useNavigate();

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
            Mis tareas
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <p>
          Usuario:
          {" "}
          {correoUsuario}
        </p>

        <AvatarUsuario />

        <hr />

        <h2>
          Tareas
        </h2>

        <FormularioTarea
          agregarTarea={
            agregarTarea
          }
        />

        <IonLoading
          isOpen={cargando}
          message="Cargando tareas..."
        />

        <ListaTareas
          tareas={tareas}
          cambiarEstado={
            cambiarEstado
          }
          eliminarTarea={
            eliminarTarea
          }
        />

        <IonButton
          expand="block"
          color="danger"
          onClick={
            cerrarSesion
          }
        >
          Cerrar sesión
        </IonButton>
      </IonContent>
    </IonPage>
  );
}

export default Home;

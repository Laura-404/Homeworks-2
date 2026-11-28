import {
  IonButton,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonPage,
  IonTitle,
  IonToast,
  IonToolbar,
} from "@ionic/react";

import {
  useContext,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  AuthContext,
} from "../context/AuthContext";

function Register() {
  const [
    correo,
    setCorreo,
  ] = useState("");

  const [
    contrasena,
    setContrasena,
  ] = useState("");

  const [
    mensaje,
    setMensaje,
  ] = useState("");

  const [
    mostrarMensaje,
    setMostrarMensaje,
  ] = useState(false);

  const {
    registrar,
  } = useContext(
    AuthContext
  );

  const navigate =
    useNavigate();

  async function crearCuenta() {
    if (
      correo.trim() === "" ||
      contrasena.trim() === ""
    ) {
      setMensaje(
        "Completa los campos"
      );

      setMostrarMensaje(
        true
      );

      return;
    }

    if (
      contrasena.length < 6
    ) {
      setMensaje(
        "La contraseña debe tener mínimo 6 caracteres"
      );

      setMostrarMensaje(
        true
      );

      return;
    }

    const correcto =
      await registrar(
        correo,
        contrasena
      );

    if (correcto) {
      navigate(
        "/home",
        {
          replace: true,
        }
      );
    } else {
      setMensaje(
        "No fue posible registrar el usuario"
      );

      setMostrarMensaje(
        true
      );
    }
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>
            Registro
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonItem>
          <IonInput
            type="email"
            label="Correo"
            labelPlacement="stacked"
            value={correo}
            onIonChange={(evento) =>
              setCorreo(
                evento.detail
                  .value ?? ""
              )
            }
          />
        </IonItem>

        <IonItem>
          <IonInput
            type="password"
            label="Contraseña"
            labelPlacement="stacked"
            value={contrasena}
            onIonChange={(evento) =>
              setContrasena(
                evento.detail
                  .value ?? ""
              )
            }
          />
        </IonItem>

        <IonButton
          expand="block"
          onClick={
            crearCuenta
          }
        >
          Registrarse
        </IonButton>

        <IonButton
          expand="block"
          fill="clear"
          routerLink="/login"
        >
          Volver al login
        </IonButton>

        <IonToast
          isOpen={
            mostrarMensaje
          }
          message={mensaje}
          duration={2500}
          onDidDismiss={() =>
            setMostrarMensaje(
              false
            )
          }
        />
      </IonContent>
    </IonPage>
  );
}

export default Register;
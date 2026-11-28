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

  const {
    registrar,
  } =
    useContext(
      AuthContext
    );

  const navigate =
    useNavigate();

  async function crearCuenta() {
    if (
      correo.trim() === "" ||
      contrasena.length < 6
    ) {
      setMensaje(
        "Completa el correo y usa una contraseña de mínimo 6 caracteres."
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
        "No fue posible crear la cuenta."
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
        <h1>
          Crear cuenta
        </h1>

        <IonItem>
          <IonInput
            type="email"
            label="Correo"
            labelPlacement="stacked"
            value={correo}
            onIonInput={(evento) =>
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
            onIonInput={(evento) =>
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
          Volver
        </IonButton>

        <IonToast
          isOpen={
            mensaje !== ""
          }
          message={mensaje}
          duration={2500}
          onDidDismiss={() =>
            setMensaje("")
          }
        />
      </IonContent>
    </IonPage>
  );
}

export default Register;
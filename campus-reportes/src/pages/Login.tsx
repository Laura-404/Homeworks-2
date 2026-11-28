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

function Login() {
  const [
    correo,
    setCorreo,
  ] = useState("");

  const [
    contrasena,
    setContrasena,
  ] = useState("");

  const [
    error,
    setError,
  ] = useState(false);

  const {
    login,
  } =
    useContext(
      AuthContext
    );

  const navigate =
    useNavigate();

  async function ingresar() {
    const correcto =
      await login(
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
      setError(true);
    }
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>
            Campus Reportes
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h1>
          Iniciar sesión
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
          onClick={ingresar}
        >
          Ingresar
        </IonButton>

        <IonButton
          expand="block"
          fill="clear"
          routerLink="/register"
        >
          Crear cuenta
        </IonButton>

        <IonToast
          isOpen={error}
          message="No fue posible iniciar sesión"
          duration={2000}
          onDidDismiss={() =>
            setError(false)
          }
        />
      </IonContent>
    </IonPage>
  );
}

export default Login;
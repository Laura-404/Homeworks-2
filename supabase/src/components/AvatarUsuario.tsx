import {
  IonButton,
} from "@ionic/react";

import {
  useContext,
} from "react";

import {
  AuthContext,
} from "../context/AuthContext";

import {
  useAvatar,
} from "../hooks/useAvatar";

function AvatarUsuario() {
  const {
    uid,
  } = useContext(
    AuthContext
  );

  const {
    imagen,
    mensaje,
    tomarFoto,
  } = useAvatar();

  return (
    <div>
      <h2>
        Avatar
      </h2>

      {imagen !== "" && (
        <img
          src={imagen}
          alt="Avatar"
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
      )}

      <IonButton
        expand="block"
        onClick={() =>
          tomarFoto(uid)
        }
      >
        Tomar foto
      </IonButton>

      <p>
        {mensaje}
      </p>
    </div>
  );
}

export default AvatarUsuario;
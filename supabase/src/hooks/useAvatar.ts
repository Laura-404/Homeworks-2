import {
  useState,
} from "react";

import {
  Camera,
  CameraResultType,
  CameraSource,
} from "@capacitor/camera";

import {
  supabase,
} from "../lib/supabase";

export function useAvatar() {
  const [
    imagen,
    setImagen,
  ] = useState("");

  const [
    mensaje,
    setMensaje,
  ] = useState("");

  async function tomarFoto(
    uid: string
  ) {
    try {
      const foto =
        await Camera.getPhoto({
          quality: 90,

          resultType:
            CameraResultType.Uri,

          source:
            CameraSource.Camera,
        });

      if (!foto.webPath) {
        return;
      }

      setImagen(
        foto.webPath
      );

      const respuesta =
        await fetch(
          foto.webPath
        );

      const archivo =
        await respuesta.blob();

      const nombre =
        `${Date.now()}.${foto.format}`;

      const ruta =
        `${uid}/${nombre}`;

      const {
        error,
      } =
        await supabase.storage
          .from("avatars")
          .upload(
            ruta,
            archivo,
            {
              contentType:
                `image/${foto.format}`,
            }
          );

      if (error) {
        console.error(error);

        setMensaje(
          "No fue posible subir la foto"
        );

        return;
      }

      const {
        data,
      } =
        supabase.storage
          .from("avatars")
          .getPublicUrl(
            ruta
          );

      setImagen(
        data.publicUrl
      );

      setMensaje(
        "Avatar guardado correctamente"
      );
    } catch (error) {
      console.error(error);

      setMensaje(
        "No fue posible tomar la foto"
      );
    }
  }

  return {
    imagen,
    mensaje,
    tomarFoto,
  };
}
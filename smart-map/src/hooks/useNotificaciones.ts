import {
  LocalNotifications,
} from "@capacitor/local-notifications";

export function useNotificaciones() {
  async function pedirPermiso() {
    let permiso =
      await LocalNotifications
        .checkPermissions();

    if (
      permiso.display !==
      "granted"
    ) {
      permiso =
        await LocalNotifications
          .requestPermissions();
    }

    return (
      permiso.display ===
      "granted"
    );
  }

  async function notificar(
    titulo: string,
    mensaje: string
  ) {
    const permitido =
      await pedirPermiso();

    if (!permitido) {
      return;
    }

    await LocalNotifications
      .schedule({
        notifications: [
          {
            id:
              Math.floor(
                Date.now() %
                2000000000
              ),

            title: titulo,
            body: mensaje,
          },
        ],
      });
  }

  return {
    notificar,
  };
}
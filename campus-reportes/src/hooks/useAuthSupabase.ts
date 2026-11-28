import {
  useEffect,
  useState,
} from "react";

import {
  supabase,
} from "../lib/supabase";

export function useAuthSupabase() {
  const [
    logueado,
    setLogueado,
  ] = useState(false);

  const [
    cargando,
    setCargando,
  ] = useState(true);

  const [
    correoUsuario,
    setCorreoUsuario,
  ] = useState("");

  useEffect(() => {
    cargarSesion();

    const {
      data: listener,
    } =
      supabase.auth
        .onAuthStateChange(
          (
            _evento,
            sesion
          ) => {
            if (sesion) {
              setLogueado(
                true
              );

              setCorreoUsuario(
                sesion.user.email ??
                  ""
              );
            } else {
              setLogueado(
                false
              );

              setCorreoUsuario(
                ""
              );
            }

            setCargando(false);
          }
        );

    return () => {
      listener.subscription
        .unsubscribe();
    };
  }, []);

  async function cargarSesion() {
    const {
      data,
    } =
      await supabase.auth
        .getSession();

    if (data.session) {
      setLogueado(true);

      setCorreoUsuario(
        data.session.user
          .email ?? ""
      );
    }

    setCargando(false);
  }

  async function login(
    correo: string,
    contrasena: string
  ) {
    const {
      error,
    } =
      await supabase.auth
        .signInWithPassword({
          email: correo,
          password:
            contrasena,
        });

    if (error) {
      console.error(error);

      return false;
    }

    return true;
  }

  async function registrar(
    correo: string,
    contrasena: string
  ) {
    const {
      error,
    } =
      await supabase.auth
        .signUp({
          email: correo,
          password:
            contrasena,
        });

    if (error) {
      console.error(error);

      return false;
    }

    return true;
  }

  async function logout() {
    await supabase.auth
      .signOut();
  }

  return {
    logueado,
    cargando,
    correoUsuario,
    login,
    registrar,
    logout,
  };
}
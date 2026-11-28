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
    uid,
    setUid,
  ] = useState("");

  const [
    correoUsuario,
    setCorreoUsuario,
  ] = useState("");

  const [
    cargando,
    setCargando,
  ] = useState(true);

  useEffect(() => {
    cargarSesion();

    const {
      data: listener,
    } =
      supabase.auth.onAuthStateChange(
        (_evento, sesion) => {
          if (sesion) {
            setLogueado(true);

            setUid(
              sesion.user.id
            );

            setCorreoUsuario(
              sesion.user.email ?? ""
            );
          } else {
            setLogueado(false);
            setUid("");
            setCorreoUsuario("");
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

      setUid(
        data.session.user.id
      );

      setCorreoUsuario(
        data.session.user.email ??
          ""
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
          password: contrasena,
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
          password: contrasena,
        });

    if (error) {
      console.error(error);

      return false;
    }

    return true;
  }

  async function logout() {
    const {
      error,
    } =
      await supabase.auth
        .signOut();

    if (error) {
      console.error(error);
    }
  }

  return {
    logueado,
    uid,
    correoUsuario,
    cargando,
    login,
    registrar,
    logout,
  };
}
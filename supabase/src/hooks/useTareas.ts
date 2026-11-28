import {
  useEffect,
  useState,
} from "react";

import {
  supabase,
} from "../lib/supabase";

import type {
  Tarea,
} from "../types/Tarea";

const tareasIniciales:
  Tarea[] = [];

export function useTareas() {
  const [
    tareas,
    setTareas,
  ] = useState(
    tareasIniciales
  );

  const [
    cargando,
    setCargando,
  ] = useState(true);

  useEffect(() => {
    cargarTareas();

    const canal =
      supabase
        .channel(
          "tasks-live"
        )
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "tasks",
          },
          () => {
            cargarTareas();
          }
        )
        .subscribe();

    return () => {
      supabase
        .removeChannel(
          canal
        );
    };
  }, []);

  async function cargarTareas() {
    setCargando(true);

    const {
      data,
      error,
    } =
      await supabase
        .from("tasks")
        .select("*")
        .order(
          "created_at",
          {
            ascending: false,
          }
        );

    if (error) {
      console.error(error);
    }

    if (data) {
      setTareas(data);
    }

    setCargando(false);
  }

async function agregarTarea(
  titulo: string
) {
  const {
    data,
    error: errorUsuario,
  } =
    await supabase.auth
      .getUser();

  if (
    errorUsuario ||
    !data.user
  ) {
    console.error(
      "No hay usuario autenticado"
    );

    return false;
  }

  const {
    error,
  } =
    await supabase
      .from("tasks")
      .insert({
        titulo: titulo,
        user_id:
          data.user.id,
      });

  if (error) {
    console.error(error);

    return false;
  }

  return true;
}

  async function cambiarEstado(
    tarea: Tarea
  ) {
    const {
      error,
    } =
      await supabase
        .from("tasks")
        .update({
          completada:
            !tarea.completada,
        })
        .eq(
          "id",
          tarea.id
        );

    if (error) {
      console.error(error);
    }
  }

  async function eliminarTarea(
    id: number
  ) {
    const {
      error,
    } =
      await supabase
        .from("tasks")
        .delete()
        .eq(
          "id",
          id
        );

    if (error) {
      console.error(error);
    }
  }

  return {
    tareas,
    cargando,
    agregarTarea,
    cambiarEstado,
    eliminarTarea,
  };
}
import {
  useEffect,
  useState,
} from "react";

import {
  supabase,
} from "../lib/supabase";

import type {
  NuevoReporte,
  Reporte,
} from "../types/Reporte";

const reportesIniciales:
  Reporte[] = [];

export function useReportes() {
  const [
    reportes,
    setReportes,
  ] = useState(
    reportesIniciales
  );

  const [
    cargandoReportes,
    setCargandoReportes,
  ] = useState(false);

  const [
    errorReportes,
    setErrorReportes,
  ] = useState("");

  useEffect(() => {
    cargarReportes();
  }, []);

  async function cargarReportes() {
    try {
      setCargandoReportes(
        true
      );

      setErrorReportes("");

      const {
        data,
        error,
      } =
        await supabase
          .from("reportes")
          .select("*")
          .order(
            "created_at",
            {
              ascending: false,
            }
          );

      if (error) {
        throw error;
      }

      if (data) {
        setReportes(data);
      }
    } catch (error) {
      console.error(error);

      setErrorReportes(
        "No fue posible cargar los reportes."
      );
    } finally {
      setCargandoReportes(
        false
      );
    }
  }

  async function guardarReporte(
    reporte: NuevoReporte
  ) {
    try {
      setErrorReportes("");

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
        setErrorReportes(
          "No hay un usuario autenticado."
        );

        return false;
      }

      const {
        error,
      } =
        await supabase
          .from("reportes")
          .insert({
            ...reporte,

            user_id:
              data.user.id,
          });

      if (error) {
        throw error;
      }

      await cargarReportes();

      return true;
    } catch (error) {
      console.error(error);

      setErrorReportes(
        "No fue posible guardar el reporte. Intenta nuevamente."
      );

      return false;
    }
  }

  return {
    reportes,
    cargandoReportes,
    errorReportes,
    cargarReportes,
    guardarReporte,
  };
}
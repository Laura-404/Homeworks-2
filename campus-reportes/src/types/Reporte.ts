export type Reporte = {
  id: number;
  created_at: string;
  user_id: string;

  categoria: string;
  descripcion: string;

  latitud: number;
  longitud: number;

  accel_x: number;
  accel_y: number;
  accel_z: number;

  elevation: number;

  temperatura_c: number;
  humedad_pct: number;
};

export type NuevoReporte = {
  categoria: string;
  descripcion: string;

  latitud: number;
  longitud: number;

  accel_x: number;
  accel_y: number;
  accel_z: number;

  elevation: number;

  temperatura_c: number;
  humedad_pct: number;
};
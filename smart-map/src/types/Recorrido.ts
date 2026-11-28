export type Coordenada = {
  latitud: number;
  longitud: number;
  fecha: string;
  velocidad: number;
};

export type Recorrido = {
  id: number;
  fecha: string;
  puntos: Coordenada[];
};
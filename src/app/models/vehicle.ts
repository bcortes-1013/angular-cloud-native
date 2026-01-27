export interface Vehicle {
  id?: number;
  imei: string;
  patente: string;
  lat: number;
  lon: number;
  odometro: number;
  descripcion: string;
  dtTracker: string;
}
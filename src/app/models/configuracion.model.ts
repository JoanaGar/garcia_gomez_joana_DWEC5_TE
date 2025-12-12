export interface Configuracion {
    nombre: string;
    apellido: string;
    rangoMax: number; // valor ingresado -> el número aleatorio estará entre 0 y rangoMax-1
    intentos: number;
}
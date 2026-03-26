import CI_mEdad from "../models/CI_mEdad.js";
import CI_mPersonas from "../models/CI_mPersonas.js";

export interface I_vPersonas {
    onProcesarEdad(callback: () => void): void;
    reportar(data: { edad: CI_mEdad; personas: CI_mPersonas }): void;
}
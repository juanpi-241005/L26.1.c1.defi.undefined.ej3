/*3.	EDAD PERSONAS
3. Conociendo la edad de varias personas, indicar la edad promedio. 
Ej. Edades de las personas es: 15, 14, 19, 20, 16 y 18
La salida requerida presenta el siguiente formato:

La edad promedio es 17

*/

import CI_mPersonas from "../models/CI_mPersonas.js";
import { I_vPersonas } from "../interfaces/I_vPersonas.js";
import CI_cEdad from "./CI_cEdad.js";

export default class CI_cPersonas {
    private mPersonas: CI_mPersonas = new CI_mPersonas();
    private vPersonas: I_vPersonas;
    private cEdad: CI_cEdad;

    constructor(vistaPersonas: I_vPersonas, controladorEdad: CI_cEdad) {
        this.vPersonas = vistaPersonas;
        this.cEdad = controladorEdad;
        this.vPersonas.onProcesarEdad(() => this.procesarEdad());
    }

    private procesarEdad(): void {
        this.cEdad.solicitarEdad((edad) => {
            if (edad !== null && edad.edad >1) {
                this.mPersonas.procesarEdad(edad);
                this.vPersonas.reportar({ 
                    edad: edad, 
                    personas: this.mPersonas 
                });
            }
            

        });
    }
}
/*3.	EDAD PERSONAS
3. Conociendo la edad de varias personas, indicar la edad promedio.
Ej. Edades de las personas es: 15, 14, 19, 20, 16 y 18
La salida requerida presenta el siguiente formato:

La edad promedio es 17

*/
import CI_mPersonas from "../models/CI_mPersonas.js";
export default class CI_cPersonas {
    mPersonas = new CI_mPersonas();
    vPersonas;
    cEdad;
    constructor(vistaPersonas, controladorEdad) {
        this.vPersonas = vistaPersonas;
        this.cEdad = controladorEdad;
        this.vPersonas.onProcesarEdad(() => this.procesarEdad());
    }
    procesarEdad() {
        this.cEdad.solicitarEdad((edad) => {
            if (edad !== null && edad.edad > 1) {
                this.mPersonas.procesarEdad(edad);
                this.vPersonas.reportar({
                    edad: edad,
                    personas: this.mPersonas
                });
            }
        });
    }
}
//# sourceMappingURL=CI_cPersonas.js.map
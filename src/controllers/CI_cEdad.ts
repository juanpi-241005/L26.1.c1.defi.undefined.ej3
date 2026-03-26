import CI_mEdad from "../models/CI_mEdad.js";
import { I_vEdad } from "../interfaces/I_vEdad.js";

export default class CI_cEdad {
    private vista: I_vEdad;
    private callback!: (edad: CI_mEdad | null) => void;

    constructor(vista: I_vEdad) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }

    solicitarEdad(callback: (edad: CI_mEdad | null) => void) {
        this.callback = callback;
        this.vista.mostrar();
    }

    private btCancelarOnClick(): void {
        this.callback(null);
        this.vista.ocultar();
    }

    private btAceptarOnClick(): void {
        this.callback(new CI_mEdad(this.vista.edad));
        this.vista.ocultar();
    }
}
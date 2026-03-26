import CI_mEdad from "../models/CI_mEdad.js";
export default class CI_cEdad {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    solicitarEdad(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        this.callback(new CI_mEdad(this.vista.edad));
        this.vista.ocultar();
    }
}
//# sourceMappingURL=CI_cEdad.js.map
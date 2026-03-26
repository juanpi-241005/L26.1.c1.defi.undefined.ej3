export default class CI_vEdadPlain {
    inEdad;
    btCancelar;
    btAceptar;
    vista;
    constructor() {
        this.vista = document.getElementById("edad");
        this.inEdad = document.getElementById("edad_inEdad");
        this.btCancelar = document.getElementById("edad_btCancelar");
        this.btAceptar = document.getElementById("edad_btAceptar");
    }
    get edad() {
        return +this.inEdad.value;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        this.inEdad.value = "";
        if (this.vista)
            this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista)
            this.vista.hidden = true;
    }
}
//# sourceMappingURL=CI_vEdadPlain.js.map
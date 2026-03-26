export default class CI_vEdadBootstrap {
    inEdad;
    btCancelar;
    btAceptar;
    modal;
    constructor() {
        this.inEdad = document.getElementById("edad_inEdad");
        this.btCancelar = document.getElementById("edad_btCancelar");
        this.btAceptar = document.getElementById("edad_btAceptar");
        const elementoModal = document.getElementById("edad");
        this.modal = new bootstrap.Modal(elementoModal);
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
        this.modal.show();
    }
    ocultar() {
        this.modal.hide();
    }
}
//# sourceMappingURL=CI_vEdadBootstrap.js.map
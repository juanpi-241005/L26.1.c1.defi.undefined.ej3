import { I_vEdad } from "../interfaces/I_vEdad.js";
declare var bootstrap: any;

export default class CI_vEdadBootstrap implements I_vEdad {
    private inEdad: HTMLInputElement;
    private btCancelar: HTMLButtonElement;
    private btAceptar: HTMLButtonElement;
    private modal: any;

    constructor() {
        this.inEdad = document.getElementById("edad_inEdad") as HTMLInputElement;
        this.btCancelar = document.getElementById("edad_btCancelar") as HTMLButtonElement;
        this.btAceptar = document.getElementById("edad_btAceptar") as HTMLButtonElement;
        const elementoModal = document.getElementById("edad");
        this.modal = new bootstrap.Modal(elementoModal);
    }

    get edad(): number {
        return +this.inEdad.value;
    }

    onAceptar(callback: () => void): void {
        this.btAceptar.onclick = callback;
    }

    onCancelar(callback: () => void): void {
        this.btCancelar.onclick = callback;
    }

    mostrar(): void {
        this.inEdad.value = "";
        this.modal.show();
    }

    ocultar(): void {
        this.modal.hide();
    }
}
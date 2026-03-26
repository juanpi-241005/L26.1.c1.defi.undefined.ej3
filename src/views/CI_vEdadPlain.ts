import { I_vEdad } from "../interfaces/I_vEdad.js";

export default class CI_vEdadPlain implements I_vEdad {
    private inEdad: HTMLInputElement;
    private btCancelar: HTMLButtonElement;
    private btAceptar: HTMLButtonElement;
    private vista: HTMLElement;

    constructor() {
        this.vista = document.getElementById("edad") as HTMLElement;
        this.inEdad = document.getElementById("edad_inEdad") as HTMLInputElement;
        this.btCancelar = document.getElementById("edad_btCancelar") as HTMLButtonElement;
        this.btAceptar = document.getElementById("edad_btAceptar") as HTMLButtonElement;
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
        if (this.vista) this.vista.hidden = false;
    }

    ocultar(): void {
        if (this.vista) this.vista.hidden = true;
    }
}
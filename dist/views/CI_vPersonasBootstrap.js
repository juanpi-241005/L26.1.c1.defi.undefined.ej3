export default class CI_vPersonasBootstrap {
    lblPromedio;
    lblCantRegistros;
    lblEdadesPersonas;
    btnProcesarEdad;
    lblPorcentajeMayorEdad;
    constructor() {
        this.btnProcesarEdad = document.getElementById("body_btnProcesarEdad");
        this.lblPromedio = document.getElementById("body_lblPromedio");
        this.lblCantRegistros = document.getElementById("body_lblCantRegistros");
        this.lblEdadesPersonas = document.getElementById("body_lblEdadesPersonas");
        this.lblPorcentajeMayorEdad = document.getElementById("body_lblPorcentajeMayorEdad");
    }
    onProcesarEdad(callback) {
        this.btnProcesarEdad.onclick = callback;
    }
    reportar({ edad, personas }) {
        this.lblPromedio.innerHTML = personas.PromedioEdad().toFixed(2);
        this.lblCantRegistros.innerHTML = personas.cantidadRegistros().toString();
        this.lblEdadesPersonas.innerHTML = `edad menor: ${personas.mostrarEdadMenor()}
                                        <br>edad mayor: ${personas.mostrarEdadMayor()}`;
        this.lblPorcentajeMayorEdad.innerHTML = personas.PorcentajeMayoresEdad().toFixed(2);
    }
}
//# sourceMappingURL=CI_vPersonasBootstrap.js.map
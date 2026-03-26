export default class CI_mPersonas {
    promedioEdad = 0;
    contEdad = 0;
    acumEdad = 0.0;
    contRegistros = 0;
    contMenorEdad = 0;
    contMayorEdad = 0;
    porcentajeMayoresEdad = 0;
    procesarEdad(edad) {
        this.acumEdad += edad.edad;
        this.contEdad++;
        this.promedioEdad = this.acumEdad / this.contEdad;
        this.contRegistros++;
        this.porcentajeMayoresEdad = (this.contMayorEdad / this.contEdad) * 100;
        if (edad.edad >= 18) {
            this.contMayorEdad++;
        }
        else if (edad.edad > 1) {
            this.contMenorEdad++;
        }
    }
    PromedioEdad() {
        return this.promedioEdad;
    }
    cantidadRegistros() {
        return this.contRegistros;
    }
    mostrarEdadMayor() {
        return this.contMayorEdad;
    }
    mostrarEdadMenor() {
        return this.contMenorEdad;
    }
    PorcentajeMayoresEdad() {
        return this.porcentajeMayoresEdad;
    }
}
//# sourceMappingURL=CI_mPersonas.js.map
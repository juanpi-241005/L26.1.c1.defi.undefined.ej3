import CI_mEdad from "./CI_mEdad.js";

export default class CI_mPersonas {
    private promedioEdad: number = 0;
    private contEdad: number = 0;
    private acumEdad: number = 0.0;
    private contRegistros: number = 0;
    private contMenorEdad: number = 0;
    private contMayorEdad: number = 0;
    private porcentajeMayoresEdad: number = 0;

    procesarEdad(edad: CI_mEdad): void {
        this.acumEdad += edad.edad;
        this.contEdad++;
        this.promedioEdad = this.acumEdad / this.contEdad;
        this.contRegistros++;
        

        if (edad.edad >= 18) {
            this.contMayorEdad++;
        } else if(edad.edad>1) {
            this.contMenorEdad++;
        }
    }

    PromedioEdad(): number {
        return this.promedioEdad;
    }

    cantidadRegistros(): number {
        return this.contRegistros;
    }

    mostrarEdadMayor(): number {
        return this.contMayorEdad;
    }

    mostrarEdadMenor(): number {
        return this.contMenorEdad;
    }
    PorcentajeMayoresEdad(): number {
        return (this.contMayorEdad * 100) / this.contEdad ;
    }
}
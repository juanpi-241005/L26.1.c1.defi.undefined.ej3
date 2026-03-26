export default class CI_mEdad {
    private _edad: number = 0;

    constructor(edad: number) {
        this.edad = edad;
    }

    set edad(e: number) {
        this._edad = +e;
    }

    get edad() {
        return this._edad;
    }
}
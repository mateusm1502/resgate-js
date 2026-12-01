class Smartphone {
    constructor(modelo, so, sensores) {
        this.modelo = modelo;
        this.so = so;
        this.sensores = sensores;
    }

    temSensor(nome) {
        return this.sensores.includes(nome);
    }

    descricao() {
        return `${this.modelo} (${this.so}) — ${this.sensores.length} sensores`;
    }
}

const celular1 = new Smartphone('Galaxy A55', 'Android', ['NFC', 'GPS']);
const celular2 = new Smartphone('iPhone 15', 'iOS', ['LiDAR', 'Face ID']);

console.log(celular1.temSensor('NFC'));
console.log(celular1.descricao());

console.log(celular2.temSensor('Face ID'));
console.log(celular2.descricao());
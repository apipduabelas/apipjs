const db = require('./Database');

class Model {
    constructor() {
        // Nanti koneksi database bisa diletakkan di sini
        // Otomatis terhubung dengan promisePool
        this.db = db;
    }
}

module.exports = Model;

const Controller = require('../../system/core/Controller');

class Welcome extends Controller {
    index() {
        const data = {
            title: "CI3 Style Framework for JS!",
            message: "Halaman ini dirender oleh EJS. Struktur framework ini dibuat mirip dengan CodeIgniter 3. Coba akses /welcome/halo untuk melihat auto-routing bekerja."
        };
        // Mirip dengan $this->load->view() di CI3
        this.load.view('welcome_message', data);
    }
    
    // Method ini bisa diakses di /welcome/halo/:nama
    halo(nama = 'Dunia') {
        this.res.send(`<h1>Halo, ${nama}!</h1><p>Ini adalah method halo() di controller Welcome.</p><p><a href="/">Kembali ke Home</a></p>`);
    }
}

module.exports = Welcome;

const Controller = require('../../system/core/Controller');

class Auth extends Controller {
    constructor(req, res, next) {
        super(req, res, next);
        this.load.helper('url');
        this.load.helper('auth');
        this.load.model('User_model');
    }

    index() {
        // Jika sudah login, lempar langsung ke halaman users
        if (is_logged_in(this.req)) {
            return this.res.redirect(base_url('users'));
        }
        this.load.view('auth/login');
    }

    async process() {
        try {
            const email = this.req.body.email;
            
            // Untuk demonstrasi sederhana, kita cari email tersebut di tabel users
            // Di dunia nyata, Anda harus menambahkan kolom password dan verifikasi bcrypt di sini!
            const sql = 'SELECT * FROM users WHERE email = ? LIMIT 1';
            const [rows] = await this.user_model.db.query(sql, [email]);
            
            if (rows.length > 0) {
                const user = rows[0];
                
                // Set Data Sesi layaknya $this->session->set_userdata()
                this.req.session.logged_in = true;
                this.req.session.user_data = {
                    id: user.id,
                    name: user.name,
                    email: user.email
                };
                
                this.res.json({ success: true, message: "Login Berhasil!" });
            } else {
                this.res.status(401).json({ success: false, message: "Email tidak ditemukan. Coba email yang sudah didaftarkan di halaman user." });
            }
        } catch (err) {
            this.res.status(500).json({ success: false, message: err.message });
        }
    }

    logout() {
        // Hapus sesi layaknya $this->session->sess_destroy()
        if (this.req.session) {
            this.req.session.destroy((err) => {
                if (err) {
                    console.error("Gagal menghapus sesi:", err);
                }
                this.res.redirect(base_url('auth'));
            });
        } else {
            this.res.redirect(base_url('auth'));
        }
    }
}

module.exports = Auth;

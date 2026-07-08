const Controller = require('../../system/core/Controller');

class Users extends Controller {
    constructor(req, res, next) {
        super(req, res, next);
        this.load.helper('url');
        this.load.helper('auth');
        this.load.model('User_model');

        // Proteksi Halaman: Cek apakah user sudah login
        if (!is_logged_in(this.req)) {
            this.res.redirect(base_url('auth'));
            return;
        }
    }

    async index() {
        try {
            const users = await this.user_model.getAll();
            this.load.view('users/index', { users });
        } catch (err) {
            this.res.status(500).send("Error fetching users: " + err.message);
        }
    }

    create() {
        this.load.view('users/create');
    }

    async store() {
        try {
            const data = {
                name: this.req.body.name,
                email: this.req.body.email
            };
            await this.user_model.insert(data);
            this.res.redirect(base_url('users'));
        } catch (err) {
            this.res.status(500).send("Error saving user: " + err.message);
        }
    }

    async edit(id) {
        try {
            if (!id) return this.res.redirect(base_url('users'));
            const user = await this.user_model.getById(id);
            if (!user) return this.res.status(404).send("User not found");
            this.load.view('users/edit', { user });
        } catch (err) {
            this.res.status(500).send("Error fetching user: " + err.message);
        }
    }

    async update(id) {
        try {
            if (!id) return this.res.redirect(base_url('users'));
            const data = {
                name: this.req.body.name,
                email: this.req.body.email
            };
            await this.user_model.update(id, data);
            this.res.redirect(base_url('users'));
        } catch (err) {
            this.res.status(500).send("Error updating user: " + err.message);
        }
    }

    async delete(id) {
        try {
            if (!id) return this.res.redirect(base_url('users'));
            await this.user_model.delete(id);
            this.res.redirect(base_url('users'));
        } catch (err) {
            this.res.status(500).send("Error deleting user: " + err.message);
        }
    }

    // --- AJAX Methods ---
    async ajaxStore() {
        try {
            const data = {
                name: this.req.body.name,
                email: this.req.body.email
            };
            const insertId = await this.user_model.insert(data);
            const newUser = await this.user_model.getById(insertId);
            this.res.json({ success: true, message: "Data berhasil ditambahkan!", data: newUser });
        } catch (err) {
            this.res.status(500).json({ success: false, message: err.message });
        }
    }

    async ajaxGet(id) {
        try {
            const user = await this.user_model.getById(id);
            if (user) {
                this.res.json({ success: true, data: user });
            } else {
                this.res.status(404).json({ success: false, message: "User tidak ditemukan" });
            }
        } catch (err) {
            this.res.status(500).json({ success: false, message: err.message });
        }
    }

    async ajaxUpdate(id) {
        try {
            if (!id) return this.res.status(400).json({ success: false, message: "ID tidak valid" });
            const data = {
                name: this.req.body.name,
                email: this.req.body.email
            };
            await this.user_model.update(id, data);
            const updatedUser = await this.user_model.getById(id);
            this.res.json({ success: true, message: "Data berhasil diperbarui!", data: updatedUser });
        } catch (err) {
            this.res.status(500).json({ success: false, message: err.message });
        }
    }

    async ajaxDelete(id) {
        try {
            if (!id) return this.res.status(400).json({ success: false, message: "ID tidak valid" });
            
            const affected = await this.user_model.delete(id);
            if (affected > 0) {
                this.res.json({ success: true, message: "User berhasil dihapus!" });
            } else {
                this.res.status(404).json({ success: false, message: "Data tidak ditemukan." });
            }
        } catch (err) {
            this.res.status(500).json({ success: false, message: err.message });
        }
    }
}

module.exports = Users;

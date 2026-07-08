const Model = require('../../system/core/Model');

class User_model extends Model {
    async getAll() {
        const [rows] = await this.db.query('SELECT * FROM users ORDER BY id DESC');
        return rows;
    }

    async getById(id) {
        const [rows] = await this.db.query('SELECT * FROM users WHERE id = ?', [id]);
        return rows[0]; // mengembalikan 1 baris
    }

    async insert(data) {
        const [result] = await this.db.query('INSERT INTO users SET ?', [data]);
        return result.insertId;
    }

    async update(id, data) {
        const [result] = await this.db.query('UPDATE users SET ? WHERE id = ?', [data, id]);
        return result.affectedRows;
    }

    async delete(id) {
        const [result] = await this.db.query('DELETE FROM users WHERE id = ?', [id]);
        return result.affectedRows;
    }
}

module.exports = User_model;

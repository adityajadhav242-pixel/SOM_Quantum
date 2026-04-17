const db = require('../config/db');

const User = {
    create: (user, callback) => {
        const sql = `INSERT INTO users (name, email, password, role, status) VALUES (?, ?, ?, ?, ?)`;
        db.run(sql, [user.name, user.email, user.password, user.role, user.status], function(err) {
            callback(err, this ? this.lastID : null);
        });
    },

    findByEmail: (email, callback) => {
        const sql = `SELECT * FROM users WHERE email = ?`;
        db.get(sql, [email], (err, row) => {
            callback(err, row);
        });
    },

    findById: (id, callback) => {
        const sql = `SELECT id, name, email, role, status FROM users WHERE id = ?`;
        db.get(sql, [id], (err, row) => {
            callback(err, row);
        });
    },

    findPending: (callback) => {
        const sql = `SELECT id, name, email, role, status FROM users WHERE status = 'Pending'`;
        db.all(sql, [], (err, rows) => {
            callback(err, rows);
        });
    },

    updateStatus: (id, status, callback) => {
        const sql = `UPDATE users SET status = ? WHERE id = ?`;
        db.run(sql, [status, id], function(err) {
            callback(err, this ? this.changes : 0);
        });
    }
};

module.exports = User;

const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');

const db = new sqlite3.Database('./starlink.db');

async function seedAdmin() {
    const email = 'jabulanimlaudzi@gmail.com';
    const password = '123456';
    const name = 'Jabulani Mlaudzi';
    const role = 'admin';
    const category = 'staff';

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        db.run(`INSERT INTO users (name, email, password, role, category) VALUES (?, ?, ?, ?, ?)`,
            [name, email, hashedPassword, role, category],
            function (err) {
                if (err) {
                    if (err.message.includes('UNIQUE constraint failed')) {
                        console.log('Admin user already exists.');
                    } else {
                        console.error('Error inserting admin:', err.message);
                    }
                } else {
                    console.log(`Admin user created with ID: ${this.lastID}`);
                }
                db.close();
            });

    } catch (error) {
        console.error('Error hashing password:', error);
        db.close();
    }
}

seedAdmin();

import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import db from '../configs/db.js';

const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        const [users] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        if (users.length === 0) {
            return res.status(400).json({ msg: "Username salah", code: 400 });
    }

        const user = users[0];

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) {
            return res.status(400).json({ msg: "Password salah", code: 400 });
        }

    const token = jwt.sign(
            { id: user.id, username: user.username },
            process.env.JWT_SECRET || 'ujikom_sekolah_2026',
            { expiresIn: '1d' }
    );

    res.status(200).json({ msg: "Login berhasil", code: 200, data: { token } });
    } catch (error) {
        res.status(500).json({ msg: "Error", code: 500, data: error.message });
    }
};

export { login };
import jwt from 'jsonwebtoken';

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; 

    if (!token) {
        return res.status(401).json({ msg: "Akses ditolak: token tidak diberikan", code: 401 });
    }

    jwt.verify(token, process.env.JWT_SECRET || 'ujikom_sekolah_2026', (err, user) => {
    if (err) {
            return res.status(403).json({ msg: "Token tidak valid", code: 403 });
        }
        req.user = user;
        next();
    });
};

export default authenticateToken;
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const { Sequelize, DataTypes } = require('sequelize');
const mysql2 = require('mysql2');

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());

const DB_NAME = 'db_name';
const DB_USER = 'root';
const DB_PASS = '';
const DB_HOST = 'localhost';

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
    host: DB_HOST,
    dialect: 'mysql',
    dialectModule: mysql2 
});

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

const JWT_SECRET = 'super_secret_demo_key_123';

function generateToken(user) {
    return jwt.sign(
        { id: user.id, email: user.email },
        JWT_SECRET,
        { expiresIn: '2h' }
    );
}

function authMiddleware(req, res, next) {
    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Thiếu token' });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(403).json({ message: 'Token không hợp lệ hoặc đã hết hạn' });
    }
}

app.get('/', (req, res) => {
    res.json({ message: 'Backend Node.js + JWT OKE' });
});

app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({
            where: { email: email }
        });

        if (!user) {
            return res.status(400).json({ message: 'Email không tồn tại' });
        }

        if (user.password !== password) {
            return res.status(400).json({ message: 'Mật khẩu không đúng' });
        }

        const token = generateToken(user);

        return res.json({
            message: 'Đăng nhập thành công',
            token,
            user: { id: user.id, email: user.email }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Lỗi server' });
    }
});

app.post('/api/auth/register', async (req, res) => {
    const { email, password } = req.body;
    try {
        const newUser = await User.create({ email, password }); 
        res.status(201).json({
            message: 'Tạo tài khoản thành công',
            user: { id: newUser.id, email: newUser.email }
        });
    } catch (err) {
        if (err.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({ message: 'Email đã tồn tại' });
        }
        res.status(500).json({ message: 'Lỗi server', error: err.message });
    }
});

app.get('/api/dashboard', authMiddleware, (req, res) => {
    res.json({
        message: 'đã truy cập /api/dashboard',
        user: req.user
    });
});

const PORT = 5000;

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('Kết nối CSDL (MySQL) thành công.');

        await sequelize.sync(); 
        console.log('Đã đồng bộ model với CSDL.');

        app.listen(PORT, () => {
            console.log(`Server chạy ở http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Không thể kết nối CSDL:', err);
    }
}

startServer();
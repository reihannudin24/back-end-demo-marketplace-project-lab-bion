const jwt = require('jsonwebtoken');
const User = require('../models/user');

// Fungsi untuk membuat JWT Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '7d'
    });
};

// Daftar akun baru
// Route: POST /api/auth/register
// Akses: Public (siapa saja bisa daftar)
const register = async (req, res, next) => {
    try {
        const { name, email, password, phone, address } = req.body;

        // Cek apakah email sudah terdaftar
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Email already registered'
            });
        }

        // Buat user baru
        const user = await User.create({
            name,
            email,
            password,
            phone,
            address
        });

        // Buat token untuk user
        const token = generateToken(user._id);

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: {
                user,
                token
            }
        });
    } catch (error) {
        next(error);
    }
};

// Masuk ke akun
// Route: POST /api/auth/login
// Akses: Public (siapa saja bisa login)
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Validasi email dan password harus diisi
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide email and password'
            });
        }

        // Cari user berdasarkan email
        const user = await User.findOne({ email }).select('+password');

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Cek apakah password cocok
        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Cek apakah akun masih aktif
        if (!user.isActive) {
            return res.status(401).json({
                success: false,
                message: 'Account is deactivated'
            });
        }

        // Buat token untuk user
        const token = generateToken(user._id);

        res.status(200).json({
            success: true,
            message: 'Login successful',
            data: {
                user,
                token
            }
        });
    } catch (error) {
        next(error);
    }
};

// Ambil profil user yang sedang login
// Route: GET /api/auth/profile
// Akses: Private (harus login)
const getProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        next(error);
    }
};

// Update profil user
// Route: PUT /api/auth/profile
// Akses: Private (harus login)
const updateProfile = async (req, res, next) => {
    try {
        const { name, phone, address, avatar } = req.body;

        const user = await User.findByIdAndUpdate(
            req.user.id,
            { name, phone, address, avatar },
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: 'Profile updated successfully',
            data: user
        });
    } catch (error) {
        next(error);
    }
};

// Ganti password
// Route: PUT /api/auth/password
// Akses: Private (harus login)
const updatePassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body;

        const user = await User.findById(req.user.id).select('+password');

        // Cek apakah password lama benar
        const isMatch = await user.comparePassword(currentPassword);
        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: 'Current password is incorrect'
            });
        }

        // Update password baru
        user.password = newPassword;
        await user.save();

        // Buat token baru setelah ganti password
        const token = generateToken(user._id);

        res.status(200).json({
            success: true,
            message: 'Password updated successfully',
            data: { token }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    register,
    login,
    getProfile,
    updateProfile,
    updatePassword
};

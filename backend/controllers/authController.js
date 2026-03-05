const { User } = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const login = async (req, res) => {
    const { cedula, password } = req.body;

    try {
        const user = await User.findOne({ where: { cedula, activo: true } });
        if (!user) {
            return res.status(400).json({ message: 'Credenciales inválidas' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Credenciales inválidas' });
        }

        const token = jwt.sign(
            { id: user.id, rol: user.rol, nombres: user.nombres },
            process.env.JWT_SECRET || 'secret_cafe_admin',
            { expiresIn: '8h' }
        );

        res.json({
            token,
            user: {
                id: user.id,
                nombres: user.nombres,
                rol: user.rol,
                cedula: user.cedula
            }
        });
    } catch (err) {
        res.status(500).json({ message: 'Error en el servidor' });
    }
};

const changePassword = async (req, res) => {
    const { newPassword } = req.body;
    const userId = req.user.id;

    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        await User.update({ password: hashedPassword }, { where: { id: userId } });
        res.json({ message: 'Contraseña actualizada correctamente' });
    } catch (err) {
        res.status(500).json({ message: 'Error en el servidor' });
    }
};

module.exports = { login, changePassword };

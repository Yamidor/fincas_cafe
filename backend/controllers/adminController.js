const { User } = require('../models');

const getUsers = async (req, res) => {
    try {
        const users = await User.findAll({ attributes: { exclude: ['password'] } });
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: 'Error al obtener usuarios' });
    }
};

const toggleUserStatus = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findByPk(id);
        if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

        user.activo = !user.activo;
        await user.save();
        res.json({ message: `Usuario ${user.activo ? 'activado' : 'desactivado'} correctamente` });
    } catch (err) {
        res.status(500).json({ message: 'Error al cambiar estado del usuario' });
    }
};

const createUser = async (req, res) => {
    const { nombres, cedula, direccion, telefono, correo, rol } = req.body;
    try {
        const bcrypt = require('bcryptjs');
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(cedula, salt); // Password inicial is cedula

        const user = await User.create({
            nombres,
            cedula,
            direccion,
            telefono,
            correo,
            rol,
            password: hashedPassword,
            activo: true
        });
        res.status(201).json(user);
    } catch (err) {
        res.status(500).json({ message: 'Error al crear usuario' });
    }
};

module.exports = { getUsers, toggleUserStatus, createUser };

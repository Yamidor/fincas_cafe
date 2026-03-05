const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const SolicitudRegistro = sequelize.define('SolicitudRegistro', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nombres: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    cedula: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    direccion: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    telefono: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    correo: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    rol_solicitado: {
        type: DataTypes.ENUM('Caficultor', 'Obrero'),
        allowNull: false,
    },
    estado: {
        type: DataTypes.ENUM('Pendiente', 'Aprobada', 'Rechazada'),
        defaultValue: 'Pendiente',
    },
});

module.exports = SolicitudRegistro;

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Jornal = sequelize.define('Jornal', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    finca_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    obrero_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    actividad: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    valor: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    fecha: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    estado: {
        type: DataTypes.ENUM('Pendiente', 'Pagado'),
        defaultValue: 'Pendiente',
    },
    gasto_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
});

module.exports = Jornal;

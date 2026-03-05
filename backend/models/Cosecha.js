const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Cosecha = sequelize.define('Cosecha', {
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
    kilos: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    fecha: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    hora: {
        type: DataTypes.TIME,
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

module.exports = Cosecha;

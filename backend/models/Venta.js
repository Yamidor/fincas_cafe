const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Venta = sequelize.define('Venta', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    finca_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    tipo_cafe: {
        type: DataTypes.ENUM('Pasilla', 'Repila', 'Excelso'),
        allowNull: false,
    },
    kilos: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    precio_kilo: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    valor_total: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    comprador: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    fecha: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
});

module.exports = Venta;

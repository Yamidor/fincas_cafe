const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Gasto = sequelize.define('Gasto', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    finca_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    descripcion: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    categoria: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    cantidad: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
    },
    valor_unitario: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
    },
    valor_total: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    fecha: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    tipo: {
        type: DataTypes.ENUM('Insumo', 'PagoObrero'),
        allowNull: false,
    },
});

module.exports = Gasto;

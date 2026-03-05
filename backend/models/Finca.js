const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Finca = sequelize.define('Finca', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    hectareas: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    num_arboles: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    caficultor_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
});

module.exports = Finca;

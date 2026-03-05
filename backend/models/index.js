const sequelize = require('../config/database');
const User = require('./User');
const SolicitudRegistro = require('./SolicitudRegistro');
const Finca = require('./Finca');
const Gasto = require('./Gasto');
const Jornal = require('./Jornal');
const Cosecha = require('./Cosecha');
const Venta = require('./Venta');

// Associations
User.hasMany(Finca, { foreignKey: 'caficultor_id' });
Finca.belongsTo(User, { foreignKey: 'caficultor_id', as: 'caficultor' });

Finca.hasMany(Gasto, { foreignKey: 'finca_id' });
Gasto.belongsTo(Finca, { foreignKey: 'finca_id' });

Finca.hasMany(Jornal, { foreignKey: 'finca_id' });
Jornal.belongsTo(Finca, { foreignKey: 'finca_id' });

User.hasMany(Jornal, { foreignKey: 'obrero_id' });
Jornal.belongsTo(User, { foreignKey: 'obrero_id', as: 'obrero' });

Finca.hasMany(Cosecha, { foreignKey: 'finca_id' });
Cosecha.belongsTo(Finca, { foreignKey: 'finca_id' });

User.hasMany(Cosecha, { foreignKey: 'obrero_id' });
Cosecha.belongsTo(User, { foreignKey: 'obrero_id', as: 'obrero' });

Finca.hasMany(Venta, { foreignKey: 'finca_id' });
Venta.belongsTo(Finca, { foreignKey: 'finca_id' });

// Association between payments (Gasto) and labor (Jornal/Cosecha)
Gasto.hasMany(Jornal, { foreignKey: 'gasto_id' });
Jornal.belongsTo(Gasto, { foreignKey: 'gasto_id' });

Gasto.hasMany(Cosecha, { foreignKey: 'gasto_id' });
Cosecha.belongsTo(Gasto, { foreignKey: 'gasto_id' });

module.exports = {
    sequelize,
    User,
    SolicitudRegistro,
    Finca,
    Gasto,
    Jornal,
    Cosecha,
    Venta,
};

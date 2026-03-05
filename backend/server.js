const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./config/database');
const { User, SolicitudRegistro, Finca, Gasto, Jornal, Cosecha, Venta } = require('./models');

// Importar Rutas
const authRoutes = require('./routes/authRoutes');
const registroRoutes = require('./routes/registroRoutes');
const fincaRoutes = require('./routes/fincaRoutes');
const laborRoutes = require('./routes/laborRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/registro', registroRoutes);
app.use('/api/fincas', fincaRoutes);
app.use('/api/labor', laborRoutes); // Usaremos laborRoutes para jornales, cosechas, gastos y ventas
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 5001;

// Keep-alive dummy
setInterval(() => { }, 60000);

console.log('Iniciando sincronización de base de datos...');
sequelize.sync({ force: false }).then(() => {
    console.log('✅ Base de datos conectada y sincronizada correctamente');
    app.listen(PORT, () => {
        console.log(`🚀 Servidor CaféAdmin corriendo en http://localhost:${PORT}`);
    });
}).catch(err => {
    console.error('❌ Error crítico al conectar a la base de datos:', err);
    process.exit(1);
});

// Manejo de errores no capturados
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception thrown:', err);
});


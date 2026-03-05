const { User } = require('./models');
const bcrypt = require('bcryptjs');
const sequelize = require('./config/database');

const seedAdmin = async () => {
    try {
        await sequelize.sync({ force: false });

        const adminExists = await User.findOne({ where: { cedula: '123456789' } });
        if (!adminExists) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('123456789', salt);

            await User.create({
                nombres: 'Administrador Inicial',
                cedula: '123456789',
                direccion: 'Sede Administrativa',
                telefono: '3100000000',
                correo: 'admin@cafeadmin.com',
                rol: 'Admin',
                password: hashedPassword,
                activo: true
            });
            console.log('Admin inicial creado: 123456789 / 123456789');
        } else {
            console.log('Admin ya existe');
        }
        process.exit();
    } catch (err) {
        console.error('Error al sembrar admin:', err);
        process.exit(1);
    }
};

seedAdmin();

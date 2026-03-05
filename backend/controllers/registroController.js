const { SolicitudRegistro, User } = require('../models');
const bcrypt = require('bcryptjs');

const checkCedula = async (req, res) => {
    const { cedula } = req.params;
    try {
        const userExists = await User.findOne({ where: { cedula } });
        const solicitudExists = await SolicitudRegistro.findOne({ where: { cedula, estado: 'Pendiente' } });

        if (userExists || solicitudExists) {
            return res.json({ exists: true, message: 'Este número de documento ya se encuentra registrado en el sistema' });
        }
        res.json({ exists: false });
    } catch (err) {
        res.status(500).json({ message: 'Error al verificar cédula' });
    }
};

const solicitarRegistro = async (req, res) => {
    try {
        const solicitud = await SolicitudRegistro.create(req.body);
        res.status(201).json({ message: 'Solicitud enviada correctamente. El administrador la revisará pronto.', solicitud });
    } catch (err) {
        res.status(500).json({ message: 'Error al enviar solicitud' });
    }
};

const getPendientes = async (req, res) => {
    try {
        const pendientes = await SolicitudRegistro.findAll({ where: { estado: 'Pendiente' } });
        res.json(pendientes);
    } catch (err) {
        res.status(500).json({ message: 'Error al obtener solicitudes' });
    }
};

const responderSolicitud = async (req, res) => {
    const { id } = req.params;
    const { estado } = req.body; // 'Aprobada' o 'Rechazada'

    try {
        const solicitud = await SolicitudRegistro.findByPk(id);
        if (!solicitud) return res.status(404).json({ message: 'Solicitud no encontrada' });

        if (estado === 'Aprobada') {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(solicitud.cedula, salt); // Password inicial is cedula

            await User.create({
                nombres: solicitud.nombres,
                cedula: solicitud.cedula,
                direccion: solicitud.direccion,
                telefono: solicitud.telefono,
                correo: solicitud.correo,
                rol: solicitud.rol_solicitado,
                password: hashedPassword,
                activo: true
            });
        }

        solicitud.estado = estado;
        await solicitud.save();

        res.json({ message: `Solicitud ${estado.toLowerCase()} con éxito` });
    } catch (err) {
        res.status(500).json({ message: 'Error al procesar solicitud' });
    }
};

module.exports = { checkCedula, solicitarRegistro, getPendientes, responderSolicitud };

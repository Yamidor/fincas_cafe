const { Gasto, Jornal, Cosecha, User, sequelize } = require('../models');
const { Op } = require('sequelize');

const registrarInsumo = async (req, res) => {
    try {
        const gasto = await Gasto.create({ ...req.body, tipo: 'Insumo' });
        res.status(201).json(gasto);
    } catch (err) {
        res.status(500).json({ message: 'Error al registrar insumo' });
    }
};

const registrarJornal = async (req, res) => {
    try {
        const { cedulaObrero, actividad, valor, fecha, finca_id } = req.body;
        const obrero = await User.findOne({ where: { cedula: cedulaObrero, rol: 'Obrero' } });
        if (!obrero) return res.status(404).json({ message: 'Obrero no encontrado' });

        const jornal = await Jornal.create({
            finca_id,
            obrero_id: obrero.id,
            actividad,
            valor,
            fecha,
            estado: 'Pendiente'
        });
        res.status(201).json({ jornal, nombreObrero: obrero.nombres });
    } catch (err) {
        res.status(500).json({ message: 'Error al registrar jornal' });
    }
};

const registrarCosecha = async (req, res) => {
    try {
        const { cedulaObrero, kilos, fecha, hora, finca_id } = req.body;
        const obrero = await User.findOne({ where: { cedula: cedulaObrero, rol: 'Obrero' } });
        if (!obrero) return res.status(404).json({ message: 'Obrero no encontrado' });

        const cosecha = await Cosecha.create({
            finca_id,
            obrero_id: obrero.id,
            kilos,
            fecha,
            hora,
            estado: 'Pendiente'
        });
        res.status(201).json({ cosecha, nombreObrero: obrero.nombres });
    } catch (err) {
        res.status(500).json({ message: 'Error al registrar cosecha' });
    }
};

const generarPagoObrero = async (req, res) => {
    try {
        const { finca_id, obrero_id, precio_kilo_cosecha } = req.body;

        // Asegurar tipos numéricos para comparaciones en DB
        const f_id = parseInt(finca_id);
        const o_id = parseInt(obrero_id);
        const p_kilo = parseFloat(precio_kilo_cosecha || 0);

        console.log(`[BACKEND] Iniciando liquidación: Finca ${f_id}, Obrero ${o_id}, Precio ${p_kilo}`);

        const t = await sequelize.transaction();

        try {
            const jornales = await Jornal.findAll({ where: { finca_id: f_id, obrero_id: o_id, estado: 'Pendiente' }, transaction: t });
            const cosechas = await Cosecha.findAll({ where: { finca_id: f_id, obrero_id: o_id, estado: 'Pendiente' }, transaction: t });

            if (jornales.length === 0 && cosechas.length === 0) {
                await t.rollback();
                return res.status(400).json({ message: 'No hay actividades pendientes de pago para este obrero.' });
            }

            const totalJornales = jornales.reduce((acc, curr) => acc + parseFloat(curr.valor), 0);
            const totalCosechas = cosechas.reduce((acc, curr) => acc + (parseFloat(curr.kilos) * p_kilo), 0);
            const totalGeneral = totalJornales + totalCosechas;

            const obrero = await User.findByPk(o_id);
            if (!obrero) {
                await t.rollback();
                return res.status(404).json({ message: 'Obrero no encontrado en el sistema.' });
            }

            // Crear el registro de gasto (salida de dinero)
            const gasto = await Gasto.create({
                finca_id: f_id,
                descripcion: `Pago a ${obrero.nombres} (C.C. ${obrero.cedula}) - ${jornales.length} jornales y ${totalCosechas / p_kilo || 0}kg café`,
                categoria: 'Mano de Obra',
                valor_total: totalGeneral,
                fecha: new Date().toISOString().split('T')[0], // Formato YYYY-MM-DD para DATEONLY
                tipo: 'PagoObrero'
            }, { transaction: t });

            // Marcar labores como pagadas vinculándolas al gasto
            await Jornal.update(
                { estado: 'Pagado', gasto_id: gasto.id },
                { where: { finca_id: f_id, obrero_id: o_id, estado: 'Pendiente' }, transaction: t }
            );

            await Cosecha.update(
                { estado: 'Pagado', gasto_id: gasto.id },
                { where: { finca_id: f_id, obrero_id: o_id, estado: 'Pendiente' }, transaction: t }
            );

            await t.commit();
            console.log(`[BACKEND] Liquidación completada con éxito. Gasto ID: ${gasto.id}`);
            res.json({ message: 'Pago generado y liquidado correctamente', gasto });

        } catch (innerErr) {
            await t.rollback();
            throw innerErr;
        }
    } catch (err) {
        console.error('[BACKEND ERROR] Error en generarPagoObrero:', err);
        res.status(500).json({
            message: 'Error interno al procesar la liquidación',
            error: err.message,
            stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
        });
    }
};

const getObreroBalance = async (req, res) => {
    const { finca_id, cedula } = req.params;
    try {
        const obrero = await User.findOne({ where: { cedula, rol: 'Obrero' } });
        if (!obrero) return res.status(404).json({ message: 'Obrero no encontrado' });

        const jornales = await Jornal.findAll({ where: { finca_id, obrero_id: obrero.id, estado: 'Pendiente' } });
        const cosechas = await Cosecha.findAll({ where: { finca_id, obrero_id: obrero.id, estado: 'Pendiente' } });

        res.json({ obrero, jornales, cosechas });
    } catch (err) {
        res.status(500).json({ message: 'Error al obtener balance de obrero' });
    }
};

const getLiquidacionesPendientes = async (req, res) => {
    const { finca_id } = req.params;
    try {
        const jornales = await Jornal.findAll({
            where: { finca_id, estado: 'Pendiente' },
            include: [{ model: User, as: 'obrero', attributes: ['id', 'nombres', 'cedula'] }]
        });
        const cosechas = await Cosecha.findAll({
            where: { finca_id, estado: 'Pendiente' },
            include: [{ model: User, as: 'obrero', attributes: ['id', 'nombres', 'cedula'] }]
        });

        const liquidacionesMap = {};

        jornales.forEach(j => {
            const obreroId = j.obrero_id;
            if (!liquidacionesMap[obreroId]) {
                liquidacionesMap[obreroId] = {
                    obrero: j.obrero,
                    jornales: [],
                    cosechas: [],
                    totalJornales: 0,
                    totalKilos: 0
                };
            }
            liquidacionesMap[obreroId].jornales.push(j);
            liquidacionesMap[obreroId].totalJornales += parseFloat(j.valor);
        });

        cosechas.forEach(c => {
            const obreroId = c.obrero_id;
            if (!liquidacionesMap[obreroId]) {
                liquidacionesMap[obreroId] = {
                    obrero: c.obrero,
                    jornales: [],
                    cosechas: [],
                    totalJornales: 0,
                    totalKilos: 0
                };
            }
            liquidacionesMap[obreroId].cosechas.push(c);
            liquidacionesMap[obreroId].totalKilos += parseFloat(c.kilos);
        });

        res.json(Object.values(liquidacionesMap));
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error al obtener liquidaciones pendientes' });
    }
};

module.exports = { registrarInsumo, registrarJornal, registrarCosecha, generarPagoObrero, getObreroBalance, getLiquidacionesPendientes };

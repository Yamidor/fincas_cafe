const { Venta, Gasto, Jornal, Cosecha, Finca, sequelize } = require('../models');
const { Op } = require('sequelize');

const registrarVenta = async (req, res) => {
    try {
        const { finca_id, tipo_cafe, kilos, precio_kilo, comprador, fecha } = req.body;
        const valor_total = parseFloat(kilos) * parseFloat(precio_kilo);

        const venta = await Venta.create({
            finca_id,
            tipo_cafe,
            kilos,
            precio_kilo,
            valor_total,
            comprador,
            fecha
        });
        res.status(201).json(venta);
    } catch (err) {
        res.status(500).json({ message: 'Error al registrar venta' });
    }
};

const getBalanceByFinca = async (req, res) => {
    const { finca_id } = req.params;
    const { startDate, endDate } = req.query;

    const whereClause = { finca_id };
    if (startDate && endDate) {
        whereClause.fecha = { [Op.between]: [startDate, endDate] };
    }

    try {
        const gastosInsumos = await Gasto.findAll({
            where: { ...whereClause, tipo: 'Insumo' }
        });

        const pagosObrero = await Gasto.findAll({
            where: { ...whereClause, tipo: 'PagoObrero' }
        });

        const ventas = await Venta.findAll({
            where: whereClause
        });

        const totalGastosInsumos = gastosInsumos.reduce((acc, curr) => acc + parseFloat(curr.valor_total), 0);
        const totalPagosObrero = pagosObrero.reduce((acc, curr) => acc + parseFloat(curr.valor_total), 0);
        const totalIngresos = ventas.reduce((acc, curr) => acc + parseFloat(curr.valor_total), 0);

        const balance = {
            insumos: totalGastosInsumos,
            manoDeObra: totalPagosObrero,
            totalGastos: totalGastosInsumos + totalPagosObrero,
            ingresos: totalIngresos,
            utilidad: totalIngresos - (totalGastosInsumos + totalPagosObrero),
            ventasPorTipo: {
                Pasilla: ventas.filter(v => v.tipo_cafe === 'Pasilla').reduce((acc, curr) => acc + parseFloat(curr.valor_total), 0),
                Repila: ventas.filter(v => v.tipo_cafe === 'Repila').reduce((acc, curr) => acc + parseFloat(curr.valor_total), 0),
                Excelso: ventas.filter(v => v.tipo_cafe === 'Excelso').reduce((acc, curr) => acc + parseFloat(curr.valor_total), 0)
            }
        };

        res.json(balance);
    } catch (err) {
        res.status(500).json({ message: 'Error al obtener balance' });
    }
};

const getWorkerPortalData = async (req, res) => {
    const obrero_id = req.user.id;
    try {
        const pendJornal = await Jornal.findAll({
            where: { obrero_id, estado: 'Pendiente' },
            include: [{ model: Finca, attributes: ['nombre'] }]
        });

        const pendCosecha = await Cosecha.findAll({
            where: { obrero_id, estado: 'Pendiente' },
            include: [{ model: Finca, attributes: ['nombre'] }]
        });

        const pagosRecibidos = await Gasto.findAll({
            where: { tipo: 'PagoObrero' }, // En una implementación real, buscaríamos por la asociación a sus jornales/cosechas.
            // Simplificado: Mostramos los gastos donde se le menciona en la descripción.
            // Una mejor forma sería a través de la relación Gasto -> Jornal/Cosecha.
            include: [{
                model: Jornal,
                where: { obrero_id },
                required: false
            }, {
                model: Cosecha,
                where: { obrero_id },
                required: false
            }]
        });

        // Filtramos los pagos que realmente pertenecen a este obrero (donde tiene jornales o cosechas vinculados)
        const pagosObrero = pagosRecibidos.filter(p => p.Jornals.length > 0 || p.Cosechas.length > 0);

        res.json({
            pendientes: {
                jornales: pendJornal,
                cosecha: pendCosecha
            },
            historialPagos: pagosObrero
        });
    } catch (err) {
        res.status(500).json({ message: 'Error al obtener datos del portal de obrero' });
    }
};

module.exports = { registrarVenta, getBalanceByFinca, getWorkerPortalData };

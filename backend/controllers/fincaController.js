const { Finca } = require('../models');

const createFinca = async (req, res) => {
    try {
        const finca = await Finca.create({ ...req.body, caficultor_id: req.user.id });
        res.status(201).json(finca);
    } catch (err) {
        res.status(500).json({ message: 'Error al crear finca' });
    }
};

const getFincas = async (req, res) => {
    try {
        const fincas = await Finca.findAll({ where: { caficultor_id: req.user.id } });
        res.json(fincas);
    } catch (err) {
        res.status(500).json({ message: 'Error al obtener fincas' });
    }
};

const getFincaById = async (req, res) => {
    try {
        const finca = await Finca.findOne({ where: { id: req.params.id, caficultor_id: req.user.id } });
        if (!finca) return res.status(404).json({ message: 'Finca no encontrada' });
        res.json(finca);
    } catch (err) {
        res.status(500).json({ message: 'Error al obtener finca' });
    }
};

module.exports = { createFinca, getFincas, getFincaById };

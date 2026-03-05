const express = require('express');
const router = express.Router();
const { registrarInsumo, registrarJornal, registrarCosecha, generarPagoObrero, getObreroBalance, getLiquidacionesPendientes } = require('../controllers/laborController');
const { registrarVenta, getBalanceByFinca, getWorkerPortalData } = require('../controllers/comercioController');
const { authMiddleware, roleMiddleware } = require('../middlewares/authMiddleware');

// Rutas para Caficultor
router.post('/insumo', authMiddleware, roleMiddleware(['Caficultor']), registrarInsumo);
router.post('/jornal', authMiddleware, roleMiddleware(['Caficultor']), registrarJornal);
router.post('/cosecha', authMiddleware, roleMiddleware(['Caficultor']), registrarCosecha);
router.post('/pago', authMiddleware, roleMiddleware(['Caficultor']), generarPagoObrero);
router.get('/obrero-balance/:finca_id/:cedula', authMiddleware, roleMiddleware(['Caficultor']), getObreroBalance);
router.get('/liquidaciones-pendientes/:finca_id', authMiddleware, roleMiddleware(['Caficultor']), getLiquidacionesPendientes);

router.post('/venta', authMiddleware, roleMiddleware(['Caficultor']), registrarVenta);
router.get('/balance/:finca_id', authMiddleware, roleMiddleware(['Caficultor']), getBalanceByFinca);

// Ruta para Obrero
router.get('/worker-portal', authMiddleware, roleMiddleware(['Obrero']), getWorkerPortalData);

module.exports = router;

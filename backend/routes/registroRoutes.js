const express = require('express');
const router = express.Router();
const { checkCedula, solicitarRegistro, getPendientes, responderSolicitud } = require('../controllers/registroController');
const { authMiddleware, roleMiddleware } = require('../middlewares/authMiddleware');

router.get('/check-cedula/:cedula', checkCedula);
router.post('/solicitar', solicitarRegistro);

// Rutas protegidas para Admin
router.get('/pendientes', authMiddleware, roleMiddleware(['Admin']), getPendientes);
router.post('/responder/:id', authMiddleware, roleMiddleware(['Admin']), responderSolicitud);

module.exports = router;

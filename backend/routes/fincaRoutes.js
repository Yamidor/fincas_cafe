const express = require('express');
const router = express.Router();
const { createFinca, getFincas, getFincaById } = require('../controllers/fincaController');
const { authMiddleware, roleMiddleware } = require('../middlewares/authMiddleware');

router.use(authMiddleware);
router.use(roleMiddleware(['Caficultor']));

router.post('/', createFinca);
router.get('/', getFincas);
router.get('/:id', getFincaById);

module.exports = router;

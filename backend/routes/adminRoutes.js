const express = require('express');
const router = express.Router();
const { getUsers, toggleUserStatus, createUser } = require('../controllers/adminController');
const { authMiddleware, roleMiddleware } = require('../middlewares/authMiddleware');

router.use(authMiddleware);
router.use(roleMiddleware(['Admin']));

router.get('/users', getUsers);
router.post('/toggle-user/:id', toggleUserStatus);
router.post('/create-user', createUser);

module.exports = router;

const express = require('express');
const router = express.Router();
const {authMiddleware, admin} = require('../../middleware/auth');
const { 
  getMyProfile,
  getUserById,
  updateUser,
  deleteUser 
} = require('../../controllers/v2/userCtrl');

router.get('/me', authMiddleware, getMyProfile);
router.get('/:id', admin, getUserById);
router.patch('/:id', admin, updateUser);
router.delete('/:id', admin, deleteUser);

module.exports = router;
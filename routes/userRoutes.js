const router = require('express').Router();
const auth = require('../middleware/auth');
const uc = require('../controllers/userController');

router.use(auth);
router.get('/', uc.getUsers);
router.get('/:id', uc.getUsersById);
router.post('/', uc.createUser);
router.put('/:id', uc.updateUser);
router.delete('/:id', uc.deleteUser);

module.exports = router;
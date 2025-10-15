const router = require('express').Router();
const auth = require('../middleware/auth.js');
const rc = require('../controllers/roleController.js');

router.use(auth);
router.get('/', rc.getRoles);
router.get('/:id', rc.getRoleById);
router.post('/', rc.createRole);
router.put('/:id', rc.updateRole);
router.delete('/:id', rc.deleteRole);

module.exports = router;
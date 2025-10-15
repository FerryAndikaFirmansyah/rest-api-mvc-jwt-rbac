const router = require('express').Router();
const auth = require('../middleware/auth.js');
const pc = require('../controllers/productController.js');

router.use(auth);
router.get('/', pc.getProduct);
router.get('/:id', pc.getProductById);
router.post('/', pc.createProduct);
router.put('/:id', pc.updateProduct);
router.delete('/:id', pc.deleteProduct);

module.exports = router;
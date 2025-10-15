const router = require('express').Router();
const auth = require('../middleware/auth.js');
const cc = require('../controllers/categoryController.js');

router.use(auth);
router.get('/', cc.getCategories);
router.get('/:id', cc.getCategoryById);
router.post('/', cc.createCategory);
router.put('/:id', cc.updateCategory);
router.delete('/:id', cc.deleteCategory);

module.exports = router;

const router = require('express').Router();
const c = require('../controllers/studentController');

const {
  validateId,
  validateStudent
} = require('../middleware/validate');

router.route('/')
  .post(validateStudent, c.create)
  .get(c.getAll);

router.route('/:id')
  .get(validateId, c.getById)
  .put(validateId, validateStudent, c.update)
  .patch(validateId, c.update)
  .delete(validateId, c.remove);

module.exports = router;

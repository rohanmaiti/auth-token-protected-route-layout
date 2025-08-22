const router = require('express').Router();
const {handle_login, handle_signup, check} = require('../controllers/auth.controller');
const {protectedRoute} = require('../middleware/auth.middleware');

router.post('/v1/login', handle_login);
router.post('/v1/signup', handle_signup);

router.get('/v1/check', protectedRoute, check);

module.exports = router;
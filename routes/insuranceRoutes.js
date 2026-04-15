const express = require('express');
const router = express.Router();

const { getPolicies, fileClaim, updateClaimStatus } = require('../controllers/insuranceController');

const auth = require('../middleware/authMiddleware');
const roleCheck = require('../middleware/roleMiddleware');

router.get('/policies', auth, getPolicies);
router.post('/claims', auth, fileClaim);


router.put('/claims/:id', auth, roleCheck(['Theadmin', 'Theagent']), updateClaimStatus);

module.exports = router;
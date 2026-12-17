
const express = require('express');
const router = express.Router();

const kpiController = require('../controllers/kpiController');
const authMiddleware = require('../middleware/authMiddleware');

// All KPI routes require authentication
router.use(authMiddleware);

// Create KPI
router.post('/', kpiController.createKPI);

// Get all accessible KPIs
router.get('/', kpiController.getKPIs);

// Get KPI by ID
router.get('/:id', kpiController.getKPIById);

// Update KPI
router.patch('/:id', kpiController.updateKPI);

// Delete KPI
router.delete('/:id', kpiController.deleteKPI);

module.exports = router;


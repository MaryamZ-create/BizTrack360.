
const express = require('express');
const router = express.Router();

const financialRecordController = require('../controllers/financialRecordController');
const authMiddleware = require('../middleware/authMiddleware');

// All financial record routes require authentication
router.use(authMiddleware);

// Create financial record
router.post('/', financialRecordController.createFinancialRecord);

// Get all financial records
router.get('/', financialRecordController.getFinancialRecords);

// Get financial record by ID
router.get('/:id', financialRecordController.getFinancialRecordById);

// Update financial record
router.patch('/:id', financialRecordController.updateFinancialRecord);

// Delete financial record
router.delete('/:id', financialRecordController.deleteFinancialRecord);

module.exports = router;

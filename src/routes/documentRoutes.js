
const express = require('express');
const router = express.Router();

const documentController = require('../controllers/documentController');
const authMiddleware = require('../middleware/authMiddleware');
const uploadMiddleware = require('../middleware/uploadMiddleware');

// All document routes require authentication
router.use(authMiddleware);

// Upload document
router.post(
    '/upload',
    uploadMiddleware.uploadDocument,
    documentController.uploadDocument
);

// Get all accessible documents
router.get('/', documentController.getDocuments);

// Get document metadata by ID
router.get('/:id', documentController.getDocumentById);

// Download document
router.get('/:id/download', documentController.downloadDocument);

// Update document name
router.patch('/:id', documentController.updateDocument);

// Delete document
router.delete('/:id', documentController.deleteDocument);

module.exports = router;

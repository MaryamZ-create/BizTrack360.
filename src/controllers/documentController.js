
const fs = require('fs');
const path = require('path');

const documentService = require('../services/documentService');
const activityLogService = require('../services/activityLogService');

const UPLOAD_DIRECTORY = path.resolve(
    __dirname,
    '../../uploads/documents'
);

// Ensure a stored file path stays inside uploads/documents
const getSafeDocumentPath = (storagePath) => {
    const filePath = path.resolve(storagePath);
    const relativePath = path.relative(UPLOAD_DIRECTORY, filePath);

    if (
        !relativePath ||
        relativePath === '..' ||
        relativePath.startsWith(`..${path.sep}`) ||
        path.isAbsolute(relativePath)
    ) {
        const error = new Error('Invalid document storage path.');
        error.statusCode = 500;
        throw error;
    }

    return filePath;
};

// Upload document
const uploadDocument = async (req, res, next) => {
    try {
        const document = await documentService.uploadDocument(
            req.body,
            req.file,
            req.user
        );

        await activityLogService.recordActivity({
            user_id: req.user.userId,
            action: 'document.uploaded',
            entity_type: 'document',
            entity_id: document.document_id,
            details: {
                document_name: document.document_name,
                file_name: document.file_name
            },
            ip_address: req.ip
        });

        return res.status(201).json({
            success: true,
            message: 'Document uploaded successfully.',
            data: document
        });
    } catch (error) {
        if (req.file && req.file.path) {
            try {
                const safePath = getSafeDocumentPath(req.file.path);
                await fs.promises.unlink(safePath);
            } catch (cleanupError) {
                if (cleanupError.code !== 'ENOENT') {
                    console.error('Uploaded file cleanup failed:', cleanupError);
                }
            }
        }

        next(error);
    }
};

// Get all accessible documents
const getDocuments = async (req, res, next) => {
    try {
        const filters = {
            ownerUserId: req.query.ownerUserId,
            limit: req.query.limit,
            offset: req.query.offset
        };

        const documents = await documentService.getDocuments(
            filters,
            req.user
        );

        return res.status(200).json({
            success: true,
            message: 'Documents retrieved successfully.',
            data: documents
        });
    } catch (error) {
        next(error);
    }
};

// Get document by ID
const getDocumentById = async (req, res, next) => {
    try {
        const document = await documentService.getDocumentById(
            req.params.id,
            req.user
        );

        return res.status(200).json({
            success: true,
            message: 'Document retrieved successfully.',
            data: document
        });
    } catch (error) {
        next(error);
    }
};

// Download document
const downloadDocument = async (req, res, next) => {
    try {
        const document = await documentService.getDocumentById(
            req.params.id,
            req.user
        );

        const filePath = getSafeDocumentPath(document.storage_path);
        const fileName = path.basename(document.file_name);

        try {
            await fs.promises.access(filePath, fs.constants.R_OK);
        } catch {
            const error = new Error('Document file not found on server.');
            error.statusCode = 404;
            throw error;
        }

        return res.download(filePath, fileName, (error) => {
            if (error && !res.headersSent) {
                next(error);
            }
        });
    } catch (error) {
        next(error);
    }
};

// Update document name
const updateDocument = async (req, res, next) => {
    try {
        const document = await documentService.updateDocument(
            req.params.id,
            req.body,
            req.user
        );

        await activityLogService.recordActivity({
            user_id: req.user.userId,
            action: 'document.updated',
            entity_type: 'document',
            entity_id: document.document_id,
            details: {
                document_name: document.document_name
            },
            ip_address: req.ip
        });

        return res.status(200).json({
            success: true,
            message: 'Document updated successfully.',
            data: document
        });
    } catch (error) {
        next(error);
    }
};

// Delete document
const deleteDocument = async (req, res, next) => {
    try {
        // Check ownership and path before deleting the database record
        const existingDocument = await documentService.getDocumentById(
            req.params.id,
            req.user
        );

        const filePath = getSafeDocumentPath(
            existingDocument.storage_path
        );

        const document = await documentService.deleteDocument(
            req.params.id,
            req.user
        );

        try {
            await fs.promises.unlink(filePath);
        } catch (fileError) {
            if (fileError.code !== 'ENOENT') {
                console.error('Document file deletion failed:', fileError);
            }
        }

        await activityLogService.recordActivity({
            user_id: req.user.userId,
            action: 'document.deleted',
            entity_type: 'document',
            entity_id: document.document_id,
            details: {
                document_name: document.document_name
            },
            ip_address: req.ip
        });

        return res.status(200).json({
            success: true,
            message: 'Document deleted successfully.'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    uploadDocument,
    getDocuments,
    getDocumentById,
    downloadDocument,
    updateDocument,
    deleteDocument
};

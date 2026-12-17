
const path = require('path');
const documentRepository = require('../repositories/documentRepository');

const MANAGER_ROLES = [
    'administrator',
    'business_owner',
    'manager'
];

const DOCUMENT_ACCESS_ROLES = [
    ...MANAGER_ROLES,
    'employee',
    'investor'
];

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPE = 'application/pdf';

const createDocumentError = (message, statusCode = 400) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

const canManageDocuments = (user) => {
    return user && MANAGER_ROLES.includes(user.role);
};

const isPositiveSafeInteger = (value) => {
    return Number.isSafeInteger(Number(value)) && Number(value) > 0;
};

const validateUser = (user) => {
    if (!user) {
        throw createDocumentError('Unauthorized access.', 401);
    }

    if (!DOCUMENT_ACCESS_ROLES.includes(user.role)) {
        throw createDocumentError(
            'You are not allowed to access documents.',
            403
        );
    }

    if (
        !isPositiveSafeInteger(user.userId) ||
        !isPositiveSafeInteger(user.businessId)
    ) {
        throw createDocumentError(
            'Invalid user or business information.',
            401
        );
    }
};

const validateDocumentName = (documentName) => {
    if (
        typeof documentName !== 'string' ||
        !documentName.trim() ||
        documentName.trim().length > 255
    ) {
        throw createDocumentError(
            'Document name is required and must not exceed 255 characters.'
        );
    }
};

const validateUploadedFile = (file) => {
    if (!file) {
        throw createDocumentError('PDF document file is required.');
    }

    const extension = path.extname(file.originalname || '').toLowerCase();

    if (
        extension !== '.pdf' ||
        file.mimetype !== ALLOWED_MIME_TYPE
    ) {
        throw createDocumentError('Only PDF files are allowed.');
    }

    if (
        !Number.isSafeInteger(file.size) ||
        file.size <= 0 ||
        file.size > MAX_FILE_SIZE
    ) {
        throw createDocumentError(
            'PDF file must be greater than zero and must not exceed 5 MB.'
        );
    }

    if (!file.filename || !file.path || !file.originalname) {
        throw createDocumentError(
            'Uploaded file information is invalid.'
        );
    }
};

const validateDocumentId = (documentId) => {
    if (!/^[1-9]\d*$/.test(String(documentId)) ||
        !Number.isSafeInteger(Number(documentId))) {
        throw createDocumentError('Invalid document ID.');
    }
};

const validateDocumentFilters = (filters, user) => {
    if (
        !filters ||
        typeof filters !== 'object' ||
        Array.isArray(filters)
    ) {
        throw createDocumentError('Invalid document filters.');
    }

    const allowedFilters = [
        'limit',
        'offset',
        'ownerUserId'
    ];

    const unknownFilters = Object.keys(filters).filter(
        key => !allowedFilters.includes(key)
    );

    if (unknownFilters.length > 0) {
        throw createDocumentError('Invalid document filter provided.');
    }

    if (
        !canManageDocuments(user) &&
        filters.ownerUserId !== undefined
    ) {
        throw createDocumentError(
            'You cannot filter documents by another user.',
            403
        );
    }

    if (
        filters.ownerUserId !== undefined &&
        !isPositiveSafeInteger(filters.ownerUserId)
    ) {
        throw createDocumentError('Invalid owner user ID.');
    }

    let limit = 50;
    let offset = 0;

    if (filters.limit !== undefined) {
        limit = Number(filters.limit);

        if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) {
            throw createDocumentError(
                'Limit must be a whole number between 1 and 100.'
            );
        }
    }

    if (filters.offset !== undefined) {
        offset = Number(filters.offset);

        if (!Number.isSafeInteger(offset) || offset < 0) {
            throw createDocumentError(
                'Offset must be a non-negative whole number.'
            );
        }
    }

    return {
        limit,
        offset,
        ...(filters.ownerUserId !== undefined
            ? { ownerUserId: Number(filters.ownerUserId) }
            : {})
    };
};

// Check whether user can access a specific document
const checkDocumentOwnership = (document, user) => {
    if (!document) {
        throw createDocumentError('Document not found.', 404);
    }

    if (
        !canManageDocuments(user) &&
        Number(document.owner_user_id) !== Number(user.userId)
    ) {
        throw createDocumentError(
            'You are not allowed to access this document.',
            403
        );
    }
};

// Upload document
const uploadDocument = async (documentData, file, user) => {
    validateUser(user);

    validateDocumentName(
        documentData && documentData.document_name
    );

    validateUploadedFile(file);

    const activeUser = await documentRepository.getActiveUserById(
        user.userId,
        user.businessId
    );

    if (!activeUser) {
        throw createDocumentError(
            'Active user not found in your business.',
            404
        );
    }

    const newDocument = {
        business_id: user.businessId,
        owner_user_id: user.userId,
        document_name: documentData.document_name.trim(),
        file_name: path.basename(file.originalname),
        storage_path: file.path,
        mime_type: ALLOWED_MIME_TYPE,
        file_size_bytes: file.size
    };

    return await documentRepository.createDocument(newDocument);
};

// Get documents
const getDocuments = async (filters = {}, user) => {
    validateUser(user);

    const documentFilters = validateDocumentFilters(filters, user);

    if (!canManageDocuments(user)) {
        documentFilters.ownerUserId = Number(user.userId);
    }

    return await documentRepository.getDocumentsByBusiness(
        user.businessId,
        documentFilters
    );
};

// Get document by ID
const getDocumentById = async (documentId, user) => {
    validateUser(user);
    validateDocumentId(documentId);

    const document = await documentRepository.getDocumentById(
        Number(documentId),
        user.businessId
    );

    checkDocumentOwnership(document, user);

    return document;
};

// Update document name
const updateDocument = async (documentId, updateData, user) => {
    validateUser(user);
    validateDocumentId(documentId);

    if (
        !updateData ||
        typeof updateData !== 'object' ||
        Array.isArray(updateData)
    ) {
        throw createDocumentError('Invalid document update data.');
    }

    const fields = Object.keys(updateData);

    if (fields.length !== 1 || !fields.includes('document_name')) {
        throw createDocumentError(
            'Only document_name can be updated.'
        );
    }

    validateDocumentName(updateData.document_name);

    const document = await documentRepository.getDocumentById(
        Number(documentId),
        user.businessId
    );

    checkDocumentOwnership(document, user);

    return await documentRepository.updateDocument(
        Number(documentId),
        user.businessId,
        {
            document_name: updateData.document_name.trim()
        }
    );
};

// Delete document
const deleteDocument = async (documentId, user) => {
    validateUser(user);
    validateDocumentId(documentId);

    const document = await documentRepository.getDocumentById(
        Number(documentId),
        user.businessId
    );

    checkDocumentOwnership(document, user);

    const deleted = await documentRepository.deleteDocument(
        Number(documentId),
        user.businessId
    );

    if (!deleted) {
        throw createDocumentError('Document not found.', 404);
    }

    return document;
};

module.exports = {
    uploadDocument,
    getDocuments,
    getDocumentById,
    updateDocument,
    deleteDocument
};

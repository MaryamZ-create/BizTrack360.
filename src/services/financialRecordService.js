
const financialRecordRepository = require('../repositories/financialRecordRepository');

const MANAGER_ROLES = [
    'administrator',
    'business_owner',
    'manager'
];

const VIEW_ROLES = [
    ...MANAGER_ROLES,
    'investor'
];

const ALLOWED_RECORD_TYPES = ['income', 'expense'];

const createError = (message, statusCode = 400) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

const validateUser = (user) => {
    if (!user) {
        throw createError('Unauthorized access.', 401);
    }

    if (!VIEW_ROLES.includes(user.role)) {
        throw createError('Access denied.', 403);
    }

    if (
        !Number.isSafeInteger(Number(user.userId)) ||
        Number(user.userId) <= 0 ||
        !Number.isSafeInteger(Number(user.businessId)) ||
        Number(user.businessId) <= 0
    ) {
        throw createError('Invalid user or business information.', 401);
    }
};

const canManage = (user) => MANAGER_ROLES.includes(user.role);
const canView = (user) => VIEW_ROLES.includes(user.role);

const validateDate = (date, fieldName) => {
    if (
        typeof date !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date)
    ) {
        throw createError(`${fieldName} must use YYYY-MM-DD format.`);
    }

    const parsedDate = new Date(`${date}T00:00:00Z`);

    if (
        Number.isNaN(parsedDate.getTime()) ||
        parsedDate.toISOString().slice(0, 10) !== date
    ) {
        throw createError(`Invalid ${fieldName}.`);
    }
};

const validateRecordId = (recordId) => {
    const id = Number(recordId);

    if (!Number.isSafeInteger(id) || id <= 0) {
        throw createError('Invalid financial record ID.');
    }

    return id;
};

const validateRecordData = (data, isUpdate = false) => {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        throw createError('Invalid financial record data.');
    }

    const allowedFields = [
        'record_type',
        'category',
        'amount',
        'currency',
        'description',
        'transaction_date'
    ];

    const fields = Object.keys(data);

    if (isUpdate && fields.length === 0) {
        throw createError('At least one field is required for update.');
    }

    const invalidFields = fields.filter(
        field => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        throw createError(`Invalid fields: ${invalidFields.join(', ')}`);
    }

    if (
        'record_type' in data &&
        !ALLOWED_RECORD_TYPES.includes(data.record_type)
    ) {
        throw createError('Record type must be income or expense.');
    }

    if ('category' in data) {
        if (
            typeof data.category !== 'string' ||
            !data.category.trim() ||
            data.category.trim().length > 100
        ) {
            throw createError(
                'Category is required and must not exceed 100 characters.'
            );
        }
    }

    if ('amount' in data) {
        const amount = data.amount;

        if (
            typeof amount !== 'number' ||
            !Number.isFinite(amount) ||
            amount < 0 ||
            amount > 999999999999.99 ||
            !/^\d+(\.\d{1,2})?$/.test(String(amount))
        ) {
            throw createError(
                'Amount must be a non-negative number with up to 2 decimal places.'
            );
        }
    }

    if ('currency' in data) {
        if (
            typeof data.currency !== 'string' ||
            !/^[A-Z]{3}$/.test(data.currency)
        ) {
            throw createError(
                'Currency must be a 3-letter uppercase code, such as PKR.'
            );
        }
    }

    if ('description' in data) {
        if (
            data.description !== null &&
            typeof data.description !== 'string'
        ) {
            throw createError('Description must be a string or null.');
        }
    }

    if ('transaction_date' in data) {
        validateDate(data.transaction_date, 'Transaction date');
    }
};

const validateFilters = (filters) => {
    if (!filters || typeof filters !== 'object' || Array.isArray(filters)) {
        throw createError('Invalid financial record filters.');
    }

    const allowedFilters = [
        'recordType',
        'category',
        'dateFrom',
        'dateTo',
        'limit',
        'offset'
    ];

    const invalidFilters = Object.keys(filters).filter(
        key => !allowedFilters.includes(key)
    );

    if (invalidFilters.length > 0) {
        throw createError(`Invalid filters: ${invalidFilters.join(', ')}`);
    }

    if (
        filters.recordType !== undefined &&
        !ALLOWED_RECORD_TYPES.includes(filters.recordType)
    ) {
        throw createError('Record type must be income or expense.');
    }

    if (filters.category !== undefined) {
        if (
            typeof filters.category !== 'string' ||
            !filters.category.trim() ||
            filters.category.trim().length > 100
        ) {
            throw createError('Invalid category filter.');
        }
    }

    if (filters.dateFrom !== undefined) {
        validateDate(filters.dateFrom, 'Start date');
    }

    if (filters.dateTo !== undefined) {
        validateDate(filters.dateTo, 'End date');
    }

    if (
        filters.dateFrom !== undefined &&
        filters.dateTo !== undefined &&
        filters.dateFrom > filters.dateTo
    ) {
        throw createError('Start date cannot be after end date.');
    }

    const validated = { ...filters };

    if (filters.limit !== undefined) {
        const limit = Number(filters.limit);

        if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) {
            throw createError('Limit must be between 1 and 100.');
        }

        validated.limit = limit;
    }

    if (filters.offset !== undefined) {
        const offset = Number(filters.offset);

        if (!Number.isSafeInteger(offset) || offset < 0) {
            throw createError('Offset must be a non-negative integer.');
        }

        validated.offset = offset;
    }

    return validated;
};

// Create financial record
const createFinancialRecord = async (recordData, user) => {
    validateUser(user);

    if (!canManage(user)) {
        throw createError(
            'You are not allowed to create financial records.',
            403
        );
    }

    validateRecordData(recordData);

    const requiredFields = [
        'record_type',
        'category',
        'amount',
        'transaction_date'
    ];

    for (const field of requiredFields) {
        if (
            recordData[field] === undefined ||
            recordData[field] === null
        ) {
            throw createError(`${field} is required.`);
        }
    }

    const activeUser = await financialRecordRepository.getActiveUserById(
        Number(user.userId),
        Number(user.businessId)
    );

    if (!activeUser) {
        throw createError('Active user not found in your business.', 404);
    }

    const newRecord = {
        business_id: Number(user.businessId),
        recorded_by_user_id: Number(user.userId),
        record_type: recordData.record_type,
        category: recordData.category.trim(),
        amount: recordData.amount,
        currency: recordData.currency === undefined
            ? 'PKR'
            : recordData.currency,
        description: recordData.description ?? null,
        transaction_date: recordData.transaction_date
    };

    return financialRecordRepository.createFinancialRecord(newRecord);
};

// Get financial records
const getFinancialRecords = async (filters = {}, user) => {
    validateUser(user);

    if (!canView(user)) {
        throw createError(
            'You are not allowed to view financial records.',
            403
        );
    }

    const validatedFilters = validateFilters(filters);

    return financialRecordRepository.getFinancialRecordsByBusiness(
        Number(user.businessId),
        validatedFilters
    );
};

// Get one financial record
const getFinancialRecordById = async (recordId, user) => {
    validateUser(user);

    if (!canView(user)) {
        throw createError(
            'You are not allowed to view financial records.',
            403
        );
    }

    const id = validateRecordId(recordId);

    const record = await financialRecordRepository.getFinancialRecordById(
        id,
        Number(user.businessId)
    );

    if (!record) {
        throw createError('Financial record not found.', 404);
    }

    return record;
};

// Update financial record
const updateFinancialRecord = async (recordId, updateData, user) => {
    validateUser(user);

    if (!canManage(user)) {
        throw createError(
            'You are not allowed to update financial records.',
            403
        );
    }

    const id = validateRecordId(recordId);

    validateRecordData(updateData, true);

    const existingRecord =
        await financialRecordRepository.getFinancialRecordById(
            id,
            Number(user.businessId)
        );

    if (!existingRecord) {
        throw createError('Financial record not found.', 404);
    }

    const safeUpdateData = { ...updateData };

    if (safeUpdateData.category !== undefined) {
        safeUpdateData.category = safeUpdateData.category.trim();
    }

    return financialRecordRepository.updateFinancialRecord(
        id,
        Number(user.businessId),
        safeUpdateData
    );
};

// Delete financial record
const deleteFinancialRecord = async (recordId, user) => {
    validateUser(user);

    if (!canManage(user)) {
        throw createError(
            'You are not allowed to delete financial records.',
            403
        );
    }

    const id = validateRecordId(recordId);

    const deleted = await financialRecordRepository.deleteFinancialRecord(
        id,
        Number(user.businessId)
    );

    if (!deleted) {
        throw createError('Financial record not found.', 404);
    }

    return true;
};

module.exports = {
    createFinancialRecord,
    getFinancialRecords,
    getFinancialRecordById,
    updateFinancialRecord,
    deleteFinancialRecord
};

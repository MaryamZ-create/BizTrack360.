
const kpiRepository = require('../repositories/kpiRepository');

const MANAGER_ROLES = [
    'administrator',
    'business_owner',
    'manager'
];

const VIEW_ROLES = [
    ...MANAGER_ROLES,
    'employee',
    'investor'
];

const ALLOWED_FIELDS = [
    'kpi_name',
    'description',
    'target_value',
    'actual_value',
    'score',
    'evaluation_date',
    'user_id',
    'task_id'
];

const createKPIError = (message, statusCode = 400) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

const canManageKPIs = (user) =>
    user && MANAGER_ROLES.includes(user.role);

const validateUser = (user) => {
    if (!user) {
        throw createKPIError('Unauthorized access.', 401);
    }

    if (!VIEW_ROLES.includes(user.role)) {
        throw createKPIError('Access denied.', 403);
    }

    if (
        !Number.isSafeInteger(Number(user.userId)) ||
        Number(user.userId) <= 0 ||
        !Number.isSafeInteger(Number(user.businessId)) ||
        Number(user.businessId) <= 0
    ) {
        throw createKPIError('Invalid user or business information.', 401);
    }
};

const validatePositiveId = (value, fieldName) => {
    const id = Number(value);

    if (!Number.isSafeInteger(id) || id <= 0) {
        throw createKPIError(`Invalid ${fieldName}.`);
    }

    return id;
};

const validateDate = (date, fieldName = 'Evaluation date') => {
    if (
        typeof date !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date)
    ) {
        throw createKPIError(`${fieldName} must use YYYY-MM-DD format.`);
    }

    const parsedDate = new Date(`${date}T00:00:00Z`);

    if (
        Number.isNaN(parsedDate.getTime()) ||
        parsedDate.toISOString().slice(0, 10) !== date
    ) {
        throw createKPIError(`Invalid ${fieldName.toLowerCase()}.`);
    }
};

const validateKPIData = (data, isUpdate = false) => {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        throw createKPIError('Invalid KPI data.');
    }

    const fields = Object.keys(data);

    if (isUpdate && fields.length === 0) {
        throw createKPIError('At least one field is required for update.');
    }

    const invalidFields = fields.filter(
        field => !ALLOWED_FIELDS.includes(field)
    );

    if (invalidFields.length > 0) {
        throw createKPIError(
            `Invalid KPI fields: ${invalidFields.join(', ')}`
        );
    }

    if ('user_id' in data) {
        validatePositiveId(data.user_id, 'user ID');
    }

    if ('task_id' in data && data.task_id !== null) {
        validatePositiveId(data.task_id, 'task ID');
    }

    if ('kpi_name' in data) {
        if (
            typeof data.kpi_name !== 'string' ||
            !data.kpi_name.trim() ||
            data.kpi_name.trim().length > 160
        ) {
            throw createKPIError(
                'KPI name is required and must not exceed 160 characters.'
            );
        }
    }

    if ('description' in data && data.description !== null) {
        if (typeof data.description !== 'string') {
            throw createKPIError('Description must be a string.');
        }
    }

    for (const field of ['target_value', 'actual_value', 'score']) {
        if (!(field in data) || data[field] === null) {
            continue;
        }

        const value = data[field];

        if (
            typeof value !== 'number' ||
            !Number.isFinite(value) ||
            value < 0 ||
            !/^\d+(\.\d{1,2})?$/.test(String(value))
        ) {
            throw createKPIError(
                `${field} must be a non-negative number with up to 2 decimal places.`
            );
        }

        if (
            ['target_value', 'actual_value'].includes(field) &&
            value > 9999999999.99
        ) {
            throw createKPIError(`${field} exceeds the allowed value.`);
        }

        if (field === 'score' && value > 100) {
            throw createKPIError('Score must be between 0 and 100.');
        }
    }

    if ('evaluation_date' in data) {
        validateDate(data.evaluation_date);
    }
};

const validateFilters = (filters) => {
    if (!filters || typeof filters !== 'object' || Array.isArray(filters)) {
        throw createKPIError('Invalid KPI filters.');
    }

    const allowedFilters = [
        'userId',
        'taskId',
        'evaluationDate',
        'limit',
        'offset'
    ];

    const invalidFilters = Object.keys(filters).filter(
        field => !allowedFilters.includes(field)
    );

    if (invalidFilters.length > 0) {
        throw createKPIError(
            `Invalid KPI filters: ${invalidFilters.join(', ')}`
        );
    }

    const safeFilters = {};

    if (filters.userId !== undefined) {
        safeFilters.userId = validatePositiveId(
            filters.userId,
            'user ID filter'
        );
    }

    if (filters.taskId !== undefined) {
        safeFilters.taskId = validatePositiveId(
            filters.taskId,
            'task ID filter'
        );
    }

    if (filters.evaluationDate !== undefined) {
        validateDate(filters.evaluationDate);
        safeFilters.evaluationDate = filters.evaluationDate;
    }

    if (filters.limit !== undefined) {
        const limit = Number(filters.limit);

        if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) {
            throw createKPIError('Limit must be between 1 and 100.');
        }

        safeFilters.limit = limit;
    }

    if (filters.offset !== undefined) {
        const offset = Number(filters.offset);

        if (!Number.isSafeInteger(offset) || offset < 0) {
            throw createKPIError(
                'Offset must be a non-negative safe integer.'
            );
        }

        safeFilters.offset = offset;
    }

    return safeFilters;
};

// Create KPI
const createKPI = async (kpiData, user) => {
    validateUser(user);

    if (!canManageKPIs(user)) {
        throw createKPIError('You are not allowed to create KPIs.', 403);
    }

    validateKPIData(kpiData);

    if (!kpiData.kpi_name || !kpiData.evaluation_date) {
        throw createKPIError(
            'KPI name and evaluation date are required.'
        );
    }

    const targetUserId = kpiData.user_id !== undefined
        ? Number(kpiData.user_id)
        : Number(user.userId);

    const targetUser = await kpiRepository.getActiveUserById(
        targetUserId,
        Number(user.businessId)
    );

    if (!targetUser) {
        throw createKPIError(
            'User not found in your business or user is inactive.',
            404
        );
    }

    const taskId = kpiData.task_id === undefined ||
        kpiData.task_id === null
        ? null
        : Number(kpiData.task_id);

    if (taskId !== null) {
        const task = await kpiRepository.getTaskById(
            taskId,
            Number(user.businessId)
        );

        if (!task) {
            throw createKPIError('Task not found in your business.', 404);
        }
    }

    return kpiRepository.createKPI({
        business_id: Number(user.businessId),
        user_id: targetUserId,
        task_id: taskId,
        kpi_name: kpiData.kpi_name.trim(),
        description: kpiData.description ?? null,
        target_value: kpiData.target_value ?? null,
        actual_value: kpiData.actual_value ?? null,
        score: kpiData.score ?? null,
        evaluation_date: kpiData.evaluation_date
    });
};

// Get KPIs
const getKPIs = async (filters = {}, user) => {
    validateUser(user);

    const safeFilters = validateFilters(filters);

    if (canManageKPIs(user)) {
        return kpiRepository.getKPIsByBusiness(
            Number(user.businessId),
            safeFilters
        );
    }

    return kpiRepository.getKPIsByUser(
        Number(user.userId),
        Number(user.businessId)
    );
};

// Get KPI by ID
const getKPIById = async (kpiId, user) => {
    validateUser(user);

    const id = validatePositiveId(kpiId, 'KPI ID');

    const kpi = await kpiRepository.getKPIById(
        id,
        Number(user.businessId)
    );

    if (!kpi) {
        throw createKPIError('KPI not found.', 404);
    }

    if (
        !canManageKPIs(user) &&
        Number(kpi.user_id) !== Number(user.userId)
    ) {
        throw createKPIError(
            'You are not allowed to view this KPI.',
            403
        );
    }

    return kpi;
};

// Update KPI
const updateKPI = async (kpiId, updateData, user) => {
    validateUser(user);

    if (!canManageKPIs(user)) {
        throw createKPIError('You are not allowed to update KPIs.', 403);
    }

    const id = validatePositiveId(kpiId, 'KPI ID');

    validateKPIData(updateData, true);

    if ('user_id' in updateData || 'task_id' in updateData) {
        throw createKPIError(
            'user_id and task_id cannot be changed during KPI update.'
        );
    }

    const existingKPI = await kpiRepository.getKPIById(
        id,
        Number(user.businessId)
    );

    if (!existingKPI) {
        throw createKPIError('KPI not found.', 404);
    }

    return kpiRepository.updateKPI(
        id,
        Number(user.businessId),
        updateData
    );
};

// Delete KPI
const deleteKPI = async (kpiId, user) => {
    validateUser(user);

    if (!canManageKPIs(user)) {
        throw createKPIError('You are not allowed to delete KPIs.', 403);
    }

    const id = validatePositiveId(kpiId, 'KPI ID');

    const existingKPI = await kpiRepository.getKPIById(
        id,
        Number(user.businessId)
    );

    if (!existingKPI) {
        throw createKPIError('KPI not found.', 404);
    }

    await kpiRepository.deleteKPI(id, Number(user.businessId));
    return existingKPI;
};

module.exports = {
    createKPI,
    getKPIs,
    getKPIById,
    updateKPI,
    deleteKPI
};

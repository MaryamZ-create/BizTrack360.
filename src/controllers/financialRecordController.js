
const financialRecordService = require('../services/financialRecordService');
const activityLogService = require('../services/activityLogService');

// Create financial record
const createFinancialRecord = async (req, res, next) => {
    try {
        const record = await financialRecordService.createFinancialRecord(
            req.body,
            req.user
        );

        await activityLogService.recordActivity({
            user_id: req.user.userId,
            action: 'financial_record.created',
            entity_type: 'financial_record',
            entity_id: record.financial_record_id,
            details: {
                record_type: record.record_type,
                category: record.category,
                amount: record.amount,
                currency: record.currency
            },
            ip_address: req.ip
        });

        return res.status(201).json({
            success: true,
            message: 'Financial record created successfully.',
            data: record
        });
    } catch (error) {
        next(error);
    }
};

// Get all financial records
const getFinancialRecords = async (req, res, next) => {
    try {
        const filters = {
            recordType: req.query.recordType,
            category: req.query.category,
            dateFrom: req.query.dateFrom,
            dateTo: req.query.dateTo,
            limit: req.query.limit !== undefined
                ? Number(req.query.limit)
                : undefined,
            offset: req.query.offset !== undefined
                ? Number(req.query.offset)
                : undefined
        };

        const records = await financialRecordService.getFinancialRecords(
            filters,
            req.user
        );

        return res.status(200).json({
            success: true,
            message: 'Financial records retrieved successfully.',
            data: records
        });
    } catch (error) {
        next(error);
    }
};

// Get financial record by ID
const getFinancialRecordById = async (req, res, next) => {
    try {
        const record = await financialRecordService.getFinancialRecordById(
            req.params.id,
            req.user
        );

        return res.status(200).json({
            success: true,
            message: 'Financial record retrieved successfully.',
            data: record
        });
    } catch (error) {
        next(error);
    }
};

// Update financial record
const updateFinancialRecord = async (req, res, next) => {
    try {
        const record = await financialRecordService.updateFinancialRecord(
            req.params.id,
            req.body,
            req.user
        );

        await activityLogService.recordActivity({
            user_id: req.user.userId,
            action: 'financial_record.updated',
            entity_type: 'financial_record',
            entity_id: record.financial_record_id,
            details: {
                updated_fields: Object.keys(req.body || {})
            },
            ip_address: req.ip
        });

        return res.status(200).json({
            success: true,
            message: 'Financial record updated successfully.',
            data: record
        });
    } catch (error) {
        next(error);
    }
};

// Delete financial record
const deleteFinancialRecord = async (req, res, next) => {
    try {
        await financialRecordService.deleteFinancialRecord(
            req.params.id,
            req.user
        );

        await activityLogService.recordActivity({
            user_id: req.user.userId,
            action: 'financial_record.deleted',
            entity_type: 'financial_record',
            entity_id: Number(req.params.id),
            ip_address: req.ip
        });

        return res.status(200).json({
            success: true,
            message: 'Financial record deleted successfully.'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createFinancialRecord,
    getFinancialRecords,
    getFinancialRecordById,
    updateFinancialRecord,
    deleteFinancialRecord
};

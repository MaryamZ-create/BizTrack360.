
const kpiService = require('../services/kpiService');
const activityLogService = require('../services/activityLogService');

// Create KPI
const createKPI = async (req, res, next) => {
    try {
        const kpi = await kpiService.createKPI(req.body, req.user);

        await activityLogService.recordActivity({
            user_id: req.user.userId,
            action: 'kpi.created',
            entity_type: 'kpi',
            entity_id: kpi.kpi_id,
            details: {
                kpi_name: kpi.kpi_name,
                user_id: kpi.user_id
            },
            ip_address: req.ip
        });

        return res.status(201).json({
            success: true,
            message: 'KPI created successfully.',
            data: kpi
        });
    } catch (error) {
        next(error);
    }
};

// Get all KPIs
const getKPIs = async (req, res, next) => {
    try {
        const filters = {
            userId: req.query.userId,
            taskId: req.query.taskId,
            evaluationDate: req.query.evaluationDate,
            limit: req.query.limit,
            offset: req.query.offset
        };

        const kpis = await kpiService.getKPIs(filters, req.user);

        return res.status(200).json({
            success: true,
            message: 'KPIs retrieved successfully.',
            data: kpis
        });
    } catch (error) {
        next(error);
    }
};

// Get KPI by ID
const getKPIById = async (req, res, next) => {
    try {
        const kpi = await kpiService.getKPIById(
            req.params.id,
            req.user
        );

        return res.status(200).json({
            success: true,
            message: 'KPI retrieved successfully.',
            data: kpi
        });
    } catch (error) {
        next(error);
    }
};

// Update KPI
const updateKPI = async (req, res, next) => {
    try {
        const kpi = await kpiService.updateKPI(
            req.params.id,
            req.body,
            req.user
        );

        await activityLogService.recordActivity({
            user_id: req.user.userId,
            action: 'kpi.updated',
            entity_type: 'kpi',
            entity_id: kpi.kpi_id,
            details: {
                updated_fields: Object.keys(req.body || {})
            },
            ip_address: req.ip
        });

        return res.status(200).json({
            success: true,
            message: 'KPI updated successfully.',
            data: kpi
        });
    } catch (error) {
        next(error);
    }
};

// Delete KPI
const deleteKPI = async (req, res, next) => {
    try {
        const kpi = await kpiService.deleteKPI(req.params.id, req.user);

        await activityLogService.recordActivity({
            user_id: req.user.userId,
            action: 'kpi.deleted',
            entity_type: 'kpi',
            entity_id: kpi.kpi_id,
            details: { kpi_name: kpi.kpi_name },
            ip_address: req.ip
        });

        return res.status(200).json({
            success: true,
            message: 'KPI deleted successfully.',
            data: kpi
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createKPI,
    getKPIs,
    getKPIById,
    updateKPI,
    deleteKPI
};

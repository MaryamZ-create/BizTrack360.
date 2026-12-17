const repo = require('./src/repositories/taskRepository');
const { db } = require('./src/config/db');

(async () => {
    let taskId;

    try {
        const title = `WEEK2 CRUD TEST ${Date.now()}`;

        const created = await repo.createTask({
            business_id: 1,
            created_by_user_id: 1,
            assigned_to_user_id: 2,
            title,
            status: 'pending',
            priority: 'low',
            progress_percent: 0
        });

        taskId = created.task_id;
        console.log('CREATE: PASS');

        const found = await repo.getTaskById(taskId, 1);
        console.log('READ:', found?.title === title ? 'PASS' : 'FAIL');

        const updated = await repo.updateTask(taskId, 1, {
            status: 'in_progress',
            progress_percent: 25
        });
        console.log('UPDATE:', updated?.progress_percent === 25 ? 'PASS' : 'FAIL');

        const tasks = await repo.getTasksByBusiness(1);
        console.log('READ ALL:', tasks.some(t => t.task_id === taskId) ? 'PASS' : 'FAIL');

        const employee = await repo.getEmployeeById(2, 1);
        console.log('EMPLOYEE VALIDATION:', employee ? 'PASS' : 'FAIL');

    } catch (error) {
        console.log('TEST ERROR:', error);
    } finally {
        if (taskId) {
            await db.execute('DELETE FROM tasks WHERE task_id = ?', [taskId]);
            console.log('TEMPORARY TEST RECORD CLEANED');
        }
        await db.end();
    }
})();

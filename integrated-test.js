const { db } = require('./src/config/db');
const task = require('./src/repositories/taskRepository');
const kpi = require('./src/repositories/kpiRepository');
const financial = require('./src/repositories/financialRecordRepository');
const document = require('./src/repositories/documentRepository');

(async () => {
  const results = [];
  const start = Date.now();

  try {
    const checks = [
      ['Task business query', () => task.getTasksByBusiness(1)],
      ['KPI business query', () => kpi.getKPIsByBusiness(1)],
      ['Financial records query', () => financial.getFinancialRecordsByBusiness(1)],
      ['Documents business query', () => document.getDocumentsByBusiness(1)]
    ];

    for (const [name, fn] of checks) {
      const t = Date.now();
      try {
        await fn();
        results.push({ name, status: 'PASS', ms: Date.now() - t });
      } catch (e) {
        results.push({ name, status: 'FAIL', error: e.message });
      }
    }

    console.log('\n===== INTEGRATED WORKFLOW RESULTS =====');
    results.forEach(r => console.log(r));
    console.log('\nTotal execution time:', Date.now() - start, 'ms');
    console.log('Passed:', results.filter(r => r.status === 'PASS').length);
    console.log('Failed:', results.filter(r => r.status === 'FAIL').length);
  } catch (e) {
    console.error('TEST ERROR:', e.message);
  } finally {
    await db.end();
  }
})();


const { db } = require('./src/config/db');
const task = require('./src/repositories/taskRepository');
const kpi = require('./src/repositories/kpiRepository');
const financial = require('./src/repositories/financialRecordRepository');
const document = require('./src/repositories/documentRepository');

(async () => {
  const tests = [
    ['Tasks', () => task.getTasksByBusiness(1)],
    ['KPIs', () => kpi.getKPIsByBusiness(1)],
    ['Financial Records', () => financial.getFinancialRecordsByBusiness(1)],
    ['Documents', () => document.getDocumentsByBusiness(1)]
  ];

  try {
    console.log('===== PERFORMANCE TEST: 20 ROUNDS =====');
    for (const [name, fn] of tests) {
      const times = [];
      for (let i = 0; i < 20; i++) {
        const start = process.hrtime.bigint();
        await fn();
        times.push(Number(process.hrtime.bigint() - start) / 1e6);
      }
      const avg = times.reduce((a, b) => a + b, 0) / times.length;
      console.log(`${name}: 20/20 PASS | Average: ${avg.toFixed(2)} ms`);
    }
  } catch (e) {
    console.error('PERFORMANCE TEST FAILED:', e.message);
  } finally {
    await db.end();
  }
})();

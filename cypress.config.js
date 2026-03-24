const { defineConfig } = require('cypress');
const fs = require('fs');
const path = require('path');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    setupNodeEvents(on, config) {
      // Setup report generation task
      on('task', {
        saveObservabilityReport(reportData) {
          const reportDir = path.join(__dirname, 'reports');
          if (!fs.existsSync(reportDir)) {
            fs.mkdirSync(reportDir, { recursive: true });
          }
          
          let reportPath = path.join(reportDir, 'observability-report.json');
          
          // Depending on `runs=3` flakiness analysis, we might append or overwrite
          let existingData = [];
          if (fs.existsSync(reportPath)) {
             try {
                 existingData = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
             } catch(e) { /* ignore */ }
          }
          
          if(!Array.isArray(existingData)) {
              existingData = [existingData];
          }
          existingData.push(reportData);
          
          fs.writeFileSync(reportPath, JSON.stringify(existingData, null, 2));
          return null;
        },
        clearReport() {
          const reportPath = path.join(__dirname, 'reports', 'observability-report.json');
          if (fs.existsSync(reportPath)) {
            fs.unlinkSync(reportPath);
          }
          return null;
        }
      });
      return config;
    },
    env: {
        runs: process.env.CYPRESS_RUNS || 1 // Support multiple runs via env map
    }
  },
});

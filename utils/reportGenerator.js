const fs = require('fs');
const path = require('path');

const reportPath = path.join(__dirname, '..', 'reports', 'observability-report.json');
const dashboardDataPath = path.join(__dirname, '..', 'dashboard', 'data.js');
const flakyReportPath = path.join(__dirname, '..', 'observability', 'data', 'flaky-analysis.json');

if (!fs.existsSync(reportPath)) {
    console.error("❌ No observability-report.json found.");
    process.exit(1);
}

const runs = JSON.parse(fs.readFileSync(reportPath, 'utf8'));

// Aggregate Data
let stepAggregation = {};
let networkAggregation = {};
let uiAggregation = {};
let totalRuns = runs.length;

runs.forEach((run, i) => {
    // Process Steps
    run.steps.forEach(step => {
        if (!stepAggregation[step.name]) stepAggregation[step.name] = { passes: 0, fails: 0, durations: [] };
        if (step.status === 'passed') {
            stepAggregation[step.name].passes++;
            stepAggregation[step.name].durations.push(step.duration);
        } else {
            stepAggregation[step.name].fails++;
        }
    });

    // Process APIs
    run.network.forEach(net => {
        let key = `${net.method} ${net.url.split('?')[0]}`;
        if (!networkAggregation[key]) networkAggregation[key] = { durations: [], fails: 0 };
        networkAggregation[key].durations.push(net.duration);
        if (net.failed) networkAggregation[key].fails++;
    });
});

// Calculate Averages and Flakiness
let stepResults = Object.keys(stepAggregation).map(name => {
    const data = stepAggregation[name];
    const avgDuration = data.durations.length ? Math.round(data.durations.reduce((a,b)=>a+b,0)/data.durations.length) : 0;
    const stability = Math.round((data.passes / totalRuns) * 100);
    return { name, avgDuration, stability, passes: data.passes, fails: data.fails };
});

let networkResults = Object.keys(networkAggregation).map(key => {
    const data = networkAggregation[key];
    const avgDuration = data.durations.length ? Math.round(data.durations.reduce((a,b)=>a+b,0)/data.durations.length) : 0;
    return { endpoint: key, avgDuration, fails: data.fails };
});

const dashboardObject = {
    totalRuns: totalRuns,
    lastRun: runs[runs.length - 1], // Just take the last run for timeline
    steps: stepResults,
    network: networkResults
};

// Write Dashboard data file
if (!fs.existsSync(path.dirname(dashboardDataPath))) {
    fs.mkdirSync(path.dirname(dashboardDataPath), { recursive: true });
}
fs.writeFileSync(dashboardDataPath, `const OBSERVABILITY_DATA = ${JSON.stringify(dashboardObject, null, 2)};`);

// Write Flaky Analysis raw JSON
const flakyDir = path.dirname(flakyReportPath);
if(!fs.existsSync(flakyDir)) fs.mkdirSync(flakyDir, { recursive: true });
fs.writeFileSync(flakyReportPath, JSON.stringify(stepResults, null, 2));

console.log('✅ Observability Report Generated Successfully!');
console.log('📊 Dashboard Data created: dashboard/data.js');
console.log('You can now open the dashboard!');

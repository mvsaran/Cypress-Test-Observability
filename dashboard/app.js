document.addEventListener('DOMContentLoaded', () => {
    if (typeof OBSERVABILITY_DATA === 'undefined') {
        document.body.innerHTML = '<h2 style="color:red; text-align:center;">Error: Data not loaded. Please run "npm run observability:report" first.</h2>';
        return;
    }

    const { steps, network, lastRun } = OBSERVABILITY_DATA;

    // 1. Render Flakiness
    const flakinessContainer = document.getElementById('flakiness-list');
    steps.forEach(step => {
        let stabilityClass = 'success';
        let icon = '✅';
        if (step.stability < 100) { stabilityClass = 'warning'; icon = '⚠️'; }
        if (step.stability < 50) { stabilityClass = 'error'; icon = '❌'; }
        
        flakinessContainer.innerHTML += `
            <div class="item">
                <span>${step.name}</span>
                <span class="${stabilityClass}">${step.stability}% stable ${icon}</span>
            </div>
        `;
    });

    // 2. Render Network Bottlenecks
    const networkContainer = document.getElementById('network-list');
    network.forEach(net => {
        let warning = '';
        if (net.avgDuration > 1000) warning = '<span class="warning">⚠️ slow</span>';
        if (net.fails > 0) warning += ' <span class="error">❌ failed</span>';
        networkContainer.innerHTML += `
            <div class="item">
                <span>${net.endpoint}</span>
                <span>${net.avgDuration}ms ${warning}</span>
            </div>
        `;
    });

    // 3. Render Steps Aggregate
    const stepsContainer = document.getElementById('steps-list');
    steps.forEach(step => {
        let warning = step.avgDuration > 2000 ? '<span class="warning">⚠️ slow</span>' : '';
        stepsContainer.innerHTML += `
            <div class="step-card">
                <strong>${step.name}</strong>
                <div>${step.avgDuration}ms ${warning}</div>
            </div>
        `;
    });

    // 4. Render Timeline (Latest Run)
    const timelineContainer = document.getElementById('timeline-container');
    let totalTime = lastRun.totalTime || 1;
    let timelineHTML = '<div class="timeline-bar">';
    
    lastRun.steps.forEach(step => {
        if (!step.duration) return;
        let percentage = (step.duration / totalTime) * 100;
        let className = `color-${step.name.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
        
        timelineHTML += `
            <div class="timeline-segment ${className}" style="width: ${percentage}%" title="${step.name}: ${step.duration}ms">
                ${step.name}
            </div>
        `;
    });
    timelineHTML += '</div>';
    timelineContainer.innerHTML = timelineHTML;

    // 5. Render UI Metrics
    const uiMetricsContainer = document.getElementById('ui-metrics-list');
    if(lastRun.uiMetrics && lastRun.uiMetrics.length) {
        lastRun.uiMetrics.forEach(ui => {
            let metricClass = ui.duration > 2000 ? 'warning' : 'success';
            let warningIcon = ui.duration > 2000 ? '⚠️' : '';
            uiMetricsContainer.innerHTML += `
                <div class="item">
                    <span>${ui.selector} (${ui.metric})</span>
                    <span class="${metricClass}">${ui.duration}ms ${warningIcon}</span>
                </div>
            `;
        });
    } else {
        uiMetricsContainer.innerHTML = '<i>No UI metrics recorded in last run.</i>';
    }
});

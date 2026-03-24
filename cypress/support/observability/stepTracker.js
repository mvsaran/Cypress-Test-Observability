Cypress.Commands.add('startStep', (stepName) => {
    cy.log(`--- Start Step: ${stepName} ---`);
    if(window.observabilityData) {
        window.observabilityData.steps.push({
            name: stepName,
            startTime: Date.now(),
            endTime: null,
            duration: null,
            status: 'started'
        });
    }
});

Cypress.Commands.add('endStep', (stepName) => {
    cy.log(`--- End Step: ${stepName} ---`);
    if(window.observabilityData) {
        const step = window.observabilityData.steps.find(s => s.name === stepName && s.status === 'started');
        if(step) {
            step.endTime = Date.now();
            step.duration = step.endTime - step.startTime;
            step.status = 'passed';
        }
    }
});

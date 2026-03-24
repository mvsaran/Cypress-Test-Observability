Cypress.Commands.add('measureElementVisibleTime', (selector) => {
    const start = Date.now();
    return cy.get(selector, { timeout: 15000, log: false }).should('be.visible').then(() => {
        const duration = Date.now() - start;
        if(window.observabilityData) {
            window.observabilityData.uiMetrics.push({
                selector,
                metric: 'visible',
                duration
            });
        }
        return duration;
    });
});

Cypress.Commands.add('measureClickableTime', (selector) => {
    const start = Date.now();
    // Simplified assumption for clickable: visible and not disabled
    return cy.get(selector, { timeout: 15000, log: false }).should('be.visible').and('not.be.disabled').then(() => {
        const duration = Date.now() - start;
        if(window.observabilityData) {
            window.observabilityData.uiMetrics.push({
                selector,
                metric: 'clickable',
                duration
            });
        }
        return duration;
    });
});

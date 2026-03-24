beforeEach(() => {
    cy.intercept('*', (req) => {
        const startTime = Date.now();
        const url = req.url;
        
        req.on('response', (res) => {
            const endTime = Date.now();
            const duration = endTime - startTime;
            
            // Filter only interesting api requests (optional, but good practice)
            if(url.includes('/api/')) {
                if(window.observabilityData) {
                    window.observabilityData.network.push({
                        url: url,
                        method: req.method,
                        status: res.statusCode,
                        startTime: startTime,
                        endTime: endTime,
                        duration: duration,
                        failed: res.statusCode >= 400
                    });
                }
            }
        });
    });
});

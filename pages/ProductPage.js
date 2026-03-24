class ProductPage {
    selectFirstProduct() {
        // Measure UI readiness
        cy.measureClickableTime('[data-testid=product]:first');
        cy.get('[data-testid=product]').first().click();
    }
}
export default new ProductPage();

class CheckoutPage {
    checkout() {
        cy.measureClickableTime('[data-testid=checkout]');
        cy.get('[data-testid=checkout]').click();
    }
}
export default new CheckoutPage();

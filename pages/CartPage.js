class CartPage {
    addToCart() {
        cy.measureClickableTime('[data-testid=add-cart]');
        cy.get('[data-testid=add-cart]').click();
    }
}
export default new CartPage();

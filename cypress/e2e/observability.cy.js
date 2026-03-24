import HomePage from '../../pages/HomePage';
import ProductPage from '../../pages/ProductPage';
import CartPage from '../../pages/CartPage';
import CheckoutPage from '../../pages/CheckoutPage';

describe('Checkout Observability', () => {

    it('tracks journey', () => {
        cy.startStep("Visit");
        HomePage.visit();
        cy.endStep("Visit");

        cy.startStep("Search");
        HomePage.search('Shoes');
        cy.endStep("Search");

        cy.startStep("Product");
        ProductPage.selectFirstProduct();
        cy.endStep("Product");

        cy.startStep("Cart");
        CartPage.addToCart();
        cy.endStep("Cart");

        cy.startStep("Checkout");
        CheckoutPage.checkout();
        // Wait for result
        cy.get('#result-message').should('be.visible');
        cy.endStep("Checkout");
    });

});

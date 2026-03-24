class HomePage {
    visit() {
        cy.visit('/');
    }
    search(query) {
        cy.get('[data-testid=search]').type(`${query}{enter}`);
    }
}
export default new HomePage();

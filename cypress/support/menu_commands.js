const { selectorTopMenu } = require('./selectors/topMenuSelectors');

Cypress.Commands.add('openSignup', () => {
  cy.openHome();
  cy.get(selectorTopMenu.signup()).should('be.visible').click();
  cy.get('.signup-form').contains('h2', selectorTopMenu.LABELS.SIGNUP_H2);
});

Cypress.Commands.add('openLogin', () => {
  cy.openHome();
  cy.get(selectorTopMenu.login()).should('be.visible').click();
  cy.get('.login-form').contains('h2', selectorTopMenu.LABELS.LOGIN_H2);
});

Cypress.Commands.add('logout', () => {
  cy.get(selectorTopMenu.logout()).should('be.visible').click();
});

Cypress.Commands.add('openContactUs', () => {
  cy.openHome();
  cy.get(selectorTopMenu.contactUs()).should('be.visible').click();
  cy.get('.contact-form').contains('h2', selectorTopMenu.LABELS.CONTACT_US_H2);      
});

Cypress.Commands.add('openProducts', () => {
  cy.openHome();
  cy.get(selectorTopMenu.products()).should('be.visible').click();
  cy.get('.title.text-center').contains('h2', selectorTopMenu.LABELS.PRODUCTS_H2);
});
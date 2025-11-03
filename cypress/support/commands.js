// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('openHome', () => { 
    cy.visit('/');
    cy.get('.shop-menu').should('be.visible')
});

Cypress.Commands.add('fillSignup', (userData) => {
  cy.get('input[data-qa="signup-name"]').type(userData.username);
  cy.get('input[data-qa="signup-email"]').type(userData.email);
  cy.get('button[data-qa="signup-button"]').click();
});

Cypress.Commands.add('fillCreateAccount', (userData) => {
cy.get('.login-form').contains('h2', 'Enter Account Information');
cy.get(`input[type="radio"][value='${userData.title}']`).check();
cy.get('input[id="password"]').type(userData.password);
cy.get('select[id="days"]').select(userData.dateOfBirthDay);
cy.get('select[id="months"]').select(userData.dateOfBirthMonth);
cy.get('select[id="years"]').select(userData.dateOfBirthYear);
cy.get('input[id="newsletter"]').check();
cy.get('input[id="optin"]').check();
cy.get('input[id="first_name"]').type(userData.firstName);
cy.get('input[id="last_name"]').type(userData.lastName);
cy.get('input[id="company"]').type(userData.company);
cy.get('input[id="address1"]').type(userData.address);
cy.get('input[id="address2"]').type(userData.address2);
cy.get('select[id="country"]').select(userData.country);
cy.get('input[id="state"]').type(userData.state);
cy.get('input[id="city"]').type(userData.city);
cy.get('input[id="zipcode"]').type(userData.zipCode);
cy.get('input[id="mobile_number"]').type(userData.phone);

cy.get('button[data-qa="create-account"]').click();
});

Cypress.Commands.add('fillSignupAndCreateAccount', (userData) => {
  cy.fillSignup(userData);
  cy.fillCreateAccount(userData);
});


Cypress.Commands.add('loginWithEmailAndPassword', (email, password) => {
  cy.get('input[data-qa="login-email"]').type(email);
  cy.get('input[data-qa="login-password"]').type(password);
  cy.get('button[data-qa="login-button"]').click();
});



Cypress.Commands.add('fillContactUs', (contactData) => {
  cy.get('input[data-qa="name"]').type(contactData.name);
  cy.get('input[data-qa="email"]').type(contactData.email);
  cy.get('input[data-qa="subject"]').type(contactData.subject);
  cy.get('textarea[data-qa="message"]').type(contactData.message);
  cy.get('[data-qa="submit-button"]').click();
});

Cypress.Commands.add('uploadFile', (filePath) => {
  cy.fixture(filePath).as('file');
  cy.get('input[type=file]').selectFile('@file');
});

Cypress.Commands.add('fillContactUs', (contactData, filePath) => {
  cy.get('input[data-qa="name"]').type(contactData.name);
  cy.get('input[data-qa="email"]').type(contactData.email);
  cy.get('input[data-qa="subject"]').type(contactData.subject);
  cy.get('textarea[data-qa="message"]').type(contactData.message);
  
  cy.fixture(filePath).as('file');
  cy.get('input[type=file]').selectFile('@file');
  cy.get('[data-qa="submit-button"]').click();
  
});

Cypress.Commands.add('viewFirstProductDetails', () => {
  cy.get('.features_items')
    .should('be.visible')
    .find('.product-image-wrapper')
    .its('length')
    .should('be.gte', 1);

  cy.get('.features_items')
    .find('[href="/product_details/1"]')
    .click();
});

Cypress.Commands.add('searchProduct', (productName) => {
  cy.get('#search_product').type(productName);
  cy.get('#submit_search').click();
   
});
Cypress.Commands.add('subscribeToNewsletter', (email) => {
  cy.get('footer').scrollIntoView();
  cy.get('.single-widget h2').should('be.visible').and('contain.text', 'Subscription');
  cy.get('input[id="susbscribe_email"]').type(email);
  cy.get('button[id="subscribe"]').click();
});

Cypress.Commands.add('addProductToCart', (productId) => {
  cy.get(`.productinfo [data-product-id="${productId}"].add-to-cart`).click(); 
});

Cypress.Commands.add('openViewCart', () => {
  cy.get('.modal-body a[href="/view_cart"]').click();
  cy.get('.cart_menu').should('be.visible');
});

Cypress.Commands.add('proceedToCheckout', () => {
  cy.get('.check_out')
        .contains('Proceed To Checkout')
        .should('be.visible')
        .click();
  
  cy.get('h2.heading')
    .contains('Address Details') 
    .should('be.visible');
});

Cypress.Commands.add('placeOrder', (message) => {
  cy.get('textarea[name="message"]').type(message);
  cy.get('.check_out').contains('Place Order').click();
}); 

// 14. Enter payment details: Name on Card, Card Number, CVC, Expiration date
Cypress.Commands.add('enterPaymentDetails', (paymentData) => {
    cy.get('input[name="name_on_card"]').type(paymentData.name);
    cy.get('input[name="card_number"]').type(paymentData.cardNumber);
    cy.get('input[name="cvc"]').type(paymentData.cvc);
    cy.get('input[name="expiry_month"]').type(paymentData.expiryMonth);
    cy.get('input[name="expiry_year"]').type(paymentData.expiryYear);
    
});

/// <reference types="cypress" />

const { selectorTopMenu } = require("../support/selectors/topMenuSelectors");
import registerUserData from '../fixtures/register_user/signup.json';
import loginValidData from '../fixtures/login/login_with_valid_credentials.json';
import loginInvalidData from '../fixtures/login/login_with_incorrect_email_and_password.json';
import contactUsValidData from '../fixtures/contact_us/send_valid_email.json';
import productInformationData from '../fixtures/product/product_information.json';
import productSearchedData from '../fixtures/product/product_searched.json';
import homeSubscriptionData from '../fixtures/home/subscription.json';
import payamentDetailsData from '../fixtures/payment/payment_details_fake.json';

describe('Automation Exercise - Test Cases', () => {
  
  after(() => {
    cy.log('Deleting user account: ' + registerUserData.email);
    cy.apiDeleteUser(registerUserData.email, registerUserData.password)
      .then((resp) => {
        expect(resp.status).to.eq(200);
     });

     cy.log('Deleting user account: ' + payamentDetailsData.user.email);
    cy.apiDeleteUser(payamentDetailsData.user.email, payamentDetailsData.user.password)
      .then((resp) => {
        expect(resp.status).to.eq(200);
     });

  });


  it('Test Case 1: Register User', () => {
    
    // Arrange
    cy.openSignup();

    //Act
    cy.fillSignupAndCreateAccount(registerUserData);
    
    //Assert
    cy.get('[data-qa="account-created"]')
      .should('be.visible')
      .and('contain.text', 'Account Created!');
  
    cy.get('a[data-qa="continue-button"]').click();
    cy.get('.shop-menu').contains('a', `Logged in as ${registerUserData.username}`).should('be.visible');

  })

  it('Test Case 2: Login User with correct email and password', () => {

    // Arrange
    cy.openLogin();

    //Act
    cy.loginWithEmailAndPassword(loginValidData.email, loginValidData.password);

    //Assert
    cy.get('.shop-menu').contains('a', `Logged in as ${loginValidData.username}`).should('be.visible');
    cy.get(selectorTopMenu.logout()).should('be.visible').and('contain.text', selectorTopMenu.LABELS.LOGOUT_TEXT);
    cy.get(selectorTopMenu.deleteAccount()).should('be.visible').and('contain.text', selectorTopMenu.LABELS.DELETE_ACCOUNT_TEXT);

  })

  it('Test Case 3: Login User with incorrect email and password', () => { 
    
    // Arrange
    cy.openLogin();

    //Act
    cy.loginWithEmailAndPassword(loginInvalidData.email, loginInvalidData.password);

    //Assert
    cy.get('.login-form p[style="color: red;"]').should('be.visible').and('contain.text', loginInvalidData.errorMessage );

  })
  
  it('Test Case 4: Logout User', () => {

     // Arrange
    cy.openLogin();

    //Act
    cy.loginWithEmailAndPassword(loginValidData.email, loginValidData.password);
    cy.logout();

    //Assert
    // cy.get('.login-form').contains('h2', 'Login to your account');

  })

  it('Test Case 5: Register User with existing email',() => {
     // Arrange
    cy.openSignup();

    //Act
    cy.fillSignup({
      username: loginValidData.username,
      email: loginValidData.email
    });
    
    // Assert
    cy.contains('Email Address already exist!').should('be.visible');
  })
  
  it('Test Case 6: Contact Us Form',() => {

    //Arrange
    cy.openContactUs();

    //Act
    cy.fillContactUs({
      name: contactUsValidData.name,
      email: contactUsValidData.email,
      subject: contactUsValidData.subject,
      message: contactUsValidData.message
    }, 'download.jpeg');
    
    
    //Assert
    cy.on('window:confirm', (text) => {
      expect(text).to.contain('Press OK to proceed!');
      return true;
    });
    
    cy.get('.status.alert.alert-success').should('be.visible').and('contain.text', 'Success! Your details have been submitted successfully.');
    
  })

  it('Test Case 8: Verify All Products and product detail page',() => {
     // Arrange
    cy.openProducts();

    //Act
    cy.viewFirstProductDetails();

    //Assert
    cy.get('.product-information') 
      .should('be.visible') 
      .within(() => { 
        
        cy.get('.newarrival')
          .should('be.visible')
          .and('have.attr', 'src', '/static/images/product-details/new.jpg')
          .and('have.attr', 'alt', 'ecommerce website products'); 

        cy.get('h2')
          .should('be.visible')
          .and('contain', productInformationData.nome);
          
        cy.contains('Category:')
          .should('be.visible')
          .and('contain', productInformationData.categoria);

        cy.contains(productInformationData.preco)
          .should('be.visible');
          
        cy.contains('Availability:')
          .parent() 
          .should('be.visible')
          .and('contain', productInformationData.disponibilidade);

        cy.contains('Condition:')
          .parent() 
          .should('be.visible')
          .and('contain', productInformationData.condicao);

        cy.contains('Brand:')
          .parent() 
          .should('be.visible')
          .and('contain', productInformationData.marca);
      });

  })

  it('Test Case 9: Search Product',() => {
    
    //Arrange
    cy.openProducts();

    //Act
    cy.searchProduct(productSearchedData.searched);
    
    //Assert
    cy.get('.title.text-center').should('be.visible').and('contain.text', 'Searched Products');
    cy.get('.features_items').find('.product-image-wrapper').its('length').should('be.eq', productSearchedData.quantity);
    cy.get('.product-image-wrapper')
      .each(($productWrapper, index) => {
        // Obtém os dados esperados para o produto atual
          const expectedData = productSearchedData.products[index]; 
          // Validações do Conteúdo:
          // 1. Valida o NOME do produto
          cy.wrap($productWrapper) // 'cy.wrap' permite continuar a cadeia de comandos no elemento atual
            .find('.productinfo p') // Seletor para o nome do produto (parágrafo abaixo do h2 de preço)
            .should('contain', expectedData.name); 
          // 2. Valida o PREÇO
          cy.wrap($productWrapper)
            .find('.productinfo h2') // Seletor para o preço (tag h2 no seu HTML)
            .should('contain', expectedData.price);
          // 3. Valida a imagem do produto
          cy.wrap($productWrapper)
            .find(`.productinfo img[src="/get_product_picture/${expectedData.linkId}"]`)
            .should('be.visible')
            .and('have.attr', 'alt', 'ecommerce website products');
      });
  })

  it('Test Case 10: Verify Subscription in home page',() => {
    //Arrange
    cy.openHome();

    //Act
    cy.subscribeToNewsletter(homeSubscriptionData.email);

    //Assert
    cy.get('.alert-success.alert').should('be.visible').and('contain.text', homeSubscriptionData.subscriptionMessage);
  })

  it('Test Case 15: Place Order: Register before Checkout',() => {

    // Arrange
    cy.openSignup();
    cy.fillSignupAndCreateAccount(payamentDetailsData.user);
    cy.openProducts();
    cy.addProductToCart(1);
    cy.openViewCart();
    cy.proceedToCheckout();
    cy.placeOrder('teste');


    //Act
    cy.enterPaymentDetails(payamentDetailsData.payment);

    //Assert
    cy.get('form').then($form => {
      $form[0].addEventListener('submit', e => {
        e.preventDefault();
        e.stopImmediatePropagation();
      }, { once: true });
    });

    cy.get('#submit').contains('Pay and Confirm Order').click();

    cy.get('#success_message .alert-success')
      .should('be.visible')
      .and('contain.text', 'Your order has been placed successfully!');
  }) 

});

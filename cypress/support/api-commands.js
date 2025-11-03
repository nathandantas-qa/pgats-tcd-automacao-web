Cypress.Commands.add('apiDeleteUser', (email, password) => {
  // retorna o chainable da requisição para uso em hooks
  return cy.request({
    method: 'DELETE',
    url: 'https://automationexercise.com/api/deleteAccount',
    form: true, // OBS: 'form' correto (não 'forms')
    headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
    body: { email, password },
    failOnStatusCode: false
  });  
});
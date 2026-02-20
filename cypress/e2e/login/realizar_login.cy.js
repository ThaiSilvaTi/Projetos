///<reference types="cypress" />


describe('Realizar login', () => {
  it('Deve realizar login com sucesso', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="title"]').should('have.text', 'Products')
});

    it('Realizar login com dados inválidos', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('teste.teste')
    cy.get('[data-test="password"]').type('123456')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').should('have.text', 'Epic sadface: Username and password do not match any user in this service')
});
    it('Realizar login com campos em branco', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="login-button"]').click()
    cy.get('.error-message-container').should('have.text', 'Epic sadface: Username is required')
 });
});

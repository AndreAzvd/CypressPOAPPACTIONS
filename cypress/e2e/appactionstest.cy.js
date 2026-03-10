/// <reference types="cypress" />

beforeEach(() => {
    cy.visit('/product/ingrid-running-jacket/')
    })

it('deve fazer o login com sucesso', () => {
    cy.addCart()
    cy.checkout()
    cy.get('.woocommerce-notice').should('contain', 'Obrigado. Seu pedido foi recebido.')
})
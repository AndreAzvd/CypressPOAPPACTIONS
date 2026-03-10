/// <reference types="cypress" />

const { homepage } = require("../support/pages/homepage")
const { loginpage } = require("../support/pages/loginpage")
const { email, senha } = require("../fixtures/data.json")
const { profilepage } = require("../support/pages/profilepage,")

describe('teste de autenticacao', () => {

  beforeEach(()=>{
  cy.setCookie('ebacStoreVersion', 'v2', { domain: 'lojaebac.ebaconline.art.br'})
  cy.visit('/')
  })

  it('deve fazer o login com sucesso', () => {
      homepage.openMenu('Account')
      loginpage.login(email, senha)
      homepage.openMenu('Account')
      profilepage.customerName().should('contain', 'EBAC Cliente')
  })
})
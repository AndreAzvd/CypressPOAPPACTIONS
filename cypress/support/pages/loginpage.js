/// <reference types="cypress" />

export class loginpage {
    get #email() { return cy.get('[data-testid="email"]') }
    get #password() { return cy.get('[data-testid="password"]') }
    get #btnLogin() { return cy.get('[data-testid="btnLogin"]') }

    login(email, password) {
        this.#email.type("cliente@ebac.art.br")
        this.#password.type("GD*peToHNJ1#c$sgk08EaYJQ")
        this.#btnLogin.click()
    }
}

module.exports = { loginpage: new loginpage() }
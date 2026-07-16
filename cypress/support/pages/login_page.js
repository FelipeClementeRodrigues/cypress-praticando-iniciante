/// <reference types="cypress" />


export default {
    clicarFazerLogin() {
        cy.get('#btnLogin')
            .click()
    },

    validarMensagemErro(mensagem) {
        cy.get('.invalid_input')
            .should('be.visible')
            .invoke('text')
            .then((element) => {               
                expect(element.trim()).to.eq(mensagem)   
        })
    },
    
    /* validarMensagemErro(mensagem) {
        cy.get('.invalid_input')
            .should('be.visible')
            .and('have.text', mensagem)
    } */

    preencheEmail(email) {
        cy.get('#user')
            .type(email)
    }, 

    preencheSenha(senha) {
        cy.get('#password')
            .type(senha)
    },

    validarMensagemSucesso(email) {
        cy.get('#swal2-title')
            .should('be.visible')
            .and('have.text', 'Login realizado')

        cy.get('#swal2-html-container') 
            .should('be.visible')
            .and('have.text', `Olá, ${email}`)         
    },

    marcarCheckBox() {
        cy.get('#materialUnchecked')
            .check()
    }
}

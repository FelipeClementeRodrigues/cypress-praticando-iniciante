/// <reference types="cypress" />

import commom_page from "../support/pages/commom_page"
import login_page from "../support/pages/login_page"
import { faker } from '@faker-js/faker'


describe('Login do usuario', () => {

    beforeEach('Acessar login do usuario', () => {
        commom_page.acessarLoginUsuario()
    })

    it('Campo email vazio', () => {
        login_page.clicarFazerLogin()
        login_page.validarMensagemErro('E-mail inválido.')

    })

    it('Campo email invalido', () => {
        login_page.preencheEmail(faker.person.fullName())
        login_page.clicarFazerLogin()
        login_page.validarMensagemErro('E-mail inválido.')
    })

    it('Campo senha vazio', () => {
        login_page.preencheEmail(faker.internet.email())
        login_page.clicarFazerLogin()
        login_page.validarMensagemErro('Senha inválida.')
    })

    it('Campo senha invalido', () => {
        login_page.preencheEmail(faker.internet.email())
        login_page.preencheSenha('123')
        login_page.clicarFazerLogin()
        login_page.validarMensagemErro('Senha inválida.')
    })

   context('Login de sucesso', () => {

        const email = faker.internet.email()

        it('Login com sucesso', () => {
            login_page.preencheEmail(email)
            login_page.preencheSenha('123456')
            login_page.clicarFazerLogin()
            login_page.validarMensagemSucesso(email)
        })

        it('Verificar botão de checkbox', () => {
            login_page.preencheEmail(email)
            login_page.preencheSenha('123456')
            login_page.marcarCheckBox()
            login_page.clicarFazerLogin()
            login_page.validarMensagemSucesso(email)
        })
    })
})

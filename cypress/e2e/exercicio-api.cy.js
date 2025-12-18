/// <reference types="cypress" />
import contrato from '../contracts/contratos.usuarios'

describe('Testes da Funcionalidade Usuários', () => {

  it('Deve validar contrato de usuários', () => {
    cy.request('usuarios').then(response => {
      return contrato.validateAsync(response.body)
    })
  });

  it('Deve listar usuários cadastrados', () => {
      cy. request({
        method: 'GET',
        url: 'usuarios'
      }).should((response) => {
        expect(response.status).equal(200)
        expect(response.body).to.have.property('usuarios')
      })
  });

  it('Deve cadastrar um usuário com sucesso', () => {
      cy.cadastrarUsuario('Robson J', 'robj@qa.com.br', 'rob1234', 'true')
    .should((response) => {
        expect(response.status).equal(201)
        expect(response.body.message).equal('Cadastro realizado com sucesso')
      })
  });

  it('Deve validar um usuário com email ja cadastrado', () => {
    cy.cadastrarUsuario('Robson Silva', 'robssilva@qa.com.br', 'rob1234', 'true')
    .should((response) => {
        expect(response.status).equal(400)
        expect(response.body.message).equal('Este email já está sendo usado')
      })
  });

  it('Deve editar um usuário previamente cadastrado', () => {
    cy.request({
      method: "PUT",
      url: 'usuarios' + '/0uxuPY0cbmQhpEz1',
      body: {
              "nome": "Usuario EBAC editado 2",
              "email": "beltrano@qa.com.br",
              "password": "teste",
              "administrador": "true"
            }
    }).should(response => {
      expect(response.body.message).to.equal('Registro alterado com sucesso')
      expect(response.status).to.equal(200)
    })
  });

  it('Deve deletar um usuário previamente cadastrado', () => {
    cy.request({
      method: 'DELETE',
      url: 'usuarios' + '/w4vjQWZBlJVodyTH'
    }).should(response => {
      expect(response.body.message).to.equal('Registro excluído com sucesso')
      expect(response.status).to.equal(200)
    })
  });


});

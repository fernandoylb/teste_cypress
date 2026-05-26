describe('Testes da Agenda de Contatos', () => {

  beforeEach(() => {
    cy.visit('https://ebac-agenda-contatos-tan.vercel.app');
  });

  it('Deve incluir um novo contato', () => {
    cy.get('input[type="text"]').type('Fernando Teste');
    cy.get('input[type="email"]').type('fernando@teste.com');
    cy.get('input[type="tel"]').type('11999999999');

    cy.contains('Adicionar').click();

    cy.contains('Fernando Teste').should('exist');

    cy.screenshot('inclusao-contato');
  });

  it('Deve editar um contato', () => {
  const nome = `Editar ${Date.now()}`;

  cy.get('input[type="text"]').type(nome);
  cy.get('input[type="email"]').type('editar@teste.com');
  cy.get('input[type="tel"]').type('11911111111');
  cy.contains('Adicionar').click();

  cy.get('.edit').last().click();

  const nomeEditado = `${nome} Editado`;

  cy.get('input[type="text"]').clear().type(nomeEditado);
  cy.get('.alterar').click();

  cy.contains(nomeEditado).should('exist');

  cy.screenshot('edicao-contato');
});
});

 it('Deve remover um contato', () => {
  const nome = `Remover ${Date.now()}`;

  cy.get('input[type="text"]').type(nome);
  cy.get('input[type="email"]').type('remover@teste.com');
  cy.get('input[type="tel"]').type('11900000000');
  cy.contains('Adicionar').click();

  cy.contains(nome).should('exist');

  cy.get('.delete').last().click();

  cy.contains(nome).should('not.exist');

  cy.screenshot('remocao-contato');
});
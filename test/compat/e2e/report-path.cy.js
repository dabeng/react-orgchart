describe('Report Path', () => {

  const danDan = '.node:contains("Dan Dan")';
  const selectedNode = '.edit-section header strong';

  beforeEach(() => {
    cy.visit('demo/report-path.html');
  });

  it('keeps the chosen node selected after drawing its management path', () => {
    cy.get(danDan).click();
    cy.get(selectedNode).should('have.text', 'Dan Dan');

    cy.contains('button', 'Draw reporting path').click().should('be.disabled');
    cy.get(danDan).should('have.class', 'focused');
    cy.get(selectedNode).should('have.text', 'Dan Dan');
  });

});
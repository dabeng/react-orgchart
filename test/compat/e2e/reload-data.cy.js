describe('Refresh orgchart with new options', () => {

  beforeEach(() => {
    cy.visit('demo/reload-data.html');
  });

  it('load chart2', () => {
    cy.contains('button', 'Chart 2').click();
    cy.get('.node').should('have.length', 3);
  });

  it('load chart3', () => {
    cy.contains('button', 'Chart 3').click();
    cy.get('.node').should('have.length', 4);
  });

  it('load chart1', () => {
    cy.contains('button', 'Chart 1').click();
    cy.get('.node').should('have.length', 9);
  });

});
describe('Load data on demand', () => {
  beforeEach(() => cy.visit('demo/ondemand-loading-data.html'));

  it('loads the requested branch once and keeps its collapse controls working', () => {
    cy.get('#n3').contains('button', 'Load children').click();
    cy.get('#n5').should('have.attr', 'data-parent', 'n3');
    cy.get('#n6').should('have.attr', 'data-parent', 'n5');
    cy.get('#n7').should('have.attr', 'data-parent', 'n3');
    cy.get('#n3').contains('button', 'Children loaded').should('be.disabled');
    cy.get('#n3').trigger('mouseenter').find('.bottomEdge').click();
    cy.get('#n5').should('not.be.visible');
    cy.get('#n3').find('.bottomEdge').click();
    cy.get('#n5').should('be.visible');
  });

  ['Load ancestors', 'Load siblings'].forEach(label => {
    it(`attaches the existing chart to its parent via ${label}`, () => {
      cy.get('#n1').contains('button', label).click();
      cy.get('#n1').should('have.attr', 'data-parent', 'n0');
      cy.get('#n1').closest('.hierarchy').siblings().should('have.length', 7);
      cy.get('#n1').contains('button', 'Ancestors loaded').should('be.disabled');
    });
  });

  it('shows an HTTP error and lets the user retry a failed request', () => {
    cy.get('#n2 .load-button').should('be.enabled');
    cy.intercept({ method: 'GET', pathname: '**/descendants-n2*.json', times: 1 }, { statusCode: 503 }).as('failedBranch');
    cy.get('#n2').contains('button', 'Load children').click();
    cy.wait('@failedBranch');
    cy.get('[role=alert]').should('contain.text', '503');
    cy.get('#n2').contains('button', 'Load children').click();
    cy.get('#n4').should('have.attr', 'data-parent', 'n2');
  });
});

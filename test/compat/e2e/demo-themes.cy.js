const picker = '.theme-picker select';
describe('Live gallery themes', () => {
  it('updates paper and selection without replacing cards, including after reload', () => {
    cy.visit('demo/reload-data.html');
    cy.get(picker).should('have.value', 'green');
    cy.contains('.title', 'Lao Lao').then($title => {
      const original = $title.css('color');
      cy.get(picker).select('red');
      cy.contains('.title', 'Lao Lao').should($updated => {
        expect($updated[0]).to.equal($title[0]);
        expect($updated.css('color')).not.to.equal(original);
        expect($updated.css('background-color')).to.equal('rgb(255, 255, 255)');
      }).then($red => {
        const red = $red.css('color');
        cy.contains('button', 'Chart 2').click();
        cy.contains('.title', 'Su Miao').should('have.css', 'color', red);
        cy.get(picker).select('green');
        cy.contains('.title', 'Su Miao').should('have.css', 'color', original);
      });
    });
  });
  it('refreshes minimap swatches without overriding a department’s explicit color', () => {
    cy.visit('demo/minimap.html');
    cy.contains('.title', 'Lao Lao').click();
    cy.get(picker).select('blue');
    cy.get('.orgchart-minimap-node').first().then($marker => {
      const original = $marker.css('background-color');
      cy.get(picker).select('red');
      cy.get('.orgchart-minimap-node').first().should('not.have.css', 'background-color', original);
    });
    cy.visit('demo/color-coded.html');
    cy.get('.product-dept > .title').first().then($title => {
      const color = $title.css('background-color');
      cy.get(picker).select('blue');
      cy.get('.product-dept > .title').first().should('have.css', 'background-color', color);
    });
  });
});

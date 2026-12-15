describe('Edit Chart', () => {

  const ballgame = '.node:contains("Ball game")';
  const football = '.node:contains("Football")';
  const selectedNode = '.edit-section header strong';
  const newNodes = '[aria-label^="New node name"]';

  beforeEach(() => {
    cy.visit('demo/edit-chart.html');
  });

  it('add parent(root) node -- sports', () => {
    cy.get(ballgame).click();
    cy.get(newNodes).eq(0).clear().type('Sports');
    cy.contains('button', 'Add parent').click();
    cy.get(selectedNode).should('have.text', 'Ball game');
    cy.get(ballgame).should(($node) => {
      expect($node.closest('.nodes').siblings('.node').children('.title')).to.have.text('Sports');
    });
  });

  it('add parent to a non-root node without changing its branch', () => {
    cy.get(football).click();
    cy.get(newNodes).eq(0).clear().type('Indoor sports');
    cy.contains('button', 'Add parent').click();

    cy.get(ballgame).should(($root) => {
      const rootChildNodes = $root[0].nextElementSibling;
      const rootChildren = Array.from(rootChildNodes.children);
      const localParentHierarchy = rootChildren.find((hierarchy) =>
        hierarchy.querySelector(':scope > .node > .title').textContent === 'Indoor sports'
      );

      expect(rootChildren).to.have.length(3);
      expect(localParentHierarchy.querySelector(':scope > .nodes > .hierarchy > .node > .title').textContent).to.equal('Football');
      expect(rootChildren.map((hierarchy) => hierarchy.querySelector(':scope > .node > .title').textContent))
        .to.include.members(['Indoor sports', 'Basketball', 'Volleyball']);
    });
  });

  it('add child nodes -- Futsal and Beach football', () => {
    cy.get(football).click();
    cy.get(newNodes).eq(0).clear().type('Futsal');
    cy.contains('button', 'Add node row').click();
    cy.get(newNodes).eq(1).type('Beach football');
    cy.contains('button', 'Add node row').click();
    cy.get(newNodes).eq(2).type('Robot football');
    cy.get('[aria-label="Remove node row 3"]').click();
    cy.contains('button', 'Add children').click();
    cy.get(selectedNode).should('have.text', 'Football');
    cy.get(football).should(($node) => {
      expect($node.siblings('.nodes').children('.hierarchy').length).to.equal(2);
    });
    cy.get(football).should(($node) => {
      expect($node.siblings('.nodes').find('.node:contains("Futsal")')).to.exist;
      expect($node.siblings('.nodes').find('.node:contains("Beach football")')).to.exist;
    });

    cy.get('[aria-label="Reload data"]').click();
    cy.get(football).should('not.have.class', 'focused');
    cy.get(selectedNode).should('have.text', 'No node selected');
    cy.get(newNodes).should('have.length', 1);
    cy.contains('button', 'Add child').should('be.disabled');
  });

  it('add sibling node -- Baseball', () => {
    cy.get(football).click();
    cy.get(newNodes).eq(0).clear().type('Baseball');
    cy.contains('button', 'Add sibling').click();
    cy.get(selectedNode).should('have.text', 'Football');
    cy.get(ballgame).should(($node) => {
      expect($node.siblings('.nodes').children('.hierarchy').length).to.equal(4);
      expect($node.siblings('.nodes').find('.node:contains("Baseball")')).to.exist;
    });
  });

  it('delete the football node', () => {
    cy.get(football).click();
    cy.get(selectedNode).should('have.text', 'Football');
    cy.get('[aria-label="Remove selected branch"]').click();
    cy.get(selectedNode).should('have.text', 'No node selected');
    cy.get(football).should('not.exist');
  });

});

describe('Update and export node content', () => {
  it('saves edits to JSON without reopening the edited branch', () => {
    cy.visit('demo/update-node.html');
    cy.get('#lead').focus().children('.bottomEdge').click();
    cy.get('#engineer').should('not.be.visible');
    cy.get('[name="name"]').clear().type('Alex');
    cy.get('[name="title"]').clear().type('Staff engineer');
    cy.get('[name="note"]').type('Mentor');
    cy.contains('button', 'Apply changes').click();
    cy.get('#lead > .title').should('have.text', 'Alex');
    cy.get('#lead > .content').should('have.text', 'Staff engineer');
    cy.get('#engineer').should('not.be.visible');
    cy.get('#saved-data').should($output => {
      const edited = JSON.parse($output.text()).children.find(node => node.id === 'lead');
      expect(edited).to.include({ name: 'Alex', title: 'Staff engineer', note: 'Mentor' });
      expect(edited.children[0].id).to.equal('engineer');
    });
  });
});

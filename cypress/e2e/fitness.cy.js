describe('Plan de entrenamientos', () => {
    it('filtra el catálogo REST por categoría y nombre', () => {
        cy.visit('/');
        cy.get('nav[aria-label="Navegación principal"]').contains('a', 'Entrenamientos').click();
        cy.location('hash').should('eq', '#catalog-heading');
        cy.focused().should('have.text', 'Entrenamientos');
        cy.get('article').should('have.length', 6);
        cy.contains('button', 'Cardio').click();
        cy.get('article').should('have.length', 2);
        cy.get('input[type="search"]').type('intervalos');
        cy.get('article').should('have.length', 1).and('contain.text', 'Cardio por intervalos');
    });

    it('abre el detalle GraphQL y vuelve al catálogo', () => {
        cy.visit('/');
        cy.get('a[aria-label="Ver detalle de Fuerza total"]').click();
        cy.location('pathname').should('eq', '/entrenamientos/fuerza-total');
        cy.contains('h1', 'Fuerza total').should('be.visible');
        cy.contains('Sentadilla goblet').should('be.visible');
        cy.contains('3 series de 12').should('be.visible');
        cy.contains('240 kcal').should('be.visible');
        cy.contains('a', 'Volver al catálogo').click();
        cy.contains('h2', 'Entrenamientos').should('be.visible');
        cy.get('a[aria-label="Ver detalle de Cardio por intervalos"]').click();
        cy.contains('h1', 'Cardio por intervalos').should('be.visible');
        cy.contains('Escaladores').should('be.visible');
        cy.contains('Sentadilla goblet').should('not.exist');
    });

    it('registra una rutina y conserva el progreso al recargar', () => {
        cy.visit('/entrenamientos/fuerza-total');
        cy.contains('button', 'Agregar a mi plan').click();
        cy.contains('a', 'Ver en mi plan').click();
        cy.get('input[type="checkbox"]').check();
        cy.contains('1 de 1 completados').should('be.visible');
        cy.reload();
        cy.get('input[type="checkbox"]').should('be.checked');
        cy.contains('1 de 1 completados').should('be.visible');
    });

    it('quita una rutina del plan y conserva el plan vacío al recargar', () => {
        cy.visit('/entrenamientos/movilidad-de-cadera');
        cy.contains('button', 'Agregar a mi plan').click();
        cy.contains('a', 'Ver en mi plan').click();
        cy.get('button[aria-label="Quitar Movilidad de cadera del plan"]').click();
        cy.contains('Todavía no has agregado entrenamientos a tu plan.').should('be.visible');
        cy.reload();
        cy.contains('Todavía no has agregado entrenamientos a tu plan.').should('be.visible');
    });
});

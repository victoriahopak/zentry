describe('E2E: Навігація та Захист Маршрутів', () => {
  it('Повинен блокувати доступ до Dashboard для неавторизованих', () => {
    cy.clearLocalStorage();

    cy.visit('/dashboard');

    cy.url().should('include', '/login');
  });

  it('Повинен показувати сторінку 404 (NotFoundPage) для неіснуючих URL', () => {
    cy.visit('/some-random-url');

    cy.contains('404').should('be.visible');
    cy.contains('Lost in Focus?').should('be.visible');

    cy.contains('Back to Dashboard').click();

    cy.url().should('include', '/login');
  });
});

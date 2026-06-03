describe('E2E: Основний функціонал (Дашборд, Таймер, Профіль)', () => {
  const testEmail = `tester_${Date.now()}@test.com`;

  before(() => {
    cy.visit('/register');
    cy.get('input[name="username"]').type('Feature Tester');
    cy.get('input[name="email"]').type(testEmail);
    cy.get('input[name="password"]').type('password123');
    cy.get('button[type="submit"]').click();
    cy.url({ timeout: 10000 }).should('include', '/dashboard');
  });

  beforeEach(() => {
    cy.visit('/dashboard');
  });

  it('Функціонал: Pomodoro Таймер', () => {
    cy.contains('nav a', 'POMODORO').click();
    cy.url().should('include', '/pomodoro');

    cy.contains('25:00').should('be.visible');

    cy.get('button').contains('Start').click();

    cy.get('button').contains('Pause').should('be.visible');

    cy.get('button').contains('Short break').click();
    cy.contains('05:00').should('be.visible');
  });

  it('Функціонал: Сторінка Профілю', () => {
    cy.contains('nav a', 'PROFILE').click();
    cy.url().should('include', '/profile');

    cy.contains('Progress').should('be.visible');
    cy.contains('Task completed').should('be.visible');

    cy.contains('Settings').click();
    cy.contains('Pomodoro settings').should('be.visible');
  });
});

describe('E2E: Автентифікація', () => {
  const randomEmail = `testuser_${Date.now()}@example.com`;
  const password = 'password123';

  it('Повинен перенаправляти на сторінку реєстрації', () => {
    cy.visit('/login');
    cy.contains('Register').click();
    cy.url().should('include', '/register');
    cy.get('h2').contains('Registration').should('be.visible');
  });

  it('Повинен успішно зареєструвати нового користувача', () => {
    cy.visit('/register');
    cy.get('input[name="username"]').type('Cypress Tester');
    cy.get('input[name="email"]').type(randomEmail);
    cy.get('input[name="password"]').type(password);

    cy.get('button[type="submit"]').click();

    cy.url({ timeout: 10000 }).should('include', '/dashboard');
    cy.contains('Organize, Focus, Clear your mind').should('be.visible');
  });

  it('Повинен успішно увійти з існуючими даними', () => {
    cy.visit('/login');
    cy.get('input[name="email"]').type(randomEmail);
    cy.get('input[name="password"]').type(password);

    cy.get('button[type="submit"]').click();

    cy.url({ timeout: 10000 }).should('include', '/dashboard');
  });
});

import React from 'react';
import Input from '../../src/components/common/Input';

describe('<Input /> Component', () => {
  it('рендерить лейбл, якщо він переданий', () => {
    cy.mount(<Input label="Ваш Email" name="email" />);
    cy.contains('label', 'Ваш Email').should('be.visible');
  });

  it('дозволяє вводити текст', () => {
    const onChangeSpy = cy.spy().as('onChangeSpy');
    cy.mount(
      <Input
        name="username"
        placeholder="Введіть ім'я"
        onChange={onChangeSpy}
      />
    );

    cy.get('input').type('Іван');
    cy.get('input').should('have.value', 'Іван');
    cy.get('@onChangeSpy').should('have.been.called');
  });

  it('відображає повідомлення про помилку', () => {
    cy.mount(<Input name="email" error="Невірний формат email" />);

    cy.contains('Невірний формат email').should('be.visible');
    cy.get('input').invoke('attr', 'class').should('contain', 'errorInput');
  });
});

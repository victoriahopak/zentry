import React from 'react';
import Button from '../../src/components/common/Button';

describe('<Button /> Component', () => {
  it('рендерить текст всередині кнопки', () => {
    cy.mount(<Button>Натисни мене</Button>);
    cy.get('button').should('have.text', 'Натисни мене');
  });

  it('викликає подію onClick при кліку', () => {
    const onClickSpy = cy.spy().as('onClickSpy');
    cy.mount(<Button onClick={onClickSpy}>Дія</Button>);

    cy.get('button').click();
    cy.get('@onClickSpy').should('have.been.calledOnce');
  });

  it('застосовує правильний CSS клас варіанту', () => {
    cy.mount(<Button variant="light-pill">Світла кнопка</Button>);
    cy.get('button').invoke('attr', 'class').should('contain', 'light-pill');
  });

  it('відображається як посилання (Link), якщо передано відповідний prop', () => {
    import { Link } from 'react-router-dom';
    cy.mount(
      <Button as={Link} to="/dashboard">
        На головну
      </Button>
    );
    cy.get('a').should('have.attr', 'href', '/dashboard');
  });

  it('відключається (disabled) коректно', () => {
    const onClickSpy = cy.spy().as('onClickSpy');
    cy.mount(
      <Button disabled={true} onClick={onClickSpy}>
        Неактивна
      </Button>
    );

    cy.get('button').should('be.disabled');
  });
});

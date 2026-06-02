import { mount } from 'cypress/react18';
import '@cypress/code-coverage/support';
import '../../src/index.scss';
import { BrowserRouter } from 'react-router-dom';

Cypress.Commands.add('mount', (component, options = {}) => {
  const wrapped = <BrowserRouter>{component}</BrowserRouter>;
  return mount(wrapped, options);
});

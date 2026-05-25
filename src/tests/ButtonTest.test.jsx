// import utilities
//render()-fn that renders a React component into a virtual DOM for testing/fake browser environment/DOM
//screen- provides access to the rendered DOM elements for querying and assertions
//test()- defines a test case with a description and a function containing the test logic

import { render, screen } from '@testing-library/react';
import Button from '../components/ui/ButtonTest';

test('renders the button with correct text', () => {
  render(<Button label="Submit" />);

  const button = screen.getByText('Submit');
  expect(button).toBeInTheDocument();
});

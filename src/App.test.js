import { render, screen } from '@testing-library/react';
import App from './App';

test('renders hero, about section, featured projects, and direct View CV PDF link', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', { name: /Hi, I’m Nebiyu/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', {
      name: /I’m passionate about creating digital solutions/i,
    })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /Some of My Recent Work/i })
  ).toBeInTheDocument();

  const viewCvLink = screen.getByRole('link', { name: /View CV/i });
  expect(viewCvLink).toHaveAttribute('href', '/Nebiyu%20D%20CV.pdf');
  expect(viewCvLink).toHaveAttribute('target', '_blank');
});

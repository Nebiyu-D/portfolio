import { render, screen } from '@testing-library/react';
import App from './App';

test('renders all portfolio sections and contact footer', () => {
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
    screen.getByRole('heading', { name: /Skills & Capabilities/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /Some of My Recent Work/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /Certificates & Recognition/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /Let’s Work Together/i })
  ).toBeInTheDocument();
  expect(screen.getByText(/danielnebiyu78@gmail\.com/i)).toBeInTheDocument();
  expect(screen.getByText(/\+251 983 014 012/i)).toBeInTheDocument();

  const viewCvLink = screen.getByRole('link', { name: /View CV/i });
  expect(viewCvLink).toHaveAttribute('href', '/Nebiyu%20D%20CV.pdf');
  expect(viewCvLink).toHaveAttribute('target', '_blank');
});

import { render, screen } from '@testing-library/react';
import App from './App';

test('renders hero, about, skills, projects, certificates, and View CV link', () => {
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
  expect(screen.getByText(/PostgreSQL/i)).toBeInTheDocument();
  expect(
    screen.getByText(/Hardware & Software Troubleshooting/i)
  ).toBeInTheDocument();
  expect(screen.getByText(/TCP\/IP/i)).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /Some of My Recent Work/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /Certificates & Recognition/i })
  ).toBeInTheDocument();

  const viewCvLink = screen.getByRole('link', { name: /View CV/i });
  expect(viewCvLink).toHaveAttribute('href', '/Nebiyu%20D%20CV.pdf');
  expect(viewCvLink).toHaveAttribute('target', '_blank');
});

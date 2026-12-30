import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('renders to-do heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /to-do/i })).toBeInTheDocument();
});

test('adds a task and shows it in the list', async () => {
  render(<App />);

  await userEvent.type(screen.getByPlaceholderText(/add a task/i), 'Buy milk');
  await userEvent.click(screen.getByRole('button', { name: /^add$/i }));

  expect(screen.getByText('Buy milk')).toBeInTheDocument();
});

test('logs the test message when the test button is clicked', async () => {
  const message = "I'm gonna make him an offer he can't refuse";
  const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

  try {
    render(<App />);
    expect(logSpy).not.toHaveBeenCalledWith(message);

    await userEvent.click(screen.getByRole('button', { name: /^test$/i }));

    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy).toHaveBeenCalledWith(message);
  } finally {
    logSpy.mockRestore();
  }
});

import { screen , fireEvent} from '@testing-library/react'
import { renderWithProviders } from '../../test-utils'
import LoginPage from './LoginPage'
import { api } from '../../lib/api'


vi.mock('../../lib/api', () => ({
  api: { post: vi.fn() },
}))

test('renders email, password fields and submit button', () => {
  renderWithProviders(<LoginPage />)

  expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument()
  expect(screen.getByPlaceholderText('••••••••')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /log in/i })).toBeInTheDocument()
})

test('lets user type into email and password fields', () => {
  renderWithProviders(<LoginPage />)

  const emailInput = screen.getByPlaceholderText('you@example.com')
  const passwordInput = screen.getByPlaceholderText('••••••••')

  fireEvent.change(emailInput, { target: { value: 'amit@test.com' } })
  fireEvent.change(passwordInput, { target: { value: 'secret123' } })

  expect(emailInput.value).toBe('amit@test.com')
  expect(passwordInput.value).toBe('secret123')
})

test('shows an error message when login fails', async () => {
  api.post.mockRejectedValueOnce(new Error('Invalid credentials'))

  renderWithProviders(<LoginPage />)

  fireEvent.change(screen.getByPlaceholderText('you@example.com'), {
    target: { value: 'amit@test.com' },
  })
  fireEvent.change(screen.getByPlaceholderText('••••••••'), {
    target: { value: 'wrongpassword' },
  })
  fireEvent.click(screen.getByRole('button', { name: /log in/i }))

  expect(await screen.findByText('Invalid credentials')).toBeInTheDocument()
})
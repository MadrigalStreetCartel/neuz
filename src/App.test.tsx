import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

jest.mock('@tauri-apps/api', () => ({
    invoke: async (command: string) => command === 'get_profiles' ? ['profile_DEFAULT'] : undefined,
}))

jest.mock('@tauri-apps/api/app', () => ({
    getVersion: async () => '0.16.5',
}))

jest.mock('@tauri-apps/api/event', () => ({
    listen: async () => () => {},
    emit: async () => {},
}))

test('renders the launcher and guards removal without a selected profile', async () => {
    global.fetch = jest.fn().mockResolvedValue({
        json: () => Promise.resolve({ version: '0.16.5' }),
    })

    render(<App />)

    expect(screen.getByText('Play')).toBeInTheDocument()
    expect(await screen.findByRole('cell', { name: 'DEFAULT' })).toBeInTheDocument()

    userEvent.click(screen.getByText('Remove'))

    expect(screen.queryByRole('heading', { name: /do you want to delete this profile/i })).not.toBeInTheDocument()
})

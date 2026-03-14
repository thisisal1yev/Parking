export function useAuth() {
  const session = useState<{
    loggedIn: boolean
    user: {
      id: number
      email: string
      name: string
      role: 'USER' | 'ADMIN'
    } | null
  }>('session', () => ({
    loggedIn: false,
    user: null,
  }))

  const fetchSession = async () => {
    try {
      const data = await $fetch('/api/auth/session')
      session.value = data as { loggedIn: boolean; user: { id: number; email: string; name: string; role: 'USER' | 'ADMIN' } | null }
    } catch (error) {
      session.value = { loggedIn: false, user: null }
    }
  }

  const login = async (email: string, password: string) => {
    const { user } = await $fetch('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    })
    session.value = { loggedIn: true, user }
    return user
  }

  const register = async (name: string, email: string, password: string) => {
    const { user } = await $fetch('/api/auth/register', {
      method: 'POST',
      body: { name, email, password },
    })
    session.value = { loggedIn: true, user }
    return user
  }

  const logout = async () => {
    await $fetch('/api/auth/logout', {
      method: 'POST',
    })
    session.value = { loggedIn: false, user: null }
  }

  return {
    session,
    fetchSession,
    login,
    register,
    logout,
    isAuthenticated: computed(() => session.value.loggedIn),
    user: computed(() => session.value.user),
  }
}

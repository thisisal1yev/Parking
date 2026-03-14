export default defineEventHandler(async (event) => {
  try {
    const session = await getUserSession(event)
    
    if (!session.user) {
      return { loggedIn: false }
    }

    return {
      loggedIn: true,
      user: session.user,
    }
  } catch (error) {
    console.error('Session error:', error)
    return { loggedIn: false }
  }
})

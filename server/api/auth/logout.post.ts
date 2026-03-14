export default defineEventHandler(async (event) => {
  try {
    // Clear user session
    await clearUserSession(event)
    
    return { success: true }
  } catch (error) {
    console.error('Logout error:', error)
    throw createError({
      statusCode: 500,
      message: 'Internal server error',
    })
  }
})

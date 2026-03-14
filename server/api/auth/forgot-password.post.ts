import { prisma } from '../../../prisma/db'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { email } = body

    if (!email || !email.includes('@')) {
      throw createError({
        statusCode: 400,
        message: 'Valid email is required',
      })
    }

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    })

    // Always return success to prevent email enumeration
    if (!user) {
      return { success: true }
    }

    // TODO: Generate reset token and send email
    // - Create reset token with expiration
    // - Send email with reset link
    // For now, just return success

    return { success: true }
  } catch (error) {
    console.error('Forgot password error:', error)
    throw createError({
      statusCode: 500,
      message: 'Internal server error',
    })
  }
})

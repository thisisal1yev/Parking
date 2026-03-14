import { prisma } from '../../../prisma/db'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { name, email, password, terms } = body

    if (!name || !email || !password) {
      throw createError({
        statusCode: 400,
        message: 'Name, email, and password are required',
      })
    }

    if (name.length < 2) {
      throw createError({
        statusCode: 400,
        message: 'Name must be at least 2 characters',
      })
    }

    if (!email.includes('@')) {
      throw createError({
        statusCode: 400,
        message: 'Invalid email address',
      })
    }

    if (password.length < 6) {
      throw createError({
        statusCode: 400,
        message: 'Password must be at least 6 characters',
      })
    }

    if (!terms) {
      throw createError({
        statusCode: 400,
        message: 'You must accept the terms and conditions',
      })
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    })

    if (existingUser) {
      throw createError({
        statusCode: 409,
        message: 'User with this email already exists',
      })
    }

    // Hash password
    const bcrypt = await import('bcrypt')
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
      },
    })

    // Create session using nuxt-auth-utils
    await setUserSession(event, {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    })

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    }
  } catch (error) {
    if (error instanceof Error && 'statusCode' in error) {
      throw error
    }
    console.error('Registration error:', error)
    throw createError({
      statusCode: 500,
      message: 'Internal server error',
    })
  }
})

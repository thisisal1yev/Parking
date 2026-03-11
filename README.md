# Parking Management System

A modern parking management system built with Nuxt 3 and Prisma. Manage parking spaces, reservations, and user sessions with an intuitive interface.

## Features

- 🚗 **Parking Management** - Create and manage parking locations with multiple spaces
- 🅿️ **Space Tracking** - Real-time availability status for parking spaces
- 📅 **Reservations** - Book parking spaces for specific time periods
- 👤 **User Profiles** - Manage user accounts, vehicles, and booking history
- 🔐 **Authentication** - Secure session-based authentication
- ⚡ **EV Support** - Mark spaces as electric vehicle charging spots
- 🏠 **Covered Spaces** - Filter covered/indoor parking options

## Tech Stack

- **Frontend**: Nuxt 3, Vue 3, Nuxt UI
- **Backend**: Nuxt Server Routes
- **Database**: PostgreSQL with Prisma ORM
- **Styling**: Tailwind CSS, Nuxt UI Components
- **Icons**: Iconify (Lucide)
- **Fonts**: Montserrat (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database
- Bun package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Parking
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and configure your database connection:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/parking"
   ```

4. Generate Prisma client and run migrations:
   ```bash
   bun prisma generate
   bun prisma migrate dev
   ```

5. (Optional) Seed the database:
   ```bash
   bun run prisma:seed
   ```

### Development

Start the development server:

```bash
bun dev
```

The application will be available at `http://localhost:3000`

### Production

Build for production:

```bash
bun run build
```

Preview production build:

```bash
bun run preview
```

## Project Structure

```
Parking/
├── app/
│   ├── components/     # Vue components
│   ├── composables/    # Composable functions
│   ├── layouts/        # Page layouts
│   ├── pages/          # Application pages
│   └── assets/         # CSS and static assets
├── prisma/
│   ├── schema.prisma   # Database schema
│   └── seed.ts         # Database seeder
├── server/             # Server routes and utilities
├── generated/          # Generated Prisma client
└── public/             # Static public assets
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `bun dev` | Start development server |
| `bun run build` | Build for production |
| `bun run preview` | Preview production build |
| `bun run lint` | Run ESLint |
| `bun run typecheck` | Run TypeScript type checking |
| `bun run prisma:seed` | Seed the database |

## Database Schema

The application uses the following main entities:

- **User** - User accounts with role-based access (USER/ADMIN)
- **Car** - User vehicles with make, model, and plate number
- **Parking** - Parking locations with coordinates and pricing
- **ParkingSpace** - Individual spaces with status tracking
- **Reservation** - Booking records with time slots
- **Session** - Authentication sessions

## Deployment

### Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<your-repo-url>)

### Manual Deployment

1. Build the application: `pnpm build`
2. Set up PostgreSQL database
3. Run migrations: `pnpm prisma migrate deploy`
4. Start the server with your preferred Node.js hosting

## License

MIT

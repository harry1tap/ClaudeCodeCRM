# CRM & Project Management Platform

A modern, full-featured CRM and Project Management platform built with Next.js, TypeScript, and Supabase.

## Features

### Core Modules

- **Contacts Management** - Manage customer and client relationships
- **Projects** - Track and manage projects with clients
- **Tasks** - Comprehensive task management system
- **Sales Pipeline** - Kanban-style deal tracking across sales stages
- **Time Tracking** - Track billable and non-billable time
- **Invoicing** - Create and manage invoices with line items
- **Dashboard** - Overview of key metrics and activities

### Technical Features

- **Authentication** - Email/password authentication with Supabase Auth
- **Multi-tenancy** - Organization-based data isolation
- **Role-based Access Control** - Owner, Admin, Member, and Viewer roles
- **Row Level Security** - Database-level security policies
- **API Integration** - RESTful API endpoints for external integrations
- **Responsive Design** - Mobile-friendly interface
- **Type Safety** - Full TypeScript implementation

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Database:** PostgreSQL (Supabase)
- **Authentication:** Supabase Auth
- **Styling:** Tailwind CSS
- **State Management:** React Query + Zustand
- **Form Handling:** React Hook Form + Zod
- **Icons:** Lucide React
- **Date Handling:** date-fns

## Prerequisites

- Node.js 18+ and npm
- Supabase account
- Git

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ClaudeCodeCRM
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Project Settings > API
3. Copy your project URL and anon key

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Set Up the Database

1. Open the Supabase SQL Editor
2. Copy the contents of `supabase/schema.sql`
3. Run the SQL script to create all tables, enums, and policies

The schema includes:
- All necessary tables (users, organizations, contacts, projects, tasks, deals, time_entries, invoices)
- Row Level Security policies
- Database triggers for updated_at timestamps
- Helper functions for access control

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Database Schema

### Core Tables

- **users** - User profiles (extends Supabase auth.users)
- **organizations** - Multi-tenant organizations
- **organization_members** - User-organization relationships with roles
- **contacts** - Customer and client contacts
- **projects** - Projects linked to clients
- **tasks** - Tasks with status and priority
- **deals** - Sales pipeline deals
- **time_entries** - Time tracking entries
- **invoices** - Invoices with line items

### User Roles

- **Owner** - Full access to organization settings
- **Admin** - Can manage members and delete resources
- **Member** - Can create and edit resources
- **Viewer** - Read-only access

### Security

All tables use Row Level Security (RLS) to ensure users can only access data from their organization. Policies enforce role-based permissions for different operations.

## API Routes

The platform provides REST API endpoints for integrations:

### Authentication

```
POST /api/auth/logout - Sign out user
```

### Contacts

```
GET  /api/contacts?page=1&limit=10 - List contacts (paginated)
POST /api/contacts - Create a new contact
```

### Projects

```
GET  /api/projects?page=1&limit=10 - List projects (paginated)
POST /api/projects - Create a new project
```

### Tasks

```
GET  /api/tasks?page=1&limit=10&status=todo - List tasks (paginated, filterable)
POST /api/tasks - Create a new task
```

All API routes require authentication via Supabase session cookies.

## Project Structure

```
ClaudeCodeCRM/
├── src/
│   ├── app/                  # Next.js app router
│   │   ├── api/             # API routes
│   │   ├── auth/            # Authentication pages
│   │   └── dashboard/       # Dashboard and main features
│   ├── components/          # React components
│   │   ├── layout/          # Layout components
│   │   └── ui/              # UI components
│   ├── lib/                 # Library code
│   │   └── supabase/        # Supabase client configuration
│   ├── types/               # TypeScript type definitions
│   └── utils/               # Utility functions
├── supabase/
│   └── schema.sql           # Database schema
└── public/                  # Static assets
```

## Development

### Type Checking

```bash
npm run type-check
```

### Linting

```bash
npm run lint
```

### Building

```bash
npm run build
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Deploy Database

The database is already deployed on Supabase. Just ensure you've run the schema script.

## Customization

### Adding New Features

1. Create database tables in `supabase/schema.sql`
2. Add TypeScript types in `src/types/supabase.ts`
3. Create pages in `src/app/dashboard/[feature]`
4. Add API routes if needed in `src/app/api/[feature]`
5. Update navigation in `src/components/layout/sidebar.tsx`

### Styling

The platform uses Tailwind CSS with a custom design system. Colors and theme can be customized in:
- `tailwind.config.ts` - Tailwind configuration
- `src/app/globals.css` - CSS variables for theming

## Troubleshooting

### Authentication Issues

- Ensure Supabase URL and keys are correct in `.env.local`
- Check that the auth callback URL is configured in Supabase dashboard

### Database Errors

- Verify the schema has been applied in Supabase
- Check RLS policies are enabled
- Ensure user has organization membership

### Build Errors

- Clear `.next` folder and rebuild
- Verify all environment variables are set
- Run `npm install` to ensure dependencies are current

## Support

For issues and questions:
- Check the [documentation](docs/)
- Review the database schema in `supabase/schema.sql`
- Examine RLS policies for permission issues

## License

MIT License - see LICENSE file for details

## Acknowledgments

Built with:
- [Next.js](https://nextjs.org/)
- [Supabase](https://supabase.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)

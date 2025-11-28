# DataProtect Co. - Admin CRM

Full-stack admin CRM with React frontend and Express backend for managing the DataProtect consultancy platform.

## Features

- ✅ React frontend with Vite
- ✅ Express.js backend
- ✅ SQLite database
- ✅ JWT Authentication
- ✅ Dashboard with analytics
- ✅ Resource management
- ✅ Content management
- ✅ Certification tracking
- ✅ Data sync with main backend
- ✅ Docker support

## Quick Start

### Using Docker (Recommended)

```bash
docker-compose up --build
```

Access points:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:4001

### Manual Setup

#### Backend

```bash
cd server
npm install
npm start
```

Backend runs on port 3000 (mapped to 4001 in Docker)

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on port 5173

## Default Credentials

**Admin:**
- Email: admin@oohokay.com
- Password: Password123!

⚠️ **Change these in production!**

## Environment Variables

### Backend (.env)
```env
PORT=3000
BACKEND_API_URL=http://localhost:4000
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:4001
```

## Features

### Dashboard
- Resource count
- Certification count
- Content count
- Visitor analytics
- Lead tracking

### Resource Management
- Create, read, update, delete resources
- Categorize resources
- Track resource types (PDF, video, template)
- Automatic sync with main backend

### Content Management
- Manage website content
- Draft and publish workflow
- Slug-based URLs

### Certification Management
- Track certifications
- Validity periods
- Issuing organizations

### Analytics
- Visitor tracking
- Lead generation metrics
- Download statistics
- Time-series charts

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Recharts (analytics)
- Lucide React (icons)
- Axios

### Backend
- Node.js
- Express.js
- SQLite (better-sqlite3)
- JWT
- bcryptjs

## Database

SQLite database (`data.db`) with tables:
- admins
- resources
- certifications
- contents
- analytics_events

Database is automatically seeded on first run.

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login

### Dashboard
- `GET /api/dashboard` - Dashboard statistics

### Resources
- `GET /api/resources` - List resources
- `POST /api/resources` - Create resource
- `PUT /api/resources/:id` - Update resource
- `DELETE /api/resources/:id` - Delete resource

### Content
- `GET /api/contents` - List content
- `POST /api/contents` - Create content
- `PUT /api/contents/:id` - Update content
- `DELETE /api/contents/:id` - Delete content

### Certifications
- `GET /api/certifications` - List certifications
- `POST /api/certifications` - Create certification
- `PUT /api/certifications/:id` - Update certification
- `DELETE /api/certifications/:id` - Delete certification

### Analytics
- `GET /api/analytics` - Get analytics events
- `POST /api/analytics` - Record analytics event

## Data Synchronization

The CRM automatically syncs data with the main backend API when resources are created. This ensures consistency across the platform.

## Docker Services

- **server**: Express backend (port 4001)
- **frontend**: React app (port 5173)

## Production Deployment

### Backend
- Deploy to Heroku, AWS, or DigitalOcean
- Use PostgreSQL instead of SQLite
- Set strong JWT secret
- Enable HTTPS

### Frontend
- Deploy to Vercel or Netlify
- Update VITE_API_URL to production backend
- Enable HTTPS

## Development

### Backend Development
```bash
cd server
npm run dev  # Uses nodemon for auto-reload
```

### Frontend Development
```bash
cd frontend
npm run dev  # Vite dev server with HMR
```

## Building for Production

### Frontend
```bash
cd frontend
npm run build
npm run preview  # Preview production build
```

## Related Repositories

- **Backend API**: https://github.com/Majorstanwachira5/consultancy-backend
- **User Website**: https://github.com/Majorstanwachira5/consultancy-field

## License

Proprietary - DataProtect Co.

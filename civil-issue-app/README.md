# AI-Powered Civic Issue Intelligence and Verified Response System

A modern, responsive full-stack web application for smart city civic issue reporting with AI analysis, built with TypeScript and redesigned UI.

## Project Structure

```
civil-issue-app/
├── client/          # React TypeScript frontend with Tailwind CSS
├── server/          # Node.js/Express backend
└── README.md
```

## Features

- **Modern UI/UX**: Gradient backgrounds, card-based design, icons, animations
- **TypeScript**: Full type safety in React components
- **AI Simulation**: Automatic issue classification and credibility scoring
- **Real-time Location**: GPS integration for issue reporting
- **Image Upload**: Support for photo evidence
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Authentication**: JWT-based user management
- **Admin Dashboard**: Issue management and status updates

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, React Router v6, Axios
- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT, Multer
- **AI**: Simulated classification (random assignment for demo)

## Setup Instructions

### Prerequisites

- Node.js (v18+)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
   ```
   cd server
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Configure environment:
   - Copy `.env.example` to `.env`
   - Set `MONGODB_URI` (e.g., `mongodb://localhost:27017/civic-issues`)
   - Set `JWT_SECRET` (any secure string)

4. Start MongoDB service

5. Run the server:
   ```
   npm run dev
   ```

### Frontend Setup

1. Navigate to client directory:
   ```
   cd client
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start development server:
   ```
   npm start
   ```

## Usage

1. **Register/Login**: Create an account or sign in
2. **Report Issues**: Use the form to submit civic issues with photos and location
3. **AI Analysis**: System automatically analyzes and classifies issues
4. **Track Progress**: View your reported issues in the dashboard
5. **Admin Access**: Use `/admin` route to manage all issues

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Issues
- `POST /api/issues/report` - Report new issue (authenticated)
- `GET /api/issues` - Get user's issues (authenticated)
- `GET /api/issues/all` - Get all issues (admin)
- `PUT /api/issues/:id` - Update issue status

## UI Highlights

- **Hero Section**: Gradient background with call-to-action buttons
- **Feature Cards**: Hover effects and emoji icons
- **Forms**: Modern input styling with focus states
- **Loading States**: Spinners and progress indicators
- **Color Coding**: Priority and status badges
- **Responsive Grid**: Adaptive layouts for all screen sizes

## Development

- Built with modern React patterns (hooks, functional components)
- TypeScript for type safety and better DX
- Tailwind CSS for utility-first styling
- Component-based architecture
- RESTful API design

## Demo Data

The application includes simulated AI analysis that randomly assigns:
- Issue types
- Priority levels (Low/Medium/High)
- Credibility scores (Real/Duplicate/Suspicious)

## Future Enhancements

- Real AI/ML integration
- Push notifications
- Map visualization
- Dark mode toggle
- Advanced analytics dashboard
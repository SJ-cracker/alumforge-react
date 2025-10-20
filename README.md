# AlumForge - React Version

A modern alumni networking platform built with React, connecting students with successful graduates for mentorship and career guidance.

## 🚀 Features

- **Student Dashboard**: Explore alumni profiles, search by industry, and get inspired by success stories
- **Alumni Dashboard**: Share your journey, mentor students, and stay connected with the community
- **Admin Dashboard**: Manage alumni data, track engagement, and oversee platform analytics
- **Alumni Registration**: Easy onboarding process for new alumni members
- **Events Management**: View and register for upcoming alumni events
- **Profile System**: Detailed alumni profiles with achievements and contact information

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, React Router
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Backend**: Express.js (existing server)
- **Database**: Supabase

## 📦 Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Start the backend server** (in a separate terminal):
   ```bash
   node src/server.js
   ```

## 🏗️ Project Structure

```
src/
├── components/          # Reusable React components
│   └── Header.jsx      # Navigation header
├── contexts/           # React context providers
│   └── AuthContext.jsx # Authentication state management
├── pages/              # Page components
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── StudentDashboard.jsx
│   ├── AlumniDashboard.jsx
│   ├── AdminDashboard.jsx
│   ├── AlumniRegistration.jsx
│   ├── Events.jsx
│   ├── About.jsx
│   ├── Alumni.jsx
│   ├── Profile.jsx
│   ├── ThankYou.jsx
│   └── NotFound.jsx
├── assets/             # Static assets
│   └── logo.ico
├── App.jsx            # Main app component with routing
├── main.jsx           # React entry point
└── index.css          # Global styles
```

## 🎨 Key Components

### Authentication
- **AuthContext**: Manages user authentication state
- **Login Page**: Secure login with role-based redirection
- **Protected Routes**: Role-based access control

### Dashboards
- **Student Dashboard**: Alumni discovery and inspiration board
- **Alumni Dashboard**: Profile management and community features
- **Admin Dashboard**: Analytics and user management

### Features
- **Search & Filter**: Advanced alumni search functionality
- **Profile System**: Detailed alumni profiles with achievements
- **Event Management**: Event listing and registration
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend Integration

The React frontend communicates with the existing Express.js backend through API endpoints:

- `POST /api/login` - User authentication
- `POST /api/alumniregistration` - Alumni registration
- `GET /api/events` - Fetch events data

## 🚀 Deployment

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting service

3. **Ensure the backend server is running** and accessible

## 📱 Responsive Design

The application is fully responsive and works seamlessly across:
- Desktop computers
- Tablets
- Mobile devices

## 🔐 Security Features

- Role-based authentication
- Protected routes
- Secure API communication
- Data privacy compliance

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support or questions, please contact:
- Email: support@alumforge.com
- Documentation: [Link to docs]

---

**AlumForge** - Connecting the next generation of innovators with successful alumni.

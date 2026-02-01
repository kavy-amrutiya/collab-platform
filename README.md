# UniCollab - University Project Collaboration Platform

A clean, beginner-friendly frontend for a university project collaboration platform built with React, Vite, and Tailwind CSS.

## 🚀 Features

- **User Authentication**: Login and Registration pages
- **Dashboard**: Overview of projects and quick stats
- **Project Discovery**: Browse and search available projects
- **Profile Setup**: Complete student profile with skills and interests
- **Responsive Design**: Works on all devices
- **Beautiful UI**: Modern design with smooth animations

## 🛠️ Tech Stack

- **Vite** - Fast build tool
- **React** - UI framework (JavaScript)
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework

## 📁 Project Structure

```
src/
├── components/
│   └── Navbar.jsx          # Shared navigation component
├── pages/
│   ├── Login.jsx           # Login page
│   ├── Register.jsx        # Registration page
│   ├── Dashboard.jsx       # Main dashboard
│   ├── Projects.jsx        # Projects listing page
│   └── Profile.jsx         # Profile setup page
├── App.jsx                 # Main app with routing
├── main.jsx                # Entry point
└── index.css               # Global styles with Tailwind
```

## 🔧 Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Navigate to `http://localhost:5173`

## 📋 User Roles

- **Student**: Can browse projects, apply to projects, and complete profile
- **Admin/Teacher**: Can post projects (admin features coming soon)

## 🎯 Registration Fields

At registration, users provide:
- Email
- Password
- Role (Student / Admin)
- University

Skills and bio are collected later in the Profile Setup page.

## 🗺️ Routes

- `/` - Dashboard
- `/login` - Login page
- `/register` - Registration page
- `/projects` - Projects listing
- `/profile` - Profile setup (Students only)

## 📝 Notes

- No backend integration yet (uses console.log for form submissions)
- No authentication logic implemented
- Admin dashboard not yet implemented
- Ready for backend integration

## 🎨 Customization

The design uses Tailwind CSS utility classes. Main color scheme is blue/indigo gradient. You can customize:
- Colors in `tailwind.config.js`
- Animations in `src/index.css`
- Fonts by changing Google Fonts import in `index.html`

## 🔮 Future Enhancements

- Backend API integration
- User authentication with JWT
- Admin dashboard for posting projects
- Application management system
- Real-time notifications
- Team formation features

## 📄 License

This project is for educational purposes.

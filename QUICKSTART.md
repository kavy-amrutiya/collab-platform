# 🚀 Quick Start Guide

## Setup Instructions

1. **Extract the project folder** to your desired location

2. **Open terminal/command prompt** in the project folder

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser** and go to:
   ```
   http://localhost:5173
   ```

## 🎯 What You'll See

- **Login Page** (`/login`) - Beautiful login form with social login options
- **Register Page** (`/register`) - Role-based registration (Student/Admin)
- **Dashboard** (`/`) - Overview with stats and recent projects
- **Projects Page** (`/projects`) - Browse and search projects with filters
- **Profile Page** (`/profile`) - Complete student profile setup

## ✅ Testing the App

1. Navigate to `/register` to see the registration form
2. Try selecting "Student" or "Admin" role
3. Fill the form and click "Create Account" (check console for logged data)
4. Navigate to `/login` to see the login page
5. Navigate to `/` to see the dashboard with animated cards
6. Navigate to `/projects` to browse projects and use search/filters
7. Navigate to `/profile` to complete a student profile

## 🎨 Features Implemented

✅ React Router DOM setup with 5 pages
✅ Shared Navbar component with active state
✅ Beautiful gradient backgrounds with floating decorations
✅ Smooth animations on page load and interactions
✅ Form validation (required fields)
✅ Console logging for form submissions
✅ Responsive design (works on mobile, tablet, desktop)
✅ Role-based registration (Student/Admin)
✅ Skills and interests tagging system
✅ Project search and category filtering
✅ Animated hover effects on cards and buttons

## 📝 Form Data Structure

### Register
```javascript
{
  email: "student@university.edu",
  password: "password",
  role: "Student", // or "Admin"
  university: "MIT"
}
```

### Profile
```javascript
{
  fullName: "John Doe",
  studentId: "STU123456",
  major: "Computer Science",
  year: "3rd Year",
  bio: "Passionate about...",
  skills: ["Python", "React"],
  interests: ["AI", "Web Dev"],
  github: "https://github.com/...",
  linkedin: "https://linkedin.com/in/...",
  portfolio: "https://..."
}
```

## 🔧 Customization

### Change Colors
Edit `tailwind.config.js` to modify the color scheme

### Change Fonts
Replace Google Fonts link in `index.html`

### Add More Universities
Edit the `<select>` options in `Register.jsx`

### Add More Project Categories
Edit the `categories` array in `Projects.jsx`

## 📱 Mobile Responsive

The app is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🐛 Troubleshooting

**Port 5173 already in use?**
- Kill the process or Vite will auto-assign another port

**npm install fails?**
- Make sure you have Node.js 16+ installed
- Try `npm install --legacy-peer-deps`

**Styles not loading?**
- Make sure Tailwind is properly configured
- Check that `index.css` is imported in `main.jsx`

## 🚀 Ready for Backend Integration

All forms use `console.log` currently. To integrate backend:

1. Create API service functions
2. Replace `console.log` with API calls
3. Add state management (Context API or similar)
4. Implement JWT authentication
5. Add protected routes

## 📞 Support

This is a beginner-friendly, exam-ready project with clean, readable code.
All components use default exports and proper imports.

Happy coding! 🎉

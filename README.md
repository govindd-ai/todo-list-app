# Advanced To‑Do List App (Vanilla JS)

A modern, feature-rich To‑Do List web application built with vanilla JavaScript, HTML, and CSS. This app provides a comprehensive task management solution with user authentication, an intuitive interface, and powerful features.

## ✨ Features

### 🔐 Authentication & Security
- **User Login System** with secure session management
- **User Registration** with email validation
- **Session Management** with automatic expiration (24 hours)
- **Protected Routes** - users must authenticate to access the app
- **Demo Accounts** for testing (see credentials below)

### Core Functionality
- **Add tasks** with optional due date and priority
- **Mark complete**, edit inline, and delete tasks
- **Smart due date handling** with overdue detection
- **Priority levels** (High, Normal, Low) with visual indicators

### Organization & Search
- **Advanced filtering** (All / Active / Completed / Overdue)
- **Smart search** across task titles
- **Multiple sorting options** (Created, Due date, Priority, Title)
- **Visual priority indicators** with color-coded borders

### User Experience
- **Dark/Light theme toggle** with persistent preference
- **Responsive design** that works on all devices
- **Smooth animations** and hover effects
- **Progress tracking** with visual statistics
- **Keyboard-friendly** interface
- **User-specific data** - each user has their own task list

### Data Management
- **Local storage** persistence with user isolation
- **Export to CSV** for spreadsheet compatibility
- **Clear completed** tasks functionality
- **Task statistics** dashboard

## 🚀 How to Run

1. **Download and extract** the project files
2. **Open `login.html`** in any modern web browser
3. **Sign in** with demo credentials or create a new account
4. **No installation or backend required** - it's a pure frontend application!

## 🔑 Demo Credentials

For testing purposes, you can use these pre-created accounts:

| Username | Password | Email |
|----------|----------|-------|
| `demo` | `demo123` | demo@example.com |
| `admin` | `admin123` | admin@example.com |
| `user` | `user123` | user@example.com |

## 🎨 Interface

### Login/Registration
- **Modern authentication forms** with validation
- **Theme toggle** on both login and registration pages
- **Form switching** between login and signup
- **Error handling** with user-friendly messages
- **Remember me** functionality

### Main Application
- **User welcome message** and logout button
- **Task input** with title, due date, and priority
- **Add task button**
- **Filter chips** for different task views
- **Search functionality**
- **Sorting options**

### Statistics Bar
- **Total tasks count**
- **Active tasks count**
- **Completed tasks count**
- **Overdue tasks count**
- **Visual progress bar**

### Task List
- **Interactive checkboxes**
- **Inline editing capability**
- **Priority-based color coding**
- **Due date formatting** with smart labels
- **Edit and delete actions**

## 🛠️ Technical Details

- **Frontend**: Pure HTML5, CSS3, and JavaScript (ES6+)
- **Authentication**: Client-side session management with localStorage
- **Storage**: Browser localStorage with user-specific data isolation
- **Responsive**: Mobile-first design with CSS Grid and Flexbox
- **Accessibility**: ARIA labels and keyboard navigation support
- **Performance**: Efficient rendering with minimal DOM manipulation
- **Cross-browser**: Compatible with all modern browsers
- **Security**: Session expiration and authentication checks

## 📱 Responsive Design

The application automatically adapts to different screen sizes:
- **Desktop**: Full grid layout with all controls visible
- **Tablet**: Adjusted spacing and layout
- **Mobile**: Stacked layout with touch-friendly controls

## 🔐 Authentication Flow

1. **User visits** the application
2. **Redirected to login** if not authenticated
3. **User signs in** with valid credentials
4. **Session created** and stored in localStorage
5. **Access granted** to main todo application
6. **Session expires** after 24 hours of inactivity
7. **User logged out** automatically and redirected to login

## 🎯 Use Cases

Perfect for:
- **Personal task management**
- **Project planning**
- **Shopping lists**
- **Goal tracking**
- **Daily productivity**
- **Data backup** (with CSV export)
- **Multi-user environments**

## 🔧 Customization

The app is easily customizable:
- Modify priorities in the HTML
- Adjust colors in CSS variables
- Add new features in JavaScript
- Extend with additional sorting options
- Customize authentication requirements

## 📊 Data Structure

### User Authentication
```json
{
  "username": "demo",
  "email": "demo@example.com",
  "timestamp": 1705276800000
}
```

### Task Items
```json
{
  "id": "unique_identifier",
  "title": "Task description",
  "completed": false,
  "due": "2024-01-15",
  "priority": "high|normal|low",
  "created": 1705276800000
}
```

## 🌟 Future Enhancements

Potential additions:
- **Cloud synchronization**
- **Multiple lists/projects**
- **Recurring tasks**
- **Task dependencies**
- **Time tracking**
- **Team collaboration features**
- **Two-factor authentication**
- **Password reset functionality**
- **User profile management**

## 🔒 Security Notes

- **Client-side authentication** is suitable for personal use
- **For production use**, implement server-side authentication
- **Sensitive data** should be encrypted
- **HTTPS** is recommended for production deployments
- **Regular security audits** should be performed

---

**Built with ❤️ using vanilla web technologies**

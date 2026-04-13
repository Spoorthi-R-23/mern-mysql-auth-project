# 🌟 MERN Auth Project with MySQL

A complete MERN (MongoDB/MySQL + Express + React + Node.js) authentication system with dashboard CRUD operations, built with React, Express, MySQL2, JWT, and Tailwind CSS.

## 📋 Features

✅ User Authentication

- User Registration
- User Login with JWT
- Password Reset via Email
- Forgot Password functionality
- Current User Info Endpoint

✅ Dashboard CRUD

- View all items
- Create new items
- Edit items
- Delete items
- View item statistics
- Item status management (active, pending, completed)

✅ Security

- Password hashing with bcryptjs
- JWT token authentication
- Protected routes
- Email verification for password reset

✅ Responsive UI

- Tailwind CSS styling
- Mobile-friendly design
- Loading states
- Error handling

## 📂 Project Structure

```
mern-auth-project/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection
│   ├── controllers/
│   │   ├── authController.js     # Auth logic
│   │   └── itemController.js     # Item CRUD logic
│   ├── middleware/
│   │   ├── auth.js               # JWT verification
│   │   └── errorHandler.js       # Error handling
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   └── itemRoutes.js         # Item endpoints
│   ├── server.js                 # Express server
│   ├── .env                      # Environment variables
│   ├── package.json
│   └── node_modules/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── ResetPassword.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── components/
│   │   │   └── PrivateRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── api/
│   │   │   └── axiosConfig.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── index.html
│   ├── package.json
│   └── node_modules/
├── database.sql                  # Database schema
└── README.md
```

## 🔐 Security Features

- ✅ Passwords hashed with bcryptjs
- ✅ JWT token authentication
- ✅ Protected routes (only authenticated users)
- ✅ Email-based password reset
- ✅ Token expiration (7 days)
- ✅ CORS protection
- ✅ Error handling middleware

## 🎨 Frontend Pages

1. **Login Page** - Email and password login
2. **Register Page** - Create new account
3. **Forgot Password** - Request password reset
4. **Reset Password** - Set new password from email link
5. **Dashboard** - View, create, edit, delete items with statistics

## 💾 Environment Variables

### Backend (.env)

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=mern_auth_db
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

### Note for Gmail

To use Gmail for sending emails:

1. Enable 2-factor authentication
2. Generate an App Password
3. Use the App Password in EMAIL_PASS


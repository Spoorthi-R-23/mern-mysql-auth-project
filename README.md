# 🌟 MERN Auth Project with MySQL

A complete MERN (MongoDB/MySQL + Express + React + Node.js) authentication system with dashboard CRUD operations, built with React, Express, MySQL2, JWT, and Tailwind CSS.

## 📋 Features

✅ **User Authentication**

- User Registration
- User Login with JWT
- Password Reset via Email
- Forgot Password functionality
- Current User Info Endpoint

✅ **Dashboard CRUD**

- View all items
- Create new items
- Edit items
- Delete items
- View item statistics
- Item status management (active, pending, completed)

✅ **Security**

- Password hashing with bcryptjs
- JWT token authentication
- Protected routes
- Email verification for password reset

✅ **Responsive UI**

- Tailwind CSS styling
- Mobile-friendly design
- Loading states
- Error handling

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- MySQL Server
- MySQL Workbench (optional)

### Step 1: Setup Database

1. Open MySQL Workbench
2. Run the `database.sql` file to create database and tables:

```sql
CREATE DATABASE mern_auth_db;
USE mern_auth_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password VARCHAR(255) NOT NULL,
  reset_token VARCHAR(255),
  reset_token_expiry DATETIME,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status ENUM('active','pending','completed') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### Step 2: Setup Backend

```bash
cd backend

# Create .env file (update with your values)
# PORT=5000
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=mern_auth_db
# JWT_SECRET=mysecretkey
# JWT_EXPIRE=7d
# EMAIL_USER=your_email@gmail.com
# EMAIL_PASS=your_email_password

# Install dependencies
npm install

# Run development server
npm run dev
```

Backend will run on `http://localhost:5000`

### Step 3: Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

Frontend will run on `http://localhost:3000`

## 📚 API Endpoints

### Auth Routes

| Method | Endpoint                    | Description       | Auth |
| ------ | --------------------------- | ----------------- | ---- |
| POST   | `/api/auth/register`        | Register new user | ❌   |
| POST   | `/api/auth/login`           | Login user        | ❌   |
| POST   | `/api/auth/forgot-password` | Send reset email  | ❌   |
| POST   | `/api/auth/reset-password`  | Reset password    | ❌   |
| GET    | `/api/auth/me`              | Get current user  | ✅   |

### Item Routes

| Method | Endpoint           | Description     | Auth |
| ------ | ------------------ | --------------- | ---- |
| GET    | `/api/items`       | Get all items   | ✅   |
| GET    | `/api/items/:id`   | Get single item | ✅   |
| POST   | `/api/items`       | Create item     | ✅   |
| PUT    | `/api/items/:id`   | Update item     | ✅   |
| DELETE | `/api/items/:id`   | Delete item     | ✅   |
| GET    | `/api/items/stats` | Get statistics  | ✅   |

## 📝 Test in Postman

### Register User

```json
POST http://localhost:5000/api/auth/register

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "password": "password123",
  "confirmPassword": "password123"
}
```

### Login User

```json
POST http://localhost:5000/api/auth/login

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Item (with JWT Token)

```json
POST http://localhost:5000/api/items

Headers:
Authorization: Bearer YOUR_JWT_TOKEN

{
  "title": "My First Item",
  "description": "This is my first item",
  "status": "active"
}
```

### Get All Items

```json
GET http://localhost:5000/api/items

Headers:
Authorization: Bearer YOUR_JWT_TOKEN
```

### Update Item

```json
PUT http://localhost:5000/api/items/1

Headers:
Authorization: Bearer YOUR_JWT_TOKEN

{
  "title": "Updated Title",
  "description": "Updated description",
  "status": "completed"
}
```

### Delete Item

```json
DELETE http://localhost:5000/api/items/1

Headers:
Authorization: Bearer YOUR_JWT_TOKEN
```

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
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
NODE_ENV=development
```

### Note for Gmail

To use Gmail for sending emails:

1. Enable 2-factor authentication
2. Generate an App Password
3. Use the App Password in EMAIL_PASS

## 🚨 Important Notes

⚠️ **Never commit .env file to GitHub** - It contains sensitive information

✅ Create `.gitignore` to exclude:

- node_modules/
- .env
- dist/
- .DS_Store

## 🧪 Testing Checklist

- [ ] User registration works
- [ ] User login works
- [ ] JWT token is stored in localStorage
- [ ] Forgot password sends email
- [ ] Password reset works
- [ ] Dashboard loads after login
- [ ] Add item works
- [ ] View all items works
- [ ] Edit item works
- [ ] Delete item works
- [ ] Statistics display correctly
- [ ] Logout works
- [ ] Protected routes work
- [ ] Mobile responsive design works

## 📸 Screenshots

Include screenshots of:

- Login page
- Register page
- Dashboard with items
- Add/Edit item form
- Database tables in MySQL Workbench

## 🐛 Troubleshooting

### Database Connection Error

- Check MySQL is running
- Verify DB credentials in .env
- Make sure database.sql was executed

### JWT Token Error

- Clear localStorage and login again
- Check JWT_SECRET in .env matches backend

### CORS Error

- Ensure backend is running
- Check frontend is accessing correct API URL

### Email Not Sending

- Check EMAIL_USER and EMAIL_PASS
- Enable app-specific password for Gmail
- Check internet connection

## 📖 References

- [Express.js Documentation](https://expressjs.com/)
- [MySQL2 Documentation](https://github.com/sidorares/node-mysql2)
- [React Documentation](<https://react.dev()>)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [JWT Documentation](https://jwt.io/)

## 👨‍💻 Author

Created for MERN Stack Assignment

## 📄 License

MIT License

---

**Happy Coding! 🎉**

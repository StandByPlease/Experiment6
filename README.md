# JWT Authentication + Role-Based Access Demo

This project is a full-stack web application demonstrating JWT-based authentication and role-based access control. The frontend is built with React and Tailwind CSS, and the backend is a Node.js/Express server with MongoDB.

## 📦 Backend Setup
1. `cd backend`
2. `npm install`
3. Create a `.env` file with:
   ```
   PORT=5003
   MONGO_URI=mongodb+srv://2023vedjoshi:VertexFalcon@cluster0.cll8zys.mongodb.net/
   JWT_SECRET=a_very_long_and_secret_string_for_your_tokens
   JWT_EXPIRE=30d
   ```
4. `npm start`

## 💻 Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## 🚀 Usage
- Visit `http://localhost:5173` (or your frontend port). You will be redirected to the login page.
- You can register a new user or log in with the default admin credentials:
  - **Username**: `admin`
  - **Password**: `admin123`
- After logging in, you will be redirected to the main page, where you will see a welcome message based on your role.
- If you are an admin, you will see a button to access an admin-only area.
- The JWT is stored in `localStorage`.

## 🧩 Features
- **JWT Authentication**: Secure authentication using JSON Web Tokens.
- **Role-based Access Control**: Differentiated access for `user` and `admin` roles.
- **Secure Password Hashing**: Passwords are hashed using `bcryptjs` before being stored.
- **RESTful API**: A well-structured backend API.
- **React + Tailwind CSS Interface**: A clean, responsive, and modern user interface.
- **Protected Routes**: Frontend and backend routes are protected based on authentication and user roles.

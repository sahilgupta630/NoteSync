<h1 align="center">NoteSync</h1>

<p align="center">
  <strong>A premium, full-stack note-taking platform featuring sleek glassmorphism UI, secure robust authentication, and real-time syncing.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white" alt="Redis" />
</p>

## 🚀 Overview

**NoteSync** is a scalable, production-ready MERN stack application designed to help users capture, manage, and organize their thoughts effortlessly. Built from the ground up with a focus on modern engineering standards and aesthetics, the project features a custom dark-mode interface with dynamic gradient typography and interactive glassmorphism UI elements. 

Beyond its beautiful exterior, NoteSync boasts a highly performant API backend with built-in user authentication, password encryption, and endpoint rate-limiting for enterprise-grade security against abuse.

## ✨ Key Features

- **🎨 Premium UI/UX:** Responsive design built with React, Vite, and TailwindCSS leveraging custom sleek glassmorphic note cards and smooth CSS transition states.
- **🔐 Secure Authentication:** End-to-end authentication flow using JWT (JSON Web Tokens) and Bcrypt for secure password hashing and session management.
- **⚡ Rate Limiting Protection:** Integrated `@upstash/ratelimit` and Redis logic to prevent API spam and ensure stable performance during traffic spikes.
- **🗄️ Scalable Database Architecture:** Utilizing MongoDB and the Mongoose ORM to handle unstructured user and note validation perfectly.
- **📱 Fully Responsive:** Carefully constructed Flexbox and CSS Grid layouts ensure identical functionality across mobile, tablet, and desktop devices. 

## 🛠️ Technical Stack

- **Frontend:** React 19 (Vite), TailwindCSS, DaisyUI, React Router, Axios, Lucide React
- **Backend:** Node.js, Express.js, JWT Auth, Bcrypt
- **Database & Cache:** MongoDB (Mongoose), Upstash Redis

## 💻 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/NoteSync.git
   cd NoteSync
   ```

2. **Backend Setup**
   ```bash
   cd Backend
   npm install
   ```
   Create a `.env` file in the `Backend` directory containing:
   ```env
   PORT=5001
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   UPSTASH_REDIS_REST_URL=your_upstash_url
   UPSTASH_REDIS_REST_TOKEN=your_upstash_token
   ```
   Start the backend server:
   ```bash
   npm start
   ```

3. **Frontend Setup**
   ```bash
   cd ../Frontend
   npm install
   npm run dev
   ```

4. **Access the Application**
   Navigate to `http://localhost:5173` in your browser.

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).

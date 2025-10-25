# 🚀 AI Code Collab

<div align="center">

[![GitHub stars](https://img.shields.io/github/stars/Jamal-09/code-collab?style=social)](https://github.com/Jamal-09/code-collab)
[![GitHub forks](https://img.shields.io/github/forks/Jamal-09/code-collab?style=social)](https://github.com/Jamal-09/code-collab)
[![GitHub issues](https://img.shields.io/github/issues/Jamal-09/code-collab)](https://github.com/Jamal-09/code-collab/issues)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

</div>

## 🌟 **Real-Time Collaborative Coding Platform**

**AI Code Collab** is a cutting-edge, real-time collaborative coding environment that brings teams together to code simultaneously. Built with modern web technologies, it features seamless multi-language support, secure authentication, and a stunning dark/light mode experience. Perfect for pair programming, coding interviews, hackathons, and team development.

<div align="center">
  <img src="./code-collab-frontend/public/login.PNG" alt="Login Screen" width="400"/>
  <img src="./code-collab-frontend/public/home.PNG" alt="Dark Mode Home" width="400"/>
  <img src="./code-collab-frontend/public/home_light.PNG" alt="Light Mode Home" width="400"/>
  <img src="./code-collab-frontend/public/home_multi_display.PNG" alt="Multi-User Collaboration" width="400"/>
</div>

---

## ✨ **Key Features**

### 🎯 **Real-Time Collaboration**

- **Live Code Syncing**: Multiple developers can edit code simultaneously with instant updates
- **Session Management**: Generate unique session IDs for instant collaboration
- **Multi-User Presence**: Real-time user list showing all connected collaborators
- **Seamless Sharing**: Copy session IDs to clipboard for easy team joining

### 🌐 **Multi-Language Support**

- **JavaScript/TypeScript** with autocompletion
- **HTML/CSS** with proper syntax highlighting
- **PHP, Java, C++** for backend and systems programming
- **CodeMirror 6** powered editor with rich language extensions

### 🔐 **Secure Authentication**

- **JWT-based** login and registration system
- **bcrypt** password hashing for security
- **Token-based** session management
- **Persistent** user sessions with localStorage

### 🎨 **Stunning UI/UX**

- **Dark/Light Mode** toggle with smooth transitions
- **Responsive Design** optimized for all devices
- **TailwindCSS** powered modern styling
- **React Toastify** for beautiful notifications

### ⚡ **Performance Optimized**

- **Debounced** code updates to reduce network load
- **Socket.io** for efficient real-time communication
- **Next.js 14** with App Router for blazing fast performance
- **Code splitting** and dynamic imports

---

## 🏗️ **Tech Stack**

### **Frontend**

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat&logo=next.js)]()
[![React](https://img.shields.io/badge/React-19-blue?style=flat&logo=react)]()
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-blue?style=flat&logo=tailwind-css)]()
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[![Socket.io](https://img.shields.io/badge/Socket.io-4.7.5-green?style=flat&logo=socket.io)]()

[![CodeMirror](https://img.shields.io/badge/CodeMirror-6-purple?style=flat)]()

</div>

### **Backend**

<div align="center">
  
[![Express](https://img.shields.io/badge/Express-4.18.2-green?style=flat&logo=express)]()
[![MongoDB](https://img.shields.io/badge/MongoDB-green?style=flat&logo=mongodb)]()
[![Node.js](https://img.shields.io/badge/Node.js-19-green?style=flat&logo=node.js)]()
[![Socket.io](https://img.shields.io/badge/Socket.io-4.7.5-green?style=flat&logo=socket.io)]()

</div>

### **Authentication & Security**

<div align="center">

[![JWT](https://img.shields.io/badge/JWT-9.0.2-blue?style=flat)]()
[![bcrypt](https://img.shields.io/badge/bcrypt-2.4.3-orange?style=flat)]()
[![Mongoose](https://img.shields.io/badge/Mongoose-8.7.0-green?style=flat)]()

</div>

---

## 🚀 **Quick Start**

### **Prerequisites**

- Node.js 18+
- MongoDB (local or cloud)
- Git

### **Clone & Setup**

```bash
# Clone the repository
git clone https://github.com/AdelereKehinde/code-collab.git
cd code-collab
```

## Backend Setup

```bash
cd code-collab-backend
npm install
```

### Create .env file

```bash
echo "MONGO_URI=your-mongo-uri-here" > .env
echo "JWT_SECRET=your-super-secret-jwt-key-here" >> .env
echo "PORT=5000" >> .env
```

```bash
npm run dev
```

## Frontend Setup

```bash
cd ../code-collab-frontend
npm install
```

### Create .env.local

```bash
echo "NEXT_PUBLIC_API_URL=http://localhost:5000" > .env.local
```

```bash
npm run dev
```

### Access the App

- Code Collab: **https://code-collab-lake.vercel.app/**

## 🎮 Usage Guide

1. Authentication

- Register: Create a new account with username and password
- Login: Access existing account with credentials
- Auto-login: Tokens persist across browser sessions

2. Collaboration Workflow

- Generate or enter session ID
- Join session with your username
- Start coding - changes sync instantly!
- Share session ID with teammates
- Switch languages as needed

3. Language Support

- JavaScript/TypeScript: Full syntax highlighting + autocompletion
- HTML/CSS: Tag completion and styling support
- Backend Languages: PHP, Java, C++ with proper syntax
- Real-time Sync: Language changes propagate to all users

4. Features

- Session Sharing: One-click copy to clipboard
- User Presence: Live list of connected collaborators
- Theme Toggle: Dark/Light mode for optimal coding
- Responsive: Works on desktop, tablet, mobile

## 🏢 Project Structure

```bash
textcode-collab/
├── code-collab-frontend/ # Next.js React App
│ ├── app/
│ │ ├── components/
│ │ │ └── CodeEditor.jsx # Main collaborative editor
│ │ ├── globals.css # Tailwind + theme styles
│ │ └── page.jsx # Auth + main layout
│ ├── public/ # Screenshots & assets
│ └── package.json
├── code-collab-backend/ # Express + Socket.io API
│ ├── index.js # Main server + Socket.io
│ ├── package.json
│ └── .env # Environment variables
└── README.md # You're reading it! 🎉
```

## 🔧 Development

### Running in Development

- Terminal 1 - Backend

```bash
cd code-collab-backend && npm run dev
```

- Terminal 2 - Frontend

```bash
cd code-collab-frontend && npm run dev
```

### Environment Variables

- Backend (.env):

```bash
MONGO_URI=mongodb://localhost:27017/code-collab
JWT_SECRET=your-super-secret-key-min-32-chars
PORT=5000
```

- Frontend (.env.local):

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000
```

- Testing Multi-User

- Open two browser tabs/windows
- Login with different accounts in each
- Generate session ID in first tab
- Join same session ID in second tab
- Watch real-time code sync! ✨

## 🚀 Deployment

1. Frontend (Vercel)

- Push to GitHub
- Connect to Vercel
- Set NEXT_PUBLIC_API_URL in Vercel environment
- Deploy! 🚀

2. Backend (Render/Heroku)

- Push backend to GitHub
- Connect to Render
- Set environment variables (MONGO_URI, JWT_SECRET)
- Update frontend API URL to point to deployed backend

## 📱 Screenshots

- Login Experience
  <img src="./code-collab-frontend/public/login.PNG" alt="Beautiful login modal with dark theme" width="600"/>

- Dark Mode Coding
  <img src="./code-collab-frontend/public/home.PNG" alt="Sleek dark mode editor with CodeMirror" width="600"/>

- Light Mode Elegance
  <img src="./code-collab-frontend/public/home_light.PNG" alt="Clean light mode interface" width="600"/>

- Multi-User Magic
  <img src="./code-collab-frontend/public/home_multi_display.PNG" alt="Real-time collaboration in action" width="600"/>

## 🎯 Use Cases

- Pair Programming: Remote developers coding together
- Coding Interviews: Live coding sessions with interviewers
- Hackathons: Team coding competitions
- Education: Classroom collaborative coding
- Code Reviews: Live code walkthroughs
- Open Source: Community contribution sessions

## 🔒 Security

- JWT Tokens: Secure stateless authentication
- bcrypt Hashing: Strong password encryption
- Input Validation: Sanitized user inputs
- CORS Protection: Restricted origins
- Rate Limiting: Prevent abuse (can be added)

## 💻 Show Your Support

### Give a ⭐ if this project helped you!

- Made with ❤️ and ☕ by Jamal 😀

    <img src="https://img.shields.io/badge/Issues-Report%20Bug-orange" alt="Report Bug">

    <img src="https://img.shields.io/badge/Discussions-Join%20Community-blue" alt="Join Community">


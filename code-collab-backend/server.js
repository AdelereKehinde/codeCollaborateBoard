const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.CORS_ORIGIN,
    methods: ["GET", "POST"],
  },
});

app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => {
    console.error("MongoDB connection error:");
    process.exit(1);
  });

// User Schema
const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true },
  password: { type: String, required: true },
});

const User = mongoose.model("User", userSchema);

// Project Schema
const projectSchema = new mongoose.Schema({
  sessionId: { type: String, unique: true },
  code: { type: String, default: "// Start coding here...\n" },
});

const Project = mongoose.model("Project", projectSchema);

// Auth Middleware
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token provided" });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
};

// Register endpoint
app.post("/api/register", async (req, res) => {
  const { username, password } = req.body;
  try {
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashed });
    await user.save();
    res.json({ message: "User registered" });
  } catch (err) {
    res.status(400).json({ error: "Username already exists or error" });
  }
});

// Login endpoint
app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ error: "Invalid credentials" });
    }
    const token = jwt.sign(
      { username: user.username },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1h" }
    );
    res.json({ token, username: user.username });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Basic route
app.get("/api", (req, res) => {
  res.json({ message: "Welcome to the Code Collab API" });
});

// Socket.io for real-time code collaboration
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  // Track users in sessions: Map<sessionId, Map<socketId, username>>
  const sessionUsers = new Map();

  socket.on("joinSession", async ({ sessionId, username }) => {
    socket.join(sessionId);
    console.log(`User ${socket.id} (${username}) joined session ${sessionId}`);

    if (!sessionUsers.has(sessionId)) {
      sessionUsers.set(sessionId, new Map());
    }
    sessionUsers.get(sessionId).set(socket.id, username);
    io.to(sessionId).emit(
      "userList",
      Array.from(sessionUsers.get(sessionId).values())
    );

    try {
      let project = await Project.findOne({ sessionId });
      if (!project) {
        project = new Project({ sessionId });
        await project.save();
      }
      socket.emit("codeUpdate", project.code);
    } catch (err) {
      console.error("Error fetching/creating project:");
    }
  });

  socket.on("codeChange", async ({ sessionId, code }) => {
    try {
      await Project.findOneAndUpdate({ sessionId }, { code }, { upsert: true });
    } catch (err) {
      console.error("Error updating project:");
    }
    socket.to(sessionId).emit("codeUpdate", code);
  });

  socket.on("leaveSession", (sessionId) => {
    socket.leave(sessionId);
    if (sessionUsers.has(sessionId)) {
      sessionUsers.get(sessionId).delete(socket.id);
      if (sessionUsers.get(sessionId).size === 0) {
        sessionUsers.delete(sessionId);
      } else {
        io.to(sessionId).emit(
          "userList",
          Array.from(sessionUsers.get(sessionId).values())
        );
      }
    }
  });

  socket.on("disconnect", () => {
    sessionUsers.forEach((users, sessionId) => {
      if (users.has(socket.id)) {
        users.delete(socket.id);
        if (users.size === 0) {
          sessionUsers.delete(sessionId);
        } else {
          io.to(sessionId).emit("userList", Array.from(users.values()));
        }
      }
    });
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
